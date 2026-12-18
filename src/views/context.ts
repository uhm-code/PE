import type { Locale, RouteSet } from '../i18n/locales.ts';
import type { Strings } from '../i18n/fr.ts';
import type { Content } from '../i18n/types.ts';
import type { JournalEntry, Project } from '../data/projects.ts';
import { formatDate, formatNumber } from '../i18n/index.ts';

/** Everything a view needs, resolved for one locale and one request. */
export interface Ctx {
  locale: Locale;
  s: Strings;
  content: Content;
  projects: Project[];
  journal: JournalEntry[];
  path: string;
  links: RouteSet;
  alternates: Record<Locale, string>;
  /** Absolute origin, e.g. https://pe-mocha.vercel.app — for canonical and hreflang. */
  origin: string;
}

export function number(ctx: Ctx, value: number): string {
  return formatNumber(value, ctx.locale);
}

export function date(ctx: Ctx, iso: string): string {
  return formatDate(iso, ctx.locale);
}
