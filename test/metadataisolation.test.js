import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { GroupMetaCache } from '../src/corepack.js';

const tick = (ms = 10) => new Promise(r => setTimeout(r, ms));

test('metadata: 50 messages one group = 1 fetch, not 50', async () => {
  const c = new GroupMetaCache();
  let calls = 0;
  const fetchFn = async () => { calls++; await tick(5);
    return { subject: 'G', participants: [] }; };
  // Concurrent burst coalesces; later serial reads hit cache.
  const burst = await Promise.all(
    Array.from({ length: 25 }, () => c.get('g@g.us', fetchFn)));
  for (let i = 0; i < 25; i++) await c.get('g@g.us', fetchFn);
  assert.equal(calls, 1);
  assert.ok(burst.every(m => m.subject === 'G'));
  assert.ok(c.stats.coalesced >= 24 && c.stats.hits >= 25);
});

test('metadata: TTL expiry refetches; fresh bypasses; invalidate wins', async () => {
  let now = 1000;
  const c = new GroupMetaCache({ ttlMs: 60000, now: () => now });
  let calls = 0;
  const fetchFn = async () => ({ subject: 'v' + (++calls), participants: [] });
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'v1');
  now += 30000;
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'v1', 'within TTL');
  assert.equal((await c.get('g@g.us', fetchFn, { fresh: true })).subject, 'v2',
    'admin-action fresh read');
  c.invalidate('g@g.us');
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'v3',
    'participant update invalidates');
  now += 61000;
  assert.equal((await c.get('g@g.us', fetchFn)).subject, 'v4', 'TTL expiry');
});

test('metadata: invalidation during flight is not undone by stale fetch', async () => {
  const c = new GroupMetaCache();
  let rel; const gate = new Promise(r => rel = r);
  let calls = 0;
  const slow = async () => { calls++; await gate;
    return { subject: 'stale', participants: [] }; };
  const p = c.get('g@g.us', slow);
  await tick();
  c.invalidate('g@g.us'); // promote/demote lands mid-fetch
  rel();
  assert.equal((await p).subject, 'stale', 'caller still gets its answer');
  const next = await c.get('g@g.us',
    async () => { calls++; return { subject: 'new', participants: [] }; });
  assert.equal(next.subject, 'new', 'stale result was not cached');
  assert.equal(calls, 2);
});

test('metadata: failure negative-cached briefly, then retries', async () => {
  let now = 0;
  const c = new GroupMetaCache({ negativeTtlMs: 10000, now: () => now });
  let calls = 0;
  const fail = async () => { calls++; throw new Error('down'); };
  for (let i = 0; i < 20; i++)
    assert.equal(await c.get('g@g.us', fail), null);
  assert.equal(calls, 1, 'outage flood does not hammer metadata');
  now += 11000;
  const ok = await c.get('g@g.us',
    async () => { calls++; return { subject: 'back', participants: [] }; });
  assert.equal(ok.subject, 'back');
  assert.equal(calls, 2);
});

test('metadata: bounded size + in-flight shed under distinct-group flood', async () => {
  const c = new GroupMetaCache({ max: 10, maxInflight: 4 });
  for (let i = 0; i < 500; i++)
    await c.get(`g${i}@g.us`, async () => ({ subject: 'x', participants: [] }));
  assert.ok(c.map.size <= 10, 'cache bounded for 256MB host');
  // In-flight cap: 4 slow distinct groups, 5th sheds to null, no queue.
  let rel; const gate = new Promise(r => rel = r);
  const slow = async () => { await gate; return { subject: 's', participants: [] }; };
  const ps = [0, 1, 2, 3].map(i => c.get(`slow${i}@g.us`, slow));
  await tick();
  assert.equal(await c.get('slow9@g.us', slow), null, 'shed, not queued');
  assert.equal(c.stats.shed, 1);
  rel();
  assert.ok((await Promise.all(ps)).every(m => m.subject === 's'));
  assert.equal(c.inflight.size, 0, 'no retained in-flight state');
});

test('metadata: adapter wiring — inbound cached, actions fresh, invalidated', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(src, /new GroupMetaCache\(\)/);
  assert.equal((src.match(/await groupMeta\(chat\)/g) || []).length, 2,
    'inbound + reaction sites use cache');
  assert.match(src, /groupMeta\(chat, \{ fresh: true \}\)/,
    'admin actions read fresh');
  assert.ok((src.match(/metaCache\.invalidate\(/g) || []).length >= 4,
    'participants/subject/description/setting + event invalidate');
  assert.match(src, /metaCache\.clear\(\)/, 'reconnect clears');
  assert.match(src, /groups\.map\(c => groupMeta\(c\)/,
    'batch prefetch warms distinct groups in parallel');
  assert.equal((src.match(/sock\.groupMetadata\(/g) || []).length, 1,
    'single fetch site inside groupMeta helper');
});
