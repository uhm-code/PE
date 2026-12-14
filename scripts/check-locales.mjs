/**
 * Compares two locale packs key by key and reports any drift.
 *
 * Usage: node scripts/check-locales.mjs <base-locale> <locale-to-check>
 *        node scripts/check-locales.mjs fr en
 */

const [, , baseName = 'en', checkName = 'es'] = process.argv;

const load = async (name) => {
  const strings = await import(`../src/i18n/${name}.ts`);
  const content = await import(`../src/i18n/${name}-content.ts`);
  return { strings: strings[name], content: content[`${name}Content`] };
};

const base = await load(baseName);
const check = await load(checkName);

const problems = [];
const notes = [];

function describe(value) {
  if (typeof value === 'function') return 'function';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function walk(a, b, path) {
  if (a === undefined || b === undefined) {
    problems.push(`${path}: missing in ${a === undefined ? baseName : checkName}`);
    return;
  }
  const ta = describe(a);
  const tb = describe(b);
  if (ta !== tb) {
    problems.push(`${path}: ${baseName}=${ta} but ${checkName}=${tb}`);
    return;
  }

  if (ta === 'function') {
    if (a.length !== b.length) problems.push(`${path}: function arity differs`);
    return;
  }
  if (ta === 'string') {
    if (b.trim() === '') problems.push(`${path}: empty string`);
    if (b === a) notes.push(`${path}: identical to ${baseName} (fine for names, brand, years)`);
    return;
  }
  if (ta === 'array') {
    if (a.length !== b.length) problems.push(`${path}: array length ${a.length} vs ${b.length}`);
    a.forEach((item, i) => walk(item, b[i], `${path}[${i}]`));
    return;
  }
  if (ta === 'object') {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const key of keys) walk(a[key], b[key], path ? `${path}.${key}` : key);
    return;
  }
  if (ta === 'number' && a !== b) problems.push(`${path}: number differs`);
}

walk(base.strings, check.strings, 'strings');
walk(base.content, check.content, 'content');

if (notes.length > 0) {
  console.log(`${checkName}: ${notes.length} value(s) identical to ${baseName} — names, brand, years`);
}

if (problems.length === 0) {
  console.log(`${checkName}: matches ${baseName} key for key, no drift`);
} else {
  console.error(`${checkName}: ${problems.length} problem(s) against ${baseName}`);
  for (const line of problems.slice(0, 60)) console.error('  ' + line);
  process.exitCode = 1;
}
