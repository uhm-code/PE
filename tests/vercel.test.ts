/**
 * The Vercel adapter: same handler, both URL shapes Vercel may deliver.
 */

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer, type IncomingMessage, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';

const handler = (await import('../src/vercel.ts')).default;

type Vercelish = IncomingMessage & { query?: Record<string, string | string[]> };

const servers: Server[] = [];
let plain: string;
let rewritten: string;
let marked: string;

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

  // Shape 3: vercel.json rewrites every path to /api/index?__p=/original
  marked = await listen(
    createServer((req, res) => {
      const url = new URL(req.url ?? '/', 'http://localhost');
      const params = new URLSearchParams(url.search);
      const request = req as Vercelish;
      request.query = { __p: url.pathname, ...Object.fromEntries(params) };
      request.url = '/api/index';
      void handler(request, res);
    }),
  );
});

after(async () => {
  await Promise.all(servers.map((s) => new Promise<void>((r) => s.close(() => r()))));
});

test('the adapter serves French at the root with an original URL', async () => {
  const res = await fetch(`${plain}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-security-policy') ?? '', /nonce-/);
  assert.match(await res.text(), /s’incurvent/);
});

test('the adapter rebuilds a nested localised path from req.query.path', async () => {
  const res = await fetch(`${rewritten}/es/proyectos/casa-curva`);
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.match(body, /Casa Curva/);
  assert.match(body, /<html lang="es"/);
});

test('query strings survive the rewrite', async () => {
  const res = await fetch(`${rewritten}/en/projects?q=timber`);
  assert.match(await res.text(), /Showing <strong>2<\/strong> of 8 projects/);
});

test('rewritten unknown paths still render the localised 404', async () => {
  const res = await fetch(`${rewritten}/en/nope`);
  assert.equal(res.status, 404);
  assert.match(await res.text(), /This page has no floor plan/);
});

test('the rewrite marker carries single-segment pages', async () => {
  for (const [path, needle] of [
    ['/agence', 'Pierre Elouard'],
    ['/journal', 'Journal'],
    ['/contact', 'Parlez-nous du terrain'],
  ] as const) {
    const res = await fetch(`${marked}${path}`);
    assert.equal(res.status, 200, `${path} should be 200 through the rewrite marker`);
    assert.match(await res.text(), new RegExp(needle));
  }
});

test('the rewrite marker keeps query strings', async () => {
  const res = await fetch(`${marked}/projets?q=terre`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Affichage de <strong>3<\/strong> sur 8 projets/);
});

test('the rewrite marker serves the other locales', async () => {
  const spanish = await fetch(`${marked}/es/estudio`);
  assert.equal(spanish.status, 200);
  assert.match(await spanish.text(), /Arquitecto y constructor autodidacta/);
});

test('the resolved path is reported in a response header', async () => {
  const res = await fetch(`${marked}/agence`);
  assert.equal(res.headers.get('x-ronde-path'), '/agence');
});

test('an original URL passed straight through is left untouched', async () => {
  const res = await fetch(`${plain}/projets?type=cultural`);
  assert.match(await res.text(), /Affichage de <strong>2<\/strong> sur 8 projets/);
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
      projectType: 'renovation',
      message: 'Vérification que l’adaptateur lit correctement un formulaire.',
      consent: 'on',
    }),
    redirect: 'manual',
  });
  assert.equal(res.status, 303);
  assert.match(res.headers.get('location') ?? '', /^\/contact\/merci\?ref=RND-/);
});
