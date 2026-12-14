/**
 * Vercel entry point for the root path (reached through the rewrite in
 * vercel.json). All other paths are handled by api/[...path].ts.
 */

export { default } from '../src/vercel.ts';
