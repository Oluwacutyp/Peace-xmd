import test from 'node:test';
import assert from 'node:assert/strict';
import { SendQueue, TtlCache } from '../src/corepack.js';
const tick = ms => new Promise(r => setTimeout(r, ms));

test('defence3: timed-out zombie sends bounded, excess sheds named', async () => {
  const q = new SendQueue({ delay: () => 0, concurrency: 1, taskTimeoutMs: 100, maxZombies: 3 });
  let running = 0, peak = 0; const releases = [];
  const hung = () => new Promise(res => { running++; peak = Math.max(peak, running);
    releases.push(() => { running--; res('late'); }); });
  const jobs = [];
  for (let i = 0; i < 8; i++) jobs.push(q.enqueue(hung, 'chat' + i).catch(e => e.message));
  const out = await Promise.all(jobs);
  assert.ok(peak <= 3, `peak concurrent hung sends ${peak} <= zombie cap 3`);
  assert.ok(out.some(m => /queue_full/.test(m)), 'excess sheds named queue_full');
  releases.forEach(r => r()); await tick(20);
  assert.equal(await q.enqueue(() => 'ok', 'z'), 'ok', 'queue recovers after zombies settle');
});

test('defence3: cache inflight concurrency bounded, excess sheds named', async () => {
  const c = new TtlCache(60000, 3);
  let running = 0, peak = 0; const releases = [];
  const fetchFn = () => new Promise(res => { running++; peak = Math.max(peak, running);
    releases.push(() => { running--; res('v'); }); });
  const jobs = [];
  for (let i = 0; i < 8; i++) jobs.push(c.getOrFetch('k' + i, fetchFn).catch(e => e.message));
  await tick(20);
  assert.ok(peak <= 3, `peak concurrent fetches ${peak} <= cap 3`);
  releases.forEach(r => r());
  const out = await Promise.all(jobs);
  assert.ok(out.some(m => /in flight/.test(m)), 'excess sheds named in-flight');
  assert.equal(await c.getOrFetch('k0', async () => 'fresh'), 'v', 'cached value served');
});

test('defence3: cache config clamped, dedupe still one upstream', async () => {
  const c = new TtlCache(Number.NaN, Infinity);
  assert.ok(Number.isFinite(c.ttl) && c.ttl >= 0);
  assert.ok(c.max <= 10000);
  let calls = 0; const fn = async () => { calls++; await tick(10); return 42; };
  assert.deepEqual(await Promise.all([c.getOrFetch('a', fn), c.getOrFetch('a', fn)]), [42, 42]);
  assert.equal(calls, 1);
});
