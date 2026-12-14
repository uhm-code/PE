import { html, raw, each, type SafeHtml } from '../lib/html.ts';
import { PROJECTS, TYPOLOGIES, neighbours, type Project } from '../data/projects.ts';
import { planSvg } from '../lib/plan.ts';
import { isFiltered, queryString, SORT_KEYS, SORT_LABELS, type Filters } from '../lib/query.ts';
import { sectionHeading } from './layout.ts';

export function projectCard(project: Project): SafeHtml {
  return html`<article class="card">
  <a class="card-link" href="/projects/${project.slug}">
    <span class="card-art">
      ${raw(planSvg(project.planSeed, { label: `Plan of ${project.title}`, annotations: false }))}
    </span>
    <span class="card-body">
      <span class="card-kicker">${project.typology} · ${project.year}</span>
      <span class="card-title">${project.title}</span>
      <span class="card-summary">${project.summary}</span>
      <span class="card-foot">${project.location} · ${project.areaM2.toLocaleString('en-GB')} m²</span>
    </span>
  </a>
</article>`;
}

export function projectsPage(filters: Filters, results: readonly Project[]): SafeHtml {
  const count = results.length;
  const total = PROJECTS.length;

  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">Work</p>
    <h1 class="page-title">Every building, and the shape it argued for</h1>
    <p class="page-lede">
      ${total} projects from 2018 to now. Filter by kind of building, or search for a place,
      a material or a word you are curious about.
    </p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell">
    <form class="filters" method="get" action="/projects" role="search" aria-label="Filter projects">
      <div class="filter-search">
        <label class="field-label" for="project-search">Search projects</label>
        <div class="search-row">
          <input class="input" type="search" id="project-search" name="q" value="${filters.q}"
                 placeholder="Oaxaca, timber, courtyard…" autocomplete="off" />
          <button class="btn btn-primary" type="submit">Search</button>
        </div>
      </div>

      <div class="filter-sort">
        <label class="field-label" for="project-sort">Sort by</label>
        <select class="input select" id="project-sort" name="sort" data-autosubmit>
          ${each(SORT_KEYS, (key) => html`<option value="${key}"${raw(
            key === filters.sort ? ' selected' : '',
          )}>${SORT_LABELS[key]}</option>`)}
        </select>
        <noscript><button class="btn btn-ghost" type="submit">Apply</button></noscript>
      </div>

      ${filters.typology !== 'all'
        ? html`<input type="hidden" name="type" value="${filters.typology}" />`
        : ''}
    </form>

    <div class="chips" role="group" aria-label="Filter by building type">
      <a class="chip${filters.typology === 'all' ? ' is-active' : ''}" href="/projects${queryString({ ...filters, typology: 'all' })}"${raw(
        filters.typology === 'all' ? ' aria-current="true"' : '',
      )}>All types</a>
      ${each(TYPOLOGIES, (type) => html`<a class="chip${filters.typology === type ? ' is-active' : ''}" href="/projects${queryString(
        { ...filters, typology: type },
      )}"${raw(filters.typology === type ? ' aria-current="true"' : '')}>${type}</a>`)}
    </div>

    <p class="results-line" role="status" aria-live="polite">
      ${count === 0
        ? html`No projects match ${filters.q ? html`“${filters.q}”` : 'these filters'}.`
        : html`Showing <strong>${count}</strong> of ${total} projects${
            filters.q ? html` for “${filters.q}”` : ''
          }${filters.typology !== 'all' ? html` in ${filters.typology}` : ''}.`}
    </p>

    ${count === 0
      ? html`<div class="empty-state">
          <p class="empty-title">Nothing curved quite like that — yet.</p>
          <p class="empty-body">Try a broader search, or clear the filters and browse everything.</p>
          <a class="btn btn-primary" href="/projects">Clear filters</a>
        </div>`
      : html`<ul class="project-grid">
          ${each(results, (project) => html`<li>${projectCard(project)}</li>`)}
        </ul>`}

    ${isFiltered(filters) && count > 0
      ? html`<p class="section-more"><a class="link-arrow" href="/projects">Clear filters<span aria-hidden="true">→</span></a></p>`
      : ''}
  </div>
</section>
`;
}

export function projectPage(project: Project): SafeHtml {
  const { prev, next } = neighbours(project.slug);
  const related = PROJECTS.filter(
    (p) => p.slug !== project.slug && p.typology === project.typology,
  ).slice(0, 2);

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    dateCreated: String(project.year),
    locationCreated: project.location,
    creator: { '@type': 'Organization', name: 'Atelier Ronde' },
  }).replace(/</g, '\\u003c');

  return html`
<article class="project">
  <header class="page-head">
    <div class="shell">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href="/projects">Work</a></li>
          <li aria-current="page">${project.title}</li>
        </ol>
      </nav>
      <p class="eyebrow">${project.typology} · ${project.year}</p>
      <h1 class="page-title">${project.title}</h1>
      <p class="page-lede">${project.subtitle}</p>
      <p class="project-place">${project.location} · ${project.status}</p>
    </div>
  </header>

  <div class="shell project-hero">
    <div class="project-plan">
      ${raw(planSvg(project.planSeed, { label: `Plan drawing of ${project.title}` }))}
      <p class="plan-caption">Generated plan drawing — ${project.title}, ${project.year}. Not to scale.</p>
    </div>
    <dl class="facts">
      <div><dt>Client</dt><dd>${project.client}</dd></div>
      <div><dt>Location</dt><dd>${project.location}</dd></div>
      <div><dt>Year</dt><dd>${project.year}</dd></div>
      <div><dt>Status</dt><dd>${project.status}</dd></div>
      <div><dt>Area</dt><dd>${project.areaM2.toLocaleString('en-GB')} m²</dd></div>
      <div><dt>Materials</dt><dd>${project.materials.join(', ')}</dd></div>
      ${project.awards.length
        ? html`<div><dt>Recognition</dt><dd>${project.awards.join('; ')}</dd></div>`
        : ''}
    </dl>
  </div>

  <div class="shell project-body">
    <div class="prose">
      ${each(project.story, (paragraph) => html`<p>${paragraph}</p>`)}
    </div>
    <aside class="project-aside">
      <h2 class="aside-title">What the drawings had to solve</h2>
      <ul class="ticks">
        ${each(project.highlights, (item) => html`<li>${item}</li>`)}
      </ul>
    </aside>
  </div>

  <nav class="shell project-nav" aria-label="More projects">
    <a class="project-nav-link" href="/projects/${prev.slug}">
      <span class="project-nav-dir">Previous</span>
      <span class="project-nav-title">${prev.title}</span>
    </a>
    <a class="project-nav-link project-nav-next" href="/projects/${next.slug}">
      <span class="project-nav-dir">Next</span>
      <span class="project-nav-title">${next.title}</span>
    </a>
  </nav>

  ${related.length
    ? html`<section class="section" aria-labelledby="related">
        <div class="shell">
          ${sectionHeading({ eyebrow: 'More in this vein', title: `Other ${project.typology.toLowerCase()} work`, id: 'related' })}
          <ul class="project-grid">
            ${each(related, (item) => html`<li>${projectCard(item)}</li>`)}
          </ul>
        </div>
      </section>`
    : ''}
</article>
`;
}
