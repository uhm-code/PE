/**
 * Minimal, dependency-free HTML templating with automatic escaping.
 *
 * Every interpolated value is HTML-escaped unless it is already SafeHtml
 * (i.e. produced by `html` / `raw`), which makes XSS by omission hard.
 */

const SAFE = Symbol('safe-html');

export class SafeHtml {
  readonly [SAFE] = true;
  readonly value: string;
  constructor(value: string) {
    this.value = value;
  }
  toString(): string {
    return this.value;
  }
}

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '`': '&#96;',
};

export function escapeHtml(value: unknown): string {
  return String(value).replace(/[&<>"'`]/g, (c) => ESCAPES[c]!);
}

export function raw(value: string): SafeHtml {
  return new SafeHtml(value);
}

function renderValue(value: unknown): string {
  if (value === null || value === undefined || value === false) return '';
  if (value instanceof SafeHtml) return value.value;
  if (Array.isArray(value)) return value.map(renderValue).join('');
  if (typeof value === 'object' && SAFE in (value as object)) {
    return String((value as SafeHtml).value);
  }
  return escapeHtml(value);
}

export function html(
  strings: TemplateStringsArray,
  ...values: unknown[]
): SafeHtml {
  let out = strings[0] ?? '';
  for (let i = 0; i < values.length; i += 1) {
    out += renderValue(values[i]);
    out += strings[i + 1] ?? '';
  }
  return new SafeHtml(out);
}

/** Render a list of SafeHtml fragments. */
export function each<T>(
  items: readonly T[],
  fn: (item: T, index: number) => SafeHtml,
): SafeHtml {
  return raw(items.map((item, i) => fn(item, i).value).join(''));
}

/** Build a class attribute string from a conditional map. */
export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}
