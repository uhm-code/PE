import { test } from 'node:test';
import assert from 'node:assert/strict';

import { escapeHtml, html, raw, each, cx } from '../src/lib/html.ts';
import { planSvg } from '../src/lib/plan.ts';
import { parseFilters, filterProjects, queryString } from '../src/lib/query.ts';
import { TYPOLOGY_KEYS, projectsFor } from '../src/data/projects.ts';
import { frContent } from '../src/i18n/fr-content.ts';
import { enContent } from '../src/i18n/en-content.ts';
import { fr } from '../src/i18n/fr.ts';
import { validateEnquiry, toFieldMap, safeEcho } from '../src/lib/validation.ts';
import { issueToken, verifyToken, TOKEN_MAX_AGE_MS } from '../src/lib/tokens.ts';
import { RateLimiter, makeReference } from '../src/lib/store.ts';

/* ------------------------------------------------------------------ html */

test('escapeHtml escapes every dangerous character', () => {
  assert.equal(escapeHtml(`<script>&"'\``), '&lt;script&gt;&amp;&quot;&#39;&#96;');
});

test('html escapes interpolated values but not SafeHtml', () => {
  const inner = html`<b>${'<i>x</i>'}</b>`;
  const outer = html`<p>${inner}</p>`;
  assert.equal(outer.value, '<p><b>&lt;i&gt;x&lt;/i&gt;</b></p>');
});

test('html renders arrays, null, undefined and false as empty', () => {
  const out = html`<ul>${[html`<li>a</li>`, html`<li>b</li>`]}${null}${undefined}${false}</ul>`;
  assert.equal(out.value, '<ul><li>a</li><li>b</li></ul>');
});

test('each and cx behave', () => {
  assert.equal(each([1, 2], (n) => html`<i>${n}</i>`).value, '<i>1</i><i>2</i>');
  assert.equal(cx('a', false, undefined, 'b'), 'a b');
  assert.equal(raw('<hr />').value, '<hr />');
});

/* ------------------------------------------------------------------ plan */

test('planSvg is deterministic for a seed', () => {
  assert.equal(planSvg(42, { label: 'Test plan' }), planSvg(42, { label: 'Test plan' }));
});

test('planSvg differs between seeds and produces valid svg', () => {
  const a = planSvg(1, { label: 'One' });
  const b = planSvg(2, { label: 'Two' });
  assert.notEqual(a, b);
  assert.match(a, /^<svg class="plan" viewBox="0 0 480 480" role="img"/);
  assert.match(a, /aria-label="One"/);
  assert.ok(a.trimEnd().endsWith('</svg>'));
});

test('planSvg escapes the label', () => {
  const svg = planSvg(3, { label: '"><script>alert(1)</script>' });
  assert.ok(!svg.includes('<script>'));
  assert.ok(svg.includes('&quot;&gt;&lt;script&gt;'));
});

test('planSvg can omit annotations', () => {
  const svg = planSvg(9, { label: 'x', annotations: false });
  assert.ok(!svg.includes('plan-north'));
  assert.ok(!svg.includes('plan-scale'));
});

/* ----------------------------------------------------------------- query */

const frProjects = projectsFor(frContent);
const enProjects = projectsFor(enContent);

test('parseFilters falls back on unknown values', () => {
  const f = parseFilters(new URLSearchParams('type=Nonsense&sort=bogus&q=%20bois%20'), TYPOLOGY_KEYS);
  assert.equal(f.typology, 'all');
  assert.equal(f.sort, 'year-desc');
  assert.equal(f.q, 'bois');
});

test('parseFilters keeps valid keys', () => {
  const f = parseFilters(new URLSearchParams('type=cultural&sort=area-asc&q=verre'), TYPOLOGY_KEYS);
  assert.equal(f.typology, 'cultural');
  assert.equal(f.sort, 'area-asc');
  assert.equal(f.q, 'verre');
});

test('parseFilters caps very long queries', () => {
  assert.equal(parseFilters(new URLSearchParams(`q=${'a'.repeat(500)}`), TYPOLOGY_KEYS).q.length, 80);
});

test('filterProjects filters by typology key', () => {
  const results = filterProjects(frProjects, { q: '', typology: 'cultural', sort: 'year-desc' });
  assert.equal(results.length, 2);
  assert.ok(results.every((p) => p.typology === 'cultural'));
});

test('filterProjects searches the localised text', () => {
  const byMaterial = filterProjects(frProjects, { q: 'terre crue', typology: 'all', sort: 'year-desc' });
  assert.ok(byMaterial.some((p) => p.slug === 'the-clay-ring'));

  const byPlace = filterProjects(frProjects, { q: 'kodaikanal', typology: 'all', sort: 'year-desc' });
  assert.deepEqual(byPlace.map((p) => p.slug), ['teahouse-of-nine-arcs']);

  const english = filterProjects(enProjects, { q: 'timber', typology: 'all', sort: 'year-desc' });
  assert.ok(english.some((p) => p.slug === 'silo-sonata'));
});

test('filterProjects requires every search term to match', () => {
  assert.equal(filterProjects(frProjects, { q: 'terre kodaikanal', typology: 'all', sort: 'year-desc' }).length, 0);
});

test('filterProjects sorts as asked', () => {
  const newest = filterProjects(frProjects, { q: '', typology: 'all', sort: 'year-desc' });
  const oldest = filterProjects(frProjects, { q: '', typology: 'all', sort: 'year-asc' });
  assert.equal(newest[0]!.year, Math.max(...frProjects.map((p) => p.year)));
  assert.equal(oldest[0]!.year, Math.min(...frProjects.map((p) => p.year)));

  const largest = filterProjects(frProjects, { q: '', typology: 'all', sort: 'area-desc' });
  assert.equal(largest[0]!.areaM2, Math.max(...frProjects.map((p) => p.areaM2)));

  const az = filterProjects(frProjects, { q: '', typology: 'all', sort: 'title-asc' });
  assert.deepEqual(
    az.map((p) => p.title),
    [...frProjects.map((p) => p.title)].sort((a, b) => a.localeCompare(b)),
  );
});

test('queryString round-trips filters', () => {
  assert.equal(queryString({ q: '', typology: 'all', sort: 'year-desc' }), '');
  const qs = queryString({ q: 'terre', typology: 'hospitality', sort: 'area-desc' });
  assert.deepEqual(parseFilters(new URLSearchParams(qs), TYPOLOGY_KEYS), {
    q: 'terre',
    typology: 'hospitality',
    sort: 'area-desc',
  });
});

/* ------------------------------------------------------------- validation */

const goodFields = {
  name: 'Ada Rund',
  email: 'ada@example.com',
  organisation: '',
  projectType: 'house',
  message: 'Nous avons un jardin en pente et un vieux poirier, et voulons un atelier.',
  consent: 'on',
};

test('validateEnquiry accepts a complete enquiry', () => {
  const result = validateEnquiry(goodFields, fr.form.errors);
  assert.equal(result.ok, true);
  assert.equal(result.data?.projectType, 'house');
});

test('validateEnquiry reports every missing field', () => {
  const result = validateEnquiry({}, fr.form.errors);
  assert.equal(result.ok, false);
  for (const key of ['name', 'email', 'projectType', 'message', 'consent']) {
    assert.ok(result.errors[key], `expected an error for ${key}`);
  }
});

test('validateEnquiry messages follow the requested locale', () => {
  const french = validateEnquiry({}, fr.form.errors);
  assert.match(french.errors.name!, /Indiquez votre nom/);
  const english = validateEnquiry({}, {
    name: 'Please give your name — at least 2 characters.',
    nameLong: 'long',
    email: 'bad email',
    emailMissing: 'missing',
    organisation: 'long',
    projectType: 'choose',
    message: 'short',
    messageLong: 'long',
    consent: 'confirm',
  });
  assert.match(english.errors.name!, /Please give your name/);
});

test('validateEnquiry rejects a bad email and a short message', () => {
  const result = validateEnquiry(
    { ...goodFields, email: 'not-an-email', message: 'trop court' },
    fr.form.errors,
  );
  assert.equal(result.ok, false);
  assert.match(result.errors.email!, /ne semble pas valide/);
  assert.match(result.errors.message!, /au moins 20/);
});

test('validateEnquiry rejects an unknown project type key', () => {
  const result = validateEnquiry({ ...goodFields, projectType: 'space-elevator' }, fr.form.errors);
  assert.equal(result.ok, false);
  assert.ok(result.errors.projectType);
});

test('validateEnquiry drops fields outside the schema', () => {
  const result = validateEnquiry(
    { ...goodFields, isAdmin: 'true', budget: 'over750' },
    fr.form.errors,
  );
  assert.equal(result.ok, true);
  assert.ok(!('isAdmin' in (result.data as object)));
  assert.equal(result.data?.budget, 'over750');
});

test('toFieldMap flattens arrays and primitives', () => {
  assert.deepEqual(toFieldMap({ a: 'x', b: ['y', 'z'], c: 3, d: null }), {
    a: 'x',
    b: 'y, z',
    c: '3',
    d: '',
  });
});

test('safeEcho keeps typed values but never the token', () => {
  const echoed = safeEcho({ ...goodFields, token: 'secret', website: 'spam' });
  assert.equal(echoed.name, 'Ada Rund');
  assert.ok(!('token' in echoed));
  assert.ok(!('website' in echoed));
});

/* ----------------------------------------------------------------- tokens */

test('tokens verify within their lifetime', () => {
  const now = Date.now();
  const token = issueToken(now);
  assert.equal(verifyToken(token, { now }), true);
  assert.equal(verifyToken(token, { now: now + TOKEN_MAX_AGE_MS - 1000 }), true);
});

test('tokens expire and reject tampering', () => {
  const now = Date.now();
  const token = issueToken(now);
  assert.equal(verifyToken(token, { now: now + TOKEN_MAX_AGE_MS + 1000 }), false);
  assert.equal(verifyToken(`${token}x`, { now }), false);
  assert.equal(verifyToken('not-a-token', { now }), false);
  assert.equal(verifyToken(undefined, { now }), false);
  assert.equal(verifyToken('', { now }), false);
});

/* ------------------------------------------------------------------ store */

test('makeReference has the documented shape', () => {
  assert.match(makeReference(new Date('2026-02-03T10:00:00Z')), /^RND-20260203-[0-9A-F]{4}$/);
});

test('RateLimiter allows up to the limit then blocks with a retry hint', () => {
  const limiter = new RateLimiter(2, 1000);
  const now = 1_000_000;
  assert.equal(limiter.check('ip', now).allowed, true);
  assert.equal(limiter.check('ip', now + 10).allowed, true);
  const blocked = limiter.check('ip', now + 20);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 1);
  assert.equal(limiter.check('ip', now + 2000).allowed, true, 'window should slide');
  assert.equal(limiter.check('other-ip', now + 20).allowed, true, 'keys are independent');
});
