/**
 * Form-integrity tokens (HMAC-signed timestamps).
 *
 * The site has no sessions or accounts, so there is nothing to steal with
 * CSRF; this token instead proves that the form was served by us recently,
 * which blocks naive scripted submissions and replay of stale pages.
 */

import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const SECRET = process.env.FORM_SECRET ?? randomBytes(32).toString('hex');
export const TOKEN_MAX_AGE_MS = 2 * 60 * 60 * 1000;

function sign(payload: string): string {
  return createHmac('sha256', SECRET).update(payload).digest('base64url');
}

export function issueToken(now: number = Date.now()): string {
  const payload = now.toString(36);
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(
  token: unknown,
  options: { maxAgeMs?: number; now?: number } = {},
): boolean {
  if (typeof token !== 'string' || token.length > 200) return false;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return false;

  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;

  const issued = Number.parseInt(payload, 36);
  if (!Number.isFinite(issued)) return false;

  const now = options.now ?? Date.now();
  const maxAge = options.maxAgeMs ?? TOKEN_MAX_AGE_MS;
  if (issued > now + 60_000) return false; // clock skew / future token
  return now - issued <= maxAge;
}
