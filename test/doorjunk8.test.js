// Next67 probe: marketTrades/quest-record junk (next66
// residual marketTrades fields + jianghu quest internals).
// marketTrades 'banana' charged the wallet + goods then
// internal'd claiming nothing charged (recordMarketTrade
// ??= never resets a string); [null,...] internal'd every
// market quote (washFeePct reads t.good raw); trades
// stamped years out wash-fee'd every round-trip forever
// (now-at negative < window). Junk questLog entries
// internal'd .quest log; a title-only activeQuest rendered
// "[undefined]" and internal'd attempt; junk-field
// activeQuest NaN-poisoned the wallet. Same reader: junk
// drops/nulls, real records kept, caps honoured.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seedU = over => ({ scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000, bank: 1000000, ...over },
  [B]: { name: 'Bola', wallet: 5000 } } } } });
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk8-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text) => p.handle({ from: OWN, name: 'Peace', chat: OWN,
  text, mentions: [], isGroup: false, isAdmin: true });
const clean = r => assert.doesNotMatch(r.text,
  /undefined|NaN|banana|failed \(internal\)/);
const J = { realm: 1, stage: 1, rep: 0, mats: { ore: 10, herbs: 10 } };

test('doorjunk8: junk marketTrades never internal or wash-forever', async () => {
  for (const mt of ['banana', [null, 'banana', 123],
      [{ good: 'ore', side: 'sell', qty: 1, at: Date.now() + 10 * 365 * 864e5 },
       { good: 'ore', side: 'sell', qty: 1, at: Date.now() + 10 * 365 * 864e5 }]]) {
    const p = boot(seedU({ marketTrades: mt, jianghu: { ...J } }));
    const q = await H(p, '.market quote buy ore 1'); clean(q);
    assert.doesNotMatch(q.text, /wash-trade guard/);
    const r = await H(p, '.market buy ore 1'); clean(r);
    assert.match(r.text, /Bought 1/);
    const u = p.db.scopes.arena.users[OWN];
    assert.ok(Number.isFinite(u.wallet) && u.wallet < 5000000);
  }
  // Real recent round-trip still pays the wash guard.
  const p = boot(seedU({ jianghu: { ...J }, marketTrades: [
    { good: 'ore', side: 'sell', qty: 1, at: Date.now() - 60000 },
    { good: 'ore', side: 'sell', qty: 1, at: Date.now() - 30000 }] }));
  const q = await H(p, '.market quote buy ore 1'); clean(q);
  assert.match(q.text, /wash-trade guard fee .*10%/);
});

test('doorjunk8: junk questLog never internal, real entry kept', async () => {
  const p = boot(seedU({ jianghu: { ...J, questLog: [
    'banana', {}, { title: 123, rank: {}, chance: 'banana' }, null, 42,
    { title: 'Real Deed', rank: 'B', outcome: 'success', chance: 61,
      at: Date.now() }] } }));
  const r = await H(p, '.quest log'); clean(r);
  assert.match(r.text, /\[B\] Real Deed \(61%\)/);
});

test('doorjunk8: junk activeQuest never undefined or NaN wallet', async () => {
  for (const aq of [{ title: 'Fake Quest' },
      { title: 'Fake', rank: 'banana', icon: 'x', foe: 'banana',
        energy: 'banana', checks: 'banana',
        reward: { cash: 'banana', stones: 'banana', xp: 'banana' } },
      { title: 'Fake', rank: 'D', icon: 'x', foe: 10, energy: 10,
        checks: [{ attr: 'banana', w: 'banana' }], paths: 'banana',
        repFx: 'banana', mult: 'banana',
        reward: { cash: -5, stones: 1, qi: 1, cores: 1, xp: 1 } }]) {
    const p = boot(seedU({ jianghu: { ...J, energy: 100, activeQuest: aq } }));
    clean(await H(p, '.quest'));
    const r = await H(p, '.quest attempt'); clean(r);
    assert.match(r.text, /No active quest/);
    assert.equal(p.db.scopes.arena.users[OWN].wallet, 5000000);
  }
  // Real quest kept and attemptable.
  const p = boot(seedU({ jianghu: { ...J, energy: 100, activeQuest: {
    id: 't-1', type: 'beasttame', icon: '🐾', title: 'Real Quest',
    checks: [{ attr: 'str', w: 2 }], paths: [], repFx: 0, foe: 100,
    mult: 0.5, rank: 'D', energy: 10, region: 'qinghe',
    reward: { cash: 1000, stones: 1, qi: 1, cores: 0, xp: 10 } } } }));
  const r = await H(p, '.quest'); clean(r);
  assert.match(r.text, /\[D\] Real Quest/);
  clean(await H(p, '.quest attempt'));
  assert.ok(Number.isFinite(p.db.scopes.arena.users[OWN].wallet));
});
