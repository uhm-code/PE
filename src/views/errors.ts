import { html, type SafeHtml } from '../lib/html.ts';

export function notFoundPage(): SafeHtml {
  return html`
<section class="section notfound">
  <div class="shell notfound-inner">
    <p class="notfound-code" aria-hidden="true">404</p>
    <h1 class="page-title">This page has no floor plan</h1>
    <p class="page-lede">
      The address you asked for is not part of the building. It may have been renamed, or the
      drawing may never have existed.
    </p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="/projects">Browse the projects<span class="btn-arrow" aria-hidden="true">→</span></a>
      <a class="btn btn-ghost" href="/">Back to the studio</a>
    </div>
  </div>
</section>
`;
}

export function serverErrorPage(): SafeHtml {
  return html`
<section class="section notfound">
  <div class="shell notfound-inner">
    <p class="notfound-code" aria-hidden="true">500</p>
    <h1 class="page-title">Something went wrong at our end</h1>
    <p class="page-lede">
      The page could not be drawn just now. Nothing you sent has been lost if you were submitting
      the enquiry form — please try again, or write to
      <a href="mailto:studio@atelier-ronde.example">studio@atelier-ronde.example</a>.
    </p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="/">Back to the studio</a>
      <a class="btn btn-ghost" href="/contact">Write to us instead</a>
    </div>
  </div>
</section>
`;
}
