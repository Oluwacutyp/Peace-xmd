import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveForces, watchlistOf, sanctionOf, jailOf } from '../src/forces.js';
import { pursuitOdds, travelPlan, GEO_COMMANDS } from '../src/geography.js';
import { heistAttempt, findVault } from '../src/season.js';

const fmt = x => '₦' + Math.round(x).toLocaleString('en-NG');
const user = (o = {}) => ({ name: 'T', wallet: 2_000_000, bank: 5_000_000, safe: 1_000_000,
  level: 5, ammo: 5, items: { pistol: 1 }, units: { soldier: 10 }, land: { lekki: 1 },
  last: {}, losses: 0, wins: 0, ...o });
// rng script: first call < intercept, second picks outcome band.
const script = (...vals) => { let i = 0; return () => vals[Math.min(i++, vals.length - 1)]; };

test('fbi bust: seized at federal tier strips pocket only, protected assets untouched, watchlist+sanction+jail+ICU', () => {
  const u = user();
  const f = resolveForces({ u, heat: 90, stakes: 9_000_000, rng: script(0, 0), fmt, success: false, node: 'abuja' });
  assert.equal(f.outcome, 'seized');
  assert.equal(u.wallet, 0, 'pocket stripped to zero');
  assert.equal(u.bank, 5_000_000); assert.equal(u.safe, 1_000_000);
  assert.deepEqual(u.items, { pistol: 1 }); assert.deepEqual(u.units, { soldier: 10 });
  assert.deepEqual(u.land, { lekki: 1 });
  assert.ok(watchlistOf(u), 'watchlist active');
  assert.ok(sanctionOf(u), 'deposit sanction active');
  assert.ok(jailOf(u), 'jailed');
  assert.ok(u.icuUntil > Date.now(), 'ICU');
  assert.match(f.text, /WATCHLIST/); assert.match(f.text, /Protected/);
  assert.match(f.text, /court bail/); assert.match(f.text, /hospital treat|court watchlist/);
});

test('bust tiers scale: police seizure is partial and carries no watchlist/sanction', () => {
  const u = user();
  const f = resolveForces({ u, heat: 5, stakes: 100_000, rng: script(0, 0), fmt, node: 'ajah' });
  assert.equal(f.outcome, 'seized');
  assert.ok(u.wallet > 0 && u.wallet < 2_000_000);
  assert.equal(watchlistOf(u), null);
  assert.equal(sanctionOf(u), null);
});

test('watchlist is a tail: intercept and checkpoint rise, low-profile travel sheds it', () => {
  const clean = user(); const watched = user();
  resolveForces({ u: watched, heat: 90, stakes: 9_000_000, rng: script(0, 0), fmt, node: 'abuja' });
  watched.wallet = 2_000_000;
  const a = pursuitOdds({ u: clean, heat: 20, stakes: 100_000, node: 'ikoyi' });
  const b = pursuitOdds({ u: watched, heat: 20, stakes: 100_000, node: 'ikoyi' });
  assert.ok(b.intercept > a.intercept, 'tail pre-positions response');
  const fly = travelPlan(watched, 'ikeja', 'abuja', 'flight');
  const boat = travelPlan(watched, 'badagry', 'ph', 'boat');
  assert.ok(fly.checkpoint > boat.checkpoint, 'manifest feeds the tail, boat sheds it');
});

test('repeat bust while watched escalates strikes and extends the tail', () => {
  const u = user();
  resolveForces({ u, heat: 90, stakes: 9_000_000, rng: script(0, 0), fmt, node: 'abuja' });
  const first = watchlistOf(u).until; u.wallet = 3_000_000;
  resolveForces({ u, heat: 90, stakes: 9_000_000, rng: script(0, 0), fmt, node: 'abuja' });
  assert.ok(watchlistOf(u).strikes >= 2);
  assert.ok(watchlistOf(u).until > first);
});

test('court watchlist surface + ally bail door exist', () => {
  const court = GEO_COMMANDS.find(c => c.name === 'court');
  const u = user();
  resolveForces({ u, heat: 90, stakes: 9_000_000, rng: script(0, 0.5), fmt, node: 'abuja' }); // arrested band
  const out = court.run({ u, args: ['watchlist'], peace: { db: { gangs: {} } }, from: 'x' });
  assert.match(out.text, /WATCHLIST|SURVEILLANCE/);
  assert.ok(out.buttons.length >= 2);
});

test('watched heist is allowed but SWAT is pre-positioned (no flat lock)', () => {
  const db = { settings: {}, seasonLocker: 100_000_000 };
  const u = user({ wallet: 0 });
  resolveForces({ u, heat: 90, stakes: 9_000_000, rng: script(0, 0), fmt, node: 'abuja' });
  u.wallet = 1_000_000; delete u.jailUntil; delete u.icuUntil;
  const out = heistAttempt({ db, u, vault: findVault('lagos'), crewSize: 1, power: 5000,
    rng: script(0.99, 0.99, 0.99), fmt });
  assert.match(out.text, /watchlist|tail|pre-positioned/i);
});

import { Peace } from '../src/engine.js';
test('engine: deposit sanction shuts bank door, jail blocks crime, wallet shows tail', async () => {
  const p = new Peace({ owner: 'o@s.whatsapp.net', rng: () => 0.5,
    fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
  const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const u = p.user('a@s.whatsapp.net');
  u.wallet = 1_000_000;
  resolveForces({ u, heat: 90, stakes: 9_000_000, rng: script(0, 0), fmt, node: 'abuja' });
  u.wallet = 500_000; // fresh pocket after strip
  const dep = await say('.deposit all');
  assert.match(dep.text, /DEPOSIT SANCTION/);
  assert.equal(u.wallet, 500_000, 'sanctioned deposit moved nothing');
  const rob = await say('.rob');
  assert.match(rob.text, /JAIL|ICU/);
  const wal = await say('.wallet');
  assert.match(wal.text, /WATCHLIST/);
  const file = await say('.court watchlist');
  assert.match(file.text, /SURVEILLANCE ACTIVE/);
});
