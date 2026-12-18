/**
 * Atmarati Architects — HTTP server.
 *
 * Plain Node http + native TypeScript execution: no build step, no framework.
 * French is the original language and lives at the root; English and Spanish
 * are path-prefixed (/en/…, /es/…) with translated segments.
 */

import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash, randomBytes } from 'node:crypto';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { getProject, journalFor, projectsFor, TYPOLOGY_KEYS } from './data/projects.ts';
import { filterProjects, parseFilters, type Filters } from './lib/query.ts';
import type { SafeHtml } from './lib/html.ts';
import { RateLimiter, saveEnquiry } from './lib/store.ts';
import { issueToken, verifyToken } from './lib/tokens.ts';
import { safeEcho, toFieldMap, validateEnquiry } from './lib/validation.ts';
import {
  DEFAULT_LOCALE,
  LEGACY_REDIRECTS,
  LOCALES,
  LOCALE_TAG,
  alternatePaths,
  matchRoute,
  pathFor,
  type Locale,
  type PageKey,
  type RouteMatch,
} from './i18n/locales.ts';
import { packFor } from './i18n/index.ts';
import { layout, type PageMeta } from './views/layout.ts';
import type { Ctx } from './views/context.ts';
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
const ORIGIN = process.env.SITE_ORIGIN ?? 'https://atmarati.example';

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

function buildCtx(match: RouteMatch, origin: string = ORIGIN): Ctx {
  const pack = packFor(match.locale);
  return {
    locale: match.locale,
    s: pack.strings,
    content: pack.content,
    projects: projectsFor(pack.content),
    journal: journalFor(pack.content),
    path: match.path,
    origin,
    links: {
      home: pathFor(match.locale, 'home'),
      projects: pathFor(match.locale, 'projects'),
      projectBase: `${pathFor(match.locale, 'project', '')}`,
      studio: pathFor(match.locale, 'studio'),
      journal: pathFor(match.locale, 'journal'),
      contact: pathFor(match.locale, 'contact'),
      thankYou: pathFor(match.locale, 'thankYou'),
    },
    alternates: alternatePaths(match),
  };
}

/** A context for pages that exist outside the route table (404, 500). */
function fallbackCtx(pathname: string, origin: string = ORIGIN): Ctx {
  const locale: Locale =
    LOCALES.find((candidate) => candidate !== DEFAULT_LOCALE && pathname.startsWith(`/${candidate}`)) ??
    DEFAULT_LOCALE;
  return buildCtx({ locale, page: 'home', path: pathname }, origin);
}

/** Absolute origin of this request: SITE_ORIGIN when set, else the Host header. */
function requestOrigin(req: IncomingMessage): string {
  if (process.env.SITE_ORIGIN) return process.env.SITE_ORIGIN.replace(/\/+$/, '');
  const proto = String(req.headers['x-forwarded-proto'] ?? 'http').split(',')[0].trim();
  const host = String(req.headers['x-forwarded-host'] ?? req.headers.host ?? 'localhost')
    .split(',')[0]
    .trim();
  return `${proto}://${host}`;
}

function renderPage(
  res: ServerResponse,
  ctx: Ctx,
  page: PageKey,
  rendered: Rendered,
  meta: PageMeta,
): void {
  const nonce = res.getHeader('x-nonce') as string;
  const doc = layout({ ctx, meta, nonce, body: rendered.body, page });
  res.writeHead(rendered.status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Language': LOCALE_TAG[ctx.locale],
    'Cache-Control': rendered.status === 200 ? 'no-cache' : 'no-store',
    ...rendered.headers,
  });
  res.end(doc.value);
}

function clientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  const raw =
    typeof forwarded === 'string' && forwarded.length > 0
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

function sitemap(origin: string = ORIGIN): string {
  const entries: string[] = [];
  const pages: PageKey[] = ['home', 'projects', 'studio', 'journal', 'contact'];

  const emit = (locale: Locale, page: PageKey, slug?: string): string => {
    const match: RouteMatch = { locale, page, slug, path: pathFor(locale, page, slug) };
    const alternates = alternatePaths(match);
    const links = LOCALES.map(
      (alt) =>
        `    <xhtml:link rel="alternate" hreflang="${LOCALE_TAG[alt]}" href="${origin}${alternates[alt]}" />`,
    ).join('\n');
    return `  <url>\n    <loc>${origin}${alternates[locale]}</loc>\n${links}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${alternates.fr}" />\n  </url>`;
  };

  const slugs = projectsFor(packFor(DEFAULT_LOCALE).content).map((project) => project.slug);

  for (const locale of LOCALES) {
    for (const page of pages) entries.push(emit(locale, page));
    for (const slug of slugs) entries.push(emit(locale, 'project', slug));
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
}

function metaFor(ctx: Ctx, page: PageKey, project?: { title: string; summary: string }): PageMeta {
  const { s } = ctx;
  switch (page) {
    case 'home':
      return { ...s.meta.home, head: undefined };
    case 'projects':
      return s.meta.projects;
    case 'project':
      return project ? s.meta.project(project.title, project.summary) : s.meta.projects;
    case 'studio':
      return s.meta.studio;
    case 'journal':
      return s.meta.journal;
    case 'contact':
      return s.meta.contact;
    case 'thankYou':
      return { ...s.meta.thankYou, noindex: true };
    default:
      return s.meta.notFound;
  }
}

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const nonce = randomBytes(16).toString('base64');
  res.setHeader('x-nonce', nonce);
  for (const [key, value] of Object.entries(securityHeaders(nonce))) res.setHeader(key, value);

  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
  const pathname = url.pathname.replace(/\/{2,}/g, '/');
  const origin = requestOrigin(req);

  if (pathname.startsWith('/assets/')) {
    if (await serveStatic(pathname, res)) return;
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  if (pathname === '/favicon.ico') {
    // Browsers ask for this whether or not a <link rel="icon"> is declared.
    res.writeHead(302, { Location: '/assets/favicon.svg' });
    res.end();
    return;
  }

  if (pathname === '/robots.txt') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
    return;
  }

  if (pathname === '/sitemap.xml') {
    res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
    res.end(sitemap(origin));
    return;
  }

  if (pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(
      JSON.stringify({
        ok: true,
        locales: LOCALES,
        projects: projectsFor(packFor(DEFAULT_LOCALE).content).length,
      }),
    );
    return;
  }

  const legacy = LEGACY_REDIRECTS[pathname];
  if (legacy) {
    res.writeHead(301, { Location: `${legacy}${url.search}` });
    res.end();
    return;
  }

  const match = matchRoute(pathname);

  if (!match) {
    const ctx = fallbackCtx(pathname, origin);
    renderPage(res, ctx, 'home', { status: 404, body: notFoundPage(ctx) }, {
      ...ctx.s.meta.notFound,
      noindex: true,
    });
    return;
  }

  const ctx = buildCtx(match, origin);

  if (match.page === 'home' && req.method === 'GET') {
    renderPage(res, ctx, 'home', { status: 200, body: homePage(ctx) }, metaFor(ctx, 'home'));
    return;
  }

  if (match.page === 'projects' && req.method === 'GET') {
    const filters: Filters = parseFilters(url.searchParams, TYPOLOGY_KEYS);
    const results = filterProjects(ctx.projects, filters);
    renderPage(
      res,
      ctx,
      'projects',
      { status: 200, body: projectsPage(ctx, filters, results) },
      metaFor(ctx, 'projects'),
    );
    return;
  }

  if (match.page === 'project' && req.method === 'GET') {
    const project = getProject(ctx.projects, match.slug ?? '');
    if (project) {
      renderPage(
        res,
        ctx,
        'project',
        { status: 200, body: projectPage(ctx, project) },
        metaFor(ctx, 'project', project),
      );
      return;
    }
    renderPage(res, ctx, 'project', { status: 404, body: notFoundPage(ctx) }, {
      ...ctx.s.meta.notFound,
      noindex: true,
    });
    return;
  }

  if (match.page === 'studio' && req.method === 'GET') {
    renderPage(res, ctx, 'studio', { status: 200, body: studioPage(ctx) }, metaFor(ctx, 'studio'));
    return;
  }

  if (match.page === 'journal' && req.method === 'GET') {
    renderPage(res, ctx, 'journal', { status: 200, body: journalPage(ctx) }, metaFor(ctx, 'journal'));
    return;
  }

  if (match.page === 'contact' && req.method === 'GET') {
    renderPage(
      res,
      ctx,
      'contact',
      {
        status: 200,
        body: contactPage(ctx, { values: {}, errors: {}, token: issueToken() }),
      },
      metaFor(ctx, 'contact'),
    );
    return;
  }

  if (match.page === 'thankYou' && req.method === 'GET') {
    const reference = (url.searchParams.get('ref') ?? '').slice(0, 40);
    if (!/^RND-\d{8}-[0-9A-F]{4}$/.test(reference)) {
      renderPage(res, ctx, 'thankYou', { status: 400, body: notFoundPage(ctx) }, {
        ...ctx.s.meta.notFound,
        noindex: true,
      });
      return;
    }
    renderPage(
      res,
      ctx,
      'thankYou',
      { status: 200, body: thankYouPage(ctx, reference) },
      metaFor(ctx, 'thankYou'),
    );
    return;
  }

  if (match.page === 'contact' && req.method === 'POST') {
    const { s } = ctx;
    const ip = clientIp(req);
    const limit = attemptLimiter.check(ip);
    if (!limit.allowed) {
      renderPage(
        res,
        ctx,
        'contact',
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfterSeconds) },
          body: contactPage(ctx, {
            values: {},
            errors: { form: s.form.errors.tooMany(Math.ceil(limit.retryAfterSeconds / 60)) },
            token: issueToken(),
          }),
        },
        { ...s.meta.tooMany, noindex: true },
      );
      return;
    }

    let fields: Record<string, string>;
    try {
      fields = toFieldMap(await readBody(req));
    } catch (error) {
      const message =
        (error as Error).message === 'BODY_TOO_LARGE'
          ? s.form.errors.bodyTooLarge
          : s.form.errors.badBody;
      renderPage(
        res,
        ctx,
        'contact',
        { status: 400, body: contactPage(ctx, { values: {}, errors: { form: message }, token: issueToken() }) },
        { ...s.meta.notSent, noindex: true },
      );
      return;
    }

    // Honeypot: pretend success, store nothing.
    if ((fields.website ?? '').trim() !== '') {
      res.writeHead(303, { Location: `${ctx.links.thankYou}?ref=${makeFakeReference()}` });
      res.end();
      return;
    }

    if (!verifyToken(fields.token)) {
      renderPage(
        res,
        ctx,
        'contact',
        {
          status: 400,
          body: contactPage(ctx, {
            values: safeEcho(fields),
            errors: { form: s.form.errors.expired },
            token: issueToken(),
          }),
        },
        { ...s.meta.expired, noindex: true },
      );
      return;
    }

    const result = validateEnquiry(fields, s.form.errors);
    if (!result.ok || !result.data) {
      renderPage(
        res,
        ctx,
        'contact',
        {
          status: 400,
          body: contactPage(ctx, {
            values: safeEcho(fields),
            errors: result.errors,
            token: issueToken(),
          }),
        },
        { ...s.meta.invalid, noindex: true },
      );
      return;
    }

    const submitLimit = submitLimiter.check(ip);
    if (!submitLimit.allowed) {
      renderPage(
        res,
        ctx,
        'contact',
        {
          status: 429,
          headers: { 'Retry-After': String(submitLimit.retryAfterSeconds) },
          body: contactPage(ctx, {
            values: safeEcho(fields),
            errors: { form: s.form.errors.rateLimited(Math.ceil(submitLimit.retryAfterSeconds / 60)) },
            token: issueToken(),
          }),
        },
        { ...s.meta.notSent, noindex: true },
      );
      return;
    }

    const stored = await saveEnquiry(result.data, {
      userAgent: String(req.headers['user-agent'] ?? ''),
      ipHash: hashIp(ip),
      locale: ctx.locale,
    });
    console.log(`[enquiry] ${stored.reference} received (${ctx.locale}, ${result.data.projectType})`);

    res.writeHead(303, {
      Location: `${ctx.links.thankYou}?ref=${encodeURIComponent(stored.reference)}`,
      'Cache-Control': 'no-store',
    });
    res.end();
    return;
  }

  renderPage(res, ctx, 'home', { status: 404, body: notFoundPage(ctx) }, {
    ...ctx.s.meta.notFound,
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
        const ctx = fallbackCtx(req.url ?? '/', requestOrigin(req));
        const nonce = res.getHeader('x-nonce') as string;
        const doc = layout({
          ctx,
          meta: { ...ctx.s.meta.serverError, noindex: true },
          nonce,
          body: serverErrorPage(ctx),
          page: 'home',
        });
        res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(doc.value);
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
    console.log(`Atmarati Architects running at http://${HOST}:${PORT} (fr at /, en at /en, es at /es, it at /it)`);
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
