/**
 * Verifies the Vercel adapters the way Vercel invokes them:
 *  - api/index.js      for "/" (reached through the rewrite in vercel.json)
 *  - api/[...path].js  for every other path (filesystem routing)
 *
 * The adapters live in src/vercel.ts; the built artifacts are exercised in
 * tests/bundle.test.ts.
 */

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer, type IncomingMessage, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';

const handler = (await import('../src/vercel.ts')).default;

type Vercelish = IncomingMessage & { query?: Record<string, string | string[]> };

const servers: Server[] = [];
let plain: string; // Vercel hands the original URL to the function
let rewritten: string; // Vercel hands /api/[...path] plus req.query.path

async function listen(server: Server): Promise<string> {
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  servers.push(server);
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

before(async () => {
  plain = await listen(
    createServer((req, res) => {
      void handler(req as Vercelish, res);
    }),
  );

  rewritten = await listen(
    createServer((req, res) => {
      const url = new URL(req.url ?? '/', 'http://localhost');
      const params = new URLSearchParams(url.search);

      const request = req as Vercelish;
      request.query = {
        path: url.pathname.split('/').filter(Boolean),
        ...Object.fromEntries(params),
      };
      request.url = '/api/[...path]';
      void handler(request, res);
    }),
  );
});

after(async () => {
  await Promise.all(servers.map((s) => new Promise<void>((r) => s.close(() => r()))));
});

test('the adapter serves the home page with an original URL', async () => {
  const res = await fetch(`${plain}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-security-policy') ?? '', /nonce-/);
  assert.match(await res.text(), /Atelier Ronde/);
});

test('the adapter survives a rewritten /api/index URL', async () => {
  const res = await fetch(`${rewritten}/`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /<h1 class="hero-title">/);
});

test('the adapter rebuilds a nested path from req.query.path', async () => {
  const res = await fetch(`${rewritten}/projects/casa-curva`);
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.match(body, /Casa Curva/);
  assert.match(body, /Generated plan drawing/);
});

test('query strings survive the rewrite', async () => {
  const res = await fetch(`${rewritten}/projects?q=timber`);
  const body = await res.text();
  assert.match(body, /Showing <strong>1<\/strong> of 8 projects/);
});

test('rewritten unknown paths still render the app 404 page', async () => {
  const res = await fetch(`${rewritten}/nope`);
  assert.equal(res.status, 404);
  assert.match(await res.text(), /This page has no floor plan/);
});

test('an original URL passed straight through is left untouched', async () => {
  const res = await fetch(`${plain}/projects?type=Cultural`);
  const body = await res.text();
  assert.match(body, /Showing <strong>2<\/strong> of 8 projects/);
});

test('assets are served from public/assets by the same handler', async () => {
  for (const file of ['styles.css', 'app.js', 'favicon.svg', 'og.svg']) {
    const res = await fetch(`${plain}/assets/${file}`);
    assert.equal(res.status, 200, `${file} should be served`);
  }
});

test('a pre-parsed request body is accepted (serverless form POST)', async () => {
  const contact = await (await fetch(`${plain}/contact`)).text();
  const token = /name="token" value="([^"]+)"/.exec(contact)?.[1];
  assert.ok(token);

  const res = await fetch(`${plain}/contact`, {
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
