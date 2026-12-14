import { html, raw, each, type SafeHtml } from '../lib/html.ts';
import { planSvg } from '../lib/plan.ts';
import { sectionHeading } from './layout.ts';
import { projectCard } from './projects.ts';
import { date, number, type Ctx } from './context.ts';

export function homePage(ctx: Ctx): SafeHtml {
  const { s, links, projects, journal } = ctx;
  const featured = [...projects].sort((a, b) => b.year - a.year).slice(0, 3);
  const hero = projects.find((p) => p.slug === 'casa-curva') ?? projects[0]!;
  const built = projects.filter((p) => p.status === 'completed');
  const totalArea = projects.reduce((sum, p) => sum + p.areaM2, 0);
  const countries = new Set(projects.map((p) => p.location.split(',').pop()!.trim()));
  const notes = journal.slice(0, 2);

  return html`
<section class="hero">
  <div class="shell hero-inner">
    <div class="hero-copy">
      <p class="eyebrow"><span class="dot" aria-hidden="true"></span>${s.home.eyebrow}</p>
      <h1 class="hero-title">${s.home.titleBefore}<em>${s.home.titleEm}</em>${s.home.titleAfter}</h1>
      <p class="hero-lede">${s.home.lede}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="${links.projects}">${s.home.ctaWork}<span class="btn-arrow" aria-hidden="true">→</span></a>
        <a class="btn btn-ghost" href="${links.contact}">${s.home.ctaContact}</a>
      </div>
      <dl class="hero-stats">
        <div><dt>${s.home.stats.built}</dt><dd>${s.home.stats.builtValue(built.length)}</dd></div>
        <div><dt>${s.home.stats.boards}</dt><dd>${s.home.stats.boardsValue(projects.length - built.length)}</dd></div>
        <div><dt>${s.home.stats.countries}</dt><dd>${countries.size}</dd></div>
        <div><dt>${s.home.stats.drawn}</dt><dd>${s.home.stats.drawnValue(number(ctx, totalArea))}</dd></div>
      </dl>
    </div>

    <div class="hero-art">
      <div class="orb">
        <div class="orb-ring orb-ring-1" aria-hidden="true"></div>
        <div class="orb-ring orb-ring-2" aria-hidden="true"></div>
        <div class="orb-ring orb-ring-3" aria-hidden="true"></div>
        <div class="orb-core">
          ${raw(planSvg(hero.planSeed, { label: s.home.planLabel(hero.title) }))}
        </div>
        <p class="orb-caption">${hero.title} · ${hero.location.split(',')[0]}</p>
      </div>
    </div>
  </div>
  <div class="wave" aria-hidden="true">
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0 60C180 10 360 88 540 60S900 4 1080 34s270 40 360 16v40H0Z"/></svg>
  </div>
</section>

<section class="section" aria-labelledby="selected-work">
  <div class="shell">
    ${sectionHeading({
      eyebrow: s.home.selected.eyebrow,
      title: s.home.selected.title,
      lede: s.home.selected.lede,
      id: 'selected-work',
    })}
    <ul class="project-grid">
      ${each(featured, (project) => html`<li>${projectCard(ctx, project)}</li>`)}
    </ul>
    <p class="section-more"><a class="link-arrow" href="${links.projects}">${s.home.selected.all(projects.length)}<span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="section section-tint" aria-labelledby="approach">
  <div class="shell">
    ${sectionHeading({
      eyebrow: s.home.approach.eyebrow,
      title: s.home.approach.title,
      id: 'approach',
    })}
    <ol class="principles">
      ${each(
        s.home.approach.principles,
        (principle, index) => html`<li>
        <span class="principle-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <h3>${principle.title}</h3>
        <p>${principle.body}</p>
      </li>`,
      )}
    </ol>
  </div>
</section>

<section class="section quote-section">
  <div class="shell quote-inner">
    <blockquote class="pull-quote">
      <p>“${s.home.quote}”</p>
      <footer>${s.home.quoteFooter}</footer>
    </blockquote>
  </div>
</section>

<section class="section" aria-labelledby="journal-teaser">
  <div class="shell">
    ${sectionHeading({
      eyebrow: s.home.journal.eyebrow,
      title: s.home.journal.title,
      id: 'journal-teaser',
    })}
    <ul class="journal-list">
      ${each(notes, (note) => html`<li class="journal-item">
        <a class="journal-link" href="${links.journal}#${note.slug}">
          <time class="journal-date" datetime="${note.date}">${date(ctx, note.date)}</time>
          <span class="journal-title">${note.title}</span>
          <span class="journal-meta">${s.home.journal.readMinutes(note.readingMinutes)}</span>
        </a>
      </li>`)}
    </ul>
    <p class="section-more"><a class="link-arrow" href="${links.journal}">${s.home.journal.readAll}<span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="section cta-section">
  <div class="shell cta-inner">
    <div>
      <h2 class="cta-title">${s.home.cta.title}</h2>
      <p class="cta-lede">${s.home.cta.lede}</p>
    </div>
    <a class="btn btn-primary btn-lg" href="${links.contact}">${s.home.cta.button}<span class="btn-arrow" aria-hidden="true">→</span></a>
  </div>
</section>
`;
}
