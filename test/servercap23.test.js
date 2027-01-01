import test from 'node:test';
import assert from 'node:assert/strict';
import { GEO_COMMANDS, travelPlan, startTravel, settleTravel,
  turfOf, claimTurf, roadClosure, startRegroup, settleRegroup }
  from '../src/geography.js';

const cmd = n => GEO_COMMANDS.find(c => c.name === n);
const base = (o = {}) => ({ name: 'A', wallet: 100_000, bank: 0, heat: 0,
  fatigue: 0, geo: { node: 'yaba', since: 0 }, ...o });

test('servercap23: corrupt works/turf/units/cars/closure never mint or free a door', () => {
  const clean = travelPlan(base(), 'yaba', 'ibadan', 'bike', 1_000_000, { db: {} });
  assert.ok(clean.ok && clean.cost > 0 && Number.isFinite(clean.minutes));
  for (const road of [20, 100, Infinity, NaN, '10', -5]) {
    const db = { cityWorks: { ibadan: { road } } };
    const plan = travelPlan(base(), 'yaba', 'ibadan', 'bike', 1_000_000, { db });
    assert.ok(Number.isFinite(plan.cost) && plan.cost > 0, `road ${road}`);
    assert.ok(plan.cost >= Math.round(clean.cost * 0.75) - 1, 'works capped Lv5');
    const u = base();
    const r = startTravel(u, 'ibadan', 'bike', 1_000_000, { db });
    assert.ok(r.ok); assert.ok(u.wallet < 100_000 && u.wallet >= 0);
    assert.equal(u.bank, 0);
  }
  for (const police of [Infinity, NaN, '10', -100]) {
    const db = { cityWorks: { ibadan: { police } } };
    const cp = travelPlan(base(), 'yaba', 'ibadan', 'bike', 1_000_000, { db }).checkpoint;
    assert.ok(Number.isFinite(cp) && cp >= 0 && cp <= 75, `police ${police}`);
  }
  for (const presence of [Infinity, NaN, '100', 1e9, -50]) {
    const db = { turf: { ibadan: { gang: 'Rivals', presence, at: 1_000_000 } } };
    const t = turfOf(db, 'ibadan', 1_000_000);
    assert.ok(Number.isFinite(t.presence) && t.presence >= 0 && t.presence <= 100);
    const plan = travelPlan(base(), 'yaba', 'ibadan', 'bike', 1_000_000,
      { db, gang: 'Mine' });
    assert.ok(Number.isFinite(plan.cost) && Number.isFinite(plan.turfTax));
    assert.ok(plan.turfTax <= Math.round(clean.cost * 0.5) + 100_000);
  }
  assert.ok(claimTurf({ turf: { yaba: { gang: 'Mine', presence: Infinity, at: 0 } } },
    'yaba', 'Mine', 1000).presence <= 100);
  for (const units of [{ a: '5' }, { a: Infinity }, { a: -10, b: 4 }, 'x', [5]]) {
    assert.equal(travelPlan(base({ units }), 'yaba', 'ibadan', 'convoy',
      1_000_000, {}).ok, false, JSON.stringify(units));
  }
  assert.ok(travelPlan(base({ units: { a: 5 } }), 'yaba', 'ibadan', 'convoy',
    1_000_000, {}).ok);
  for (const cars of [{ a: 'x' }, { a: Infinity }, { a: -1 }, 'x', [1]]) {
    assert.equal(travelPlan(base({ cars }), 'yaba', 'ibadan', 'car',
      1_000_000, {}).ok, false, JSON.stringify(cars));
  }
  assert.ok(travelPlan(base({ cars: { sedan: 1 } }), 'yaba', 'ibadan', 'car',
    1_000_000, {}).ok);
  for (const heat of ['90', Infinity, NaN, -50]) {
    const cp = travelPlan(base({ heat }), 'yaba', 'ibadan', 'bike', 1_000_000, {}).checkpoint;
    assert.ok(Number.isFinite(cp) && cp <= 21, `heat ${heat} cp ${cp}`);
  }
  const watched = base({ geo: { node: 'ikeja', since: 0 },
    watchlist: { until: Infinity, strikes: '9' } });
  const fly = travelPlan(watched, 'ikeja', 'abuja', 'flight', 1_000_000, {});
  assert.ok(fly.ok && !/watchlist tail/.test(fly.label));
  for (const live of [{ until: Infinity, reason: 'x', delayMin: Infinity },
      { until: '9999999999999', reason: 123, delayMin: '5' },
      { until: 2000, delayMin: NaN }]) {
    const cl = roadClosure({ roadClosures: { ibadan: live } }, 'ibadan', 1000);
    if (cl) {
      assert.ok(Number.isFinite(cl.delayMin) && cl.delayMin >= 0 && cl.delayMin <= 60);
      assert.equal(typeof cl.reason, 'string');
    }
    const plan = travelPlan(base(), 'yaba', 'ibadan', 'bike', 1000,
      { db: { roadClosures: { ibadan: live } } });
    assert.ok(Number.isFinite(plan.minutes) && Number.isFinite(plan.cost));
  }
});

test('servercap23: travel pay/settle/regroup finite under corrupt rows', () => {
  for (const wallet of [NaN, Infinity, '100000', -100_000]) {
    const u = base({ wallet });
    const r = startTravel(u, 'ibadan', 'bike', 1_000_000, { db: {} });
    assert.equal(r.ok, false, String(wallet));
    assert.equal(u.wallet, wallet); assert.equal(u.bank, 0);
    assert.equal(u.geo.route, undefined);
  }
  const u = base({ wallet: NaN, bank: 100_000 });
  assert.ok(startTravel(u, 'ibadan', 'bike', 1_000_000, { db: {} }).ok);
  assert.ok(Number.isNaN(u.wallet)); assert.ok(u.bank < 100_000 && u.bank >= 0);
  // checkpoint fine: shown % is applied %, corrupt pocket never mints/NaNs
  const orig = Math.random;
  try {
    Math.random = () => 0.99; // 99 > 6% checkpoint: no hit
    const v = base({ heat: 50, geo: { node: 'yaba', since: 0,
      route: { from: 'yaba', to: 'ibadan', mode: 'bike', arriveAt: 500, checkpoint: 6 } } });
    assert.equal(settleTravel(v, 1000).checkpointHit, false);
    assert.equal(v.wallet, 100_000);
    Math.random = () => 0;
    for (const wallet of [-100_000, NaN, Infinity, '100000']) {
      const w = base({ wallet, heat: '50', geo: { node: 'yaba', since: 0,
        route: { from: 'yaba', to: 'ibadan', mode: 'bike', arriveAt: 500, checkpoint: 6 } } });
      const r = settleTravel(w, 1000);
      assert.equal(r.arrived, 'ibadan');
      assert.equal(w.wallet, wallet, String(wallet));
      assert.equal(w.heat, '50', 'corrupt heat is not live heat: no checkpoint, untouched');
    }
    const w = base({ heat: 50, geo: { node: 'yaba', since: 0,
      route: { from: 'yaba', to: 'ibadan', mode: 'bike', arriveAt: 500, checkpoint: 6 } } });
    assert.equal(settleTravel(w, 1000).checkpointHit, true);
    assert.ok(w.wallet < 100_000 && w.wallet >= 0);
  } finally { Math.random = orig; }
  for (const route of ['x', { to: 'ibadan', mode: 'boat', arriveAt: NaN },
      { to: 'ibadan', mode: 'boat', arriveAt: Infinity },
      { to: 123, mode: 'boat', arriveAt: 500 }]) {
    const w = base({ geo: { node: 'yaba', since: 0, route },
      watchlist: { until: 1000 + 864e5, strikes: 1 } });
    settleTravel(w, 1000);
    assert.equal(w.geo.route, undefined, JSON.stringify(route));
    assert.equal(w.geo.node, 'yaba');
  }
  const shed = base({ geo: { node: 'badagry', since: 0,
      route: { from: 'badagry', to: 'ph', mode: 'boat', arriveAt: 500 } },
    watchlist: { until: Infinity, strikes: 1 } });
  settleTravel(shed, 1000);
  assert.equal(shed.watchlist.until, Infinity, 'corrupt tail untouched, not shed into finite');
  for (const fatigue of ['50', Infinity, NaN, -10, 1e9]) {
    const r = base({ fatigue });
    const out = startRegroup(r, 1_000_000);
    if (out.ok) {
      assert.ok(Number.isFinite(out.fatigue) && out.fatigue <= 100);
      assert.ok(Number.isFinite(r.regroupFatigue) && r.regroupFatigue <= 100);
      assert.ok(out.minutes >= 2 && out.minutes <= 20);
    }
  }
  const r2 = base({ fatigue: 50, regroupUntil: 500, regroupFatigue: Infinity });
  assert.ok(settleRegroup(r2, 1000).fatigue >= 0);
  const r3 = base({ fatigue: '50', regroupUntil: 500, regroupFatigue: '30' });
  assert.ok(Number.isFinite(settleRegroup(r3, 1000).fatigue));
});

test('servercap23: hospital corrupt injury/works/wallet never mints', () => {
  const hosp = cmd('hospital');
  for (const [injury, wallet, works] of [[-5, 100_000, 0], [NaN, 100_000, 0],
      [Infinity, 1e9, 0], ['2', 100_000, 0], [2, NaN, 0], [2, Infinity, 0],
      [2, '10000000', 0], [2, -100_000, 0]]) {
    const h = base({ injury, wallet, fatigue: 50 });
    const db = { cityWorks: { yaba: { hospital: works } } };
    const out = hosp.run({ u: h, args: ['treat'], peace: { db }, from: 'a' });
    assert.equal(h.wallet, wallet, `injury ${injury} wallet ${wallet} works ${works}: ${out.text}`);
    assert.doesNotMatch(out.text, /NaN|Infinity|-₦/);
  }
  for (const works of [20, Infinity, '5', -3]) {
    const h = base({ wallet: 10_000_000, injury: 2, fatigue: 50 });
    const db = { cityWorks: { yaba: { hospital: works } } };
    const out = hosp.run({ u: h, args: ['treat'], peace: { db }, from: 'a' });
    assert.match(out.text, /DISCHARGED/, String(works));
    assert.ok(h.wallet <= 10_000_000 && h.wallet >= 9_600_000,
      `works ${works} wallet ${h.wallet}`);
  }
  // clean treat still discharges at the works-capped price
  const h = base({ wallet: 10_000_000, injury: 2, fatigue: 50 });
  const db = { cityWorks: { yaba: { hospital: 5 } } };
  const out = hosp.run({ u: h, args: ['treat'], peace: { db }, from: 'a' });
  assert.match(out.text, /DISCHARGED/);
  assert.equal(h.injury, 0); assert.ok(h.wallet < 10_000_000 && h.wallet > 9_000_000);
  // corrupt ICU is not a live ICU charge
  const icu = base({ wallet: 10_000_000, injury: 0, icuUntil: Infinity });
  const out2 = hosp.run({ u: icu, args: ['treat'], peace: { db: {} }, from: 'a' });
  assert.match(out2.text, /Nothing to treat/);
  assert.equal(icu.wallet, 10_000_000);
  for (const wallet of [NaN, Infinity, '500000', -500_000]) {
    const r = base({ wallet, injury: 3, heat: '50' });
    const orig = Math.random; Math.random = () => 0;
    const o = hosp.run({ u: r, args: ['raid'], peace: { db: {} }, from: 'a' });
    Math.random = orig;
    assert.equal(r.wallet, wallet, String(wallet));
    assert.equal(r.injury, 3);
    assert.doesNotMatch(o.text, /NaN|Infinity|-₦/);
  }
  const raid = base({ wallet: 500_000, injury: 3, heat: 0 });
  const orig = Math.random; Math.random = () => 0;
  hosp.run({ u: raid, args: ['raid'], peace: { db: {} }, from: 'a' });
  Math.random = orig;
  assert.equal(raid.wallet, 300_000); assert.equal(raid.injury, 0);
});

test('servercap23: whereami smuggle/convoy/informant doors live and bounded', () => {
  const where = cmd('whereami');
  const orig = Math.random;
  try {
    Math.random = () => 0.99; // clean run
    const u = base({ wallet: 1_000_000, heat: 0 });
    const sm = where.run({ u, args: ['smuggle', 'ibadan'], peace: { db: {} }, from: 'a' });
    assert.doesNotMatch(sm.text, /Unknown/);
    assert.match(sm.text, /SMUGGLING RUN CLEAN|CHECKPOINT/);
    assert.ok(Number.isFinite(u.wallet) && Number.isFinite(u.heat));
    const inf = base({ wallet: 100_000 });
    const io = where.run({ u: inf, args: ['informant'], peace: { db: {} }, from: 'a' });
    assert.doesNotMatch(io.text, /Unknown/);
    assert.match(io.text, /ROAD INTEL/);
    assert.equal(inf.wallet, 50_000);
    const bad = base({ wallet: NaN });
    const bo = where.run({ u: bad, args: ['informant'], peace: { db: {} }, from: 'a' });
    assert.ok(Number.isNaN(bad.wallet));
    assert.doesNotMatch(bo.text, /ROAD INTEL/);
    const convoy = where.run({ u: base({ wallet: 1_000_000 }),
      args: ['convoy', 'ibadan'], peace: { db: {} }, from: 'a' });
    assert.match(convoy.text, /Convoy escort needs 5\+ troops/);
    const bogus = where.run({ u: base(), args: ['smuggle', 'nowhereville'],
      peace: { db: {} }, from: 'a' });
    assert.match(bogus.text, /Unknown|pick a destination|Go where/);
    const extra = where.run({ u: base(), args: ['informant', 'banana'],
      peace: { db: {} }, from: 'a' });
    assert.match(extra.text, /Unknown/);
    // seizure on a hit is bounded by the finite pocket
    Math.random = () => 0;
    const hit = base({ wallet: 100_000, heat: 60 });
    const ho = where.run({ u: hit, args: ['smuggle', 'ibadan'], peace: { db: {} }, from: 'a' });
    assert.match(ho.text, /CHECKPOINT HIT/);
    assert.ok(hit.wallet >= 0 && hit.wallet < 100_000);
    assert.ok(Number.isFinite(hit.heat) && hit.heat <= 100);
  } finally { Math.random = orig; }
});
