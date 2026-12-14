/**
 * Atelier Ronde — HTTP server.
 *
 * Plain Node http + native TypeScript execution: no build step, no framework.
 * Routes render server-side HTML; the only client script is progressive
 * enhancement (theme toggle, live character count, inline validation).
 */

import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash, randomBytes } from 'node:crypto';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { PROJECTS, getProject } from './data/projects.ts';
import { parseFilters, filterProjects } from './lib/query.ts';
import type { SafeHtml } from './lib/html.ts';
import { RateLimiter, saveEnquiry } from './lib/store.ts';
import { issueToken, verifyToken } from './lib/tokens.ts';
import { safeEcho, toFieldMap, validateEnquiry } from './lib/validation.ts';
import { layout } from './views/layout.ts';
import { homePage } from './views/home.ts';
import { projectPage, projectsPage } from './views/projects.ts';
import { journalPage, studioPage } from './views/about.ts';
import { contactPage, thankYouPage } from './views/contact.ts';
import { notFoundPage, serverErrorPage } from './views/errors.ts';

// Vercel compiles these functions to CommonJS, where `import.meta.url` is
// empty. Touching it at module scope throws "Invalid URL" and the whole
// function dies with FUNCTION_INVOCATION_FAILED, so every path lookup below is
// lazy and guarded, with process.cwd() as the fallback.
let cachedAssetsDir: string | null | undefined;

/** Directory holding the static assets, or null when it cannot be located. */
export function assetsDir(): string | null {
  if (cachedAssetsDir !== undefined) return cachedAssetsDir;
  const candidates: string[] = [];
  try {
    const here = fileURLToPath(import.meta.url);
    candidates.push(resolve(here, '..', '..', 'public', 'assets'));
  } catch {
    // import.meta.url unavailable (CJS bundle) — fall through to cwd
  }
  candidates.push(resolve(process.cwd(), 'public', 'assets'));
  for (const dir of candidates) {
    try {
      if (existsSync(dir)) {
        cachedAssetsDir = dir;
        return dir;
      }
    } catch {
      // ignore and try the next candidate
    }
  }
  cachedAssetsDir = null;
  return null;
}

const PORT = Number(process.env.PORT ?? 4321);
const HOST = process.env.HOST ?? '127.0.0.1';
const MAX_BODY_BYTES = 32 * 1024;
const IP_PEPPER = process.env.IP_PEPPER ?? randomBytes(16).toString('hex');

// Two limits: a loose one on attempts (typo-tolerant) and a tight one on
// enquiries actually accepted, so fixing a typo five times is never blocked.
const attemptLimiter = new RateLimiter(30, 10 * 60 * 1000);
const submitLimiter = new RateLimiter(3, 60 * 60 * 1000);

interface Rendered {
  status: number;
  body: SafeHtml;
  headers?: Record<string, string>;
}

const MIME: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
};

function securityHeaders(nonce: string): Record<string, string> {
  return {
    'Content-Security-Policy': [
      "default-src 'self'",
      "img-src 'self' data:",
      "style-src 'self'",
      `script-src 'self' 'nonce-${nonce}'`,
      "connect-src 'self'",
      "form-action 'self'",
      "base-uri 'none'",
      "frame-ancestors 'none'",
      "object-src 'none'",
    ].join('; '),
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
  };
}

function renderPage(
  res: ServerResponse,
  rendered: Rendered,
  meta: Parameters<typeof layout>[0]['meta'],
): void {
  const nonce = res.getHeader('x-nonce') as string;
  const page = layout({ meta, nonce, body: rendered.body });
  res.writeHead(rendered.status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': rendered.status === 200 ? 'no-cache' : 'no-store',
    ...rendered.headers,
  });
  res.end(page.value);
}

function clientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  const raw = typeof forwarded === 'string' && forwarded.length > 0
    ? forwarded.split(',')[0]!.trim()
    : (req.socket.remoteAddress ?? 'unknown');
  return raw;
}

function hashIp(ip: string): string {
  return createHash('sha256').update(`${IP_PEPPER}:${ip}`).digest('hex').slice(0, 32);
}

async function readBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const type = (req.headers['content-type'] ?? '').split(';')[0]!.trim().toLowerCase();

  // Serverless platforms (Vercel) may hand us an already-parsed body.
  const preParsed = (req as IncomingMessage & { body?: unknown }).body;
  if (preParsed !== undefined && preParsed !== null && type !== '') {
    if (typeof preParsed === 'object' && !Buffer.isBuffer(preParsed)) {
      return preParsed as Record<string, unknown>;
    }
    if (typeof preParsed === 'string' || Buffer.isBuffer(preParsed)) {
      return parseRawBody(preParsed.toString(), type);
    }
  }

  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    total += (chunk as Buffer).length;
    if (total > MAX_BODY_BYTES) throw new Error('BODY_TOO_LARGE');
    chunks.push(chunk as Buffer);
  }
  return parseRawBody(Buffer.concat(chunks).toString('utf8'), type);
}

function parseRawBody(raw: string, type: string): Record<string, unknown> {
  if (type === 'application/json') {
    try {
      const parsed: unknown = JSON.parse(raw || '{}');
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
      return {};
    } catch {
      throw new Error('BAD_JSON');
    }
  }
  const params = new URLSearchParams(raw);
  const out: Record<string, unknown> = {};
  for (const [key, value] of params) {
    const existing = out[key];
    if (existing === undefined) out[key] = value;
    else if (Array.isArray(existing)) existing.push(value);
    else out[key] = [existing, value];
  }
  return out;
}

async function serveStatic(pathname: string, res: ServerResponse): Promise<boolean> {
  const base = assetsDir();
  if (!base) return false;

  const relative = decodeURIComponent(pathname.slice('/assets/'.length));
  const target = resolve(base, relative);
  if (!target.startsWith(base + sep)) return false;

  try {
    const data = await readFile(target);
    const ext = extname(target).toLowerCase();
    const etag = `"${createHash('sha1').update(data).digest('base64url').slice(0, 20)}"`;
    res.writeHead(200, {
      'Content-Type': MIME[ext] ?? 'application/octet-stream',
      'Content-Length': data.byteLength,
      'Cache-Control': 'public, max-age=3600, must-revalidate',
      ETag: etag,
    });
    res.end(data);
    return true;
  } catch {
    return false;
  }
}

function sitemap(): string {
  const paths = [
    '/',
    '/projects',
    '/studio',
    '/journal',
    '/contact',
    ...PROJECTS.map((p) => `/projects/${p.slug}`),
  ];
  const urls = paths
    .map((p) => `  <url><loc>https://atelier-ronde.example${p}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const nonce = randomBytes(16).toString('base64');
  res.setHeader('x-nonce', nonce);
  for (const [key, value] of Object.entries(securityHeaders(nonce))) res.setHeader(key, value);

  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
  const pathname = url.pathname.replace(/\/{2,}/g, '/');

  if (pathname.startsWith('/assets/')) {
    if (await serveStatic(pathname, res)) return;
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  if (pathname === '/robots.txt') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`User-agent: *\nAllow: /\nSitemap: https://atelier-ronde.example/sitemap.xml\n`);
    return;
  }

  if (pathname === '/sitemap.xml') {
    res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
    res.end(sitemap());
    return;
  }

  if (pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, projects: PROJECTS.length }));
    return;
  }

  if (pathname === '/' && req.method === 'GET') {
    renderPage(res, { status: 200, body: homePage() }, {
      title: 'Atelier Ronde',
      description:
        'Atelier Ronde is the Lisbon studio of architect Mirea Solano — buildings drawn as circles, arcs and continuous walls.',
      path: '/',
    });
    return;
  }

  if (pathname === '/projects' && req.method === 'GET') {
    const filters = parseFilters(url.searchParams);
    const results = filterProjects(PROJECTS, filters);
    const search = filters.q ? ` matching “${filters.q}”` : '';
    renderPage(res, { status: 200, body: projectsPage(filters, results) }, {
      title: 'Work',
      description: `Selected projects by Atelier Ronde${search}.`,
      path: '/projects',
    });
    return;
  }

  const projectMatch = /^\/projects\/([a-z0-9-]+)$/.exec(pathname);
  if (projectMatch && req.method === 'GET') {
    const project = getProject(projectMatch[1]!);
    if (project) {
      renderPage(res, { status: 200, body: projectPage(project) }, {
        title: project.title,
        description: project.summary,
        path: `/projects/${project.slug}`,
      });
      return;
    }
  }

  if (pathname === '/studio' && req.method === 'GET') {
    renderPage(res, { status: 200, body: studioPage() }, {
      title: 'Studio',
      description:
        'Mirea Solano and five colleagues in Lisbon: a small studio for buildings that curve.',
      path: '/studio',
    });
    return;
  }

  if (pathname === '/journal' && req.method === 'GET') {
    renderPage(res, { status: 200, body: journalPage() }, {
      title: 'Journal',
      description: 'Short essays on curves, craft and the arguments a building makes for itself.',
      path: '/journal',
    });
    return;
  }

  if (pathname === '/contact' && req.method === 'GET') {
    renderPage(
      res,
      {
        status: 200,
        body: contactPage({ values: {}, errors: {}, token: issueToken() }),
      },
      {
        title: 'Enquiries',
        description: 'Write to Atelier Ronde about a site, a brief or a room that has never worked.',
        path: '/contact',
      },
    );
    return;
  }

  if (pathname === '/contact/thank-you' && req.method === 'GET') {
    const reference = (url.searchParams.get('ref') ?? '').slice(0, 40);
    if (!/^RND-\d{8}-[0-9A-F]{4}$/.test(reference)) {
      renderPage(res, { status: 400, body: notFoundPage() }, {
        title: 'Enquiry not found',
        description: 'That reference is not valid.',
        path: '/contact/thank-you',
        noindex: true,
      });
      return;
    }
    renderPage(res, { status: 200, body: thankYouPage(reference) }, {
      title: 'Thank you',
      description: 'Your enquiry is with the studio.',
      path: '/contact/thank-you',
      noindex: true,
    });
    return;
  }

  if (pathname === '/contact' && req.method === 'POST') {
    const ip = clientIp(req);
    const limit = attemptLimiter.check(ip);
    if (!limit.allowed) {
      renderPage(
        res,
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfterSeconds) },
          body: contactPage({
            values: {},
            errors: {
              form: `Too many enquiries from this connection. Please try again in ${Math.ceil(
                limit.retryAfterSeconds / 60,
              )} minutes.`,
            },
            token: issueToken(),
          }),
        },
        { title: 'Too many enquiries', description: 'Please wait before trying again.', path: '/contact', noindex: true },
      );
      return;
    }

    let fields: Record<string, string>;
    try {
      fields = toFieldMap(await readBody(req));
    } catch (error) {
      const message =
        (error as Error).message === 'BODY_TOO_LARGE'
          ? 'That message was too long to send. Please keep it under 2000 characters.'
          : 'The form could not be read. Please try again.';
      renderPage(
        res,
        {
          status: 400,
          body: contactPage({ values: {}, errors: { form: message }, token: issueToken() }),
        },
        { title: 'Enquiry not sent', description: 'Please check the form.', path: '/contact', noindex: true },
      );
      return;
    }

    // Honeypot: pretend success, store nothing.
    if ((fields.website ?? '').trim() !== '') {
      res.writeHead(303, { Location: `/contact/thank-you?ref=${makeFakeReference()}` });
      res.end();
      return;
    }

    if (!verifyToken(fields.token)) {
      renderPage(
        res,
        {
          status: 400,
          body: contactPage({
            values: safeEcho(fields),
            errors: {
              form: 'This form has expired. Please send your enquiry again — the text below is kept.',
            },
            token: issueToken(),
          }),
        },
        { title: 'Form expired', description: 'Please resend your enquiry.', path: '/contact', noindex: true },
      );
      return;
    }

    const result = validateEnquiry(fields);
    if (!result.ok || !result.data) {
      renderPage(
        res,
        {
          status: 400,
          body: contactPage({
            values: safeEcho(fields),
            errors: result.errors,
            token: issueToken(),
          }),
        },
        { title: 'Please check the form', description: 'Some details need attention.', path: '/contact', noindex: true },
      );
      return;
    }

    const submitLimit = submitLimiter.check(ip);
    if (!submitLimit.allowed) {
      renderPage(
        res,
        {
          status: 429,
          headers: { 'Retry-After': String(submitLimit.retryAfterSeconds) },
          body: contactPage({
            values: safeEcho(fields),
            errors: {
              form: `The studio has received several enquiries from this connection. Please try again in ${Math.ceil(
                submitLimit.retryAfterSeconds / 60,
              )} minutes, or email studio@atelier-ronde.example directly.`,
            },
            token: issueToken(),
          }),
        },
        { title: 'Enquiry not sent', description: 'Please wait before sending again.', path: '/contact', noindex: true },
      );
      return;
    }

    const stored = await saveEnquiry(result.data, {
      userAgent: String(req.headers['user-agent'] ?? ''),
      ipHash: hashIp(ip),
    });
    console.log(`[enquiry] ${stored.reference} received (${result.data.projectType})`);

    res.writeHead(303, {
      Location: `/contact/thank-you?ref=${encodeURIComponent(stored.reference)}`,
      'Cache-Control': 'no-store',
    });
    res.end();
    return;
  }

  renderPage(res, { status: 404, body: notFoundPage() }, {
    title: 'Page not found',
    description: 'That page does not exist.',
    path: pathname.slice(0, 120),
    noindex: true,
  });
}

function makeFakeReference(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `RND-${stamp}-${randomBytes(2).toString('hex').toUpperCase()}`;
}

export function createApp() {
  return createServer((req, res) => {
    handle(req, res).catch((error: unknown) => {
      console.error('[error]', error);
      try {
        const nonce = res.getHeader('x-nonce') as string;
        const page = layout({
          meta: { title: 'Server error', description: 'Something went wrong.', path: '/', noindex: true },
          nonce,
          body: serverErrorPage(),
        });
        res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(page.value);
      } catch {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Internal server error');
      }
    });
  });
}

/** True only when this file was started directly (`node src/server.ts`). */
function isEntryPoint(): boolean {
  if (!process.argv[1]) return false;
  try {
    return import.meta.url === pathToFileURL(process.argv[1]).href;
  } catch {
    return false;
  }
}

if (isEntryPoint()) {
  const server = createApp();
  server.listen(PORT, HOST, () => {
    console.log(`Atelier Ronde running at http://${HOST}:${PORT}`);
  });
  const shutdown = () => {
    console.log('\nClosing…');
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 3000).unref();
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

export { handle };
