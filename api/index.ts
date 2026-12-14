/**
 * Vercel serverless entry point.
 *
 * vercel.json rewrites every non-asset request here, so this file only has to
 * normalise the URL back to what the app expects and delegate to the same
 * request handler the local server uses. One code path, two runtimes.
 */

import type { IncomingMessage, ServerResponse } from 'node:http';
import { handle } from '../src/server.ts';

type VercelRequest = IncomingMessage & {
  query?: Record<string, string | string[]>;
  body?: unknown;
};

/**
 * Vercel may deliver the rewritten path (`/api/index`) instead of the original
 * one. When that happens the original segments arrive in `req.query.path`.
 */
function originalPath(req: VercelRequest): string {
  const raw = req.url ?? '/';
  const parsed = new URL(raw, 'http://localhost');
  if (!parsed.pathname.startsWith('/api/')) return raw;

  const captured = req.query?.path;
  const segments = Array.isArray(captured) ? captured : captured ? [captured] : [];
  if (segments.length === 0) return raw;
  return `/${segments.join('/')}${parsed.search}`;
}

export default async function handler(
  req: VercelRequest,
  res: ServerResponse,
): Promise<void> {
  const target = originalPath(req);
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
