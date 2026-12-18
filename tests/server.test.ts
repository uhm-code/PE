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
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

after(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

const form = (fields: Record<string, string>) => new URLSearchParams(fields);

async function tokenFrom(path: string): Promise<string> {
  const body = await (await fetch(`${base}${path}`)).text();
  const match = /name="token" value="([^"]+)"/.exec(body);
  assert.ok(match, `${path} should embed a token`);
  return match[1]!;
}

test('French is served at the root with security headers', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type') ?? '', /text\/html/);
  assert.match(res.headers.get('content-security-policy') ?? '', /script-src 'self' 'nonce-/);
  assert.equal(res.headers.get('content-language'), 'fr');
  const body = await res.text();
  assert.match(body, /<html lang="fr"/);
  assert.match(body, /s’incurvent/);
  assert.match(body, /Voir les projets/);
});

test('English and Spanish are served under their prefixes', async () => {
  const english = await (await fetch(`${base}/en`)).text();
  assert.match(english, /<html lang="en"/);
  assert.match(english, /curve/);
  assert.match(english, /See the work/);

  const spanish = await (await fetch(`${base}/es`)).text();
  assert.match(spanish, /<html lang="es"/);
  assert.match(spanish, /Ver la obra/);
});

test('every localised page responds 200', async () => {
  const paths = [
    '/', '/projets', '/agence', '/journal', '/contact',
    '/en', '/en/projects', '/en/studio', '/en/journal', '/en/contact',
    '/es', '/es/proyectos', '/es/estudio', '/es/diario', '/es/contacto',
  ];
  for (const path of paths) {
    const res = await fetch(`${base}${path}`);
    assert.equal(res.status, 200, `${path} should be 200`);
  }
});

test('hreflang alternates and canonical point at the right locale', async () => {
  const body = await (await fetch(`${base}/en/projects`)).text();
  // Absolute URLs: hreflang is only valid fully qualified.
  assert.match(body, new RegExp(`<link rel="canonical" href="${base}/en/projects" />`));
  assert.match(body, new RegExp(`hreflang="fr" href="${base}/projets"`));
  assert.match(body, new RegExp(`hreflang="en" href="${base}/en/projects"`));
  assert.match(body, new RegExp(`hreflang="es" href="${base}/es/proyectos"`));
  assert.match(body, new RegExp(`hreflang="it" href="${base}/it/progetti"`));
  assert.match(body, new RegExp(`hreflang="x-default" href="${base}/projets"`));
  assert.match(body, new RegExp(`property="og:url" content="${base}/en/projects"`));
});

test('the language switcher marks the current language', async () => {
  const body = await (await fetch(`${base}/es/estudio`)).text();
  const switcher = /<nav class="lang"[\s\S]*?<\/nav>/.exec(body)?.[0] ?? '';
  assert.match(switcher, /href="\/agence" hreflang="fr"/);
  assert.match(switcher, /href="\/en\/studio" hreflang="en"/);
  assert.match(switcher, /href="\/es\/estudio" hreflang="es"[^>]*aria-current="true"/);
});

test('legacy English URLs redirect permanently to French', async () => {
  for (const [from, to] of [
    ['/projects', '/projets'],
    ['/studio', '/agence'],
    ['/contact/thank-you', '/contact/merci'],
  ]) {
    const res = await fetch(`${base}${from}`, { redirect: 'manual' });
    assert.equal(res.status, 301, `${from} should redirect`);
    assert.equal(res.headers.get('location'), to);
  }
});

test('the project index filters and searches in each language', async () => {
  const french = await (await fetch(`${base}/projets`)).text();
  assert.match(french, /Affichage de <strong>8<\/strong> sur 8 projets/);

  const terre = await (await fetch(`${base}/projets?q=terre`)).text();
  assert.match(terre, /Affichage de <strong>3<\/strong> sur 8 projets/);

  const cultural = await (await fetch(`${base}/projets?type=cultural`)).text();
  assert.match(cultural, /Affichage de <strong>2<\/strong> sur 8 projets/);

  const english = await (await fetch(`${base}/en/projects?q=timber`)).text();
  assert.match(english, /Showing <strong>2<\/strong> of 8 projects/);

  const spanish = await (await fetch(`${base}/es/proyectos?type=cultural`)).text();
  assert.match(spanish, /Mostrando <strong>2<\/strong> de 8 proyectos/);

  const none = await (await fetch(`${base}/projets?q=zzzz`)).text();
  assert.match(none, /Aucun projet ne correspond à « zzzz »/);
});

test('a project page renders in the requested language', async () => {
  const french = await (await fetch(`${base}/projets/casa-curva`)).text();
  assert.match(french, /Casa Curva/);
  assert.match(french, /Maître d’ouvrage/);

  const spanish = await (await fetch(`${base}/es/proyectos/casa-curva`)).text();
  assert.match(spanish, /Casa Curva/);
  assert.match(spanish, /Plano generado/);
});

test('unknown routes render a localised 404', async () => {
  const french = await fetch(`${base}/nope`);
  assert.equal(french.status, 404);
  assert.match(await french.text(), /Cette page n’a pas de plan/);

  const spanish = await fetch(`${base}/es/nada`);
  assert.equal(spanish.status, 404);
  assert.match(await spanish.text(), /no tiene planta/);
});

test('a French enquiry is stored with its locale and redirects to /contact/merci', async () => {
  const token = await tokenFrom('/contact');
  const res = await fetch(`${base}/contact`, {
    method: 'POST',
    body: form({
      token,
      name: 'Ada Rund',
      email: 'ada@example.com',
      projectType: 'house',
      message: 'Nous avons un jardin en pente et un vieux poirier, et voulons un atelier.',
      consent: 'on',
    }),
    redirect: 'manual',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
  });
  assert.equal(res.status, 303);
  const location = res.headers.get('location') ?? '';
  assert.match(location, /^\/contact\/merci\?ref=RND-\d{8}-[0-9A-F]{4}$/);

  const stored = await listEnquiries();
  assert.equal(stored.length, 1);
  assert.equal(stored[0]!.locale, 'fr');

  const thankYou = await fetch(`${base}${location}`);
  assert.equal(thankYou.status, 200);
  assert.match(await thankYou.text(), /Merci — votre demande nous est parvenue/);
});

test('a Spanish enquiry redirects to the Spanish thank-you page', async () => {
  const token = await tokenFrom('/es/contacto');
  const res = await fetch(`${base}/es/contacto`, {
    method: 'POST',
    body: form({
      token,
      name: 'Ada Rund',
      email: 'ada@example.com',
      projectType: 'renovation',
      message: 'Tenemos un jardín en pendiente y un peral viejo, y queremos un estudio.',
      consent: 'on',
    }),
    redirect: 'manual',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
  });
  assert.equal(res.status, 303);
  assert.match(res.headers.get('location') ?? '', /^\/es\/contacto\/gracias\?ref=RND-/);

  const stored = await listEnquiries();
  assert.equal(stored.at(-1)!.locale, 'es');
});

test('validation errors are shown in the page language', async () => {
  const token = await tokenFrom('/contact');
  const res = await fetch(`${base}/contact`, {
    method: 'POST',
    body: form({ token, name: 'A', email: 'nope', projectType: '', message: 'court' }),
    redirect: 'manual',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
  });
  assert.equal(res.status, 400);
  const body = await res.text();
  assert.match(body, /Veuillez vérifier 5 champs/);
  assert.match(body, /Indiquez votre nom/);
  assert.match(body, /aria-invalid="true"/);
});

test('a forged token is rejected in the page language', async () => {
  const res = await fetch(`${base}/es/contacto`, {
    method: 'POST',
    body: form({
      token: 'aaaa.bbbb',
      name: 'Ada Rund',
      email: 'ada@example.com',
      projectType: 'house',
      message: 'Tenemos un jardín en pendiente y un peral viejo, y queremos un estudio.',
      consent: 'on',
    }),
    redirect: 'manual',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
  });
  assert.equal(res.status, 400);
  assert.match(await res.text(), /Este formulario ha caducado|ha caducado/);
});

test('static assets, robots and sitemap work for every locale', async () => {
  for (const file of ['styles.css', 'app.js', 'favicon.svg', 'og.svg']) {
    const res = await fetch(`${base}/assets/${file}`);
    assert.equal(res.status, 200, `${file} should be served`);
  }

  const robots = await fetch(`${base}/robots.txt`);
  assert.match(await robots.text(), /Sitemap:/);

  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  assert.match(sitemap, /\/projets<\/loc>/);
  assert.match(sitemap, /\/en\/projects<\/loc>/);
  assert.match(sitemap, /\/es\/proyectos<\/loc>/);
  assert.match(sitemap, /\/it\/progetti<\/loc>/);
  assert.match(sitemap, /hreflang="es"/);
  assert.match(sitemap, /hreflang="it"/);

  const health = await (await fetch(`${base}/healthz`)).json();
  assert.deepEqual(health.locales, ['fr', 'en', 'es', 'it']);
  assert.equal(health.projects, 8);
});
