/**
 * Builds the Vercel functions as self-contained CommonJS files, then proves
 * they work before the build is allowed to finish.
 *
 * Why a build step at all: the app source uses explicit `.ts` import
 * specifiers (required by Node's native type stripping locally). A platform
 * that transpiles file-by-file keeps those specifiers and fails at runtime; a
 * platform that bundles to CJS empties `import.meta`. Both surface as
 * FUNCTION_INVOCATION_FAILED, which is why the artifact is one bundled file
 * per route and the build refuses to succeed unless that file serves a request.
 *
 * Run with: node scripts/build-vercel.mjs
 */

import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);

const OUT_DIR = 'api';
const ENTRY = 'src/vercel.ts';
const TARGETS = ['index.js', '[...path].js'];

const shared = {
  entryPoints: [ENTRY],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: 'node22',
  legalComments: 'none',
  logLevel: 'warning',
  // esbuild emits `module.exports.default` for a default export; the Vercel
  // Node runtime wants the handler itself.
  footer: {
    js: 'module.exports = module.exports.default ?? module.exports;',
  },
};

await mkdir(OUT_DIR, { recursive: true });

// The root package.json is `type: module`. Without this marker Node treats the
// generated CommonJS files as ESM and dies with "module is not defined in ES
// module scope" — the exact class of failure this build exists to prevent.
await writeFile(
  resolve(OUT_DIR, 'package.json'),
  JSON.stringify({ type: 'commonjs' }, null, 2) + '\n',
  'utf8',
);

for (const file of TARGETS) {
  const outfile = resolve(OUT_DIR, file);
  const result = await build({ ...shared, outfile });

  if (result.warnings.length > 0) {
    for (const warning of result.warnings) {
      console.error(`warning [${warning.id ?? 'esbuild'}]: ${warning.text}`);
    }
    throw new Error('refusing to deploy a bundle with build warnings');
  }

  const code = await readFile(outfile, 'utf8');
  if (/require\(["'][^"']+\.ts["']\)/.test(code)) {
    throw new Error(`${outfile} still requires a .ts file at runtime`);
  }
  console.log(`${outfile}  ${(code.length / 1024).toFixed(1)} kB  self-contained CJS`);
}

/* ------------------------------------------------------------------ proof */

const handler = require(resolve(OUT_DIR, 'index.js'));

if (typeof handler !== 'function') {
  throw new Error('api/index.js did not export a request handler');
}

const server = createServer((req, res) => {
  void handler(req, res);
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const port = server.address().port;

try {
  const checks = [
    ['/', 200],
    ['/projets', 200],
    ['/projets/casa-curva', 200],
    ['/agence', 200],
    ['/journal', 200],
    ['/contact', 200],
    ['/en/projects', 200],
    ['/en/studio', 200],
    ['/es/proyectos', 200],
    ['/es/estudio', 200],
    ['/it', 200],
    ['/it/progetti', 200],
    ['/it/progetti/casa-curva', 200],
    ['/it/studio', 200],
    ['/it/diario', 200],
    ['/it/contatti', 200],
    ['/assets/styles.css', 200],
    ['/healthz', 200],
    ['/nope', 404],
  ];
  for (const [path, expected] of checks) {
    const res = await fetch(`http://127.0.0.1:${port}${path}`);
    if (res.status !== expected) {
      throw new Error(`${path} returned ${res.status}, expected ${expected}`);
    }
    console.log(`  ok  ${res.status}  ${path}`);
  }
  const home = await (await fetch(`http://127.0.0.1:${port}/`)).text();
  if (!home.includes('Atmarati Architects')) throw new Error('home page rendered no content');
  console.log('build verified: the bundled function serves real requests');
} finally {
  await new Promise((done) => server.close(() => done()));
}
