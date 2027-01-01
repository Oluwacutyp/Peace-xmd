import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { REGROUP_LADDER_MIN, recordRegroup, regroupLeft, travelPlan, troopSpeed, calmLeft } from '../src/regroup.js';
const mk = (rng = () => 0.99) => new Peace({ owner: 'o@s.whatsapp.net', rng,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, t, from = 'a@s.whatsapp.net', name = 'Ada') =>
  p.handle({ from, name, chat: '', text: t, mentions: t.includes('@b') ? ['b@s.whatsapp.net'] : [] });

test('ladder escalates 4/5/16 cap, decays after calm idle', () => {
  assert.deepEqual(REGROUP_LADDER_MIN, [4, 5, 16]);
  const u = {}; const t0 = 1_000_000_000;
  assert.equal(recordRegroup(u, { kind: 'clash', travelMin: 0, nowMs: t0 }).ladderMin, 4);
  assert.ok(regroupLeft(u, t0 + 60e3) > 0);
  assert.equal(recordRegroup(u, { kind: 'clash', travelMin: 0, nowMs: t0 + 4 * 60e3 }).ladderMin, 5);
  assert.equal(recordRegroup(u, { kind: 'shoot', travelMin: 0, nowMs: t0 + 9 * 60e3 }).ladderMin, 16);
  assert.equal(recordRegroup(u, { kind: 'clash', travelMin: 0, nowMs: t0 + 25 * 60e3 }).ladderMin, 16);
  // idle 46m past ready -> streak resets to 4, not flat 15/20/120
  assert.equal(recordRegroup(u, { kind: 'clash', travelMin: 0, nowMs: t0 + 41 * 60e3 + 46 * 60e3 }).ladderMin, 4);
});

test('crime: first two heist/rob free (forces), then 4/5/16', () => {
  const u = {}; const t0 = 2_000_000_000;
  assert.equal(recordRegroup(u, { kind: 'heist', travelMin: 3, nowMs: t0 }).waitMin, 0);
  assert.equal(recordRegroup(u, { kind: 'rob', travelMin: 3, nowMs: t0 }).waitMin, 0);
  assert.equal(recordRegroup(u, { kind: 'heist', travelMin: 0, nowMs: t0 }).ladderMin, 4);
});

test('distance + troop speed: far target longer run, assassins/cars faster', () => {
  const slow = { units: { bodyguard: 10 }, items: {}, cars: {} };
  const fast = { units: { assassin: 10 }, items: { odm: 1 }, cars: { bugatti: 1 }, sfLv: 4 };
  assert.ok(troopSpeed(fast) > troopSpeed(slow) * 2);
  const near = travelPlan(slow, { jianghu: { region: 'qinghe' } });
  const farSlow = travelPlan(slow, { jianghu: { region: 'abyss' } });
  const farFast = travelPlan(fast, { jianghu: { region: 'abyss' } });
  assert.ok(farSlow.distanceKm > near.distanceKm);
  assert.ok(farSlow.travelMin > near.travelMin);
  assert.ok(farFast.travelMin < farSlow.travelMin);
  assert.match(farSlow.text, /km.*km\/h/);
});

test('clash live: regroup refusal shows breakdown, victim calm, no flat 15m', async () => {
  const p = mk(); await say(p, '.register');
  await say(p, '.register', 'b@s.whatsapp.net', 'Bola');
  const a = p.user('a@s.whatsapp.net'), b = p.user('b@s.whatsapp.net');
  b.created = Date.now() - 72 * 3600e3; b.wallet = 500000; a.units = { assassin: 2 };
  const c1 = await say(p, '.clash @b');
  assert.match(c1.text, /regroup 4m|Regroup/i, c1.text);
  assert.doesNotMatch(c1.text, /15m/);
  const c2 = await say(p, '.clash @b');
  assert.match(c2.text, /regroup|calm/i, c2.text);
  assert.ok(calmLeft(b) > 0);
  // HQ surfaces speed/regroup state
  const hq = await say(p, '.hq');
  assert.match(hq.text, /km\/h/); assert.match(hq.text, /regroup/i);
});

test('heist third rapid raid regroups instead of flat timer', async () => {
  const p = mk(() => 0.99); await say(p, '.register'); await say(p, '.buy pistol');
  const u = p.user('a@s.whatsapp.net'); u.ammo = 10;
  await say(p, '.heist lagos'); await say(p, '.heist lagos');
  const h3 = await say(p, '.heist lagos');
  assert.match(h3.text, /regroup/i, h3.text);
  assert.doesNotMatch(h3.text, /120|20m cooldown/i);
});
