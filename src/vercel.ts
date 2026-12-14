/**
 * Vercel adapter.
 *
 * Vercel invokes this from `api/index.ts` (root path, via rewrite) and from
 * `api/[...path].ts` (every other path, filesystem routing). Both entry points
 * normalise the URL back to what the app expects and delegate to the same
 * request handler the local server uses — one code path, two runtimes.
 */

import type { IncomingMessage, ServerResponse } from 'node:http';
import { handle } from './server.ts';

export type VercelRequest = IncomingMessage & {
  query?: Record<string, string | string[]>;
  body?: unknown;
};

/**
 * Rebuild the original request URL. Vercel may hand the function the
 * destination path (`/api/index`, `/api/[...path]`) plus the captured segments
 * in `req.query.path`; when it hands the original URL through instead, this is
 * a no-op.
 */
export function originalUrl(req: VercelRequest): string {
  const raw = req.url ?? '/';
  const parsed = new URL(raw, 'http://localhost');
  if (!parsed.pathname.startsWith('/api')) return raw;

  const query = req.query ?? {};
  const captured = query.path;
  const segments = Array.isArray(captured) ? captured : captured ? [captured] : [];
  const pathname = segments.length ? `/${segments.join('/')}` : '/';

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (key === 'path') continue;
    if (Array.isArray(value)) value.forEach((item) => params.append(key, item));
    else if (value !== undefined) params.append(key, String(value));
  }
  const search = params.toString() || parsed.search.replace(/^\?/, '');
  return search ? `${pathname}?${search}` : pathname;
}

export default async function vercelHandler(
  req: VercelRequest,
  res: ServerResponse,
): Promise<void> {
  const target = originalUrl(req);
  if (target !== req.url) req.url = target;

  try {
    await handle(req, res);
  } catch (error) {
    console.error('[vercel-handler] unhandled', error);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('Internal server error');
  }
}
