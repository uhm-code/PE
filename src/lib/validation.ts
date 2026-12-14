import { z } from 'zod';

export const PROJECT_TYPES = [
  'New house',
  'Renovation',
  'Adaptive reuse',
  'Civic or cultural',
  'Hospitality',
  'Competition or research',
] as const;

export const BUDGETS = [
  'Under €100k',
  '€100k – €250k',
  '€250k – €750k',
  '€750k and above',
  'Not yet defined',
] as const;

/** Honeypot field: real users never see or fill it. */
export const HONEYPOT_FIELD = 'website';

export const enquirySchema = z.object({
  name: z
    .string({ required_error: 'Please tell us your name.' })
    .trim()
    .min(2, 'Please give your name — at least 2 characters.')
    .max(80, 'That name is longer than 80 characters.'),
  email: z
    .string({ required_error: 'Please give an email address.' })
    .trim()
    .max(160, 'That email address is longer than 160 characters.')
    .email('That email address does not look right.'),
  organisation: z
    .string()
    .trim()
    .max(120, 'Please keep the organisation name under 120 characters.')
    .optional()
    .default(''),
  projectType: z.enum(PROJECT_TYPES, {
    errorMap: () => ({ message: 'Please choose the kind of project.' }),
  }),
  budget: z.enum(BUDGETS).optional(),
  message: z
    .string({ required_error: 'Please tell us about the project.' })
    .trim()
    .min(20, 'A few more words, please — at least 20 characters.')
    .max(2000, 'Please keep the message under 2000 characters.'),
  consent: z.literal('on', {
    errorMap: () => ({ message: 'Please confirm we may reply to you.' }),
  }),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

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

export function validateEnquiry(fields: Record<string, string>): ValidationResult {
  const parsed = enquirySchema.safeParse({
    name: fields.name ?? '',
    email: fields.email ?? '',
    organisation: fields.organisation ?? '',
    projectType: fields.projectType ?? '',
    budget: fields.budget ? fields.budget : undefined,
    message: fields.message ?? '',
    consent: fields.consent ?? '',
  });

  if (parsed.success) {
    return { ok: true, values: fields, errors: {}, data: parsed.data };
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
