import { html, type SafeHtml } from '../lib/html.ts';
import type { Ctx } from './context.ts';

export function notFoundPage(ctx: Ctx): SafeHtml {
  const { s, links } = ctx;
  return html`
<section class="section notfound">
  <div class="shell notfound-inner">
    <p class="notfound-code" aria-hidden="true">404</p>
    <h1 class="page-title">${s.errors.notFoundTitle}</h1>
    <p class="page-lede">${s.errors.notFoundLede}</p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="${links.projects}">${s.errors.notFoundCta}<span class="btn-arrow" aria-hidden="true">→</span></a>
      <a class="btn btn-ghost" href="${links.home}">${s.errors.backHome}</a>
    </div>
  </div>
</section>
`;
}

export function serverErrorPage(ctx: Ctx): SafeHtml {
  const { s, links } = ctx;
  return html`
<section class="section notfound">
  <div class="shell notfound-inner">
    <p class="notfound-code" aria-hidden="true">500</p>
    <h1 class="page-title">${s.errors.serverTitle}</h1>
    <p class="page-lede">${s.errors.serverLede}</p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="${links.home}">${s.errors.serverCta}</a>
      <a class="btn btn-ghost" href="${links.contact}">${s.errors.serverSecondary}</a>
    </div>
  </div>
</section>
`;
}
