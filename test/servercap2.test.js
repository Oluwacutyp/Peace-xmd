import test from 'node:test';
import assert from 'node:assert/strict';
import { SendQueue, RateLimiter } from '../src/corepack.js';

const tick = () => new Promise(r => setTimeout(r, 5));

test('servercap2: queue sheds flood with named error, state bounded', async () => {
  const q = new SendQueue({ delay: () => 0, concurrency: 1, maxPending: 4, maxPerChat: 2 });
  let release; const gate = new Promise(r => release = r);
  const jobs = [q.enqueue(() => gate, 'a'), q.enqueue(() => 2, 'a')];
  await assert.rejects(q.enqueue(() => 3, 'a'), /queue_full/); // per-chat cap
  jobs.push(q.enqueue(() => 4, 'b'), q.enqueue(() => 5, 'c'));
  await assert.rejects(q.enqueue(() => 6, 'd'), /queue_full/); // global cap
  assert.equal(q.shed, 2);
  release(); assert.deepEqual(await Promise.all(jobs), [undefined, 2, 4, 5]);
  await tick();
  assert.equal(q.pending, 0);
  assert.equal(q.chains.size, 0, 'settled chat chains pruned');
});

test('servercap2: invalid config clamped, never deadlock or unbounded', async () => {
  const q = new SendQueue({ delay: () => Number.NaN, concurrency: 0, taskTimeoutMs: Number.NaN });
  assert.equal(q.concurrency, 1);
  assert.equal(await q.enqueue(() => 'ok', 'x'), 'ok');
  const q2 = new SendQueue({ delay: () => Infinity, concurrency: Infinity });
  assert.ok(q2.concurrency <= 16);
  assert.equal(await q2.enqueue(() => 'ok2', 'y', { timeoutMs: Infinity }), 'ok2');
});

test('servercap2: concurrency cap holds under waiter race', async () => {
  const q = new SendQueue({ delay: () => 0, concurrency: 1 });
  let active = 0, peak = 0; const gates = [];
  const job = () => q.enqueue(async () => {
    active++; peak = Math.max(peak, active);
    await new Promise(r => gates.push(r)); active--;
  }, 'chat' + gates.length + Math.random());
  const jobs = [job(), job(), job()];
  await tick(); gates.shift()();
  // new arrival in the same turn the waiter wakes must not steal the slot
  const late = job();
  await tick(); assert.equal(peak, 1);
  while (gates.length) { gates.shift()(); await tick(); }
  await Promise.all([...jobs, late]); assert.equal(peak, 1);
});

test('servercap2: rate limiter keys bounded under distinct-sender flood', () => {
  const rl = new RateLimiter(2, 60000, 100);
  for (let i = 0; i < 5000; i++) rl.allow('u' + i, 1000);
  assert.ok(rl.hits.size <= 100, `hits=${rl.hits.size}`);
  assert.equal(rl.allow('fresh', 1000), true);
  assert.equal(rl.allow('fresh', 1000), true);
  assert.equal(rl.allow('fresh', 1000), false);
  assert.ok(rl.retryAfterMs('fresh', 1000) > 0);
});
