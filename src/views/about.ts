import { html, raw, each, type SafeHtml } from '../lib/html.ts';
import { planSvg } from '../lib/plan.ts';
import { sectionHeading } from './layout.ts';
import { date, type Ctx } from './context.ts';

export function studioPage(ctx: Ctx): SafeHtml {
  const { s, links, projects } = ctx;
  const portrait = planSvg(2025, { label: s.studio.portraitLabel, annotations: false });
  const completed = projects.filter((p) => p.status === 'completed').length;

  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">${s.studio.eyebrow}</p>
    <h1 class="page-title">${s.studio.title}</h1>
    <p class="page-lede">${s.studio.lede}</p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell studio-grid">
    <div class="studio-portrait">
      ${raw(portrait)}
      <p class="plan-caption">${s.studio.portraitCaption}</p>
    </div>
    <div class="prose studio-prose">
      <h2 class="studio-h2">${s.studio.bioHeading}</h2>
      ${each(s.studio.bio, (paragraph) => html`<p>${paragraph}</p>`)}
      <p class="studio-signoff">${s.studio.signoff}</p>
    </div>
  </div>
</section>

<section class="section section-tint" aria-labelledby="timeline">
  <div class="shell">
    ${sectionHeading({ eyebrow: s.studio.historyEyebrow, title: s.studio.historyTitle, id: 'timeline' })}
    <ol class="timeline">
      ${each(s.studio.timeline, (item) => html`<li class="timeline-item">
        <span class="timeline-year">${item.year}</span>
        <span class="timeline-text">${item.text}</span>
      </li>`)}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="people">
  <div class="shell">
    ${sectionHeading({ eyebrow: s.studio.peopleEyebrow, title: s.studio.peopleTitle, id: 'people' })}
    <ul class="people">
      ${each(s.studio.people, (person) => html`<li class="person">
        <span class="person-avatar" aria-hidden="true">${initials(person.name)}</span>
        <span class="person-name">${person.name}</span>
        <span class="person-role">${person.role}</span>
      </li>`)}
    </ul>
    <p class="section-more">
      <a class="link-arrow" href="${links.contact}">${s.studio.workWith}<span aria-hidden="true">→</span></a>
    </p>
  </div>
</section>

<section class="section section-tint" aria-labelledby="numbers">
  <div class="shell">
    ${sectionHeading({ eyebrow: s.studio.numbersEyebrow, title: s.studio.numbersTitle, id: 'numbers' })}
    <dl class="stat-grid">
      <div><dt>${s.studio.numbers.projects}</dt><dd>${projects.length}</dd></div>
      <div><dt>${s.studio.numbers.completed}</dt><dd>${completed}</dd></div>
      <div><dt>${s.studio.numbers.people}</dt><dd>${s.studio.people.length}</dd></div>
      <div><dt>${s.studio.numbers.perYear}</dt><dd>4</dd></div>
    </dl>
    <p class="fineprint">${s.studio.fineprint}</p>
  </div>
</section>
`;
}

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function journalPage(ctx: Ctx): SafeHtml {
  const { s, links, journal } = ctx;
  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">${s.journal.eyebrow}</p>
    <h1 class="page-title">${s.journal.title}</h1>
    <p class="page-lede">${s.journal.lede}</p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell journal-page">
    ${each(journal, (entry) => html`<article class="journal-entry" id="${entry.slug}">
      <header class="journal-entry-head">
        <p class="eyebrow"><time datetime="${entry.date}">${date(ctx, entry.date)}</time> · ${s.journal.readMinutes(entry.readingMinutes)}</p>
        <h2 class="journal-entry-title">${entry.title}</h2>
      </header>
      <div class="prose">
        ${each(entry.body, (paragraph) => html`<p>${paragraph}</p>`)}
      </div>
    </article>`)}
  </div>
</section>

<section class="section cta-section">
  <div class="shell cta-inner">
    <div>
      <h2 class="cta-title">${s.journal.ctaTitle}</h2>
      <p class="cta-lede">${s.journal.ctaLede}</p>
    </div>
    <a class="btn btn-primary btn-lg" href="${links.contact}">${s.journal.ctaButton}<span class="btn-arrow" aria-hidden="true">→</span></a>
  </div>
</section>
`;
}
