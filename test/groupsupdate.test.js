import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { GroupMetaCache } from '../src/corepack.js';

const tick = (ms = 10) => new Promise(r => setTimeout(r, ms));
const meta = (subject, extra = {}) => ({ subject, desc: 'old desc',
  participants: [{ id: '1@s.whatsapp.net', admin: 'admin' }], ...extra });

test('groups.update: external rename/desc/settings patch cache, no refetch', async () => {
  let now = 1000;
  const c = new GroupMetaCache({ ttlMs: 60000, now: () => now });
  let calls = 0;
  const fetchFn = async () => { calls++; return meta('Old Name'); };
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'Old Name');
  const r = c.applyGroupUpdates([{ id: 'g@g.us', subject: 'New Name',
    desc: 'new desc', announce: true, restrict: false,
    ephemeralDuration: 86400 }]);
  assert.deepEqual(r, { seen: 1, patched: 1, invalidated: 0 });
  const after = await c.get('g@g.us', fetchFn);
  assert.equal(after.subject, 'New Name', 'rename by others visible at once');
  assert.equal(after.desc, 'new desc');
  assert.equal(after.announce, true);
  assert.equal(after.restrict, false);
  assert.equal(after.ephemeralDuration, 86400);
  assert.equal(after.participants.length, 1, 'participants preserved');
  assert.equal(calls, 1, 'patch, not refetch');
  // Patching must not extend participant freshness: TTL still from fetch.
  now += 61000;
  await c.get('g@g.us', fetchFn);
  assert.equal(calls, 2, 'TTL expiry unchanged by patch');
});

test('groups.update: desc cleared, last update in batch wins', async () => {
  const c = new GroupMetaCache();
  await c.get('g@g.us', async () => meta('G'));
  c.applyGroupUpdates([
    { id: 'g@g.us', subject: 'First' },
    { id: 'g@g.us', subject: 'Second', desc: null },
  ]);
  const after = await c.get('g@g.us', async () => meta('Refetched'));
  assert.equal(after.subject, 'Second');
  assert.equal(after.desc, undefined, 'cleared description not stale');
});

test('groups.update: unknown/negative/structural updates invalidate', async () => {
  const c = new GroupMetaCache();
  let calls = 0;
  const fetchFn = async () => meta('v' + (++calls));
  // No cached entry yet: tombstone so next read fetches current state.
  assert.deepEqual(c.applyGroupUpdates([{ id: 'g@g.us', subject: 'New' }]),
    { seen: 1, patched: 0, invalidated: 1 });
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'v1');
  // Bare id = something changed we cannot patch: invalidate.
  c.applyGroupUpdates([{ id: 'g@g.us' }]);
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'v2');
  // Structural fields are not patched from a partial: invalidate.
  c.applyGroupUpdates([{ id: 'g@g.us', subject: 'X',
    participants: [{ id: '2@s.whatsapp.net' }] }]);
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'v3');
  c.applyGroupUpdates([{ id: 'g@g.us', linkedParent: 'p@g.us' }]);
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'v4');
  // Invalid field values: known-stale must not survive.
  c.applyGroupUpdates([{ id: 'g@g.us', subject: { evil: true } }]);
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'v5');
  c.applyGroupUpdates([{ id: 'g@g.us', subject: 'x'.repeat(513) }]);
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'v6');
  // Negative entry: update clears it so recovery is not delayed.
  const c2 = new GroupMetaCache();
  assert.equal(await c2.get('g@g.us', async () => null), null);
  c2.applyGroupUpdates([{ id: 'g@g.us', subject: 'Back' }]);
  assert.equal((await c2.get('g@g.us', async () => meta('Back'))).subject,
    'Back');
});

test('groups.update: mid-flight update is not undone by stale fetch', async () => {
  // No cached entry, fetch in flight, rename lands: stale fetch answers
  // its caller but must not repopulate the cache.
  const c = new GroupMetaCache();
  let rel; const gate = new Promise(r => rel = r);
  const p = c.get('g@g.us', async () => { await gate; return meta('Stale'); });
  await tick();
  c.applyGroupUpdates([{ id: 'g@g.us', subject: 'Renamed' }]);
  rel();
  assert.equal((await p).subject, 'Stale', 'caller still gets its answer');
  assert.equal((await c.get('g@g.us', async () => meta('Renamed'))).subject,
    'Renamed', 'stale fetch did not repopulate');
  // Cached entry + fresh fetch in flight: patch survives stale completion.
  const c2 = new GroupMetaCache();
  await c2.get('g@g.us', async () => meta('Before'));
  let rel2; const gate2 = new Promise(r => rel2 = r);
  const p2 = c2.get('g@g.us',
    async () => { await gate2; return meta('Before'); }, { fresh: true });
  await tick();
  c2.applyGroupUpdates([{ id: 'g@g.us', subject: 'After' }]);
  rel2(); await p2;
  assert.equal((await c2.get('g@g.us', async () => meta('Refetch'))).subject,
    'After', 'patched subject not overwritten by stale fresh fetch');
});

test('groups.update: malformed + flood input bounded, never throws', async () => {
  const c = new GroupMetaCache({ max: 10 });
  assert.deepEqual(c.applyGroupUpdates(null),
    { seen: 0, patched: 0, invalidated: 0 });
  assert.deepEqual(c.applyGroupUpdates('g@g.us'),
    { seen: 0, patched: 0, invalidated: 0 });
  const junk = [null, 42, 'x', {}, { id: 7 }, { id: '1@s.whatsapp.net' },
    { id: '@g.us' }, { id: 'x'.repeat(100) + '@g.us' },
    { id: 'ok@g.us', subject: 'Ok' }];
  const r = c.applyGroupUpdates(junk);
  assert.equal(r.seen, 1, 'only well-formed group ids processed');
  assert.equal(r.invalidated, 1);
  // Flood: scan capped, tombstones bounded by cache max (256MB host).
  const flood = Array.from({ length: 5000 },
    (_, i) => ({ id: `g${i}@g.us`, subject: 'S' + i }));
  const rf = c.applyGroupUpdates(flood);
  assert.ok(rf.seen <= 1000, 'batch scan capped');
  assert.ok(c.tomb.size <= 10 && c.map.size <= 10, 'state bounded');
});

test('groups.update: adapter wiring — listener feeds the cache', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.equal((src.match(/sock\.ev\.on\('groups\.update'/g) || []).length, 1,
    'exactly one groups.update listener');
  assert.match(src, /metaCache\.applyGroupUpdates\(updates\)/,
    'listener applies updates to the metadata cache');
  assert.match(src, /sock\.ev\.on\('group-participants\.update'/,
    'participant invalidation untouched');
});
