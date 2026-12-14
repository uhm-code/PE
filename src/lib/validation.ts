import { z } from 'zod';
import type { BudgetKey, ProjectTypeKey } from '../i18n/types.ts';

export const PROJECT_TYPE_KEYS: readonly ProjectTypeKey[] = [
  'house',
  'renovation',
  'reuse',
  'civic',
  'hospitality',
  'competition',
];

export const BUDGET_KEYS: readonly BudgetKey[] = [
  'under100',
  '100to250',
  '250to750',
  'over750',
  'undefined',
];

/** Honeypot field: real users never see or fill it. */
export const HONEYPOT_FIELD = 'website';

/** The subset of the locale's strings the validator needs. */
export interface EnquiryMessages {
  name: string;
  nameLong: string;
  email: string;
  emailMissing: string;
  organisation: string;
  projectType: string;
  message: string;
  messageLong: string;
  consent: string;
}

export type EnquiryInput = {
  name: string;
  email: string;
  organisation: string;
  projectType: ProjectTypeKey;
  budget?: BudgetKey;
  message: string;
  consent: 'on';
};

export interface ValidationResult {
  ok: boolean;
  values: Record<string, string>;
  errors: Record<string, string>;
  data?: EnquiryInput;
}

/** Flatten whatever the browser posted into a plain string map. */
export function toFieldMap(body: Record<string, unknown>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of Object.keys(body)) {
    const value = body[key];
    if (typeof value === 'string') out[key] = value;
    else if (Array.isArray(value)) out[key] = value.filter((v) => typeof v === 'string').join(', ');
    else if (value === undefined || value === null) out[key] = '';
    else out[key] = String(value);
  }
  return out;
}

function schemaFor(messages: EnquiryMessages) {
  return z.object({
    name: z
      .string({ required_error: messages.name })
      .trim()
      .min(2, messages.name)
      .max(80, messages.nameLong),
    email: z
      .string({ required_error: messages.emailMissing })
      .trim()
      .max(160, messages.email)
      .email(messages.email),
    organisation: z.string().trim().max(120, messages.organisation).optional().default(''),
    projectType: z.enum(PROJECT_TYPE_KEYS as [ProjectTypeKey, ...ProjectTypeKey[]], {
      errorMap: () => ({ message: messages.projectType }),
    }),
    budget: z.enum(BUDGET_KEYS as [BudgetKey, ...BudgetKey[]]).optional(),
    message: z
      .string({ required_error: messages.message })
      .trim()
      .min(20, messages.message)
      .max(2000, messages.messageLong),
    consent: z.literal('on', {
      errorMap: () => ({ message: messages.consent }),
    }),
  });
}

export function validateEnquiry(
  fields: Record<string, string>,
  messages: EnquiryMessages,
): ValidationResult {
  const parsed = schemaFor(messages).safeParse({
    name: fields.name ?? '',
    email: fields.email ?? '',
    organisation: fields.organisation ?? '',
    projectType: fields.projectType ?? '',
    budget: fields.budget ? fields.budget : undefined,
    message: fields.message ?? '',
    consent: fields.consent ?? '',
  });

  if (parsed.success) {
    return { ok: true, values: fields, errors: {}, data: parsed.data as EnquiryInput };
  }

  const errors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!errors[key]) errors[key] = issue.message;
  }
  return { ok: false, values: fields, errors };
}

/** Keep the values a user typed, minus secrets and honeypots, for redisplay. */
export function safeEcho(fields: Record<string, string>): Record<string, string> {
  const allowed = ['name', 'email', 'organisation', 'projectType', 'budget', 'message'];
  const out: Record<string, string> = {};
  for (const key of allowed) out[key] = fields[key] ?? '';
  return out;
}
