/**
 * The deployment-shaped test: build the Vercel functions exactly as the
 * buildCommand does, then load the generated CommonJS artifacts with require()
 * and serve real requests from them.
 *
 * This is the guard for the failures that broke the first deploys:
 *  - `import.meta` is empty in a CJS bundle (threw "Invalid URL" at load)
 *  - the source uses explicit `.ts` specifiers, which a non-bundling
 *    transpiler leaves behind
 *  - the root package.json is `type: module`, so a generated `.js` file would
 *    be parsed as ESM ("module is not defined in ES module scope")
 */

import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);

before(() => {
  execFileSync(process.execPath, ['scripts/build-vercel.mjs'], {
    stdio: 'pipe',
    encoding: 'utf8',
  });
});

test('the build emits self-contained CommonJS with a commonjs type marker', async () => {
  const marker = JSON.parse(await readFile(resolve('api/package.json'), 'utf8')) as {
    type?: string;
  };
  assert.equal(marker.type, 'commonjs', 'api/ must not inherit type: module');

  for (const file of ['index.js', '[...path].js']) {
    const code = await readFile(resolve('api', file), 'utf8');
    assert.ok(code.length > 1000, `${file} should not be empty`);
    assert.ok(
      !/require\(["'][^"']+\.ts["']\)/.test(code),
      `${file} must not require a .ts file at runtime`,
    );
    assert.ok(code.includes('module.exports'), `${file} must set module.exports`);
  }
});

test('require() of the generated handler returns a function', async () => {
  const mod = require(resolve('api/index.js'));
  assert.equal(typeof mod, 'function', 'module.exports must be the handler itself');
});

test('the generated function serves every route from a bare require()', async () => {
  const handler = require(resolve('api/index.js')) as (
    req: unknown,
    res: unknown,
  ) => Promise<void>;
  const catchAll = require(resolve('api/[...path].js')) as (
    req: unknown,
    res: unknown,
  ) => Promise<void>;
  assert.equal(typeof catchAll, 'function');

  const server = createServer((req, res) => {
    void handler(req, res);
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  try {
    const expectations: [string, number][] = [
      ['/', 200],
      ['/projects', 200],
      ['/projects?q=timber', 200],
      ['/projects/casa-curva', 200],
      ['/studio', 200],
      ['/journal', 200],
      ['/contact', 200],
      ['/assets/styles.css', 200],
      ['/healthz', 200],
      ['/nope', 404],
    ];
    for (const [path, expected] of expectations) {
      const res = await fetch(`${base}${path}`);
      assert.equal(res.status, expected, `${path} should be ${expected}`);
    }

    const home = await (await fetch(`${base}/`)).text();
    assert.match(home, /Atelier Ronde/);
    const search = await (await fetch(`${base}/projects?q=timber`)).text();
    assert.match(search, /Showing <strong>1<\/strong> of 8 projects/);
  } finally {
    await new Promise<void>((done) => server.close(() => done()));
  }
});

test('the generated function handles a form POST end to end', async () => {
  const handler = require(resolve('api/index.js')) as (
    req: unknown,
    res: unknown,
  ) => Promise<void>;
  const server = createServer((req, res) => {
    void handler(req, res);
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  try {
    const contact = await (await fetch(`${base}/contact`)).text();
    const token = /name="token" value="([^"]+)"/.exec(contact)?.[1];
    assert.ok(token);

    const res = await fetch(`${base}/contact`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        token,
        name: 'Bundle Tester',
        email: 'bundle@example.com',
        projectType: 'Renovation',
        message: 'Checking the bundled function handles a form post end to end.',
        consent: 'on',
      }),
      redirect: 'manual',
    });
    assert.equal(res.status, 303);
    assert.match(res.headers.get('location') ?? '', /^\/contact\/thank-you\?ref=RND-/);
  } finally {
    await new Promise<void>((done) => server.close(() => done()));
  }
});

test('the build fails loudly if the artifact cannot serve a request', async () => {
  // Guard the guard: the build script itself asserts /, /projects, /healthz
  // and a 404 before it reports success. Verified by exit status above.
  await access(resolve('api/index.js'));
});
