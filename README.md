# Atmarati Architects — Pierre Elouard

A multilingual portfolio site for **Atmarati Architects**, the practice of **Pierre Elouard**,
self-taught architect and builder in **Auroville, Tamil Nadu**, where he has worked for more than
fifty years. The interface is built on round and harmonious form rather than the right angle, and
every project carries a **procedurally generated plan drawing** in the practice's own visual
language.

> **Important.** The studio page reproduces the biography supplied for Pierre Elouard (Auroville,
> Roger Anger's sites, the construction services, 250 craftsmen, Recueillement, Courage, the
> Alliance française auditorium, school buildings, Atmarati Architects). The **eight projects in
> the portfolio are fictional demonstration content** — texts, clients, awards and drawings are
> invented — and the interface says so on the project index and on every project page. Replace
> those records with real project data before publishing.

## The studio page

`/agence`, `/en/studio`, `/es/estudio` carry the biography supplied for Pierre Elouard, in five
paragraphs: his arrival from France in Auroville's first years, the Auromodèle houses built under
Roger Anger, the construction service founded with Cristo, his years as Auroville's principal
builder with 250 craftsmen, the move from construction to design, the training of local masons,
carpenters and electricians, the technical school he argued for, and the work that includes
Recueillement, Courage, the Alliance française auditorium and school buildings.

The page also renders a five-entry timeline (decade labels, no invented precise years), a
"Transmission" list and a figures block limited to what the biography supports (53 years, 250
craftsmen, Auroville and Puducherry, Atmarati Architects). Nothing there is estimated.

## Languages

**French is the original language.** English, Spanish and Italian are complete alternatives, not a
translation overlay:

| Language | URL | Segments |
|---|---|---|
| Français (default) | `/`, `/projets`, `/projets/:slug`, `/agence`, `/journal`, `/contact` | French |
| English | `/en`, `/en/projects`, `/en/projects/:slug`, `/en/studio`, `/en/journal`, `/en/contact` | English |
| Español | `/es`, `/es/proyectos`, `/es/proyectos/:slug`, `/es/estudio`, `/es/diario`, `/es/contacto` | Spanish |
| Italiano | `/it`, `/it/progetti`, `/it/progetti/:slug`, `/it/studio`, `/it/diario`, `/it/contatti` | Italian |

- The language switcher in the header links to the *same page* in the other three languages.
- `<html lang>`, `<link rel="canonical">` and `hreflang` alternates (including `x-default` → French)
  are rendered per page; `/sitemap.xml` lists every locale with its alternates.
- Dates and numbers are formatted with the locale (`Intl`), e.g. *4 novembre 2025* / *4 November
  2025* / *4 de noviembre de 2025* / *4 novembre 2025* (it), and `7 256` / `7,256` / `7.256` /
  `7.256`.
- Form validation, the error summary, the client-side validation messages, the theme-toggle label
  and the skip link are all translated — the browser script reads its strings from `data-*`
  attributes rendered by the server, so nothing is hard-coded in English.
- Enquiries record the language they were written in (`locale` in the stored record).
- Old English-at-root URLs (`/projects`, `/studio`, `/contact/thank-you`) return `301` to their
  French equivalents.
- `npm run check:locales` (or `node scripts/check-locales.mjs fr es`) compares any two packs key by
  key and fails on missing, empty or type-mismatched entries.

## Deploy on Vercel

The repo is Vercel-ready: `vercel.json` runs a build step that emits one self-contained CommonJS
function per route, and `public/` (with `assets/` inside it) is served by Vercel's static layer at
`/assets/*`. The local server maps the same URLs to the same files, so there is one code path, not
two.

Why a build step: the source uses explicit `.ts` import specifiers (Node's native type stripping
needs them locally) and the root package.json is `type: module`. On a platform that transpiles
file-by-file, those specifiers survive and fail at runtime; on one that bundles to CommonJS,
`import.meta` is empty and a module-scope `new URL(…, import.meta.url)` throws while the function
loads. Both look identical from outside — `FUNCTION_INVOCATION_FAILED`. `npm run build:vercel`
therefore produces `api/index.js` and `api/[...path].js` as single-file CJS bundles with an
`api/package.json` marker, and the build *fails* unless the bundle serves `/`, `/projets`,
`/en/projects`, `/es/proyectos`, `/assets/*` and a 404 correctly.

- `src/vercel.ts` — the adapter: normalises Vercel's rewritten URL back to the original request
  and delegates to the same `handle()` the local server uses.
- `scripts/build-vercel.mjs` — bundles that adapter into `api/index.js` (for `/`, via the rewrite)
  and `api/[...path].js` (filesystem routing for everything else), writes `api/package.json` with
  `{"type":"commonjs"}`, and then proves the artifact serves real requests. The generated files are
  committed, so a deploy still works if the build command is overridden in the dashboard.
- `vercel.json` — `buildCommand`, `outputDirectory: public`, root rewrite, 10 s budget, asset cache
  headers.
- `engines.node` is pinned to `22.x` for the platform; locally Node 26 runs the TypeScript directly.

Two things to check in the Vercel dashboard, because they are project settings and not code:

1. **Deployment Protection** — if "Vercel Authentication" is on, every visitor is redirected to a
   Vercel login (`/sso-api`). Turn it off for a public site: Project → Settings → Deployment
   Protection → Vercel Authentication → Disabled.
2. **No build step is needed.** Framework preset "Other", build command empty, output directory
   left at default. Do not set it to `public` as a *build* output while also relying on rewrites;
   the static layer already serves `public/`.

Enquiry storage on Vercel: serverless filesystems are read-only, so `saveEnquiry` writes to the OS
temp directory and always emits the full record as a single `[enquiry-json] {...}` line on stdout,
which is what the Vercel runtime log captures. That is a demo-grade fallback — for durable storage
point `DATA_DIR` at a mounted volume or replace `saveEnquiry` with the PostgreSQL adapter
(`db/schema.sql`); nothing else changes.

## Run it

```bash
npm install
npm start          # http://127.0.0.1:4321
npm test           # 44 tests, node:test
PORT=8080 npm start
```

Node.js **22.18+** (developed and verified on Node 26). TypeScript is executed directly by Node's
type stripping — there is no build step and no bundler.

## What works

Routes are shown for French (the default); English and Spanish mirror them under `/en` and `/es`
with translated segments.

| Route | Behaviour |
|---|---|
| `/` | Hero with the featured project's plan, studio stats derived from the project data, selected work, approach, quote, journal teaser, CTA |
| `/projets` | Server-side search (`?q=`), typology filter (`?type=residential\|cultural\|civic\|hospitality\|reuse`), sort (`?sort=`), result count announced with `aria-live`, empty state, all state in the URL and usable without JavaScript |
| `/projets/:slug` | Plan drawing, facts table, story, constraints list, previous/next navigation, related projects, JSON-LD |
| `/agence` | Architect biography, studio timeline, people, figures that are counted from the data rather than invented |
| `/journal` | Four essays with anchor links and reading times |
| `/contact` | Validated enquiry form → 303 redirect to a thank-you page with a real reference number |
| `/contact/merci?ref=` | Success page; the reference is format-checked before rendering |
| `/robots.txt`, `/sitemap.xml`, `/healthz` | Operational endpoints (`/healthz` also lists the locales) |

Form behaviour: honeypot field, HMAC-signed form token (2 h lifetime), server-side validation with
Zod, field-level errors plus an error summary, typed values preserved on failure, 400 on invalid,
303 on success, and two rate limits — 30 attempts / 10 min per IP and 3 accepted enquiries / hour
per IP (so fixing a typo five times is never blocked).

Security headers on every response: CSP with a per-response nonce (`script-src 'self' 'nonce-…'`),
`nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, `frame-ancestors 'none'`. Static paths are
resolved and checked against the public directory, so path traversal returns 404.

Client script (`public/assets/app.js`) is progressive enhancement only: theme toggle, character
count, inline validation — and it takes every string from `data-*` attributes so it follows the page
language. With JavaScript off, everything above still works.

## Design notes

- Warm paper / ink / one terracotta accent; semantic tokens for colour, spacing, radius and type.
- Fluid type with `clamp()`, an 8px spacing rhythm, curves everywhere (pills, arches, circles,
  the wave divider, the orb).
- Light and dark themes, following `prefers-color-scheme` and persisting an explicit choice with
  no flash of the wrong theme.
- All text pairs verified at ≥ 4.5:1 (accent on paper 5.86:1, muted on paper 5.85:1, dark accent
  8.89:1); form-control borders use a dedicated token that meets 3:1.
- `prefers-reduced-motion` stops the orb animation and all transitions.
- No webfonts, no trackers, no third-party requests: the whole site is served from one origin.

## Verification actually performed

- `npm test` — 68 tests passing: escaping, plan determinism, filter/sort/search in three
  languages, validation with per-locale messages, tokens, store, locale-pack parity (identical key
  sets, no empty strings, every project and journal entry translated), route matching and
  alternates, an HTTP integration suite across `/`, `/en` and `/es`, and the deployment bundle.
- Real Chrome, driven with puppeteer-core: 14 pages (all three languages) × 8 viewport widths
  (320 → 1920) checked for horizontal overflow (zero), screenshots reviewed per language, the
  language switcher FR → ES → EN landing on the right page each time, theme toggle persisted,
  filter 8 → 2 in French, search in English, Spanish client-side validation (“Revise 5 campos”) and
  a full Spanish submission reaching `/es/contacto/gracias?ref=RND-…`, skip link, focus ring and a
  200 % zoom reflow check.
- Contrast computed for 21 foreground/background pairs, light and dark.

Not verified: no PostgreSQL server was available on this machine (no `psql`, no Docker), so the
schema in `db/schema.sql` is **untested**; persistence uses `data/enquiries.jsonl` instead.

## Structure

```
src/
  server.ts            routing, headers, static files, form handling
  i18n/locales.ts      locales, translated URL segments, route matching, alternates
  i18n/{fr,en,es}.ts   interface strings and page copy per language
  i18n/{fr,en,es}-content.ts  project and journal text per language
  i18n/index.ts        locale packs, date and number formatting
  data/projects.ts     language-neutral project and journal records
  lib/html.ts          escaping template tag (SafeHtml)
  lib/plan.ts          deterministic SVG plan generator
  lib/query.ts         filter / search / sort
  lib/validation.ts    Zod enquiry schema
  lib/tokens.ts        HMAC form tokens
  lib/store.ts         JSONL enquiry storage + rate limiter
  views/               layout, home, projects, about, contact, errors
public/                styles.css, app.js, favicon.svg, og.svg
db/schema.sql          intended PostgreSQL schema (unapplied, untested)
tests/                 node:test suites
scripts/               browser verification (puppeteer-core, local Chrome)
```

## Swapping storage for PostgreSQL

`src/lib/store.ts` is the only module that touches persistence, and its field names match
`db/schema.sql`. Replace `saveEnquiry` / `listEnquiries` with `pg` calls (parameterised), set
`DATABASE_URL`, apply the migration, and the rest of the site is unchanged. Raw IPs are never
stored — only `sha256(pepper + ip)` — and the schema keeps that contract in a `bytea` column.

## Configuration

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `4321` | HTTP port |
| `HOST` | `127.0.0.1` | Bind address |
| `DATA_DIR` | `./data` | Where `enquiries.jsonl` is written |
| `FORM_SECRET` | random per boot | HMAC key for form tokens; set it in production so tokens survive restarts |
| `IP_PEPPER` | random per boot | Pepper for the IP hash |
| `SITE_ORIGIN` | `https://atmarati.example` | Absolute origin used in the sitemap and robots.txt |
