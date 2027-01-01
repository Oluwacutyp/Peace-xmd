import test from 'node:test';
import assert from 'node:assert/strict';
import { GEO_COMMANDS, openCase, pursuitOdds, evidenceNow } from '../src/geography.js';
import { ECONOMY_COMMANDS } from '../src/economy.js';

const court = GEO_COMMANDS.find(c => c.name === 'court');
const loan = ECONOMY_COMMANDS.find(c => c.name === 'loan');
const mkCase = bail => ({ charge: 'X', force: 'Police', node: 'yaba',
  bail, evidence: 50, openedAt: Date.now(), courtAt: Date.now() + 9e9 });

test('servercap22: corrupt bail never mints, NaNs a wallet, or frees', () => {
  for (const bail of [-1_000_000, NaN, Infinity, '500', null]) {
    const u = { name: 'A', wallet: 1000, bank: 500, heat: 50, case: mkCase(bail) };
    const r = court.run({ u, args: ['bail'], mentions: [], peace: { db: {} }, from: 'a' });
    assert.equal(u.wallet, 1000, String(bail));
    assert.equal(u.bank, 500, String(bail));
    assert.ok(u.case, 'floor bail unaffordable, case stands');
    assert.match(r.text, /100,000/);
    assert.doesNotMatch(r.text, /NaN|Infinity|-₦/);
  }
  // ally door: same floor, payer untouched when unaffordable
  const t = { name: 'T', heat: 50, case: mkCase(-2_000_000) };
  const u = { name: 'A', wallet: 1000, bank: 0 };
  court.run({ u, args: ['bail'], mentions: ['t'],
    peace: { db: {}, user: () => t }, from: 'a' });
  assert.equal(u.wallet, 1000); assert.ok(t.case);
  // clean bail still posts exactly
  const v = { name: 'A', wallet: 300_000, bank: 0, heat: 50, case: mkCase(200_000) };
  court.run({ u: v, args: ['bail'], mentions: [], peace: { db: {} }, from: 'a' });
  assert.equal(v.wallet, 100_000); assert.equal(v.case, undefined);
});

test('servercap22: jail-only self-bail door; corrupt jail is not live', () => {
  const u = { name: 'A', wallet: 10_000_000, bank: 0, heat: 50,
    jailUntil: Date.now() + 3600e3, jailBail: 500_000 };
  const r = court.run({ u, args: ['bail'], mentions: [], peace: { db: {} }, from: 'a' });
  assert.match(r.text, /BAILED OUT/);
  assert.equal(u.wallet, 9_500_000); assert.equal(u.jailUntil, undefined);
  for (const jailUntil of [Infinity, 'x', NaN, Date.now() + 90 * 864e5]) {
    const w = { name: 'A', wallet: 0, bank: 0, heat: 50, jailUntil, jailBail: Infinity,
      watchlist: { until: Date.now() + 864e5, strikes: 1 } };
    const r2 = court.run({ u: w, args: ['watchlist'], mentions: [], peace: { db: {} }, from: 'a' });
    assert.doesNotMatch(r2.text, /Infinity|NaN/);
    assert.match(court.run({ u: w, args: ['bail'], mentions: [], peace: { db: {} }, from: 'a' }).text, /No open case/);
  }
});

test('servercap22: bailbond posts one finite bond, never negative debt', () => {
  for (const [bail, jailBail] of [[-500_000, -300_000], [Infinity, Infinity], ['x', null]]) {
    const u = { name: 'A', wallet: 0, bank: 0, heat: 50, debts: [],
      case: mkCase(bail), jailBail };
    loan.run({ u, args: ['bailbond'], peace: { db: {} }, from: 'a' });
    assert.equal(u.debts.length, 1);
    assert.ok(Number.isFinite(u.debts[0].owed) && u.debts[0].owed > 0);
  }
  const u = { name: 'A', wallet: 0, bank: 0, heat: 50, debts: [] };
  const r = loan.run({ u, args: ['bailbond'], peace: { db: {} }, from: 'a' });
  assert.match(r.text, /No open case/); assert.equal(u.debts.length, 0);
});

test('servercap22: openCase/pursuit/evidence finite under corrupt shapes', () => {
  for (const stakes of [NaN, Infinity, '9000000', -5, null]) {
    const c = openCase({}, { stakes, now: 1000 });
    assert.equal(c.bail, 100_000, String(stakes));
    assert.ok(Number.isFinite(c.evidence));
  }
  const clean = openCase({}, { stakes: 9_000_000, now: 1000 });
  assert.equal(clean.bail, 1_800_000); assert.equal(clean.evidence, 85);
  for (const [heat, stakes] of [[NaN, 0], [Infinity, 0], ['90', 0],
      [0, '9000000'], [0, Infinity], [-50, 0]]) {
    const o = pursuitOdds({ u: {}, heat, stakes, node: 'ikoyi' });
    assert.ok(Number.isFinite(o.intercept) && o.intercept >= 0.03 && o.intercept <= 0.85);
    assert.equal(o.federal, false);
  }
  assert.ok(pursuitOdds({ u: {}, heat: 90, stakes: 0, node: 'ikoyi' }).intercept >
    pursuitOdds({ u: {}, heat: 20, stakes: 0, node: 'ikoyi' }).intercept);
  assert.equal(pursuitOdds({ u: { watchlist: { until: Infinity, strikes: '9' } },
    heat: 0, stakes: 0, node: 'yaba' }).tail, 0);
  for (const c of [{ evidence: NaN, openedAt: 0 }, { evidence: Infinity, openedAt: 0 },
      { evidence: '90', openedAt: 0 }, { evidence: 90, openedAt: NaN }]) {
    const ev = evidenceNow({ case: c }, 60000);
    assert.ok(Number.isFinite(ev) && ev >= 5 && ev <= 95);
  }
});
