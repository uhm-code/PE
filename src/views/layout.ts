import { html, raw, type SafeHtml } from '../lib/html.ts';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Extra <head> content (e.g. structured data). */
  head?: SafeHtml;
  noindex?: boolean;
}

export interface LayoutOptions {
  meta: PageMeta;
  nonce: string;
  body: SafeHtml;
}

const SITE = 'Atelier Ronde';

const NAV = [
  { href: '/projects', label: 'Work' },
  { href: '/studio', label: 'Studio' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
];

function isCurrent(path: string, href: string): boolean {
  if (href === '/projects') return path === '/projects' || path.startsWith('/projects/');
  return path === href;
}

const iconSun = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.4 5.4l1.9 1.9M16.7 16.7l1.9 1.9M18.6 5.4l-1.9 1.9M7.3 16.7l-1.9 1.9"/></svg>`;
const iconMoon = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.6 8.6 0 1 0 10.4 10.4Z"/></svg>`;

export function layout({ meta, nonce, body }: LayoutOptions): SafeHtml {
  const title = meta.path === '/' ? `${SITE} — architecture in round and harmonious form` : `${meta.title} — ${SITE}`;

  return html`<!doctype html>
<html lang="en" data-theme="auto">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${title}</title>
<meta name="description" content="${meta.description}" />
<link rel="canonical" href="${meta.path}" />
<meta name="color-scheme" content="light dark" />
<meta name="theme-color" content="#f7f1e8" media="(prefers-color-scheme: light)" />
<meta name="theme-color" content="#141210" media="(prefers-color-scheme: dark)" />
${meta.noindex ? raw('<meta name="robots" content="noindex" />') : ''}
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${SITE}" />
<meta property="og:title" content="${meta.title}" />
<meta property="og:description" content="${meta.description}" />
<meta property="og:image" content="/assets/og.svg" />
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
<link rel="stylesheet" href="/assets/styles.css" />
<script nonce="${nonce}">
(function () {
  try {
    var stored = localStorage.getItem('ronde-theme');
    var system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var theme = stored === 'light' || stored === 'dark' ? stored : system;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themeChoice = stored || 'auto';
  } catch (e) {}
})();
</script>
${meta.head ?? ''}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="shell header-inner">
    <a class="brand" href="/" aria-label="Atelier Ronde — home">
      <span class="brand-mark" aria-hidden="true"><span></span></span>
      <span class="brand-text">
        <span class="brand-name">Atelier Ronde</span>
        <span class="brand-sub">Mirea Solano · architect</span>
      </span>
    </a>
    <div class="header-tools">
      <nav class="nav" id="site-nav" aria-label="Main">
        <ul class="nav-list">
          ${NAV.map(
            (item) => html`<li><a class="nav-link" href="${item.href}"${
              isCurrent(meta.path, item.href) ? raw(' aria-current="page"') : ''
            }>${item.label}</a></li>`,
          )}
        </ul>
      </nav>
      <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="false">
        <span class="theme-icon theme-icon-sun" aria-hidden="true">${raw(iconSun)}</span>
        <span class="theme-icon theme-icon-moon" aria-hidden="true">${raw(iconMoon)}</span>
        <span class="visually-hidden" data-theme-label>Switch to dark theme</span>
      </button>
    </div>
  </div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-footer">
  <div class="shell footer-inner">
    <div class="footer-brand">
      <p class="footer-word">Atelier Ronde</p>
      <p class="footer-note">A small studio for buildings that curve. Founded 2011 in Lisbon, working across Europe, North Africa and Japan.</p>
    </div>
    <div class="footer-cols">
      <div>
        <h2 class="footer-heading">Studio</h2>
        <ul class="footer-list">
          <li><a href="/projects">Work</a></li>
          <li><a href="/studio">About the studio</a></li>
          <li><a href="/journal">Journal</a></li>
          <li><a href="/contact">Enquiries</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer-heading">Contact</h2>
        <ul class="footer-list">
          <li><a href="mailto:studio@atelier-ronde.example">studio@atelier-ronde.example</a></li>
          <li><a href="tel:+351210000000">+351 21 000 0000</a></li>
          <li>Rua da Curva 14, 1200-109 Lisboa</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="shell footer-legal">
    <p>© ${new Date().getFullYear()} Atelier Ronde. Demonstration site — projects, clients and awards are fictional.</p>
    <p><a href="#main">Back to top</a></p>
  </div>
</footer>
<script src="/assets/app.js" defer></script>
</body>
</html>`;
}

export function sectionHeading(opts: {
  eyebrow?: string;
  title: string;
  lede?: string;
  id?: string;
}): SafeHtml {
  return html`<div class="section-head">
  ${opts.eyebrow ? html`<p class="eyebrow">${opts.eyebrow}</p>` : ''}
  <h2 class="section-title"${opts.id ? raw(` id="${opts.id}"`) : ''}>${opts.title}</h2>
  ${opts.lede ? html`<p class="section-lede">${opts.lede}</p>` : ''}
</div>`;
}
