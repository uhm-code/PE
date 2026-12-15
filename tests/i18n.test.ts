/**
 * Locale integrity: every locale must expose the same keys, the same project
 * slugs and the same journal structure as the original French pack.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { fr } from '../src/i18n/fr.ts';
import { en } from '../src/i18n/en.ts';
import { es } from '../src/i18n/es.ts';
import { it } from '../src/i18n/it.ts';
import { frContent } from '../src/i18n/fr-content.ts';
import { enContent } from '../src/i18n/en-content.ts';
import { esContent } from '../src/i18n/es-content.ts';
import { itContent } from '../src/i18n/it-content.ts';
import { PROJECT_BASE, JOURNAL_BASE, projectsFor, journalFor } from '../src/data/projects.ts';
import {
  LOCALES,
  DEFAULT_LOCALE,
  ROUTES,
  LOCALE_TAG,
  matchRoute,
  pathFor,
  alternatePaths,
  LEGACY_REDIRECTS,
} from '../src/i18n/locales.ts';
import { formatDate, formatNumber, packFor } from '../src/i18n/index.ts';

function paths(value: unknown, prefix = ''): string[] {
  if (value === null || typeof value !== 'object') return [prefix];
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => paths(item, `${prefix}[${index}]`));
  }
  return Object.entries(value as Record<string, unknown>).flatMap(([key, item]) =>
    paths(item, prefix ? `${prefix}.${key}` : key),
  );
}

function shape(value: unknown): string {
  if (typeof value === 'function') return 'function';
  if (Array.isArray(value)) return 'array';
  if (value === null) return 'null';
  return typeof value;
}

const packs = {
  fr: { strings: fr, content: frContent },
  en: { strings: en, content: enContent },
  es: { strings: es, content: esContent },
  it: { strings: it, content: itContent },
} as const;

/** Every locale except the original French, so a new language is never skipped. */
const TRANSLATED = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);

test('every locale has exactly the French key set', () => {
  const base = paths(fr).sort();
  for (const locale of TRANSLATED) {
    assert.deepEqual(paths(packs[locale].strings).sort(), base, `${locale} strings differ from fr`);
  }
});

test('every locale has the same content keys', () => {
  const base = paths(frContent).sort();
  for (const locale of TRANSLATED) {
    assert.deepEqual(paths(packs[locale].content).sort(), base, `${locale} content differs from fr`);
  }
});

test('key types match across locales (functions stay functions)', () => {
  const compare = (a: unknown, b: unknown, path: string): void => {
    assert.equal(shape(b), shape(a), `${path}: type differs`);
    if (shape(a) === 'object') {
      for (const key of Object.keys(a as object)) {
        compare(
          (a as Record<string, unknown>)[key],
          (b as Record<string, unknown>)[key],
          `${path}.${key}`,
        );
      }
    }
    if (shape(a) === 'array') {
      const arrA = a as unknown[];
      const arrB = b as unknown[];
      assert.equal(arrB.length, arrA.length, `${path}: array length differs`);
      arrA.forEach((item, index) => compare(item, arrB[index], `${path}[${index}]`));
    }
  };
  for (const locale of TRANSLATED) {
    compare(fr, packs[locale].strings, locale);
    compare(frContent, packs[locale].content, locale);
  }
});

test('no translated string is left empty', () => {
  for (const locale of LOCALES) {
    const walk = (value: unknown, path: string): void => {
      if (typeof value === 'string') {
        assert.ok(value.trim().length > 0, `${locale}: empty string at ${path}`);
        return;
      }
      if (Array.isArray(value)) {
        value.forEach((item, index) => walk(item, `${path}[${index}]`));
        return;
      }
      if (value && typeof value === 'object') {
        for (const [key, item] of Object.entries(value)) walk(item, `${path}.${key}`);
      }
    };
    walk(packs[locale].strings, `${locale}.strings`);
    walk(packs[locale].content, `${locale}.content`);
  }
});

test('every project and journal entry is translated in every locale', () => {
  for (const locale of LOCALES) {
    const { content } = packFor(locale);
    for (const base of PROJECT_BASE) {
      const text = content.projects[base.slug];
      assert.ok(text, `${locale} is missing project ${base.slug}`);
      assert.ok(text.title.trim().length > 0, `${locale}/${base.slug} has no title`);
      assert.ok(text.story.length >= 2, `${locale}/${base.slug} needs a story`);
      assert.equal(text.highlights.length, 3, `${locale}/${base.slug} needs 3 highlights`);
      assert.equal(text.materials.length, 3, `${locale}/${base.slug} needs 3 materials`);
    }
    for (const base of JOURNAL_BASE) {
      const entry = content.journal.find((item) => item.slug === base.slug);
      assert.ok(entry, `${locale} is missing journal entry ${base.slug}`);
      assert.ok(entry.title.trim().length > 0);
    }
    assert.equal(projectsFor(content).length, PROJECT_BASE.length);
    assert.equal(journalFor(content).length, JOURNAL_BASE.length);
  }
});

test('French is the default locale and lives at the root', () => {
  assert.equal(DEFAULT_LOCALE, 'fr');
  assert.equal(ROUTES.fr.home, '/');
  assert.equal(pathFor('fr', 'projects'), '/projets');
  assert.equal(pathFor('en', 'projects'), '/en/projects');
  assert.equal(pathFor('es', 'projects'), '/es/proyectos');
  assert.equal(pathFor('fr', 'project', 'casa-curva'), '/projets/casa-curva');
});

test('every route of every locale resolves', () => {
  for (const locale of LOCALES) {
    assert.deepEqual(matchRoute(pathFor(locale, 'home')), {
      locale,
      page: 'home',
      path: pathFor(locale, 'home'),
    });
    for (const page of ['projects', 'studio', 'journal', 'contact', 'thankYou'] as const) {
      assert.equal(matchRoute(pathFor(locale, page))?.locale, locale, `${locale}/${page}`);
      assert.equal(matchRoute(pathFor(locale, page))?.page, page, `${locale}/${page}`);
    }
    const project = matchRoute(pathFor(locale, 'project', 'casa-curva'));
    assert.equal(project?.page, 'project');
    assert.equal(project?.slug, 'casa-curva');
  }
});

test('unknown paths and malformed slugs do not resolve', () => {
  assert.equal(matchRoute('/nope'), null);
  assert.equal(matchRoute('/projets/')?.page, 'projects');
  assert.equal(matchRoute('/projets/')?.page, 'projects', 'trailing slash is tolerated');
  assert.equal(matchRoute('/projets/../etc/passwd'), null);
  assert.equal(matchRoute('/projets/CA-SA'), null, 'slugs are lowercase');
  assert.equal(matchRoute('/en/projects/')?.locale, 'en');
});

test('alternatePaths gives one canonical URL per locale', () => {
  const match = matchRoute('/es/proyectos/casa-curva')!;
  const alternates = alternatePaths(match);
  assert.equal(alternates.fr, '/projets/casa-curva');
  assert.equal(alternates.en, '/en/projects/casa-curva');
  assert.equal(alternates.es, '/es/proyectos/casa-curva');
  assert.equal(alternates.it, '/it/progetti/casa-curva');
  assert.equal(Object.keys(alternates).length, LOCALES.length);
});

test('locale tags are valid BCP 47 language subtags', () => {
  for (const locale of LOCALES) {
    assert.match(LOCALE_TAG[locale], /^[a-z]{2}$/);
  }
});

test('legacy English URLs are redirected', () => {
  assert.equal(LEGACY_REDIRECTS['/projects'], '/projets');
  assert.equal(LEGACY_REDIRECTS['/studio'], '/agence');
  assert.equal(LEGACY_REDIRECTS['/contact/thank-you'], '/contact/merci');
});

test('dates and numbers follow the locale', () => {
  assert.match(formatDate('2025-11-04', 'fr'), /4 novembre 2025/);
  assert.match(formatDate('2025-11-04', 'en'), /4 November 2025/);
  assert.match(formatDate('2025-11-04', 'es'), /4 de noviembre de 2025/);
  assert.match(formatDate('2025-11-04', 'it'), /4 novembre 2025/);
  assert.notEqual(formatNumber(7256, 'fr'), formatNumber(7256, 'en'));
});
