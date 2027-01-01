// servercap16: reliability chain bounds — watchdog timers/presence
// sweep, retry registry, delivery ledger, .delivery/.retry doors.
import test from 'node:test';
import assert from 'node:assert/strict';
import { withTimeout, collectOnline } from '../src/watchdog.js';
import { RetryRegistry, classifyFailure } from '../src/errors.js';
import { DeliveryLedger, deliveryView, ledgerStateForStatus }
  from '../src/delivery.js';
import { RELIABILITY_COMMANDS } from '../src/reliability.js';

test('servercap16: watchdog bounds + presence sweep lanes', async () => {
  // Infinity used to overflow setTimeout to 1ms and fire fallback
  // instantly; now the real operation wins.
  const v = await withTimeout(
    new Promise(r => setTimeout(() => r('late'), 30)),
    Infinity, { fallback: 'fb' });
  assert.equal(v, 'late');
  let cur = 0, max = 0;
  const people = [null, 'x', { canonical: 'a', allIds: 'junk' },
    ...Array.from({ length: 500 }, (_, i) => ({ canonical: 'p' + i }))];
  const cache = new Map([['p7', 'available'], ['a', 'composing']]);
  const online = await collectOnline({ people, presenceCache: cache,
    waitMs: 0, subscribe: async () => {
      cur++; max = Math.max(max, cur);
      await new Promise(r => setTimeout(r, 2)); cur--;
    } });
  assert.ok(max <= 16, 'parallel lanes bounded: ' + max);
  assert.deepEqual(online.sort(), ['a', 'p7']);
});

test('servercap16: retry registry cap/ttl/binding/identity bounds', () => {
  const r = new RetryRegistry(NaN, NaN);
  assert.equal(r.cap, 200);
  assert.ok(Number.isFinite(r.ttlMs));
  for (let i = 0; i < 250; i++)
    r.register({ text: '.x', from: 'a', chat: 'c' });
  assert.ok(r.size <= 200, 'ring bounded: ' + r.size);
  const reg = new RetryRegistry();
  const code = reg.register({ text: '.wallet', from: 'victim', chat: 'g1' });
  // Empty tapper identity no longer skips the binding check, and a
  // hijack attempt does not consume the code.
  assert.equal(reg.take(code, { from: '', chat: '' }).error, 'not-yours');
  assert.equal(reg.take(code, { from: 'victim', chat: 'g1' }).entry.text,
    '.wallet');
  const big = reg.register({ text: '.x', from: 'x'.repeat(5000),
    chat: 'y'.repeat(5000), mentions: ['z'.repeat(5000), 42] });
  const entry = [...reg.map.values()].at(-1);
  assert.ok(entry.from.length <= 128 && entry.chat.length <= 128);
  assert.deepEqual(entry.mentions.map(m => m.length), [128]);
  assert.ok(big.startsWith('PX-'));
  // Expired entries are deleted whatever case the tapper used.
  const code2 = reg.register({ text: '.y', from: 'a', chat: 'c' });
  reg.map.get(code2).at = Date.now() - reg.ttlMs - 1;
  assert.equal(reg.take(code2.toLowerCase(),
    { from: 'a', chat: 'c' }).error, 'expired');
  assert.equal(reg.map.has(code2), false);
  assert.equal(classifyFailure(new Error('x'.repeat(100000))).name,
    'internal');
});

test('servercap16: delivery ledger states/fields/view bounds', () => {
  const l = new DeliveryLedger(5);
  assert.equal(l.record({ id: '1', state: '__proto__' }).state, 'sent');
  assert.equal(l.record({ id: '2', state: 'constructor' }).state, 'sent');
  assert.equal(l.update('1', '__proto__'), false);
  assert.equal(l.totals.sent, 2);
  assert.equal({}.polluted, undefined);
  const e = l.record({ id: 'i'.repeat(5000), chat: 'c'.repeat(5000),
    kind: 'k'.repeat(5000) });
  assert.ok(e.id.length <= 128 && e.chat.length <= 128 &&
    e.kind.length <= 32);
  assert.ok(deliveryView(l).length < 2000);
  const big = new DeliveryLedger(500);
  for (let i = 0; i < 100; i++) big.record({ id: String(i) });
  assert.equal(big.recent(NaN).length, 15);
  assert.equal(ledgerStateForStatus('4'), null);
  assert.equal(ledgerStateForStatus(99), null);
  assert.equal(ledgerStateForStatus(4), 'read');
  assert.match(deliveryView(null), /unavailable/);
});

test('servercap16: .delivery/.retry exact doors, corrupt views', async () => {
  const delivery = RELIABILITY_COMMANDS.find(c => c.name === 'delivery');
  const retry = RELIABILITY_COMMANDS.find(c => c.name === 'retry');
  const base = { isOwner: true, isAdmin: false, chat: 'c', from: 'a',
    peace: { db: {}, delivery: new DeliveryLedger(),
      retryRegistry: new RetryRegistry() } };
  const trailing = await delivery.run(
    { ...base, args: ['journal', 'banana'] });
  assert.match(trailing.text, /one mode/);
  const unknown = await delivery.run(
    { ...base, args: ['x'.repeat(5000)] });
  assert.ok(unknown.text.length < 500, 'echo bounded');
  const queue = await delivery.run({ ...base, args: ['queue'],
    peace: { ...base.peace, queueStats: () => [null, 'x', { sent: 1 }] } });
  assert.match(queue.text, /queue lanes/i);
  const contract = await delivery.run({ ...base, args: ['contract'],
    peace: { ...base.peace,
      contractCensus: { ok: 1, quarantined: 1, total: 2 },
      quarantined: [null, { name: 'x', problems: 'junk' }] } });
  assert.match(contract.text, /Command contract/);
  // Trailing token refuses before consuming the single-use code.
  const reg = new RetryRegistry();
  const code = reg.register({ text: '.ping', from: 'a', chat: 'c' });
  let ran = 0;
  const peace = { db: {}, retryRegistry: reg,
    handle: async () => { ran++; return { text: 'ran' }; } };
  const refused = await retry.run({ args: [code, 'banana'], from: 'a',
    chat: 'c', name: 'A', isGroup: false, peace });
  assert.match(refused.text, /one support code/);
  assert.equal(ran, 0);
  const ok = await retry.run({ args: [code], from: 'a', chat: 'c',
    name: 'A', isGroup: false, peace });
  assert.equal(ok.text, 'ran');
  assert.equal(ran, 1);
});
