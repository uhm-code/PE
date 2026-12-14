/**
 * The deployment-shaped test: build the Vercel functions exactly as the
 * buildCommand does, then load the generated CommonJS artifacts with require()
 * and serve real requests from them, in all three languages.
 */

import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { readFile } from 'node:fs/promises';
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

test('require() of the generated handler returns a function', () => {
  assert.equal(typeof require(resolve('api/index.js')), 'function');
});

test('the generated function serves every route in every language', async () => {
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
    const expectations: [string, number][] = [
      ['/', 200],
      ['/projets', 200],
      ['/projets?q=pis%C3%A9', 200],
      ['/projets/casa-curva', 200],
      ['/agence', 200],
      ['/journal', 200],
      ['/contact', 200],
      ['/en', 200],
      ['/en/projects', 200],
      ['/en/studio', 200],
      ['/es', 200],
      ['/es/proyectos', 200],
      ['/es/contacto', 200],
      ['/assets/styles.css', 200],
      ['/healthz', 200],
      ['/nope', 404],
      ['/es/nada', 404],
    ];
    for (const [path, expected] of expectations) {
      const res = await fetch(`${base}${path}`);
      assert.equal(res.status, expected, `${path} should be ${expected}`);
    }

    assert.match(await (await fetch(`${base}/`)).text(), /s’incurvent/);
    assert.match(await (await fetch(`${base}/en`)).text(), /See the work/);
    assert.match(await (await fetch(`${base}/es`)).text(), /Ver la obra/);
  } finally {
    await new Promise<void>((done) => server.close(() => done()));
  }
});

test('the generated function handles a form POST in Spanish', async () => {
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
    const contact = await (await fetch(`${base}/es/contacto`)).text();
    const token = /name="token" value="([^"]+)"/.exec(contact)?.[1];
    assert.ok(token);

    const res = await fetch(`${base}/es/contacto`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        token,
        name: 'Prueba del paquete',
        email: 'paquete@example.com',
        projectType: 'renovation',
        message: 'Comprobando que la función empaquetada procesa un formulario completo.',
        consent: 'on',
      }),
      redirect: 'manual',
    });
    assert.equal(res.status, 303);
    assert.match(res.headers.get('location') ?? '', /^\/es\/contacto\/gracias\?ref=RND-/);
  } finally {
    await new Promise<void>((done) => server.close(() => done()));
  }
});
