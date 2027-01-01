import test from 'node:test';
import assert from 'node:assert/strict';
import { payFrom, heatOf, addHeat, netWorthOf, clanVaultOf,
  labourMult, lootShield, businessValue, debtsOf } from '../src/connections.js';

test('servercap19 payFrom: hostile amount/balances never poison money', () => {
  for (const amt of [NaN, Infinity, '500', {}, 1e16]) {
    const u = { wallet: 100, bank: 1000 };
    assert.equal(payFrom(u, amt).ok, false, String(amt));
    assert.deepEqual(u, { wallet: 100, bank: 1000 });
  }
  assert.equal(payFrom(null, 5).ok, false);
  // Corrupt wallet is 0, bank fallback pays, no string concatenation.
  const s = { wallet: '100', bank: 1000 };
  assert.deepEqual(payFrom(s, 500), { ok: true, pull: 500 });
  assert.equal(s.wallet, 0); assert.equal(s.bank, 500);
  const n = { wallet: NaN, bank: 1000 };
  assert.deepEqual(payFrom(n, 50), { ok: true, pull: 50 });
  assert.equal(n.wallet, 0); assert.equal(n.bank, 950);
  // Corrupt lock fails closed: collateral is not unlocked by NaN.
  const l = { wallet: 100, bank: 1000, bankLocked: NaN };
  assert.equal(payFrom(l, 500).ok, false);
  assert.equal(l.wallet, 100); assert.equal(l.bank, 1000);
  // Legit door unchanged.
  const u = { wallet: 100, bank: 900 };
  assert.deepEqual(payFrom(u, 500), { ok: true, pull: 400 });
  assert.equal(u.wallet, 0); assert.equal(u.bank, 500);
  assert.deepEqual(payFrom(u, 0), { ok: true, pull: 0 });
});

test('servercap19 heat/labour/loot: finite clamped, no negative-fatigue mint', () => {
  const h = { heat: 10, jianghu: { bounty: 2, chaos: 5 } };
  assert.equal(heatOf(h), 44);
  assert.equal(addHeat(h, NaN), 44);
  assert.equal(addHeat(h, 'x'), 44);
  assert.equal(addHeat(h, 10), 54);
  assert.equal(heatOf({ heat: -50, jianghu: { bounty: -3, chaos: -2 } }), 0);
  assert.equal(heatOf({ heat: NaN, jianghu: { bounty: NaN, chaos: '9' } }), 0);
  assert.equal(heatOf(null), 0);
  const lab = labourMult({ fatigue: -1000, career: { id: 'x', level: 1e9 } });
  assert.ok(lab.mult <= 1.31, `mult ${lab.mult}`);
  assert.equal(lab.fatigue, 0);
  assert.ok(Number.isFinite(labourMult({ fatigue: NaN }).mult));
  assert.equal(lootShield({}, null, { insured: true }, NaN).net, 0);
  assert.ok(Number.isFinite(lootShield({}, null, {}, Infinity).net));
  assert.equal(lootShield({}, null, { insured: true }, 1000).net, 200);
});

test('servercap19 net worth: capped finite, corrupt money is 0, scans bounded', () => {
  const nw = netWorthOf({ gangs: {} }, 'x',
    { wallet: 1e308, bank: 1e308, items: { a: 1e308 } },
    { findItem: () => ({ price: 1e308 }), findCar: () => null, units: {} });
  assert.ok(Number.isFinite(nw.total) && Math.abs(nw.total) <= 1e15, `${nw.total}`);
  assert.equal(netWorthOf({ gangs: {} }, 'x',
    { wallet: '999999999', bank: true, safe: [500] }).total, 0);
  assert.equal(netWorthOf({ gangs: {} }, 'x', { wallet: 'oops', bank: Infinity }).total, 0);
  // String members must not substring-match a stranger into the vault.
  const db = { gangs: { g: { members: '12345@s.whatsapp.net',
    personalVaults: { '2345@s.whatsapp.net': 777 } } } };
  assert.equal(clanVaultOf(db, '2345@s.whatsapp.net').amount, 0);
  assert.equal(clanVaultOf(db, '2345@s.whatsapp.net').gang, null);
  // Huge corrupt bags are scan-capped, not walked whole per call.
  const big = {}; for (let i = 0; i < 5000; i++) big['k' + i] = 1;
  const capped = netWorthOf({ gangs: {} }, 'x', { items: big },
    { findItem: () => ({ price: 100 }), findCar: () => null, units: {} });
  assert.equal(capped.items, Math.round(1000 * 100 * 0.6));
  assert.ok(Number.isFinite(businessValue({ biz: Array.from({ length: 5 },
    () => ({ till: 1e308, stock: 1e308, stockCost: 1e308, equip: 1e308 })) })));
  assert.ok(Number.isFinite(debtsOf({ debts: [{ owed: 1e308 }, { owed: 1e308 }],
    taxArrears: 1e308 })));
});

test('servercap19 legit net worth unchanged', () => {
  const db = { gangs: { g1: { members: ['a'], personalVaults: { a: 7000 } } } };
  const nw = netWorthOf(db, 'a', { wallet: 1000, bank: 2000, safe: 3000 });
  assert.equal(nw.clanVault, 7000);
  assert.equal(nw.total, 13000);
});
