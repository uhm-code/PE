# Atelier Ronde

A portfolio website for a fictional architect, **Mirea Solano**, whose practice is built on
round and harmonious form rather than the right angle. Every project on the site carries a
**procedurally generated plan drawing** in the studio's own visual language, so the content is
real vector work rather than stock imagery.

> All projects, clients, awards, addresses and contact details are **fictional placeholder
> content** written for this build. Nothing here refers to a real practice.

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
`api/package.json` marker, and the build *fails* unless the bundle serves `/`, `/projects`,
`/assets/*` and a 404 correctly.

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

| Route | Behaviour |
|---|---|
| `/` | Hero with the featured project's plan, studio stats derived from the project data, selected work, approach, quote, journal teaser, CTA |
| `/projects` | Server-side search (`?q=`), typology filter (`?type=`), sort (`?sort=`), result count announced with `aria-live`, empty state, all state in the URL and usable without JavaScript |
| `/projects/:slug` | Plan drawing, facts table, story, constraints list, previous/next navigation, related projects, JSON-LD |
| `/studio` | Architect biography, studio timeline, people, figures that are counted from the data rather than invented |
| `/journal` | Four essays with anchor links and reading times |
| `/contact` | Validated enquiry form → 303 redirect to a thank-you page with a real reference number |
| `/contact/thank-you?ref=` | Success page; the reference is format-checked before rendering |
| `/robots.txt`, `/sitemap.xml`, `/healthz` | Operational endpoints |

Form behaviour: honeypot field, HMAC-signed form token (2 h lifetime), server-side validation with
Zod, field-level errors plus an error summary, typed values preserved on failure, 400 on invalid,
303 on success, and two rate limits — 30 attempts / 10 min per IP and 3 accepted enquiries / hour
per IP (so fixing a typo five times is never blocked).

Security headers on every response: CSP with a per-response nonce (`script-src 'self' 'nonce-…'`),
`nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, `frame-ancestors 'none'`. Static paths are
resolved and checked against the public directory, so path traversal returns 404.

Client script (`public/app.js`) is progressive enhancement only: theme toggle, character count,
inline validation. With JavaScript off, everything above still works.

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

- `npm test` — 44 tests passing (escaping, plan determinism, filter/sort/search, validation,
  tokens, store, and an HTTP integration suite covering routes, headers, traversal, the form
  flows, the honeypot and the 404).
- Real Chrome, driven with puppeteer-core: 8 pages × 8 viewport widths (320 → 1920) checked for
  horizontal overflow (zero, on every page and width), 14 screenshots reviewed, theme toggle
  persisted across reload, chip filter 8 → 2 results, search, empty state, client-side validation
  (5 errors, focus moved to the first invalid field), a full submission reaching
  `/contact/thank-you?ref=RND-…`, skip link and focus ring, and a 200 % zoom reflow check.
- Contrast computed for 21 foreground/background pairs, light and dark.

Not verified: no PostgreSQL server was available on this machine (no `psql`, no Docker), so the
schema in `db/schema.sql` is **untested**; persistence uses `data/enquiries.jsonl` instead.

## Structure

```
src/
  server.ts            routing, headers, static files, form handling
  data/projects.ts     projects and journal content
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
