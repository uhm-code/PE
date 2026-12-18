/**
 * Real-browser verification with the locally installed Chrome.
 * Run with: node scripts/verify-ui.mjs [baseUrl]
 */
import puppeteer from 'puppeteer-core';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4321';
const SHOTS = join(process.cwd(), 'shots');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const PAGES = [
  ['/', 'fr-home'],
  ['/projets', 'fr-projects'],
  ['/projets?q=pis%C3%A9', 'fr-search'],
  ['/projets/casa-curva', 'fr-project'],
  ['/agence', 'fr-studio'],
  ['/journal', 'fr-journal'],
  ['/contact', 'fr-contact'],
  ['/en', 'en-home'],
  ['/en/projects', 'en-projects'],
  ['/es', 'es-home'],
  ['/es/proyectos', 'es-projects'],
  ['/es/proyectos/casa-curva', 'es-project'],
  ['/es/contacto', 'es-contact'],
  ['/it', 'it-home'],
  ['/it/progetti', 'it-projects'],
  ['/it/progetti/casa-curva', 'it-project'],
  ['/it/studio', 'it-studio'],
  ['/it/diario', 'it-journal'],
  ['/it/contatti', 'it-contact'],
  ['/nope', 'notfound'],
];
const WIDTHS = [320, 375, 414, 768, 1024, 1280, 1440, 1920];

const report = { overflow: [], consoleErrors: [], failedRequests: [], interactions: {}, shots: [] };

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
});

await mkdir(SHOTS, { recursive: true });

const page = await browser.newPage();
page.on('console', (msg) => {
  if (msg.type() === 'error') report.consoleErrors.push(`error: ${msg.text()}`);
});
page.on('pageerror', (err) => report.consoleErrors.push(`pageerror: ${err.message}`));
page.on('response', (res) => {
  if (res.status() >= 400) report.failedRequests.push(`${res.status()} ${res.url()}`);
});

// --- overflow audit -------------------------------------------------------
for (const [path] of PAGES) {
  for (const width of WIDTHS) {
    await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
    await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' });
    const result = await page.evaluate(() => {
      const doc = document.documentElement;
      const clientW = doc.clientWidth;
      const offenders = [];
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        if (r.right > clientW + 1.5 || r.left < -1.5) {
          offenders.push({
            tag: el.tagName.toLowerCase(),
            cls: (el.getAttribute('class') || '').slice(0, 50),
            left: Math.round(r.left),
            right: Math.round(r.right),
          });
        }
      }
      return { clientW, scrollW: doc.scrollWidth, offenders: offenders.slice(0, 4) };
    });
    if (result.scrollW > result.clientW + 1 || result.offenders.length) {
      report.overflow.push({ path, width, ...result });
    }
  }
}

// --- screenshots ----------------------------------------------------------
for (const [path, name] of PAGES) {
  for (const [width, suffix] of [[390, 'mobile'], [1440, 'desktop']]) {
    await page.setViewport({ width, height: width < 600 ? 844 : 1000, deviceScaleFactor: 1 });
    await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' });
    const file = join(SHOTS, `${name}-${suffix}.png`);
    await page.screenshot({ path: file, fullPage: suffix === 'desktop' });
    report.shots.push(file);
  }
}

// --- language switcher ----------------------------------------------------
await page.setViewport({ width: 1280, height: 1000 });
await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
report.interactions.startLang = await page.evaluate(() => document.documentElement.lang);
await page.click('.lang-link[hreflang="es"]');
await page.waitForFunction(() => document.documentElement.lang === 'es');
report.interactions.afterSwitchToEs = {
  url: page.url(),
  lang: await page.evaluate(() => document.documentElement.lang),
  h1: await page.$eval('h1', (el) => el.textContent.trim()),
  activeLink: await page.$eval('.lang-link.is-active', (el) => el.getAttribute('hreflang')),
};
await page.click('.lang-link[hreflang="en"]');
await page.waitForFunction(() => document.documentElement.lang === 'en');
report.interactions.afterSwitchToEn = {
  url: page.url(),
  h1: await page.$eval('h1', (el) => el.textContent.trim()),
};

// --- theme ----------------------------------------------------------------
await page.click('[data-theme-toggle]');
await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
report.interactions.theme = await page.evaluate(() => ({
  theme: document.documentElement.dataset.theme,
  stored: localStorage.getItem('ronde-theme'),
  toggleLabel: document.querySelector('[data-theme-label]').textContent,
}));
await page.screenshot({ path: join(SHOTS, 'en-home-dark.png') });
report.shots.push(join(SHOTS, 'en-home-dark.png'));
await page.click('[data-theme-toggle]');

// --- filters and search per language -------------------------------------
await page.goto(`${BASE}/projets`, { waitUntil: 'networkidle0' });
const beforeChip = await page.$$eval('.project-grid > li', (els) => els.length);
await page.click('.chips a:nth-child(3)');
await page.waitForFunction(() => location.search.includes('type='));
report.interactions.frFilter = {
  before: beforeChip,
  after: await page.$$eval('.project-grid > li', (els) => els.length),
  url: page.url(),
  line: await page.$eval('.results-line', (el) => el.textContent.replace(/\s+/g, ' ').trim()),
};

await page.goto(`${BASE}/en/projects`, { waitUntil: 'networkidle0' });
await page.type('#project-search', 'timber');
await page.click('.search-row button[type="submit"]');
await page.waitForFunction(() => location.search.includes('q=timber'));
report.interactions.enSearch = {
  url: page.url(),
  results: await page.$$eval('.project-grid > li', (els) => els.length),
  line: await page.$eval('.results-line', (el) => el.textContent.replace(/\s+/g, ' ').trim()),
};

// --- form validation and submit in Spanish -------------------------------
await page.goto(`${BASE}/es/contacto`, { waitUntil: 'networkidle0' });
await page.click('button[type="submit"]');
await page.waitForSelector('.error-summary');
report.interactions.esValidation = await page.evaluate(() => ({
  summary: document.querySelector('.error-summary-title').textContent.trim(),
  firstError: document.querySelector('.field-error').textContent.replace('!', '').trim(),
  focused: document.activeElement.id,
}));

await page.type('#field-name', 'Prueba Navegador');
await page.type('#field-email', 'prueba@example.com');
await page.select('#field-projectType', 'renovation');
await page.type('#field-message', 'Un piso estrecho con una escalera oscura que queremos abrir al patio interior.');
await page.click('#field-consent');
await Promise.all([
  page.waitForNavigation({ waitUntil: 'networkidle0' }),
  page.click('button[type="submit"]'),
]);
report.interactions.esSubmit = {
  url: page.url(),
  heading: await page.$eval('h1', (el) => el.textContent.trim()),
  reference: await page.evaluate(() => document.body.textContent.match(/RND-\d{8}-[0-9A-F]{4}/)?.[0] ?? null),
};
await page.screenshot({ path: join(SHOTS, 'es-thankyou.png') });
report.shots.push(join(SHOTS, 'es-thankyou.png'));

// --- keyboard -------------------------------------------------------------
await page.goto(`${BASE}/es`, { waitUntil: 'networkidle0' });
await page.keyboard.press('Tab');
report.interactions.firstTab = await page.evaluate(() => ({
  text: document.activeElement.textContent.trim().slice(0, 40),
  outline: getComputedStyle(document.activeElement).outlineWidth,
}));
await page.keyboard.press('Enter');
report.interactions.skipTarget = await page.evaluate(() => document.activeElement.id);

// --- 200% text zoom -------------------------------------------------------
await page.setViewport({ width: 640, height: 900, deviceScaleFactor: 2 });
await page.goto(`${BASE}/projets/casa-curva`, { waitUntil: 'networkidle0' });
report.interactions.zoom = await page.evaluate(() => {
  const d = document.documentElement;
  return { clientW: d.clientWidth, scrollW: d.scrollWidth };
});

await browser.close();
await writeFile(join(SHOTS, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ overflow: report.overflow.length, consoleErrors: report.consoleErrors.length, interactions: report.interactions }, null, 2));
