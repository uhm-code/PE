/**
 * Verifies the Vercel serverless adapter (api/index.ts) the same way Vercel
 * invokes it: one Node handler, original URL, optional rewritten query.path.
 */

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer, type IncomingMessage, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { access } from 'node:fs/promises';
import { join } from 'node:path';

const handler = (await import('../api/index.ts')).default;

type Vercelish = IncomingMessage & { query?: Record<string, string | string[]> };

let server: Server;
let base: string;

before(async () => {
  server = createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const request = req as Vercelish;

    // Emulate a Vercel rewrite: the function is invoked at /api/index and the
    // original segments arrive in req.query.path.
    const params = new URLSearchParams(url.search);
    const injected = params.get('__path');
    if (injected) {
      params.delete('__path');
      request.query = { path: injected.split('/').filter(Boolean) };
      const search = params.toString();
      request.url = `/api/index${search ? `?${search}` : ''}`;
    } else {
      request.query = Object.fromEntries(params);
    }
    void handler(request, res);
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

after(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

test('the handler serves the app with an original URL', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-security-policy') ?? '', /nonce-/);
  assert.match(await res.text(), /Atelier Ronde/);
});

test('the handler rebuilds the path from a rewritten request', async () => {
  const res = await fetch(`${base}/api/index?__path=projects/casa-curva`);
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.match(body, /Casa Curva/);
  assert.match(body, /Generated plan drawing/);
});

test('query strings survive the rewrite', async () => {
  const res = await fetch(`${base}/api/index?__path=projects&q=timber`);
  const body = await res.text();
  assert.match(body, /Showing <strong>1<\/strong> of 8 projects/);
});

test('rewritten unknown paths still render the 404 page', async () => {
  const res = await fetch(`${base}/api/index?__path=nope`);
  assert.equal(res.status, 404);
  assert.match(await res.text(), /This page has no floor plan/);
});

test('assets are served from public/assets by the same handler', async () => {
  for (const file of ['styles.css', 'app.js', 'favicon.svg', 'og.svg']) {
    const res = await fetch(`${base}/assets/${file}`);
    assert.equal(res.status, 200, `${file} should be served`);
  }
});

test('the asset directory is where Vercel expects it', async () => {
  for (const file of ['styles.css', 'app.js', 'favicon.svg', 'og.svg']) {
    await access(join(process.cwd(), 'public', 'assets', file));
  }
});

test('a pre-parsed request body is accepted (serverless form POST)', async () => {
  const contact = await (await fetch(`${base}/contact`)).text();
  const token = /name="token" value="([^"]+)"/.exec(contact)?.[1];
  assert.ok(token);

  const res = await fetch(`${base}/contact`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      token,
      name: 'Serverless Tester',
      email: 'serverless@example.com',
      projectType: 'Renovation',
      message: 'Checking that the Vercel adapter reads a form post correctly.',
      consent: 'on',
    }),
    redirect: 'manual',
  });
  assert.equal(res.status, 303);
  assert.match(res.headers.get('location') ?? '', /^\/contact\/thank-you\?ref=RND-/);
});
