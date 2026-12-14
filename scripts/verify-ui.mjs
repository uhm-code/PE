/**
 * Real-browser verification with the locally installed Chrome.
 * Run with: node scripts/verify-ui.mjs [baseUrl]
 */
import puppeteer from 'puppeteer-core';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4400';
const SHOTS = join(process.cwd(), 'shots');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const PAGES = [
  ['/', 'home'],
  ['/projects', 'projects'],
  ['/projects?q=timber', 'projects-search'],
  ['/projects/casa-curva', 'project-detail'],
  ['/studio', 'studio'],
  ['/journal', 'journal'],
  ['/contact', 'contact'],
  ['/nope', 'notfound'],
];
const WIDTHS = [320, 375, 414, 768, 1024, 1280, 1440, 1920];

const report = { overflow: [], consoleErrors: [], interactions: {}, shots: [] };

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
});

await mkdir(SHOTS, { recursive: true });

const page = await browser.newPage();
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') {
    report.consoleErrors.push(`${msg.type()}: ${msg.text()}`);
  }
});
page.on('pageerror', (err) => report.consoleErrors.push(`pageerror: ${err.message}`));
page.on('requestfailed', (req) => report.consoleErrors.push(`requestfailed: ${req.url()}`));

// --- overflow audit -------------------------------------------------------
for (const [path, name] of PAGES) {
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
for (const [path, name] of [['/', 'home'], ['/projects', 'projects'], ['/projects/casa-curva', 'detail'], ['/studio', 'studio'], ['/journal', 'journal'], ['/contact', 'contact']]) {
  for (const [width, suffix] of [[390, 'mobile'], [1440, 'desktop']]) {
    await page.setViewport({ width, height: width < 600 ? 844 : 1000, deviceScaleFactor: 1 });
    await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' });
    const file = join(SHOTS, `${name}-${suffix}.png`);
    await page.screenshot({ path: file, fullPage: suffix === 'desktop' });
    report.shots.push(file);
  }
}

// --- dark theme -----------------------------------------------------------
await page.setViewport({ width: 1280, height: 1000 });
await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
await page.click('[data-theme-toggle]');
await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
report.interactions.themeAfterClick = await page.evaluate(() => ({
  theme: document.documentElement.dataset.theme,
  stored: localStorage.getItem('ronde-theme'),
  pressed: document.querySelector('[data-theme-toggle]').getAttribute('aria-pressed'),
  bodyBg: getComputedStyle(document.body).backgroundColor,
}));
await page.screenshot({ path: join(SHOTS, 'home-dark.png'), fullPage: false });
report.shots.push(join(SHOTS, 'home-dark.png'));
await page.reload({ waitUntil: 'networkidle0' });
report.interactions.themeAfterReload = await page.evaluate(() => document.documentElement.dataset.theme);
await page.click('[data-theme-toggle]');

// --- filtering + search ---------------------------------------------------
await page.goto(`${BASE}/projects`, { waitUntil: 'networkidle0' });
const before = await page.$$eval('.project-grid > li', (els) => els.length);
await page.click('.chips a:nth-child(3)');
await page.waitForFunction(() => location.search.includes('type='));
const afterChip = await page.$$eval('.project-grid > li', (els) => els.length);
report.interactions.filters = { before, afterChip, url: page.url(), chipsActive: await page.$$eval('.chip.is-active', (e) => e.length) };

await page.goto(`${BASE}/projects`, { waitUntil: 'networkidle0' });
await page.type('#project-search', 'clay');
await page.click('.search-row button[type="submit"]');
await page.waitForFunction(() => location.search.includes('q=clay'));
report.interactions.search = {
  url: page.url(),
  results: await page.$$eval('.project-grid > li', (e) => e.length),
  line: await page.$eval('.results-line', (el) => el.textContent.trim()),
};

// empty state
await page.goto(`${BASE}/projects?q=zzzz`, { waitUntil: 'networkidle0' });
report.interactions.emptyState = await page.$eval('.empty-title', (el) => el.textContent.trim());

// --- contact form: client validation then real submit ---------------------
await page.goto(`${BASE}/contact`, { waitUntil: 'networkidle0' });
await page.click('button[type="submit"]');
await page.waitForSelector('.error-summary');
report.interactions.clientValidation = await page.evaluate(() => ({
  summary: document.querySelector('.error-summary-title').textContent.trim(),
  errors: [...document.querySelectorAll('.field-error')].map((e) => e.textContent.trim()),
  focused: document.activeElement.id,
  ariaInvalid: [...document.querySelectorAll('[aria-invalid="true"]')].map((e) => e.id),
}));

await page.type('#field-name', 'Ilse Tester');
await page.type('#field-email', 'ilse@example.com');
await page.select('#field-projectType', 'Renovation');
await page.type('#field-message', 'A narrow townhouse with a dark stair. We would like to open it to the courtyard and soften the landing.');
await page.click('#field-consent');
const countText = await page.$eval('[data-message-count]', (el) => el.textContent);
await Promise.all([
  page.waitForNavigation({ waitUntil: 'networkidle0' }),
  page.click('button[type="submit"]'),
]);
report.interactions.submit = {
  url: page.url(),
  heading: await page.$eval('h1', (el) => el.textContent.trim()),
  reference: await page.evaluate(() => document.body.textContent.match(/RND-\d{8}-[0-9A-F]{4}/)?.[0] ?? null),
  charCount: countText,
};
await page.screenshot({ path: join(SHOTS, 'thankyou.png') });
report.shots.push(join(SHOTS, 'thankyou.png'));

// --- keyboard: skip link ------------------------------------------------
await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
await page.keyboard.press('Tab');
report.interactions.firstTab = await page.evaluate(() => ({
  tag: document.activeElement.tagName,
  text: document.activeElement.textContent.trim().slice(0, 40),
  outline: getComputedStyle(document.activeElement).outlineWidth,
}));
await page.keyboard.press('Enter');
report.interactions.skipLinkTarget = await page.evaluate(() => document.activeElement.id || document.activeElement.tagName);

// --- 200% text zoom (approximated by halving the viewport) --------------
await page.setViewport({ width: 640, height: 900, deviceScaleFactor: 2 });
await page.goto(`${BASE}/projects/casa-curva`, { waitUntil: 'networkidle0' });
report.interactions.zoomOverflow = await page.evaluate(() => {
  const d = document.documentElement;
  return { clientW: d.clientWidth, scrollW: d.scrollWidth };
});

await browser.close();
await writeFile(join(SHOTS, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
