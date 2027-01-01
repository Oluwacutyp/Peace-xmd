import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SendQueue, RateLimiter, TtlCache } from '../src/corepack.js';

const tick = (ms = 10) => new Promise(r => setTimeout(r, ms));

test('scale: slot cap never exceeded, FIFO waiters not jumped', async () => {
  const q = new SendQueue({ delay: () => 0, concurrency: 1 });
  await q._slot();
  const order = [];
  const w = q._slot().then(() => order.push('waiter'));
  q._release();
  const n = q._slot().then(() => order.push('newcomer'));
  await tick();
  assert.equal(q.active, 1, 'cap 1 held through release race');
  assert.deepEqual(order, ['waiter'], 'waiter before newcomer');
  q._release();
  await Promise.all([w, n]);
  assert.deepEqual(order, ['waiter', 'newcomer']);
  assert.equal(q.active, 1);
  q._release();
  assert.equal(q.active, 0);
});

test('scale: per-chat cap keeps other groups moving, overflow honest', async () => {
  const q = new SendQueue({ delay: () => 0, concurrency: 1,
    maxPending: 10, maxPerChat: 3 });
  let rel; const block = new Promise(r => rel = r);
  const ps = [q.enqueue(() => block, 'flood@g.us')];
  for (let i = 0; i < 2; i++) ps.push(q.enqueue(async () => i, 'flood@g.us'));
  await assert.rejects(q.enqueue(async () => 9, 'flood@g.us'),
    e => e.code === 'queue_full' && e.scope === 'chat');
  // A different group still gets in while the flooder is capped.
  ps.push(q.enqueue(async () => 'other', 'calm@g.us'));
  assert.equal(q.shed, 1);
  rel();
  const out = await Promise.all(ps);
  assert.equal(out.at(-1), 'other');
  await tick();
  assert.equal(q.pending, 0);
  assert.equal(q.chains.size, 0, 'settled chains dropped, no leak');
  assert.equal(q.perChat.size, 0);
});

test('scale: global cap bounds pending, distinct chats do not leak', async () => {
  const q = new SendQueue({ delay: () => 0, concurrency: 2,
    maxPending: 8, maxPerChat: 8 });
  let rel; const block = new Promise(r => rel = r);
  const ps = [];
  for (let i = 0; i < 8; i++) ps.push(q.enqueue(() => block, `g${i}@g.us`));
  await assert.rejects(q.enqueue(async () => 1, 'late@g.us'),
    e => e.code === 'queue_full' && e.scope === 'global');
  rel(); await Promise.all(ps); await tick();
  assert.equal(q.chains.size, 0);
  // Thousands of one-shot chats leave no retained state.
  const q2 = new SendQueue({ delay: () => 0, concurrency: 4 });
  for (let b = 0; b < 2000; b += 200)
    await Promise.all(Array.from({ length: 200 }, (_, i) =>
      q2.enqueue(async () => b + i, `c${b + i}@g.us`)));
  await tick();
  assert.equal(q2.chains.size, 0);
  assert.equal(q2.perChat.size, 0);
  assert.equal(q2.sent, 2000);
});

test('scale: per-chat order preserved under concurrency', async () => {
  const q = new SendQueue({ delay: () => 0, concurrency: 4 });
  const seen = [];
  const ps = [];
  for (let i = 0; i < 20; i++)
    ps.push(q.enqueue(async () => { seen.push(i); }, 'same@g.us'));
  await Promise.all(ps);
  assert.deepEqual(seen, Array.from({ length: 20 }, (_, i) => i));
});

test('scale: rate limiter key map bounded, active keys keep limit', () => {
  const rl = new RateLimiter(2, 60000, 100);
  assert.equal(rl.allow('hot@s', 1000), true);
  assert.equal(rl.allow('hot@s', 1001), true);
  assert.equal(rl.allow('hot@s', 1002), false);
  for (let i = 0; i < 5000; i++) rl.allow(`u${i}@s`, 2000 + i);
  assert.ok(rl.hits.size <= 100, `keys=${rl.hits.size}`);
  // Expired windows prune instead of retaining empty entries.
  const rl2 = new RateLimiter(6, 1000, 10);
  rl2.allow('a@s', 0);
  assert.equal(rl2.retryAfterMs('a@s', 5000), 0);
  assert.equal(rl2.hits.has('a@s'), false);
});

test('scale: ttl cache in-flight bounded, dedupe still works', async () => {
  const tc = new TtlCache(60000, 3);
  let rel; const block = new Promise(r => rel = r);
  let calls = 0;
  const ps = [0, 1, 2].map(i =>
    tc.getOrFetch(`k${i}`, () => { calls++; return block.then(() => i); }));
  const dupe = tc.getOrFetch('k0', () => { calls++; return block; });
  await assert.rejects(tc.getOrFetch('k9', async () => 9),
    e => e.code === 'queue_full');
  rel();
  assert.deepEqual(await Promise.all(ps), [0, 1, 2]);
  assert.equal(await dupe, 0);
  assert.equal(calls, 3, 'same key deduped to one upstream call');
  assert.equal(tc.inflight.size, 0);
});

test('scale: adapter backpressure honest + metrics wired', () => {
  const wa = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(wa, /queue_full/);
  assert.match(wa, /too many replies are already queued/);
  assert.match(wa, /queueBusyNotice/);
  assert.match(wa, /pending: sendQueue\.pending, shed: sendQueue\.shed/);
  assert.match(wa, /cleanupMediaFile\(reply\)/);
});
