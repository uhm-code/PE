/**
 * Shapes shared by every locale pack. The French pack defines the canonical
 * shape (see fr.ts); en/es must match it key for key, which
 * tests/i18n.test.ts enforces at runtime.
 */

export type Locale = 'fr' | 'en' | 'es' | 'it';

export interface ProjectText {
  title: string;
  subtitle: string;
  location: string;
  client: string;
  materials: string[];
  summary: string;
  story: string[];
  highlights: string[];
  awards: string[];
}

export interface JournalText {
  slug: string;
  title: string;
  body: string[];
}

export interface Content {
  projects: Record<string, ProjectText>;
  journal: JournalText[];
}

export type TypologyKey = 'residential' | 'cultural' | 'civic' | 'hospitality' | 'reuse';
export type StatusKey = 'completed' | 'inProgress';
export type ProjectTypeKey =
  | 'house'
  | 'renovation'
  | 'reuse'
  | 'civic'
  | 'hospitality'
  | 'competition';
export type BudgetKey = 'under100' | '100to250' | '250to750' | 'over750' | 'undefined';
export type SortKey = 'year-desc' | 'year-asc' | 'area-desc' | 'area-asc' | 'title-asc';
