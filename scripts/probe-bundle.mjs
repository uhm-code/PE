/**
 * Runs the *bundled* Vercel function (CJS, the format Vercel emits) behind a
 * plain http server, so a module-scope crash shows up exactly as it would on
 * the platform: as FUNCTION_INVOCATION_FAILED.
 *
 * Usage: node scripts/probe-bundle.cjs.js <bundle-path> [port]
 */
import { createRequire } from 'node:module';
import { createServer } from 'node:http';

const require = createRequire(import.meta.url);
const bundlePath = process.argv[2];
const port = Number(process.argv[3] ?? 4600);

let handler;
try {
  const mod = require(bundlePath);
  handler = mod.default ?? mod;
  console.log('module loaded ok');
} catch (error) {
  console.error('MODULE LOAD FAILED:', error.message);
  process.exit(1);
}

const server = createServer((req, res) => {
  Promise.resolve(handler(req, res)).catch((error) => {
    console.error('HANDLER THREW:', error.message);
    if (!res.headersSent) res.writeHead(500, { 'content-type': 'text/plain' });
    res.end('handler threw: ' + error.message);
  });
});

server.listen(port, '127.0.0.1', async () => {
  const paths = ['/', '/projects', '/projects/casa-curva', '/assets/styles.css', '/contact', '/nope'];
  for (const path of paths) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}${path}`);
      const body = await res.text();
      const title = /<title>([^<]*)<\/title>/.exec(body)?.[1] ?? body.slice(0, 60).replace(/\s+/g, ' ');
      console.log(`${res.status}  ${path}  ${title}`);
    } catch (error) {
      console.log(`ERR ${path}  ${error.message}`);
    }
  }

  // form POST
  const contact = await (await fetch(`http://127.0.0.1:${port}/contact`)).text();
  const token = /name="token" value="([^"]+)"/.exec(contact)?.[1];
  const post = await fetch(`http://127.0.0.1:${port}/contact`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      token: token ?? '',
      name: 'Bundle Tester',
      email: 'bundle@example.com',
      projectType: 'Renovation',
      message: 'Checking the bundled function handles a form post end to end.',
      consent: 'on',
    }),
    redirect: 'manual',
  });
  console.log(`${post.status}  POST /contact  -> ${post.headers.get('location') ?? '-'}`);

  server.close();
});
