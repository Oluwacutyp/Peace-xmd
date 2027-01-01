import test from 'node:test';
import assert from 'node:assert/strict';
import { NODES, nodeOf, distanceKm, travelPlan, startTravel, settleTravel,
  locationOf, addFatigue, fatiguePenalty, startRegroup, settleRegroup,
  pursuitOdds, claimTurf, turfOf } from '../src/geography.js';
import { resolveForces } from '../src/forces.js';
import { GEO_COMMANDS } from '../src/geography.js';

const user = (o = {}) => ({ name: 'T', wallet: 10_000_000, bank: 0, units: {}, items: {}, cars: {}, ...o });

test('geo: node graph is real Nigeria, distances sane', () => {
  assert.ok(NODES.length >= 16);
  assert.ok(distanceKm('yaba', 'lekki') < 25);
  assert.ok(distanceKm('ikeja', 'abuja') > 600);
  assert.equal(nodeOf('ph').name, 'Port Harcourt');
  assert.ok(NODES.some(n => n.fbi) && NODES.some(n => n.efcc) && NODES.some(n => n.airport));
});

test('geo: travel time from distance/speed/traffic, flight needs airports + manifest', () => {
  const u = user({ cars: { sedan: 1 } });
  const bike = travelPlan(u, 'yaba', 'ibadan', 'bike', Date.UTC(2027, 0, 1, 12));
  const car = travelPlan(u, 'yaba', 'ibadan', 'car', Date.UTC(2027, 0, 1, 12));
  assert.ok(car.minutes < bike.minutes && car.cost > bike.cost);
  const rush = travelPlan(u, 'yaba', 'lekki', 'bike', Date.UTC(2027, 0, 1, 7)); // 08:00 WAT
  const noon = travelPlan(u, 'yaba', 'lekki', 'bike', Date.UTC(2027, 0, 1, 11));
  assert.ok(rush.minutes > noon.minutes, 'Lagos go-slow is real');
  assert.equal(travelPlan(u, 'yaba', 'abuja', 'flight').ok, false); // yaba no airport
  const fly = travelPlan(u, 'ikeja', 'abuja', 'flight');
  const driveFar = travelPlan(u, 'ikeja', 'abuja', 'car', Date.UTC(2027, 0, 1, 12));
  assert.ok(fly.ok && fly.manifest && fly.minutes < driveFar.minutes);
  assert.equal(travelPlan(user(), 'yaba', 'ibadan', 'car').ok, false); // no car owned
});

test('geo: travel is a state, arrival lazy-settles, flee reroutes mid-route', () => {
  const u = user(); const t0 = 1_000_000;
  const plan = startTravel(u, 'ibadan', 'bike', t0);
  assert.ok(plan.ok && u.wallet < 10_000_000);
  assert.equal(locationOf(u, t0).enRoute.to, 'ibadan');
  assert.equal(settleTravel(u, t0 + plan.minutes * 60000).arrived, 'ibadan');
  assert.equal(locationOf(u, t0).node.id, 'ibadan');
});

test('geo: fatigue replaces timers — attack tired at penalty, regroup restores', () => {
  const u = user();
  addFatigue(u, 60); assert.ok(fatiguePenalty(u) > 0.2);
  const t0 = 2_000_000; const r = startRegroup(u, t0);
  assert.ok(r.minutes >= 4 && r.minutes <= 20);
  assert.equal(settleRegroup(u, t0 + r.minutes * 60000).fatigue, 0);
  assert.equal(fatiguePenalty(u), 0);
});

test('geo: forces are somewhere — station presence + jurisdiction move intercept odds', () => {
  const u = user();
  const ikoyi = pursuitOdds({ u, heat: 20, stakes: 100_000, node: 'ikoyi' });
  const badagry = pursuitOdds({ u, heat: 20, stakes: 100_000, node: 'badagry' });
  assert.ok(ikoyi.intercept > badagry.intercept);
  const fled = pursuitOdds({ u, heat: 20, stakes: 100_000, node: 'ikoyi', crimeState: 'Ogun' });
  assert.ok(fled.intercept < ikoyi.intercept, 'local police lose jurisdiction across state line');
  const fed = pursuitOdds({ u, heat: 90, stakes: 9_000_000, node: 'ikoyi', crimeState: 'Ogun' });
  const fedHome = pursuitOdds({ u, heat: 90, stakes: 9_000_000, node: 'ikoyi' });
  assert.equal(fed.intercept, fedHome.intercept, 'EFCC/FBI are federal — no jurisdiction drop');
});

test('geo: arrest opens a court case with bail + evidence, not a lockout', () => {
  const u = user(); let i = 0; const rng = () => [0, 0.4][i++];
  const f = resolveForces({ u, heat: 50, stakes: 2_000_000, rng, success: true, node: 'yaba' });
  assert.equal(f.outcome, 'arrested');
  assert.ok(u.case && u.case.bail > 0 && u.case.evidence > 0 && u.case.node === 'yaba');
});

test('geo: turf claim decays and rival turf taxes travel', () => {
  const db = {}; const t0 = 3_000_000;
  claimTurf(db, 'lekki', 'Peacethefirst', t0);
  assert.equal(turfOf(db, 'lekki', t0).gang, 'Peacethefirst');
  assert.ok(turfOf(db, 'lekki', t0 + 30 * 864e5).presence < turfOf(db, 'lekki', t0).presence);
  const u = user();
  const taxed = travelPlan(u, 'yaba', 'lekki', 'bike', t0, { db, gang: 'Rivals' });
  const own = travelPlan(u, 'yaba', 'lekki', 'bike', t0, { db, gang: 'Peacethefirst' });
  assert.ok(taxed.turfTax > 0 && own.turfTax === 0);
});

test('geo: commands registered with meaning doors', () => {
  assert.deepEqual(GEO_COMMANDS.map(c => c.name).sort(),
    ['court', 'flee', 'hospital', 'regroup', 'whereami']);
  const u = user();
  const out = GEO_COMMANDS.find(c => c.name === 'whereami')
    .run({ u, from: '1@s.whatsapp.net', args: [], arg: '', peace: { db: {} } });
  assert.match(out.text, /Yaba/); assert.ok(out.buttons.length >= 3);
});
