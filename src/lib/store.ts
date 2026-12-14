/**
 * Enquiry storage.
 *
 * This build has no PostgreSQL server available, so enquiries are appended to
 * a newline-delimited JSON file. The interface mirrors the table defined in
 * db/schema.sql so the swap to `pg` is a single module change; see README.
 */

import { appendFile, mkdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { randomBytes } from 'node:crypto';
import type { EnquiryInput } from './validation.ts';

export interface StoredEnquiry extends EnquiryInput {
  reference: string;
  receivedAt: string;
  userAgent: string;
  ipHash: string;
  /** Locale the enquiry was written in. */
  locale: string;
}

/** Serverless filesystems are read-only except for the OS temp directory. */
const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

const DATA_DIR =
  process.env.DATA_DIR ??
  (IS_SERVERLESS ? join(tmpdir(), 'atmarati-architects') : join(process.cwd(), 'data'));
export const ENQUIRY_FILE = join(DATA_DIR, 'enquiries.jsonl');

export function makeReference(now: Date = new Date()): string {
  const stamp = [
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, '0'),
    String(now.getUTCDate()).padStart(2, '0'),
  ].join('');
  return `RND-${stamp}-${randomBytes(2).toString('hex').toUpperCase()}`;
}

export async function saveEnquiry(
  input: EnquiryInput,
  meta: { userAgent: string; ipHash: string; locale?: string; now?: Date },
): Promise<StoredEnquiry> {
  const record: StoredEnquiry = {
    ...input,
    reference: makeReference(meta.now ?? new Date()),
    receivedAt: (meta.now ?? new Date()).toISOString(),
    userAgent: meta.userAgent.slice(0, 300),
    ipHash: meta.ipHash,
    locale: meta.locale ?? 'fr',
  };

  // Always emit the full record on stdout: on serverless hosts this is the
  // only durable copy, and it is what the platform's log drain captures.
  console.log(`[enquiry-json] ${JSON.stringify(record)}`);

  try {
    await mkdir(dirname(ENQUIRY_FILE), { recursive: true });
    await appendFile(ENQUIRY_FILE, `${JSON.stringify(record)}\n`, 'utf8');
  } catch (error) {
    console.error('[enquiry] could not persist to disk; record only in logs', error);
  }
  return record;
}

export async function listEnquiries(): Promise<StoredEnquiry[]> {
  try {
    const text = await readFile(ENQUIRY_FILE, 'utf8');
    return text
      .split('\n')
      .filter((line) => line.trim() !== '')
      .map((line) => JSON.parse(line) as StoredEnquiry);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
}

/** Fixed-window limiter, in memory. Resets on restart, which is fine for one node. */
export class RateLimiter {
  private readonly hits = new Map<string, number[]>();
  private readonly limit: number;
  private readonly windowMs: number;

  constructor(limit: number, windowMs: number) {
    this.limit = limit;
    this.windowMs = windowMs;
  }

  check(key: string, now: number = Date.now()): { allowed: boolean; retryAfterSeconds: number } {
    const cutoff = now - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((t) => t > cutoff);
    if (recent.length >= this.limit) {
      const oldest = recent[0]!;
      this.hits.set(key, recent);
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000)),
      };
    }
    recent.push(now);
    this.hits.set(key, recent);
    if (this.hits.size > 5000) this.prune(cutoff);
    return { allowed: true, retryAfterSeconds: 0 };
  }

  private prune(cutoff: number): void {
    for (const [key, times] of this.hits) {
      if (times.every((t) => t <= cutoff)) this.hits.delete(key);
    }
  }
}
