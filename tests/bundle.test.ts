/**
 * Regression guard for the failure that broke the first Vercel deploy.
 *
 * Vercel compiles functions to CommonJS, where `import.meta.url` is empty.
 * A module-scope `new URL('..', import.meta.url)` therefore throws "Invalid
 * URL" while the module loads, which the platform reports as
 * FUNCTION_INVOCATION_FAILED. This test bundles exactly like Vercel does and
 * then serves real requests from the bundle.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { build } from 'esbuild';

const require = createRequire(import.meta.url);

test('the function loads and serves after CommonJS bundling', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ronde-bundle-'));
  const outfile = join(dir, 'bundle.cjs');

  const result = await build({
    entryPoints: ['api/index.ts'],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    target: 'node22',
    outfile,
    logLevel: 'silent',
  });

  const importMetaWarnings = result.warnings.filter((w) => w.id === 'empty-import-meta');
  assert.deepEqual(
    importMetaWarnings.map((w) => w.text),
    [],
    'no code may read import.meta in a CommonJS bundle',
  );

  const mod = require(outfile) as { default?: unknown };
  const handler = (mod.default ?? mod) as (req: unknown, res: unknown) => Promise<void>;
  assert.equal(typeof handler, 'function', 'the bundle must export a request handler');

  const server = createServer((req, res) => {
    void handler(req, res);
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  try {
    const home = await fetch(`${base}/`);
    assert.equal(home.status, 200, 'home page must render from the bundle');
    assert.match(await home.text(), /Atelier Ronde/);

    const project = await fetch(`${base}/projects/casa-curva`);
    assert.equal(project.status, 200);
    assert.match(await project.text(), /Casa Curva/);

    const asset = await fetch(`${base}/assets/styles.css`);
    assert.equal(asset.status, 200, 'assets must be locatable from the bundle');

    const missing = await fetch(`${base}/nope`);
    assert.equal(missing.status, 404);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
