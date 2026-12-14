import { html, raw, each, type SafeHtml } from '../lib/html.ts';
import { JOURNAL, PROJECTS } from '../data/projects.ts';
import { planSvg } from '../lib/plan.ts';
import { sectionHeading } from './layout.ts';
import { formatDate } from './home.ts';

const TIMELINE = [
  { year: '2011', text: 'Studio founded in a two-room office above a bakery in Alfama, Lisbon.' },
  { year: '2015', text: 'First civic commission: a reading room for a parish library, drawn as a single curve.' },
  { year: '2018', text: 'Rotunda Bathhouse opens in Budapest; the studio grows to six people.' },
  { year: '2021', text: 'Paviljoen Rond is assembled in eleven days without a tower crane.' },
  { year: '2023', text: 'Casa Curva completes; the studio stops accepting more than four projects a year.' },
  { year: '2025', text: 'Sunroom for Two enters construction — the smallest building we have drawn.' },
];

const PEOPLE = [
  { name: 'Mirea Solano', role: 'Founder, architect · Lisbon' },
  { name: 'Tomás Beirão', role: 'Associate, structures · Lisbon' },
  { name: 'Ilse Vandenberg', role: 'Associate, adaptive reuse · Lisbon' },
  { name: 'Noor Haddad', role: 'Studio lead, drawings and models · Lisbon' },
  { name: 'Rui Palma', role: 'Studio manager · Lisbon' },
  { name: 'Kenji Aoki', role: 'Craft and detailing · Kyoto' },
];

export function studioPage(): SafeHtml {
  const portrait = planSvg(2025, { label: 'Abstract circular drawing used as the studio portrait', annotations: false });

  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">Studio</p>
    <h1 class="page-title">A small studio, drawn in circles</h1>
    <p class="page-lede">
      Six people — five in Lisbon, one in Kyoto — and a rule we have kept since 2011:
      never take on more projects than we can draw by hand first.
    </p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell studio-grid">
    <div class="studio-portrait">
      ${raw(portrait)}
      <p class="plan-caption">Mirea Solano · founder</p>
    </div>
    <div class="prose studio-prose">
      <h2 class="studio-h2">Mirea Solano</h2>
      <p>
        I trained as an architect in Barcelona and as a cabinetmaker in Girona, in that order, which
        is probably why I think about buildings at the scale of a hand. For eleven years I worked on
        rectangular buildings for rectangular briefs and was quietly unhappy about it.
      </p>
      <p>
        Atelier Ronde began with a small commission nobody else wanted: a garden room wrapped around
        a lemon tree. The tree refused to move, so the room curved. Everything since has started
        from a similar refusal — a slope, a silo, nine views, twelve rooms that cannot be equal.
      </p>
      <p>
        I am interested in buildings that are generous rather than impressive: rooms where people
        linger, where the acoustics forgive a loud conversation, where the material can be repaired
        by hand in fifty years. Most of our work is decided in section and in the joinery drawings,
        not in the render.
      </p>
      <p class="studio-signoff">— Mirea, Lisbon, 2025</p>
    </div>
  </div>
</section>

<section class="section section-tint" aria-labelledby="timeline">
  <div class="shell">
    ${sectionHeading({ eyebrow: 'History', title: 'Fourteen years, briefly', id: 'timeline' })}
    <ol class="timeline">
      ${each(TIMELINE, (item) => html`<li class="timeline-item">
        <span class="timeline-year">${item.year}</span>
        <span class="timeline-text">${item.text}</span>
      </li>`)}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="people">
  <div class="shell">
    ${sectionHeading({ eyebrow: 'People', title: 'Who draws what', id: 'people' })}
    <ul class="people">
      ${each(PEOPLE, (person) => html`<li class="person">
        <span class="person-avatar" aria-hidden="true">${initials(person.name)}</span>
        <span class="person-name">${person.name}</span>
        <span class="person-role">${person.role}</span>
      </li>`)}
    </ul>
    <p class="section-more">
      <a class="link-arrow" href="/contact">Work with the studio<span aria-hidden="true">→</span></a>
    </p>
  </div>
</section>

<section class="section section-tint" aria-labelledby="numbers">
  <div class="shell">
    ${sectionHeading({ eyebrow: 'The studio in numbers', title: 'What we can actually claim', id: 'numbers' })}
    <dl class="stat-grid">
      <div><dt>Projects in this portfolio</dt><dd>${PROJECTS.length}</dd></div>
      <div><dt>Completed and in use</dt><dd>${PROJECTS.filter((p) => p.status === 'Completed').length}</dd></div>
      <div><dt>People in the studio</dt><dd>${PEOPLE.length}</dd></div>
      <div><dt>Projects taken per year</dt><dd>4</dd></div>
    </dl>
    <p class="fineprint">Figures count the work published on this site only; nothing is estimated.</p>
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

export function journalPage(): SafeHtml {
  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">Journal</p>
    <h1 class="page-title">Notes from the drawing board</h1>
    <p class="page-lede">Short essays on curves, craft and the arguments a building makes for itself.</p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell journal-page">
    ${each(JOURNAL, (entry) => html`<article class="journal-entry" id="${entry.slug}">
      <header class="journal-entry-head">
        <p class="eyebrow"><time datetime="${entry.date}">${formatDate(entry.date)}</time> · ${entry.readingMinutes} min read</p>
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
      <h2 class="cta-title">Prefer to talk it through?</h2>
      <p class="cta-lede">We answer letters, and we answer them properly.</p>
    </div>
    <a class="btn btn-primary btn-lg" href="/contact">Write to the studio<span class="btn-arrow" aria-hidden="true">→</span></a>
  </div>
</section>
`;
}
