import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { outcomeText } from '../src/worldcontract.js';

// Architecture audit residue: outcomeText (one committed-result
// shape: what/why/deltas/consequences/next) existed in
// worldcontract but no command surface used it — buycar/sellcar/
// rent receipts were bare one-line strings with no consequence or
// next-door structure, and the renderer itself was unbounded.
const mk = () => new Peace({ owner: 'o@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}),
    text: async () => '' }) });

test('buycar/sellcar/rent receipts render committed outcome shape', async () => {
  const p = mk();
  const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const u = p.user('a@s.whatsapp.net'); u.wallet = 100_000_000; u.bank = 0;

  const buy = await say('.buycar camry');
  assert.match(buy.text, /Toyota Camry/);
  assert.match(buy.text, /• Clout \+\d+ \(total \d+\)/);
  assert.match(buy.text, /• Cost: ₦[\d,]+/);
  assert.match(buy.text, /🌍 .*upkeep/i);
  assert.match(buy.text, /Next: .*\.garage/);
  assert.match(buy.text, /Pocket: ₦[\d,]+ · Bank: ₦[\d,]+/);
  assert.doesNotMatch(buy.text, /undefined|NaN|object Object/);

  const sell = await say('.sellcar camry');
  assert.match(sell.text, /💸 Sold Toyota Camry for ₦[\d,]+/);
  assert.match(sell.text, /• Wallet \+₦[\d,]+/);
  assert.match(sell.text, /🌍 .*clout/i);
  assert.match(sell.text, /Next: .*\.garage/);
  assert.doesNotMatch(sell.text, /undefined|NaN|object Object/);

  await say('.buy yaba');
  const rent = await say('.rent');
  assert.match(rent.text, /🏠 Rent ₦[\d,]+/);
  assert.match(rent.text, /• Wallet \+₦[\d,]+/);
  assert.match(rent.text, /🌍 .*city fund/);
  assert.match(rent.text, /Next: .*\.land/);
  assert.doesNotMatch(rent.text, /undefined|NaN|object Object/);

  // Renderer is bounded + junk-safe for adoption: huge/junk input
  // never renders internal values or an unbounded wall.
  const t = outcomeText({ title: { evil: 1 }, summary: 'x'.repeat(5000),
    changes: Array.from({ length: 100 }, (_, i) => `change ${i} ` + 'y'.repeat(500)),
    costs: [null, undefined, { a: 1 }], consequences: ['ok'],
    next: Array.from({ length: 50 }, () => '.garage') });
  assert.doesNotMatch(t, /object Object|undefined|NaN/);
  assert.ok(t.length < 2000, `bounded outcome, got ${t.length}`);
  assert.ok(t.split('\n').length <= 14, 'bounded outcome lines');
});
