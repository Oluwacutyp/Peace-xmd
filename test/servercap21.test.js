import test from 'node:test';
import assert from 'node:assert/strict';
import { forceTier, watchlistOf, sanctionOf, jailOf, tailLevel,
  applyBust, protectedLedger, shedTail, shelterOf, resolveForces,
  bustText } from '../src/forces.js';

const seq = (...v) => { let i = 0; return () => v[Math.min(i++, v.length - 1)]; };
const fmt = x => '₦' + x;
const NOW = 1_800_000_000_000;

test('servercap21: seizure/fine never erase a negative wallet or mint from corrupt pocket', () => {
  for (const roll of [0, 0.5, 0.99]) { // seized / arrested / chased
    const u = { wallet: -100000 };
    const f = resolveForces({ u, heat: 90, stakes: 9_000_000,
      rng: seq(0, roll), fmt, node: 'abuja', now: NOW });
    assert.equal(u.wallet, -100000, f.outcome);
    assert.equal(f.seized + f.fine, 0, f.outcome);
    assert.doesNotMatch(f.text, /NaN|Infinity|-₦/);
  }
  for (const wallet of [NaN, Infinity, '100000', null]) {
    const u = { wallet };
    const f = resolveForces({ u, heat: 90, stakes: 1_000_000,
      rng: seq(0, 0), fmt, node: 'abuja', now: NOW });
    assert.equal(f.seized, 0);
    assert.ok(Object.is(u.wallet, wallet), 'corrupt pocket untouched');
    assert.doesNotMatch(f.text, /NaN|Infinity|stripped to zero/);
  }
  // clean pocket still stripped exactly, counters heal finite
  const u = { wallet: 100000, seizures: '2', injury: 'x' };
  const f = resolveForces({ u, heat: 90, stakes: 1_000_000,
    rng: seq(0, 0), fmt, node: 'abuja', now: NOW });
  assert.equal(f.seized, 100000); assert.equal(u.wallet, 0);
  assert.equal(u.seizures, 1); assert.equal(u.injury, 1);
});

test('servercap21: bust state is finite and bounded, corrupt prior cannot poison it', () => {
  assert.equal(forceTier('100', 0).id, 'police');
  assert.equal(forceTier(0, '9000000').id, 'police');
  assert.equal(forceTier(NaN, Infinity).id, 'police');
  assert.equal(forceTier(90, 0).id, 'fbi');
  const u = { watchlist: { until: NOW + 864e5, strikes: '2', since: 1 },
    depositSanctionUntil: Infinity, jailUntil: 'x', icuUntil: NaN };
  const bust = applyBust(u, { force: { id: 'fbi', name: 'FBI' },
    stakes: NaN, now: NOW });
  assert.equal(bust.strikes, 1);
  assert.ok(Number.isFinite(u.watchlist.until) && u.watchlist.until > NOW);
  assert.ok(Number.isFinite(u.depositSanctionUntil));
  assert.ok(Number.isFinite(u.jailUntil) && u.jailUntil > NOW);
  assert.ok(Number.isFinite(u.icuUntil));
  assert.equal(u.jailBail, 500000);
  const v = {};
  applyBust(v, { force: { id: 'efcc', name: 'EFCC' }, stakes: Infinity, now: NOW });
  assert.ok(Number.isFinite(v.jailBail) && v.jailBail >= 250000);
  assert.doesNotMatch(bustText(u, bust, fmt, NOW), /NaN|Infinity/);
});

test('servercap21: watchlist/sanction/jail doors refuse corrupt or permanent state', () => {
  assert.equal(watchlistOf({ watchlist: { until: Infinity, strikes: 1 } }, NOW), null);
  assert.equal(watchlistOf({ watchlist: { until: String(NOW + 864e5) } }, NOW), null);
  assert.ok(watchlistOf({ watchlist: { until: NOW + 864e5, strikes: 1 } }, NOW));
  assert.equal(sanctionOf({ depositSanctionUntil: Infinity }, NOW), null);
  assert.equal(sanctionOf({ depositSanctionUntil: String(NOW + 1e6) }, NOW), null);
  assert.ok(sanctionOf({ depositSanctionUntil: NOW + 1e6 }, NOW));
  assert.equal(jailOf({ jailUntil: Infinity, jailBail: 1 }, NOW), null);
  assert.equal(jailOf({ jailUntil: NOW + 1e6, jailBail: -500000 }, NOW).bail, 0);
  assert.equal(jailOf({ jailUntil: NOW + 1e6, jailBail: NaN }, NOW).bail, 0);
  assert.equal(jailOf({ jailUntil: NOW + 1e6, jailBail: '1' }, NOW).bail, 0);
  assert.equal(tailLevel({ watchlist: { until: Infinity, strikes: 99 } }, NOW), 0);
  // shedTail: corrupt hours change nothing, clean shed still works
  const u = { watchlist: { until: NOW + 3600e3, strikes: 1 } };
  assert.equal(shedTail(u, NaN, NOW), 0);
  assert.equal(u.watchlist.until, NOW + 3600e3);
  assert.equal(shedTail(u, Infinity, NOW), 0);
  assert.equal(shedTail(u, '0.5', NOW), 0);
  assert.equal(shedTail(u, 0.5, NOW), 0.5);
  assert.equal(u.watchlist.until, NOW + 1800e3);
});

test('servercap21: protected ledger and shelter read finite shapes only, bounded scan', () => {
  const led = protectedLedger({ bank: '100', safe: Infinity,
    units: { a: '5', b: -3, c: 2 }, items: { x: '7' }, land: { y: 1e9 } },
    fmt, '999');
  assert.doesNotMatch(led, /NaN|Infinity|×0|×05|1000000000/);
  assert.match(led, /Troops ×2/);
  const big = { units: {} };
  for (let i = 0; i < 200000; i++) big.units['u' + i] = 1;
  assert.match(protectedLedger(big, fmt), /Troops ×512/, 'scan bounded');
  assert.equal(shelterOf({ items: { bunker: '1' } }), null);
  assert.equal(shelterOf({ items: { bunker: 1 } }).kind, 'bunker');
  assert.equal(shelterOf({}, { shieldUntil: Infinity }), null);
  assert.equal(shelterOf({ insured: 'no' }), null);
  assert.equal(shelterOf({ insured: true }).kind, 'insurance');
  // corrupt heat/stakes/rng cannot render NaN odds or fines
  const u = { wallet: 100000 };
  const f = resolveForces({ u, heat: NaN, stakes: NaN,
    rng: seq(NaN, NaN), fmt, node: 'abuja', now: NOW });
  assert.ok(Number.isFinite(f.intercept));
  assert.ok(Number.isFinite(f.fine) && f.fine >= 0);
  assert.doesNotMatch(f.text, /NaN|Infinity/);
  assert.ok(u.wallet <= 100000 && u.wallet >= 0);
});
