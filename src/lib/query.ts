/**
 * URL-driven filtering, searching and sorting for the project index.
 * Pure functions so the same logic is used by the server and the tests.
 */

import { PROJECTS, TYPOLOGIES, type Project, type Typology } from '../data/projects.ts';

export const SORT_KEYS = ['year-desc', 'year-asc', 'area-desc', 'area-asc', 'title-asc'] as const;
export type SortKey = (typeof SORT_KEYS)[number];

export const SORT_LABELS: Record<SortKey, string> = {
  'year-desc': 'Newest first',
  'year-asc': 'Oldest first',
  'area-desc': 'Largest first',
  'area-asc': 'Smallest first',
  'title-asc': 'A–Z',
};

export interface Filters {
  q: string;
  typology: Typology | 'all';
  sort: SortKey;
}

export const DEFAULT_FILTERS: Filters = { q: '', typology: 'all', sort: 'year-desc' };

/** Parse and validate filters from a query string; unknown values fall back. */
export function parseFilters(params: URLSearchParams): Filters {
  const rawQ = (params.get('q') ?? '').trim().slice(0, 80);
  const rawType = params.get('type') ?? 'all';
  const rawSort = params.get('sort') ?? 'year-desc';

  const typology: Typology | 'all' = (TYPOLOGIES as readonly string[]).includes(rawType)
    ? (rawType as Typology)
    : 'all';
  const sort: SortKey = (SORT_KEYS as readonly string[]).includes(rawSort)
    ? (rawSort as SortKey)
    : 'year-desc';

  return { q: rawQ, typology, sort };
}

function haystack(p: Project): string {
  return [p.title, p.subtitle, p.location, p.summary, p.typology, ...p.materials]
    .join(' ')
    .toLowerCase();
}

export function filterProjects(
  projects: readonly Project[] = PROJECTS,
  filters: Filters = DEFAULT_FILTERS,
): Project[] {
  const terms = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
  const matched = projects.filter((p) => {
    if (filters.typology !== 'all' && p.typology !== filters.typology) return false;
    if (terms.length === 0) return true;
    const hay = haystack(p);
    return terms.every((t) => hay.includes(t));
  });

  const sorted = [...matched];
  switch (filters.sort) {
    case 'year-asc':
      sorted.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
      break;
    case 'area-desc':
      sorted.sort((a, b) => b.areaM2 - a.areaM2);
      break;
    case 'area-asc':
      sorted.sort((a, b) => a.areaM2 - b.areaM2);
      break;
    case 'title-asc':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'year-desc':
    default:
      sorted.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
      break;
  }
  return sorted;
}

export function isFiltered(filters: Filters): boolean {
  return filters.q !== '' || filters.typology !== 'all';
}

/** Build a query string for the project index, merging a patch. */
export function queryString(filters: Partial<Filters>): string {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.typology && filters.typology !== 'all') params.set('type', filters.typology);
  if (filters.sort && filters.sort !== 'year-desc') params.set('sort', filters.sort);
  const s = params.toString();
  return s ? `?${s}` : '';
}
