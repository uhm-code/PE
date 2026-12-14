import { html, raw, each, type SafeHtml } from '../lib/html.ts';
import { PROJECTS, JOURNAL, getProject } from '../data/projects.ts';
import { planSvg } from '../lib/plan.ts';
import { sectionHeading } from './layout.ts';
import { projectCard } from './projects.ts';

export function homePage(): SafeHtml {
  const featured = [...PROJECTS].sort((a, b) => b.year - a.year).slice(0, 3);
  const hero = getProject('casa-curva') ?? PROJECTS[0]!;
  const built = PROJECTS.filter((p) => p.status === 'Completed');
  const totalArea = PROJECTS.reduce((sum, p) => sum + p.areaM2, 0);
  const countries = new Set(PROJECTS.map((p) => p.location.split(',').pop()!.trim()));
  const notes = JOURNAL.slice(0, 2);

  return html`
<section class="hero">
  <div class="shell hero-inner">
    <div class="hero-copy">
      <p class="eyebrow"><span class="dot" aria-hidden="true"></span>Lisbon · practising since 2011</p>
      <h1 class="hero-title">Buildings that <em>curve</em> toward the people in them.</h1>
      <p class="hero-lede">
        Atelier Ronde is the studio of architect Mirea Solano. We draw rooms as circles, arcs and
        continuous walls — not because corners are wrong, but because a curve can hold a courtyard,
        a tree, or a conversation in a way a square rarely does.
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/projects">See the work<span class="btn-arrow" aria-hidden="true">→</span></a>
        <a class="btn btn-ghost" href="/contact">Start a conversation</a>
      </div>
      <dl class="hero-stats">
        <div><dt>Built</dt><dd>${built.length} projects</dd></div>
        <div><dt>On the boards</dt><dd>${PROJECTS.length - built.length} in progress</dd></div>
        <div><dt>Countries</dt><dd>${countries.size}</dd></div>
        <div><dt>Drawn</dt><dd>${totalArea.toLocaleString('en-GB')} m²</dd></div>
      </dl>
    </div>

    <div class="hero-art">
      <div class="orb">
        <div class="orb-ring orb-ring-1" aria-hidden="true"></div>
        <div class="orb-ring orb-ring-2" aria-hidden="true"></div>
        <div class="orb-ring orb-ring-3" aria-hidden="true"></div>
        <div class="orb-core">
          ${raw(planSvg(hero.planSeed, { label: `Generated plan drawing of ${hero.title}` }))}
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
      eyebrow: 'Selected work',
      title: 'Three rooms worth the walk',
      lede: 'Each project below is drawn from the same starting question: what shape does this site, this light, and these people actually want?',
      id: 'selected-work',
    })}
    <ul class="project-grid">
      ${each(featured, (project) => html`<li>${projectCard(project)}</li>`)}
    </ul>
    <p class="section-more"><a class="link-arrow" href="/projects">All ${PROJECTS.length} projects<span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="section section-tint" aria-labelledby="approach">
  <div class="shell">
    ${sectionHeading({
      eyebrow: 'Approach',
      title: 'Three habits of the studio',
      id: 'approach',
    })}
    <ol class="principles">
      <li>
        <span class="principle-num" aria-hidden="true">01</span>
        <h3>The site draws first</h3>
        <p>We begin with the tree, the slope, the prevailing wind, the neighbour's window. The plan is a response, not a template — which is why no two of our buildings share an outline.</p>
      </li>
      <li>
        <span class="principle-num" aria-hidden="true">02</span>
        <h3>Curves must earn themselves</h3>
        <p>A curve that explains nothing is a square with better manners. Every arc in our work can be traced to light, movement, acoustics or structure — and we will happily draw a straight wall when it is the honest answer.</p>
      </li>
      <li>
        <span class="principle-num" aria-hidden="true">03</span>
        <h3>Build with what is already there</h3>
        <p>Rammed earth from the excavation, brick from the demolished wing, eight silos left standing. Reuse is not a constraint we tolerate; it is usually the best idea in the building.</p>
      </li>
    </ol>
  </div>
</section>

<section class="section quote-section">
  <div class="shell quote-inner">
    <blockquote class="pull-quote">
      <p>“A round room is generous with a table, a bed, a chair and a person reading — which is most of what a house is for.”</p>
      <footer>Mirea Solano, from the journal</footer>
    </blockquote>
  </div>
</section>

<section class="section" aria-labelledby="journal-teaser">
  <div class="shell">
    ${sectionHeading({ eyebrow: 'Journal', title: 'Notes from the drawing board', id: 'journal-teaser' })}
    <ul class="journal-list">
      ${each(notes, (note) => html`<li class="journal-item">
        <a class="journal-link" href="/journal#${note.slug}">
          <time class="journal-date" datetime="${note.date}">${formatDate(note.date)}</time>
          <span class="journal-title">${note.title}</span>
          <span class="journal-meta">${note.readingMinutes} min read</span>
        </a>
      </li>`)}
    </ul>
    <p class="section-more"><a class="link-arrow" href="/journal">Read the journal<span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="section cta-section">
  <div class="shell cta-inner">
    <div>
      <h2 class="cta-title">Have a site with an awkward corner?</h2>
      <p class="cta-lede">That is usually where the best room is. Tell us about it — we reply to every enquiry within a week.</p>
    </div>
    <a class="btn btn-primary btn-lg" href="/contact">Write to the studio<span class="btn-arrow" aria-hidden="true">→</span></a>
  </div>
</section>
`;
}

export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
