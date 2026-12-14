import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';

const scratch = await mkdtemp(join(tmpdir(), 'ronde-http-'));
process.env.DATA_DIR = scratch;
process.env.FORM_SECRET = 'test-secret';

const { createApp } = await import('../src/server.ts');
const { listEnquiries } = await import('../src/lib/store.ts');

let server: Server;
let base: string;

before(async () => {
  server = createApp();
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  base = `http://127.0.0.1:${port}`;
});

after(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

function form(fields: Record<string, string>): URLSearchParams {
  return new URLSearchParams(fields);
}

async function tokenFromContactPage(): Promise<string> {
  const res = await fetch(`${base}/contact`);
  const body = await res.text();
  const match = /name="token" value="([^"]+)"/.exec(body);
  assert.ok(match, 'contact page should embed a token');
  return match[1]!;
}

const validEnquiry = {
  name: 'Ada Rund',
  email: 'ada@example.com',
  projectType: 'New house',
  message: 'We have a sloping garden with an old pear tree and want a studio.',
  consent: 'on',
};

test('home page renders with security headers', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type') ?? '', /text\/html/);
  assert.match(res.headers.get('content-security-policy') ?? '', /script-src 'self' 'nonce-/);
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  const body = await res.text();
  assert.match(body, /Atelier Ronde/);
  assert.match(body, /<h1 class="hero-title">/);
  assert.match(body, /class="plan"/);
});

test('every top-level page responds 200', async () => {
  for (const path of ['/', '/projects', '/studio', '/journal', '/contact']) {
    const res = await fetch(`${base}${path}`);
    assert.equal(res.status, 200, `${path} should be 200`);
  }
});

test('project index filters and searches server-side', async () => {
  const all = await (await fetch(`${base}/projects`)).text();
  assert.match(all, /Showing <strong>8<\/strong> of 8 projects/);

  const timber = await (await fetch(`${base}/projects?q=timber`)).text();
  assert.match(timber, /Showing <strong>1<\/strong> of 8 projects/);

  const cultural = await (await fetch(`${base}/projects?type=Cultural`)).text();
  assert.match(cultural, /Showing <strong>2<\/strong> of 8 projects/);

  const none = await (await fetch(`${base}/projects?q=zzzz`)).text();
  assert.match(none, /No projects match/);
  assert.match(none, /Clear filters/);
});

test('a project page renders its plan and neighbours', async () => {
  const res = await fetch(`${base}/projects/casa-curva`);
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.match(body, /Casa Curva/);
  assert.match(body, /Generated plan drawing/);
  assert.match(body, /aria-label="Breadcrumb"/);
});

test('unknown routes and projects return the 404 page', async () => {
  for (const path of ['/nope', '/projects/not-a-project', '/projects/../src/server.ts']) {
    const res = await fetch(`${base}${path}`);
    assert.equal(res.status, 404, `${path} should be 404`);
  }
  const body = await (await fetch(`${base}/nope`)).text();
  assert.match(body, /This page has no floor plan/);
});

test('static assets are served with caching headers', async () => {
  const res = await fetch(`${base}/assets/styles.css`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type') ?? '', /text\/css/);
  assert.match(res.headers.get('cache-control') ?? '', /max-age/);

  const missing = await fetch(`${base}/assets/nothing.css`);
  assert.equal(missing.status, 404);
});

test('path traversal cannot escape the public directory', async () => {
  const res = await fetch(`${base}/assets/..%2Fsrc%2Fserver.ts`);
  assert.equal(res.status, 404);
  const body = await res.text();
  assert.ok(!body.includes('createApp'));
});

test('contact form page embeds a token and a honeypot', async () => {
  const body = await (await fetch(`${base}/contact`)).text();
  assert.match(body, /name="token" value="[^"]+"/);
  assert.match(body, /name="website"/);
  assert.match(body, /aria-label="Filter projects"|Tell us about the site/);
});

test('a valid enquiry is stored and redirected', async () => {
  const token = await tokenFromContactPage();
  const res = await fetch(`${base}/contact`, {
    method: 'POST',
    body: form({ ...validEnquiry, token }),
    redirect: 'manual',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
  });
  assert.equal(res.status, 303);
  const location = res.headers.get('location') ?? '';
  assert.match(location, /^\/contact\/thank-you\?ref=RND-\d{8}-[0-9A-F]{4}$/);

  const thankYou = await fetch(`${base}${location}`);
  assert.equal(thankYou.status, 200);
  assert.match(await thankYou.text(), /Thank you — your enquiry is with us/);

  const stored = await listEnquiries();
  assert.equal(stored.length, 1);
  assert.equal(stored[0]!.email, 'ada@example.com');
  assert.match(stored[0]!.ipHash, /^[0-9a-f]{32}$/);
});

test('an invalid enquiry re-renders with errors and keeps the input', async () => {
  const token = await tokenFromContactPage();
  const res = await fetch(`${base}/contact`, {
    method: 'POST',
    body: form({ token, name: 'A', email: 'nope', projectType: '', message: 'short' }),
    redirect: 'manual',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
  });
  assert.equal(res.status, 400);
  const body = await res.text();
  assert.match(body, /Please check 5 fields/);
  assert.match(body, /aria-invalid="true"/);
  assert.match(body, /value="A"/);
  assert.equal((await listEnquiries()).length, 1, 'nothing should be stored');
});

test('a forged or missing token is rejected', async () => {
  const res = await fetch(`${base}/contact`, {
    method: 'POST',
    body: form({ ...validEnquiry, token: 'aaaa.bbbb' }),
    redirect: 'manual',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
  });
  assert.equal(res.status, 400);
  assert.match(await res.text(), /This form has expired/);
});

test('the honeypot fakes success without storing anything', async () => {
  const token = await tokenFromContactPage();
  const res = await fetch(`${base}/contact`, {
    method: 'POST',
    body: form({ ...validEnquiry, token, website: 'http://spam.example' }),
    redirect: 'manual',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
  });
  assert.equal(res.status, 303);
  assert.equal((await listEnquiries()).length, 1);
});

test('a malformed thank-you reference is a 400', async () => {
  const res = await fetch(`${base}/contact/thank-you?ref=garbage`);
  assert.equal(res.status, 400);
});

test('robots, sitemap and health endpoints work', async () => {
  const robots = await fetch(`${base}/robots.txt`);
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Sitemap:/);

  const sitemap = await fetch(`${base}/sitemap.xml`);
  assert.equal(sitemap.status, 200);
  assert.match(await sitemap.text(), /\/projects\/casa-curva/);

  const health = await fetch(`${base}/healthz`);
  assert.deepEqual(await health.json(), { ok: true, projects: 8 });
});
