import { test } from 'node:test';
import assert from 'node:assert/strict';

import { escapeHtml, html, raw, each, cx } from '../src/lib/html.ts';
import { planSvg } from '../src/lib/plan.ts';
import { parseFilters, filterProjects, queryString } from '../src/lib/query.ts';
import { PROJECTS } from '../src/data/projects.ts';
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
  const a = planSvg(42, { label: 'Test plan' });
  const b = planSvg(42, { label: 'Test plan' });
  assert.equal(a, b);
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

test('parseFilters falls back on unknown values', () => {
  const f = parseFilters(new URLSearchParams('type=Nonsense&sort=bogus&q=%20timber%20'));
  assert.equal(f.typology, 'all');
  assert.equal(f.sort, 'year-desc');
  assert.equal(f.q, 'timber');
});

test('parseFilters keeps valid values', () => {
  const f = parseFilters(new URLSearchParams('type=Cultural&sort=area-asc&q=glass'));
  assert.equal(f.typology, 'Cultural');
  assert.equal(f.sort, 'area-asc');
  assert.equal(f.q, 'glass');
});

test('parseFilters caps very long queries', () => {
  const f = parseFilters(new URLSearchParams(`q=${'a'.repeat(500)}`));
  assert.equal(f.q.length, 80);
});

test('filterProjects filters by typology', () => {
  const results = filterProjects(PROJECTS, { q: '', typology: 'Cultural', sort: 'year-desc' });
  assert.ok(results.length > 0);
  assert.ok(results.every((p) => p.typology === 'Cultural'));
});

test('filterProjects searches across title, materials and location', () => {
  const byMaterial = filterProjects(PROJECTS, { q: 'timber', typology: 'all', sort: 'year-desc' });
  assert.ok(byMaterial.some((p) => p.slug === 'paviljoen-rond'));

  const byPlace = filterProjects(PROJECTS, { q: 'oaxaca', typology: 'all', sort: 'year-desc' });
  assert.deepEqual(byPlace.map((p) => p.slug), ['casa-curva']);
});

test('filterProjects requires every search term to match', () => {
  const none = filterProjects(PROJECTS, { q: 'timber kyoto', typology: 'all', sort: 'year-desc' });
  assert.equal(none.length, 0);
});

test('filterProjects sorts as asked', () => {
  const newest = filterProjects(PROJECTS, { q: '', typology: 'all', sort: 'year-desc' });
  const oldest = filterProjects(PROJECTS, { q: '', typology: 'all', sort: 'year-asc' });
  assert.equal(newest[0]!.year, Math.max(...PROJECTS.map((p) => p.year)));
  assert.equal(oldest[0]!.year, Math.min(...PROJECTS.map((p) => p.year)));

  const largest = filterProjects(PROJECTS, { q: '', typology: 'all', sort: 'area-desc' });
  assert.equal(largest[0]!.areaM2, Math.max(...PROJECTS.map((p) => p.areaM2)));

  const az = filterProjects(PROJECTS, { q: '', typology: 'all', sort: 'title-asc' });
  assert.deepEqual(
    az.map((p) => p.title),
    [...PROJECTS.map((p) => p.title)].sort((a, b) => a.localeCompare(b)),
  );
});

test('queryString round-trips filters', () => {
  assert.equal(queryString({ q: '', typology: 'all', sort: 'year-desc' }), '');
  const qs = queryString({ q: 'clay', typology: 'Hospitality', sort: 'area-desc' });
  const back = parseFilters(new URLSearchParams(qs));
  assert.deepEqual(back, { q: 'clay', typology: 'Hospitality', sort: 'area-desc' });
});

/* ------------------------------------------------------------- validation */

const goodFields = {
  name: 'Ada Rund',
  email: 'ada@example.com',
  organisation: '',
  projectType: 'New house',
  message: 'We have a sloping garden with an old pear tree and want a studio.',
  consent: 'on',
};

test('validateEnquiry accepts a complete enquiry', () => {
  const result = validateEnquiry(goodFields);
  assert.equal(result.ok, true);
  assert.equal(result.data?.email, 'ada@example.com');
});

test('validateEnquiry reports every missing field', () => {
  const result = validateEnquiry({});
  assert.equal(result.ok, false);
  for (const key of ['name', 'email', 'projectType', 'message', 'consent']) {
    assert.ok(result.errors[key], `expected an error for ${key}`);
  }
});

test('validateEnquiry rejects a bad email and a short message', () => {
  const result = validateEnquiry({ ...goodFields, email: 'not-an-email', message: 'too short' });
  assert.equal(result.ok, false);
  assert.match(result.errors.email!, /does not look right/);
  assert.match(result.errors.message!, /at least 20/);
});

test('validateEnquiry rejects an unknown project type', () => {
  const result = validateEnquiry({ ...goodFields, projectType: 'Space elevator' });
  assert.equal(result.ok, false);
  assert.ok(result.errors.projectType);
});

test('validateEnquiry drops fields outside the schema', () => {
  const result = validateEnquiry({ ...goodFields, isAdmin: 'true', budget: 'Not yet defined' });
  assert.equal(result.ok, true);
  assert.ok(!('isAdmin' in (result.data as object)));
  assert.equal(result.data?.budget, 'Not yet defined');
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
  const ref = makeReference(new Date('2026-02-03T10:00:00Z'));
  assert.match(ref, /^RND-20260203-[0-9A-F]{4}$/);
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
