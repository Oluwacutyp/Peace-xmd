import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { GroupMetaCache } from '../src/corepack.js';

const tick = (ms = 10) => new Promise(r => setTimeout(r, ms));
const full = (subject, extra = {}) => ({ id: 'g@g.us', subject,
  desc: 'd', creation: 1700000000, announce: true, restrict: false,
  ephemeralDuration: 86400, linkedParent: 'p@g.us',
  participants: [
    { id: '111@lid', lid: '111@lid',
      phoneNumber: '2348000000001@s.whatsapp.net', admin: 'superadmin' },
    { id: '2348000000002@s.whatsapp.net', admin: null },
  ], ...extra });

test('groups.upsert: prime full metadata, first read does not fetch', async () => {
  let now = 1000;
  const c = new GroupMetaCache({ ttlMs: 60000, now: () => now });
  assert.deepEqual(c.primeGroupUpserts([full('Joined')]),
    { seen: 1, primed: 1, skipped: 0, invalidated: 0 });
  let calls = 0;
  const meta = await c.get('g@g.us',
    async () => { calls++; return full('Fetched'); });
  assert.equal(calls, 0, 'first message reads primed cache');
  assert.equal(meta.subject, 'Joined');
  assert.equal(meta.desc, 'd');
  assert.equal(meta.creation, 1700000000);
  assert.equal(meta.announce, true);
  assert.equal(meta.linkedParent, 'p@g.us');
  assert.equal(meta.participants[0].admin, 'superadmin');
  assert.equal(meta.participants[0].phoneNumber,
    '2348000000001@s.whatsapp.net', 'LID/phone variants kept');
  assert.equal(meta.participants[1].admin, undefined);
  now += 61000;
  await c.get('g@g.us', async () => { calls++; return full('Fetched'); });
  assert.equal(calls, 1, 'primed entry still expires on TTL');
});

test('groups.upsert: sanitized copy, caller mutation cannot poison', async () => {
  const c = new GroupMetaCache();
  const g = full('Safe', { evil: { huge: 'x'.repeat(10000) },
    participants: [{ id: '1@s.whatsapp.net', admin: 'admin',
      name: 'x'.repeat(10000) }] });
  c.primeGroupUpserts([g]);
  g.subject = 'Mutated'; g.participants[0].admin = null;
  g.participants.push({ id: '2@s.whatsapp.net', admin: 'admin' });
  const meta = await c.get('g@g.us', async () => full('Fetched'));
  assert.equal(meta.subject, 'Safe');
  assert.equal(meta.participants.length, 1);
  assert.equal(meta.participants[0].admin, 'admin');
  assert.equal(meta.evil, undefined, 'unknown fields not retained');
  assert.equal(meta.participants[0].name, undefined,
    'participant extras not retained');
  // Last upsert in batch wins; negative entry is replaced.
  const c2 = new GroupMetaCache();
  assert.equal(await c2.get('g@g.us', async () => null), null);
  c2.primeGroupUpserts([full('First'), full('Second')]);
  assert.equal((await c2.get('g@g.us', async () => full('F'))).subject,
    'Second');
});

test('groups.upsert: malformed authoritative metadata invalidates', async () => {
  const c = new GroupMetaCache();
  let calls = 0;
  const fetchFn = async () => full('v' + (++calls));
  c.primeGroupUpserts([full('Good')]);
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'Good');
  assert.equal(calls, 0);
  for (const bad of [
    full('Bad', { participants: [{ id: 'x', admin: 'admin' }] }),
    full('Bad', { participants: [{ id: '1@s.whatsapp.net',
      admin: 'owner' }] }),
    full('Bad', { participants: 'nope' }),
    full('Bad', { subject: '' }),
    full('Bad', { announce: 'yes' }),
    full('Bad', { linkedParent: '1@s.whatsapp.net' }),
    full('Bad', { participants: Array.from({ length: 1025 },
      (_, i) => ({ id: `${i}@s.whatsapp.net` })) }),
  ]) {
    c.primeGroupUpserts([full('Good')]);
    const r = c.primeGroupUpserts([bad]);
    assert.equal(r.invalidated, 1, 'malformed upsert never primes');
    assert.match((await c.get('g@g.us', fetchFn)).subject, /^v\d+$/,
      'next read refetches instead of trusting bad admin/member state');
  }
});

test('groups.upsert: mid-flight stale fetch cannot overwrite prime', async () => {
  const c = new GroupMetaCache();
  let rel; const gate = new Promise(r => rel = r);
  const p = c.get('g@g.us', async () => { await gate; return full('Stale'); });
  await tick();
  c.primeGroupUpserts([full('Primed')]);
  rel();
  assert.equal((await p).subject, 'Stale', 'caller still gets its answer');
  let calls = 0;
  assert.equal((await c.get('g@g.us',
    async () => { calls++; return full('Fetched'); })).subject, 'Primed');
  assert.equal(calls, 0, 'primed full metadata survives stale fetch');
});

test('groups.upsert: flood, budget and hot entries bounded (256MB)', async () => {
  assert.deepEqual(new GroupMetaCache().primeGroupUpserts(null),
    { seen: 0, primed: 0, skipped: 0, invalidated: 0 });
  const c = new GroupMetaCache({ max: 10 });
  const junk = [null, 42, {}, { id: '1@s.whatsapp.net' }, { id: '@g.us' },
    { id: 'x'.repeat(100) + '@g.us' }, full('Ok')];
  assert.equal(c.primeGroupUpserts(junk).seen, 1);
  const flood = Array.from({ length: 5000 }, (_, i) =>
    ({ id: `g${i}@g.us`, subject: 'S' + i, participants: [] }));
  const rf = c.primeGroupUpserts(flood);
  assert.ok(rf.seen <= 1000, 'batch scan capped');
  assert.ok(c.map.size <= 10 && c.tomb.size <= 10, 'state bounded');
  assert.ok(rf.skipped > 0, 'speculative prime does not evict hot entries');
  // Participant-row budget: 60 groups x 1000 rows cannot all retain.
  const big = new GroupMetaCache({ max: 500 });
  const groups = Array.from({ length: 60 }, (_, gi) =>
    ({ id: `big${gi}@g.us`, subject: 'B' + gi,
      participants: Array.from({ length: 1000 },
        (_, i) => ({ id: `${gi}-${i}@s.whatsapp.net` })) }));
  const rb = big.primeGroupUpserts(groups);
  assert.equal(rb.primed, 50, 'row budget caps retained participants');
  assert.equal(rb.skipped, 10, 'over-budget groups fetch on demand');
  let rows = 0;
  for (const e of big.map.values()) rows += e.value.participants.length;
  assert.ok(rows <= 50000, 'cached participant rows budgeted');
});

test('groups.upsert: adapter wiring — listener primes the cache', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.equal((src.match(/sock\.ev\.on\('groups\.upsert'/g) || []).length, 1,
    'exactly one groups.upsert listener');
  assert.match(src, /metaCache\.primeGroupUpserts\(groups\)/,
    'listener primes the metadata cache');
  assert.equal((src.match(/sock\.ev\.on\('groups\.update'/g) || []).length, 1,
    'groups.update listener untouched');
  assert.match(src, /sock\.ev\.on\('group-participants\.update'/,
    'participant invalidation untouched');
});
