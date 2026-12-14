import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Point storage at a scratch directory before the module is imported.
const scratch = await mkdtemp(join(tmpdir(), 'ronde-store-'));
process.env.DATA_DIR = scratch;

const { saveEnquiry, listEnquiries, ENQUIRY_FILE } = await import('../src/lib/store.ts');

const input = {
  name: 'Ada Rund',
  email: 'ada@example.com',
  organisation: 'Rund & Co',
  projectType: 'house' as const,
  budget: '100to250' as const,
  message: 'Nous avons un jardin en pente et un vieux poirier, et voulons un atelier.',
  consent: 'on' as const,
};

test('saveEnquiry appends one JSON line with its locale', async () => {
  const stored = await saveEnquiry(input, {
    userAgent: 'test-agent',
    ipHash: 'abc123',
    locale: 'fr',
  });
  assert.match(stored.reference, /^RND-\d{8}-[0-9A-F]{4}$/);
  assert.equal(stored.locale, 'fr');

  const raw = await readFile(ENQUIRY_FILE, 'utf8');
  const lines = raw.trim().split('\n');
  assert.equal(lines.length, 1);
  assert.equal(JSON.parse(lines[0]!).reference, stored.reference);
});

test('listEnquiries reads back what was written', async () => {
  await saveEnquiry(
    { ...input, name: 'Segunda Persona' },
    { userAgent: 'test', ipHash: 'def456', locale: 'es' },
  );
  const all = await listEnquiries();
  assert.equal(all.length, 2);
  assert.equal(all[1]!.name, 'Segunda Persona');
  assert.equal(all[1]!.locale, 'es');
  assert.notEqual(all[0]!.reference, all[1]!.reference);
});

test('the stored record always carries a locale', async () => {
  const stored = await saveEnquiry(input, { userAgent: 'test', ipHash: 'ghi789' });
  assert.equal(stored.locale, 'fr');
});

test('listEnquiries returns an empty list when nothing has been stored', async () => {
  process.env.DATA_DIR = join(scratch, 'empty');
  const fresh = await import('../src/lib/store.ts?empty=1');
  assert.deepEqual(await fresh.listEnquiries(), []);
});
