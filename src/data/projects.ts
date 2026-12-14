/**
 * Language-neutral project and journal records.
 *
 * Everything a reader sees lives in src/i18n/<locale>-content.ts, keyed by the
 * slugs below; this file only carries facts that do not change with language.
 */

import type { Content, JournalText, ProjectText, StatusKey, TypologyKey } from '../i18n/types.ts';

export interface ProjectBase {
  slug: string;
  year: number;
  typology: TypologyKey;
  status: StatusKey;
  areaM2: number;
  /** Deterministic seed for the generated plan drawing. */
  planSeed: number;
}

export interface JournalBase {
  slug: string;
  date: string;
  readingMinutes: number;
}

export const PROJECT_BASE: readonly ProjectBase[] = [
  { slug: 'casa-curva', year: 2023, typology: 'residential', status: 'completed', areaM2: 210, planSeed: 1187 },
  { slug: 'paviljoen-rond', year: 2021, typology: 'cultural', status: 'completed', areaM2: 340, planSeed: 4021 },
  { slug: 'teahouse-of-nine-arcs', year: 2019, typology: 'cultural', status: 'completed', areaM2: 62, planSeed: 7733 },
  { slug: 'cupula-library', year: 2022, typology: 'civic', status: 'completed', areaM2: 1850, planSeed: 2560 },
  { slug: 'the-clay-ring', year: 2024, typology: 'hospitality', status: 'completed', areaM2: 920, planSeed: 9184 },
  { slug: 'rotunda-bathhouse', year: 2018, typology: 'civic', status: 'completed', areaM2: 1240, planSeed: 6312 },
  { slug: 'silo-sonata', year: 2020, typology: 'reuse', status: 'completed', areaM2: 2600, planSeed: 3477 },
  { slug: 'sunroom-for-two', year: 2025, typology: 'residential', status: 'inProgress', areaM2: 34, planSeed: 8815 },
];

export const JOURNAL_BASE: readonly JournalBase[] = [
  { slug: 'against-the-right-angle', date: '2025-11-04', readingMinutes: 5 },
  { slug: 'nine-arcs-nine-depths', date: '2025-08-19', readingMinutes: 4 },
  { slug: 'what-the-silo-kept', date: '2025-05-02', readingMinutes: 6 },
  { slug: 'notes-on-a-round-house', date: '2024-02-27', readingMinutes: 7 },
];

export const TYPOLOGY_KEYS: readonly TypologyKey[] = [
  'residential',
  'cultural',
  'civic',
  'hospitality',
  'reuse',
];

export interface Project extends ProjectBase, ProjectText {}
export interface JournalEntry extends JournalBase, JournalText {}

/** Resolve the project list for one locale's content. */
export function projectsFor(content: Content): Project[] {
  return PROJECT_BASE.map((base) => {
    const text = content.projects[base.slug];
    if (!text) throw new Error(`missing project text for ${base.slug}`);
    return { ...base, ...text };
  });
}

/** Resolve the journal list for one locale's content. */
export function journalFor(content: Content): JournalEntry[] {
  return JOURNAL_BASE.map((base) => {
    const text = content.journal.find((entry) => entry.slug === base.slug);
    if (!text) throw new Error(`missing journal text for ${base.slug}`);
    return { ...base, ...text };
  });
}

export function getProject(projects: readonly Project[], slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function neighbours(
  projects: readonly Project[],
  slug: string,
): { prev: Project; next: Project } {
  const index = projects.findIndex((project) => project.slug === slug);
  const count = projects.length;
  return {
    prev: projects[(index - 1 + count) % count]!,
    next: projects[(index + 1) % count]!,
  };
}
