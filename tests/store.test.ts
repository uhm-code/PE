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
  projectType: 'New house' as const,
  budget: '€100k – €250k' as const,
  message: 'We have a sloping garden with an old pear tree and want a studio.',
  consent: 'on' as const,
};

test('saveEnquiry appends one JSON line and returns a reference', async () => {
  const stored = await saveEnquiry(input, { userAgent: 'test-agent', ipHash: 'abc123' });
  assert.match(stored.reference, /^RND-\d{8}-[0-9A-F]{4}$/);
  assert.equal(stored.email, 'ada@example.com');
  assert.equal(stored.ipHash, 'abc123');

  const raw = await readFile(ENQUIRY_FILE, 'utf8');
  const lines = raw.trim().split('\n');
  assert.equal(lines.length, 1);
  assert.equal(JSON.parse(lines[0]!).reference, stored.reference);
});

test('listEnquiries reads back what was written', async () => {
  await saveEnquiry({ ...input, name: 'Second Person' }, { userAgent: 'test', ipHash: 'def456' });
  const all = await listEnquiries();
  assert.equal(all.length, 2);
  assert.equal(all[1]!.name, 'Second Person');
  assert.notEqual(all[0]!.reference, all[1]!.reference);
});

test('listEnquiries returns an empty list when nothing has been stored', async () => {
  process.env.DATA_DIR = join(scratch, 'empty');
  const fresh = await import('../src/lib/store.ts?empty=1');
  assert.deepEqual(await fresh.listEnquiries(), []);
});
