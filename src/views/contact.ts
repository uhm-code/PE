import { html, raw, each, type SafeHtml } from '../lib/html.ts';
import { BUDGETS, PROJECT_TYPES, HONEYPOT_FIELD } from '../lib/validation.ts';

export interface ContactState {
  values: Record<string, string>;
  errors: Record<string, string>;
  token: string;
}

const FIELD_ORDER: { key: string; label: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'organisation', label: 'Organisation' },
  { key: 'projectType', label: 'Kind of project' },
  { key: 'budget', label: 'Budget' },
  { key: 'message', label: 'About the project' },
  { key: 'consent', label: 'Permission to reply' },
];

function fieldError(errors: Record<string, string>, key: string): SafeHtml {
  const message = errors[key];
  if (!message) return html``;
  return html`<p class="field-error" id="error-${key}"><span class="field-error-mark" aria-hidden="true">!</span>${message}</p>`;
}

function describedBy(errors: Record<string, string>, key: string, extra?: string): string {
  const ids = [errors[key] ? `error-${key}` : '', extra ?? ''].filter(Boolean);
  return ids.length ? ` aria-describedby="${ids.join(' ')}"` : '';
}

function invalid(errors: Record<string, string>, key: string): string {
  return errors[key] ? ' aria-invalid="true"' : '';
}

export function contactPage(state: ContactState): SafeHtml {
  const { values, errors, token } = state;
  const errorList = FIELD_ORDER.filter((f) => errors[f.key]);
  const formError = errors.form;
  const hasErrors = errorList.length > 0 || Boolean(formError);
  const v = (key: string) => values[key] ?? '';

  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">Enquiries</p>
    <h1 class="page-title">Tell us about the site</h1>
    <p class="page-lede">
      The more specific you are — a slope, a tree, a room that has never worked — the better we can
      answer. We reply to every enquiry within a week, including the ones we cannot take on.
    </p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell contact-grid">
    <form class="form" method="post" action="/contact" novalidate data-contact-form>
      <input type="hidden" name="token" value="${token}" />

      ${hasErrors
        ? html`<div class="error-summary" role="alert" tabindex="-1" data-error-summary>
            <h2 class="error-summary-title">${formError
              ? 'Your enquiry was not sent'
              : html`Please check ${errorList.length} ${errorList.length === 1 ? 'field' : 'fields'}`}</h2>
            ${formError ? html`<p class="error-summary-form">${formError}</p>` : ''}
            ${errorList.length
              ? html`<ul>
              ${each(errorList, (field) => html`<li><a href="#field-${field.key}">${field.label}: ${errors[field.key]}</a></li>`)}
            </ul>`
              : ''}
          </div>`
        : ''}

      <div class="field">
        <label class="field-label" for="field-name">Name <span class="req" aria-hidden="true">*</span></label>
        <input class="input" id="field-name" name="name" type="text" value="${v('name')}"
               autocomplete="name" required maxlength="80"${raw(invalid(errors, 'name') + describedBy(errors, 'name'))} />
        ${fieldError(errors, 'name')}
      </div>

      <div class="field">
        <label class="field-label" for="field-email">Email <span class="req" aria-hidden="true">*</span></label>
        <input class="input" id="field-email" name="email" type="email" value="${v('email')}"
               autocomplete="email" required maxlength="160"${raw(invalid(errors, 'email') + describedBy(errors, 'email'))} />
        ${fieldError(errors, 'email')}
      </div>

      <div class="field">
        <label class="field-label" for="field-organisation">Organisation <span class="opt">(optional)</span></label>
        <input class="input" id="field-organisation" name="organisation" type="text" value="${v('organisation')}"
               autocomplete="organization" maxlength="120"${raw(invalid(errors, 'organisation') + describedBy(errors, 'organisation'))} />
        ${fieldError(errors, 'organisation')}
      </div>

      <div class="field">
        <label class="field-label" for="field-projectType">Kind of project <span class="req" aria-hidden="true">*</span></label>
        <select class="input select" id="field-projectType" name="projectType" required${raw(
          invalid(errors, 'projectType') + describedBy(errors, 'projectType'),
        )}>
          <option value="">Choose one…</option>
          ${each(PROJECT_TYPES, (type) => html`<option value="${type}"${raw(v('projectType') === type ? ' selected' : '')}>${type}</option>`)}
        </select>
        ${fieldError(errors, 'projectType')}
      </div>

      <div class="field">
        <label class="field-label" for="field-budget">Budget <span class="opt">(optional)</span></label>
        <select class="input select" id="field-budget" name="budget"${raw(
          invalid(errors, 'budget') + describedBy(errors, 'budget'),
        )}>
          <option value="">Rather not say yet</option>
          ${each(BUDGETS, (budget) => html`<option value="${budget}"${raw(v('budget') === budget ? ' selected' : '')}>${budget}</option>`)}
        </select>
        ${fieldError(errors, 'budget')}
      </div>

      <div class="field">
        <label class="field-label" for="field-message">About the project <span class="req" aria-hidden="true">*</span></label>
        <textarea class="input textarea" id="field-message" name="message" rows="7" required maxlength="2000"${raw(
          invalid(errors, 'message') + describedBy(errors, 'message', 'message-count'),
        )}>${v('message')}</textarea>
        <p class="field-hint" id="message-count" data-message-count>${v('message').length} / 2000 characters</p>
        ${fieldError(errors, 'message')}
      </div>

      <div class="field field-check">
        <input class="checkbox" id="field-consent" name="consent" type="checkbox" value="on"${raw(
          v('consent') === 'on' ? ' checked' : '',
        )}${raw(invalid(errors, 'consent') + describedBy(errors, 'consent'))} required />
        <label class="field-label checkbox-label" for="field-consent">
          I agree that Atelier Ronde may reply to me by email about this enquiry.
          <span class="req" aria-hidden="true">*</span>
        </label>
        ${fieldError(errors, 'consent')}
      </div>

      <div class="hp" aria-hidden="true">
        <label for="field-website">Leave this field empty</label>
        <input id="field-website" name="${HONEYPOT_FIELD}" type="text" tabindex="-1" autocomplete="off" />
      </div>

      <div class="form-actions">
        <button class="btn btn-primary btn-lg" type="submit">Send enquiry<span class="btn-arrow" aria-hidden="true">→</span></button>
        <p class="fineprint">We store your enquiry to answer it, and nothing else. No newsletter, no tracking.</p>
      </div>
    </form>

    <aside class="contact-aside">
      <h2 class="aside-title">Or write directly</h2>
      <p><a class="link-arrow" href="mailto:studio@atelier-ronde.example">studio@atelier-ronde.example</a></p>
      <p class="contact-line">+351 21 000 0000</p>
      <p class="contact-line">Rua da Curva 14<br />1200-109 Lisboa<br />Portugal</p>
      <h2 class="aside-title">Studio hours</h2>
      <p class="contact-line">Monday to Thursday, 09:00 – 18:00 WET.<br />Visits by appointment; the model shelf is worth it.</p>
      <h2 class="aside-title">What happens next</h2>
      <ol class="steps">
        <li>We read it and reply within a week.</li>
        <li>If it fits, a call and a site visit — no fee.</li>
        <li>If it does not, we say so and suggest someone better placed.</li>
      </ol>
    </aside>
  </div>
</section>
`;
}

export function thankYouPage(reference: string): SafeHtml {
  return html`
<section class="section thankyou">
  <div class="shell thankyou-inner">
    <div class="thankyou-mark" aria-hidden="true">
      <span></span>
    </div>
    <h1 class="page-title">Thank you — your enquiry is with us</h1>
    <p class="page-lede">
      Reference <strong>${reference}</strong>. We reply to every enquiry within a week, usually
      sooner. If you need to add anything, reply to the confirmation email or quote the reference above.
    </p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="/projects">Look at the work meanwhile<span class="btn-arrow" aria-hidden="true">→</span></a>
      <a class="btn btn-ghost" href="/">Back to the studio</a>
    </div>
  </div>
</section>
`;
}
