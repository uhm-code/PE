import { html, raw, each, type SafeHtml } from '../lib/html.ts';
import { neighbours, TYPOLOGY_KEYS, type Project } from '../data/projects.ts';
import { planSvg } from '../lib/plan.ts';
import {
  isFiltered,
  queryString,
  SORT_KEYS,
  type Filters,
  type SortKey,
} from '../lib/query.ts';
import { sectionHeading } from './layout.ts';
import { number, type Ctx } from './context.ts';

export function projectCard(ctx: Ctx, project: Project): SafeHtml {
  const { s, links } = ctx;
  return html`<article class="card">
  <a class="card-link" href="${links.projectBase}${project.slug}">
    <span class="card-art">
      ${raw(planSvg(project.planSeed, { label: s.projects.cardLabel(project.title), annotations: false }))}
    </span>
    <span class="card-body">
      <span class="card-kicker">${s.typologies[project.typology]} · ${project.year}</span>
      <span class="card-title">${project.title}</span>
      <span class="card-summary">${project.summary}</span>
      <span class="card-foot">${project.location} · ${number(ctx, project.areaM2)} m²</span>
    </span>
  </a>
</article>`;
}

export function projectsPage(ctx: Ctx, filters: Filters, results: readonly Project[]): SafeHtml {
  const { s, links, projects } = ctx;
  const count = results.length;
  const total = projects.length;
  const typeLabel = filters.typology === 'all' ? '' : s.typologies[filters.typology];

  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">${s.projects.eyebrow}</p>
    <h1 class="page-title">${s.projects.title}</h1>
    <p class="page-lede">${s.projects.lede(total)}</p>
    <p class="notice">${s.projects.disclaimer}</p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell">
    <form class="filters" method="get" action="${links.projects}" role="search" aria-label="${s.a11y.filterForm}">
      <div class="filter-search">
        <label class="field-label" for="project-search">${s.projects.searchLabel}</label>
        <div class="search-row">
          <input class="input" type="search" id="project-search" name="q" value="${filters.q}"
                 placeholder="${s.projects.searchPlaceholder}" autocomplete="off" />
          <button class="btn btn-primary" type="submit">${s.projects.searchButton}</button>
        </div>
      </div>

      <div class="filter-sort">
        <label class="field-label" for="project-sort">${s.projects.sortLabel}</label>
        <select class="input select" id="project-sort" name="sort" data-autosubmit>
          ${each(SORT_KEYS, (key: SortKey) => html`<option value="${key}"${raw(
            key === filters.sort ? ' selected' : '',
          )}>${s.sorts[key]}</option>`)}
        </select>
        <noscript><button class="btn btn-ghost" type="submit">${s.projects.apply}</button></noscript>
      </div>

      ${filters.typology !== 'all'
        ? html`<input type="hidden" name="type" value="${filters.typology}" />`
        : ''}
    </form>

    <div class="chips" role="group" aria-label="${s.a11y.filterGroup}">
      <a class="chip${filters.typology === 'all' ? ' is-active' : ''}" href="${links.projects}${queryString({ ...filters, typology: 'all' })}"${raw(
        filters.typology === 'all' ? ' aria-current="true"' : '',
      )}>${s.projects.allTypes}</a>
      ${each(TYPOLOGY_KEYS, (key) => html`<a class="chip${filters.typology === key ? ' is-active' : ''}" href="${links.projects}${queryString(
        { ...filters, typology: key },
      )}"${raw(filters.typology === key ? ' aria-current="true"' : '')}>${s.typologies[key]}</a>`)}
    </div>

    <p class="results-line" role="status" aria-live="polite">
      ${count === 0
        ? html`${filters.q ? s.projects.noneFor(filters.q) : s.projects.noneFilters}`
        : html`${s.projects.showingPrefix}<strong>${count}</strong>${s.projects.showingMiddle(total)}${
            filters.q ? s.projects.showingFor(filters.q) : ''
          }${typeLabel ? s.projects.showingIn(typeLabel) : ''}.`}
    </p>

    ${count === 0
      ? html`<div class="empty-state">
          <p class="empty-title">${s.projects.emptyTitle}</p>
          <p class="empty-body">${s.projects.emptyBody}</p>
          <a class="btn btn-primary" href="${links.projects}">${s.projects.clearFilters}</a>
        </div>`
      : html`<ul class="project-grid">
          ${each(results, (project) => html`<li>${projectCard(ctx, project)}</li>`)}
        </ul>`}

    ${isFiltered(filters) && count > 0
      ? html`<p class="section-more"><a class="link-arrow" href="${links.projects}">${s.projects.clearFilters}<span aria-hidden="true">→</span></a></p>`
      : ''}
  </div>
</section>
`;
}

export function projectPage(ctx: Ctx, project: Project): SafeHtml {
  const { s, links, projects } = ctx;
  const { prev, next } = neighbours(projects, project.slug);
  const related = projects
    .filter((p) => p.slug !== project.slug && p.typology === project.typology)
    .slice(0, 2);

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    dateCreated: String(project.year),
    locationCreated: project.location,
    inLanguage: ctx.locale,
    creator: { '@type': 'Organization', name: s.site.name },
  }).replace(/</g, '\\u003c');

  return html`
<article class="project">
  <header class="page-head">
    <div class="shell">
      <nav class="breadcrumb" aria-label="${s.a11y.breadcrumb}">
        <ol>
          <li><a href="${links.projects}">${s.nav.work}</a></li>
          <li aria-current="page">${project.title}</li>
        </ol>
      </nav>
      <p class="eyebrow">${s.typologies[project.typology]} · ${project.year}</p>
      <h1 class="page-title">${project.title}</h1>
      <p class="page-lede">${project.subtitle}</p>
      <p class="project-place">${project.location} · ${s.statuses[project.status]}</p>
    </div>
  </header>

  <div class="shell project-hero">
    <div class="project-plan">
      ${raw(planSvg(project.planSeed, { label: s.project.planLabel(project.title) }))}
      <p class="plan-caption">${s.project.caption(project.title, project.year)}</p>
      <p class="notice">${s.project.disclaimer}</p>
    </div>
    <dl class="facts">
      <div><dt>${s.project.facts.client}</dt><dd>${project.client}</dd></div>
      <div><dt>${s.project.facts.location}</dt><dd>${project.location}</dd></div>
      <div><dt>${s.project.facts.year}</dt><dd>${project.year}</dd></div>
      <div><dt>${s.project.facts.status}</dt><dd>${s.statuses[project.status]}</dd></div>
      <div><dt>${s.project.facts.area}</dt><dd>${number(ctx, project.areaM2)} m²</dd></div>
      <div><dt>${s.project.facts.materials}</dt><dd>${project.materials.join(', ')}</dd></div>
      ${project.awards.length
        ? html`<div><dt>${s.project.facts.awards}</dt><dd>${project.awards.join('; ')}</dd></div>`
        : ''}
    </dl>
  </div>

  <div class="shell project-body">
    <div class="prose">
      ${each(project.story, (paragraph) => html`<p>${paragraph}</p>`)}
    </div>
    <aside class="project-aside">
      <h2 class="aside-title">${s.project.asideTitle}</h2>
      <ul class="ticks">
        ${each(project.highlights, (item) => html`<li>${item}</li>`)}
      </ul>
    </aside>
  </div>

  <nav class="shell project-nav" aria-label="${s.a11y.moreProjects}">
    <a class="project-nav-link" href="${links.projectBase}${prev.slug}">
      <span class="project-nav-dir">${s.project.previous}</span>
      <span class="project-nav-title">${prev.title}</span>
    </a>
    <a class="project-nav-link project-nav-next" href="${links.projectBase}${next.slug}">
      <span class="project-nav-dir">${s.project.next}</span>
      <span class="project-nav-title">${next.title}</span>
    </a>
  </nav>

  ${related.length
    ? html`<section class="section" aria-labelledby="related">
        <div class="shell">
          ${sectionHeading({
            eyebrow: s.project.moreEyebrow,
            title: s.project.moreTitle(s.typologies[project.typology]),
            id: 'related',
          })}
          <ul class="project-grid">
            ${each(related, (item) => html`<li>${projectCard(ctx, item)}</li>`)}
          </ul>
        </div>
      </section>`
    : ''}
</article>
`;
}
