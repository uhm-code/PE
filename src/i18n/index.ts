/** Locale packs and locale-aware formatting. */

import type { Locale } from './locales.ts';
import { DATE_LOCALE } from './locales.ts';
import type { Content } from './types.ts';
import { fr, type Strings } from './fr.ts';
import { frContent } from './fr-content.ts';
import { en } from './en.ts';
import { enContent } from './en-content.ts';
import { es } from './es.ts';
import { esContent } from './es-content.ts';
import { it } from './it.ts';
import { itContent } from './it-content.ts';

export type { Strings };

export interface Pack {
  strings: Strings;
  content: Content;
}

export const PACKS: Record<Locale, Pack> = {
  fr: { strings: fr, content: frContent },
  en: { strings: en, content: enContent },
  es: { strings: es, content: esContent },
  it: { strings: it, content: itContent },
};

export function packFor(locale: Locale): Pack {
  return PACKS[locale] ?? PACKS.fr;
}

/** "4 février 2026" / "4 February 2026" / "4 de febrero de 2026". */
export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString(DATE_LOCALE[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** 7 256 / 7,256 / 7.256 — grouped by the locale's own convention. */
export function formatNumber(value: number, locale: Locale): string {
  return value.toLocaleString(DATE_LOCALE[locale]);
}
