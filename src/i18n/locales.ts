/**
 * Locales and their URL structure.
 *
 * French is the original language and lives at the root; the other locales are
 * path-prefixed. Segments are translated (fr: /projets, es: /proyectos) because
 * the URL is part of the language.
 */

import type { Locale } from './types.ts';

export type { Locale };

export const LOCALES: readonly Locale[] = ['fr', 'en', 'es', 'it'];
export const DEFAULT_LOCALE: Locale = 'fr';

export const LOCALE_LABEL: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
  it: 'Italiano',
};

/** Value for <html lang> and hreflang. */
export const LOCALE_TAG: Record<Locale, string> = { fr: 'fr', en: 'en', es: 'es', it: 'it' };

/** BCP 47 tags for Intl formatting. */
export const DATE_LOCALE: Record<Locale, string> = {
  fr: 'fr-FR',
  en: 'en-GB',
  es: 'es-ES',
  it: 'it-IT',
};

export type PageKey =
  | 'home'
  | 'projects'
  | 'project'
  | 'studio'
  | 'journal'
  | 'contact'
  | 'thankYou';

export interface RouteSet {
  home: string;
  projects: string;
  /** Prefix for a single project, with trailing slash. */
  projectBase: string;
  studio: string;
  journal: string;
  contact: string;
  thankYou: string;
}

export const ROUTES: Record<Locale, RouteSet> = {
  fr: {
    home: '/',
    projects: '/projets',
    projectBase: '/projets/',
    studio: '/agence',
    journal: '/journal',
    contact: '/contact',
    thankYou: '/contact/merci',
  },
  en: {
    home: '/en',
    projects: '/en/projects',
    projectBase: '/en/projects/',
    studio: '/en/studio',
    journal: '/en/journal',
    contact: '/en/contact',
    thankYou: '/en/contact/thank-you',
  },
  es: {
    home: '/es',
    projects: '/es/proyectos',
    projectBase: '/es/proyectos/',
    studio: '/es/estudio',
    journal: '/es/diario',
    contact: '/es/contacto',
    thankYou: '/es/contacto/gracias',
  },
  it: {
    home: '/it',
    projects: '/it/progetti',
    projectBase: '/it/progetti/',
    studio: '/it/studio',
    journal: '/it/diario',
    contact: '/it/contatti',
    thankYou: '/it/contatti/grazie',
  },
};

export interface RouteMatch {
  locale: Locale;
  page: PageKey;
  slug?: string;
  path: string;
}

const SLUG = /^[a-z0-9-]{1,60}$/;

/** Resolve a pathname to a locale + page, or null when nothing matches. */
export function matchRoute(pathname: string): RouteMatch | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  for (const locale of LOCALES) {
    const routes = ROUTES[locale];

    if (path === routes.home) return { locale, page: 'home', path };
    if (path === routes.projects) return { locale, page: 'projects', path };
    if (path === routes.studio) return { locale, page: 'studio', path };
    if (path === routes.journal) return { locale, page: 'journal', path };
    if (path === routes.contact) return { locale, page: 'contact', path };
    if (path === routes.thankYou) return { locale, page: 'thankYou', path };

    if (path.startsWith(routes.projectBase)) {
      const slug = path.slice(routes.projectBase.length);
      if (SLUG.test(slug)) return { locale, page: 'project', slug, path };
    }
  }
  return null;
}

/** Canonical path for a page in a given locale. */
export function pathFor(locale: Locale, page: PageKey, slug?: string): string {
  const routes = ROUTES[locale];
  if (page === 'project') return `${routes.projectBase}${slug ?? ''}`;
  return routes[page];
}

/** All locale variants of a matched page, for the switcher and hreflang. */
export function alternatePaths(match: RouteMatch): Record<Locale, string> {
  const out = {} as Record<Locale, string>;
  for (const locale of LOCALES) {
    out[locale] = pathFor(locale, match.page, match.slug);
  }
  return out;
}

/** Old English-at-root URLs, redirected so links in the wild keep working. */
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/projects': '/projets',
  '/studio': '/agence',
  '/contact/thank-you': '/contact/merci',
  '/en/projects/': '/en/projects',
};
