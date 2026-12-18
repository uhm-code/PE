import { html, raw, type SafeHtml } from '../lib/html.ts';
import { LOCALES, LOCALE_LABEL, LOCALE_TAG, type PageKey } from '../i18n/locales.ts';
import type { Ctx } from './context.ts';

export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
  /** Extra <head> content (e.g. structured data). */
  head?: SafeHtml;
}

export interface LayoutOptions {
  ctx: Ctx;
  meta: PageMeta;
  nonce: string;
  body: SafeHtml;
  page: PageKey;
}

const iconSun = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.4 5.4l1.9 1.9M16.7 16.7l1.9 1.9M18.6 5.4l-1.9 1.9M7.3 16.7l-1.9 1.9"/></svg>`;
const iconMoon = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.6 8.6 0 1 0 10.4 10.4Z"/></svg>`;

export function layout({ ctx, meta, nonce, body, page }: LayoutOptions): SafeHtml {
  const { s, links, alternates, locale, origin } = ctx;
  const title =
    page === 'home' ? `${s.site.name} — ${s.site.tagline}` : `${meta.title} — ${s.site.name}`;

  const nav = [
    { href: links.projects, label: s.nav.work, key: 'projects' },
    { href: links.studio, label: s.nav.studio, key: 'studio' },
    { href: links.journal, label: s.nav.journal, key: 'journal' },
    { href: links.contact, label: s.nav.contact, key: 'contact' },
  ];

  const isCurrent = (key: string): boolean => {
    if (key === 'projects') return page === 'projects' || page === 'project';
    return page === key;
  };

  return html`<!doctype html>
<html lang="${LOCALE_TAG[locale]}" data-theme="auto">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${title}</title>
<meta name="description" content="${meta.description}" />
<link rel="canonical" href="${origin}${alternates[locale]}" />
${LOCALES.map(
  (alt) =>
    html`<link rel="alternate" hreflang="${LOCALE_TAG[alt]}" href="${origin}${alternates[alt]}" />
`,
)}
<link rel="alternate" hreflang="x-default" href="${origin}${alternates.fr}" />
<meta name="color-scheme" content="light dark" />
<meta name="theme-color" content="#f7f1e8" media="(prefers-color-scheme: light)" />
<meta name="theme-color" content="#141210" media="(prefers-color-scheme: dark)" />
${meta.noindex ? raw('<meta name="robots" content="noindex" />') : ''}
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${s.site.name}" />
<meta property="og:title" content="${meta.title}" />
<meta property="og:description" content="${meta.description}" />
<meta property="og:image" content="${origin}/assets/og.svg" />
<meta property="og:url" content="${origin}${alternates[locale]}" />
<meta property="og:locale" content="${LOCALE_TAG[locale]}" />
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
<a class="skip-link" href="#main">${s.a11y.skip}</a>
<header class="site-header">
  <div class="shell header-inner">
    <a class="brand" href="${links.home}" aria-label="${s.a11y.brandHome}">
      <span class="brand-mark" aria-hidden="true"><span></span></span>
      <span class="brand-text">
        <span class="brand-name">${s.site.name}</span>
        <span class="brand-sub">${s.site.tagline}</span>
      </span>
    </a>
    <div class="header-tools">
      <nav class="nav" id="site-nav" aria-label="${s.a11y.mainNav}">
        <ul class="nav-list">
          ${nav.map(
            (item) => html`<li><a class="nav-link" href="${item.href}"${
              isCurrent(item.key) ? raw(' aria-current="page"') : ''
            }>${item.label}</a></li>`,
          )}
        </ul>
      </nav>
      <nav class="lang" aria-label="${s.a11y.langNav}">
        <ul class="lang-list">
          ${LOCALES.map(
            (alt) => html`<li><a class="lang-link${alt === locale ? ' is-active' : ''}" href="${alternates[alt]}" hreflang="${LOCALE_TAG[alt]}" lang="${LOCALE_TAG[alt]}"${
              alt === locale ? raw(' aria-current="true"') : ''
            }><span aria-hidden="true">${LOCALE_TAG[alt].toUpperCase()}</span><span class="visually-hidden">${LOCALE_LABEL[alt]}${
              alt === locale ? ` — ${s.a11y.currentLanguage}` : ''
            }</span></a></li>`,
          )}
        </ul>
      </nav>
      <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="false" data-label-light="${s.a11y.themeToLight}" data-label-dark="${s.a11y.themeToDark}">
        <span class="theme-icon theme-icon-sun" aria-hidden="true">${raw(iconSun)}</span>
        <span class="theme-icon theme-icon-moon" aria-hidden="true">${raw(iconMoon)}</span>
        <span class="visually-hidden" data-theme-label>${s.a11y.themeToDark}</span>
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
      <p class="footer-word">${s.site.name}</p>
      <p class="footer-note">${s.footer.note}</p>
    </div>
    <div class="footer-cols">
      <div>
        <h2 class="footer-heading">${s.footer.studioHeading}</h2>
        <ul class="footer-list">
          <li><a href="${links.projects}">${s.footer.workLink}</a></li>
          <li><a href="${links.studio}">${s.footer.aboutLink}</a></li>
          <li><a href="${links.journal}">${s.footer.journalLink}</a></li>
          <li><a href="${links.contact}">${s.footer.enquiries}</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer-heading">${s.footer.contactHeading}</h2>
        <ul class="footer-list">
          <li><a href="mailto:${s.site.email}">${s.site.email}</a></li>
          <li><a href="tel:${s.site.phoneHref}">${s.site.phone}</a></li>
          <li>${s.footer.address}</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="shell footer-legal">
    <p>${s.footer.legal(new Date().getFullYear())}</p>
    <p><a href="#main">${s.footer.backToTop}</a></p>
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
