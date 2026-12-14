/**
 * Vercel adapter.
 *
 * Vercel can hand a function the request in three different shapes:
 *   1. the original URL                    → /agence?x=1
 *   2. a rewritten URL with captured parts → /api/[...path] + req.query.path = ['agence']
 *   3. a rewritten URL with our own marker → /api/index + req.query.__p = '/agence'
 *
 * Shape 3 is what vercel.json asks for, so routing never depends on how the
 * platform treats catch-all filenames. Shapes 1 and 2 are still handled, so the
 * function behaves the same if the rewrite is ever removed.
 */

import type { IncomingMessage, ServerResponse } from 'node:http';
import { handle } from './server.ts';

export type VercelRequest = IncomingMessage & {
  query?: Record<string, string | string[]>;
  body?: unknown;
};

const INTERNAL_KEYS = new Set(['path', '__p']);

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Original request URL, whichever shape Vercel used. */
export function originalUrl(req: VercelRequest): string {
  const raw = req.url ?? '/';
  const parsed = new URL(raw, 'http://localhost');
  const query = req.query ?? {};

  // Shape 3: our own rewrite marker, e.g. /api/index?__p=/agence&q=terre
  const marked = first(query.__p) ?? parsed.searchParams.get('__p') ?? undefined;
  if (marked) {
    const path = marked.startsWith('/') ? marked : `/${marked}`;
    const params = new URLSearchParams(parsed.search);
    params.delete('__p');
    for (const [key, value] of Object.entries(query)) {
      if (INTERNAL_KEYS.has(key) || params.has(key)) continue;
      if (Array.isArray(value)) value.forEach((item) => params.append(key, item));
      else if (value !== undefined) params.append(key, String(value));
    }
    const search = params.toString();
    return search ? `${path}?${search}` : path;
  }

  // Shape 1: the original URL came through untouched.
  if (!parsed.pathname.startsWith('/api')) return raw;

  // Shape 2: filesystem routing with captured segments.
  const captured = query.path;
  const segments = Array.isArray(captured) ? captured : captured ? [captured] : [];
  const pathname = segments.length ? `/${segments.join('/')}` : '/';

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (INTERNAL_KEYS.has(key)) continue;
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

  // Diagnostics: the response says which path the app actually resolved.
  if (!res.headersSent) {
    res.setHeader('X-Ronde-Path', target.slice(0, 200));
  }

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
