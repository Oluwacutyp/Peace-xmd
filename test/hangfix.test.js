import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { withTimeout, collectOnline, TimeoutError } from '../src/watchdog.js';
import { SendQueue } from '../src/corepack.js';

const hang = () => new Promise(() => {});

test('withTimeout resolves fallback for hanging promise', async () => {
  const t0 = Date.now();
  const out = await withTimeout(hang(), 30, { label: 'presence', fallback: 'fb' });
  assert.equal(out, 'fb');
  assert.ok(Date.now() - t0 < 1000);
});

test('withTimeout throws TimeoutError without fallback, passes fast value', async () => {
  assert.equal(await withTimeout(Promise.resolve(7), 1000), 7);
  await assert.rejects(withTimeout(hang(), 20, { label: 'meta' }), TimeoutError);
});

test('collectOnline bounded when every presenceSubscribe hangs', async () => {
  const people = [{ canonical: 'a@s.whatsapp.net', allIds: ['a@s.whatsapp.net', 'a@lid'] },
    { canonical: 'b@s.whatsapp.net', allIds: ['b@s.whatsapp.net'] }];
  const cache = new Map([['b@s.whatsapp.net', 'available']]);
  const t0 = Date.now();
  const online = await collectOnline({ people, subscribe: hang, presenceCache: cache,
    subscribeTimeoutMs: 30, waitMs: 10 });
  assert.deepEqual(online, ['b@s.whatsapp.net']);
  assert.ok(Date.now() - t0 < 1000, 'must not hang');
});

test('SendQueue: hung task times out, next task still runs (isolation)', async () => {
  const q = new SendQueue({ delay: () => 0, taskTimeoutMs: 40 });
  const order = [];
  const p1 = q.enqueue(async () => { order.push('hung-start'); await hang(); });
  const p2 = q.enqueue(async () => { order.push('second'); return 'ok'; });
  await assert.rejects(p1, /timed out/);
  assert.equal(await p2, 'ok');
  assert.deepEqual(order, ['hung-start', 'second']);
  assert.equal(q.timedOut, 1);
});

test('adapter: in-queue sends bypass queue (no self-deadlock), metadata+handle watchdogged', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(src, /AsyncLocalStorage/);
  assert.match(src, /sendContext\.getStore\(\)\?\.inside/);
  assert.match(src, /collectOnline\(/);
  assert.ok((src.match(/withTimeout\(sock\.groupMetadata/g) || []).length >= 3,
    'every groupMetadata await timeout-bounded');
  assert.match(src, /withTimeout\(peace\.handle/);
  assert.doesNotMatch(src, /await sock\.presenceSubscribe/);
});
