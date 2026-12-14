import { html, raw, each, type SafeHtml } from '../lib/html.ts';
import { BUDGET_KEYS, HONEYPOT_FIELD, PROJECT_TYPE_KEYS } from '../lib/validation.ts';
import type { Ctx } from './context.ts';

export interface ContactState {
  values: Record<string, string>;
  errors: Record<string, string>;
  token: string;
}

const FIELD_KEYS = [
  'name',
  'email',
  'organisation',
  'projectType',
  'budget',
  'message',
  'consent',
] as const;

type FieldKey = (typeof FIELD_KEYS)[number];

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

export function contactPage(ctx: Ctx, state: ContactState): SafeHtml {
  const { s, links } = ctx;
  const { values, errors, token } = state;
  const errorList = FIELD_KEYS.filter((key) => errors[key]);
  const formError = errors.form;
  const hasErrors = errorList.length > 0 || Boolean(formError);
  const v = (key: string) => values[key] ?? '';
  const label = (key: FieldKey) => s.contact.fields[key];

  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">${s.contact.eyebrow}</p>
    <h1 class="page-title">${s.contact.title}</h1>
    <p class="page-lede">${s.contact.lede}</p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell contact-grid">
    <form class="form" method="post" action="${links.contact}" novalidate data-contact-form
          data-msg-name="${s.form.errors.name}"
          data-msg-email="${s.form.errors.email}"
          data-msg-project-type="${s.form.errors.projectType}"
          data-msg-message="${s.form.errors.message}"
          data-msg-consent="${s.form.errors.consent}"
          data-msg-summary-one="${s.contact.errorSummaryFields(1)}"
          data-msg-summary-many="${s.contact.errorSummaryFields(2).replace('2', '{n}')}">
      <input type="hidden" name="token" value="${token}" />

      ${hasErrors
        ? html`<div class="error-summary" role="alert" tabindex="-1" data-error-summary>
            <h2 class="error-summary-title">${formError
              ? s.contact.errorSummaryForm
              : s.contact.errorSummaryFields(errorList.length)}</h2>
            ${formError ? html`<p class="error-summary-form">${formError}</p>` : ''}
            ${errorList.length
              ? html`<ul>
              ${each(errorList, (key) => html`<li><a href="#field-${key}">${label(key)}: ${errors[key]}</a></li>`)}
            </ul>`
              : ''}
          </div>`
        : ''}

      <div class="field">
        <label class="field-label" for="field-name">${label('name')} <span class="req" aria-hidden="true">*</span></label>
        <input class="input" id="field-name" name="name" type="text" value="${v('name')}"
               autocomplete="name" required maxlength="80"${raw(invalid(errors, 'name') + describedBy(errors, 'name'))} />
        ${fieldError(errors, 'name')}
      </div>

      <div class="field">
        <label class="field-label" for="field-email">${label('email')} <span class="req" aria-hidden="true">*</span></label>
        <input class="input" id="field-email" name="email" type="email" value="${v('email')}"
               autocomplete="email" required maxlength="160"${raw(invalid(errors, 'email') + describedBy(errors, 'email'))} />
        ${fieldError(errors, 'email')}
      </div>

      <div class="field">
        <label class="field-label" for="field-organisation">${label('organisation')} <span class="opt">${s.contact.optional}</span></label>
        <input class="input" id="field-organisation" name="organisation" type="text" value="${v('organisation')}"
               autocomplete="organization" maxlength="120"${raw(invalid(errors, 'organisation') + describedBy(errors, 'organisation'))} />
        ${fieldError(errors, 'organisation')}
      </div>

      <div class="field">
        <label class="field-label" for="field-projectType">${label('projectType')} <span class="req" aria-hidden="true">*</span></label>
        <select class="input select" id="field-projectType" name="projectType" required${raw(
          invalid(errors, 'projectType') + describedBy(errors, 'projectType'),
        )}>
          <option value="">${s.contact.chooseOne}</option>
          ${each(PROJECT_TYPE_KEYS, (key) => html`<option value="${key}"${raw(
            v('projectType') === key ? ' selected' : '',
          )}>${s.contact.projectTypes[key]}</option>`)}
        </select>
        ${fieldError(errors, 'projectType')}
      </div>

      <div class="field">
        <label class="field-label" for="field-budget">${label('budget')} <span class="opt">${s.contact.optional}</span></label>
        <select class="input select" id="field-budget" name="budget"${raw(
          invalid(errors, 'budget') + describedBy(errors, 'budget'),
        )}>
          <option value="">${s.contact.budgetUndefined}</option>
          ${each(BUDGET_KEYS, (key) => html`<option value="${key}"${raw(
            v('budget') === key ? ' selected' : '',
          )}>${s.contact.budgets[key]}</option>`)}
        </select>
        ${fieldError(errors, 'budget')}
      </div>

      <div class="field">
        <label class="field-label" for="field-message">${label('message')} <span class="req" aria-hidden="true">*</span></label>
        <textarea class="input textarea" id="field-message" name="message" rows="7" required maxlength="2000"${raw(
          invalid(errors, 'message') + describedBy(errors, 'message', 'message-count'),
        )}>${v('message')}</textarea>
        <p class="field-hint" id="message-count" data-message-count data-template="${s.contact.messageCount(0).replace('0', '{n}')}">${s.contact.messageCount(v('message').length)}</p>
        ${fieldError(errors, 'message')}
      </div>

      <div class="field field-check">
        <input class="checkbox" id="field-consent" name="consent" type="checkbox" value="on"${raw(
          v('consent') === 'on' ? ' checked' : '',
        )}${raw(invalid(errors, 'consent') + describedBy(errors, 'consent'))} required />
        <label class="field-label checkbox-label" for="field-consent">
          ${s.contact.consentLabel}
          <span class="req" aria-hidden="true">*</span>
        </label>
        ${fieldError(errors, 'consent')}
      </div>

      <div class="hp" aria-hidden="true">
        <label for="field-website">${s.contact.honeypotLabel}</label>
        <input id="field-website" name="${HONEYPOT_FIELD}" type="text" tabindex="-1" autocomplete="off" />
      </div>

      <div class="form-actions">
        <button class="btn btn-primary btn-lg" type="submit">${s.contact.submit}<span class="btn-arrow" aria-hidden="true">→</span></button>
        <p class="fineprint">${s.contact.fineprint}</p>
      </div>
    </form>

    <aside class="contact-aside">
      <h2 class="aside-title">${s.contact.asideDirect}</h2>
      <p><a class="link-arrow" href="mailto:studio@atelier-ronde.example">studio@atelier-ronde.example</a></p>
      <p class="contact-line">+351 21 000 0000</p>
      <p class="contact-line">Rua da Curva 14<br />1200-109 Lisboa<br />Portugal</p>
      <h2 class="aside-title">${s.contact.asideHours}</h2>
      <p class="contact-line">${s.contact.asideHoursText}</p>
      <h2 class="aside-title">${s.contact.asideNext}</h2>
      <ol class="steps">
        ${each(s.contact.steps, (step) => html`<li>${step}</li>`)}
      </ol>
    </aside>
  </div>
</section>
`;
}

export function thankYouPage(ctx: Ctx, reference: string): SafeHtml {
  const { s, links } = ctx;
  return html`
<section class="section thankyou">
  <div class="shell thankyou-inner">
    <div class="thankyou-mark" aria-hidden="true">
      <span></span>
    </div>
    <h1 class="page-title">${s.contact.thankYouTitle}</h1>
    <p class="page-lede">${s.contact.thankYouLede(reference)}</p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="${links.projects}">${s.contact.thankYouCta}<span class="btn-arrow" aria-hidden="true">→</span></a>
      <a class="btn btn-ghost" href="${links.home}">${s.contact.thankYouBack}</a>
    </div>
  </div>
</section>
`;
}
