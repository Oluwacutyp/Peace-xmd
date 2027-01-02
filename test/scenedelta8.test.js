// Scene-delta-door shoot: a shot is a scene with causality, not a
// rolls+loot receipt — power/bonus why, top contributors, loot math
// closed gross->cuts->taken->tithe->kept, losses both sides, doors
// that commit (named revenge shot, shield, hire/armoury, ammo).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada', chat: '',
  text, isGroup: false, isAdmin: true, botAdmin: true, mentions: [B], ...extra });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const money = s => Number(String(s).replace(/[^0-9]/g, ''));
function arm(p) {
  const a = p.user(A, 'Ada'), b = p.user(B, 'Bola');
  for (const u of [a, b]) { u.created = Date.now() - 72 * 3600e3; u.attackedFirst = true; }
  a.units = { militant: 20, pmc: 5 }; a.items = { rifle: 1, pistol: 2 };
  a.ammo = 5; a.wallet = 1000000;
  b.units = { militant: 10, bodyguard: 5 }; b.items = { vest: 2 };
  b.wallet = 2000000;
  return { a, b };
}

test('scenedelta8: hit narrates scale, power why, arsenal, closed loot, losses', async () => {
  const p = make(); const { a, b } = arm(p);
  b.insured = true;
  p.db.gangs = { crew: { id: 'crew', name: 'Crew', leader: A, members: [A],
    treasury: 0, rep: 0, territoryPts: 0 } };
  const aw = a.wallet, bw = b.wallet, bUnits = b.units.militant + b.units.bodyguard;
  const r = await say(p, '.shoot @Bola');
  assert.match(r.text, /Shot fired/);
  assert.match(r.text, /Ada broke Bola|overmatch|decisive/i);   // scene scale
  assert.match(r.text, /ATK Power: \*\d[\d,]*\*.*incl\. \+\d[\d,]* from/); // bonus why
  assert.match(r.text, /DEF Power: \*\d[\d,]*\*/);
  assert.match(r.text, /Attacker Arsenal:.*Rifle/);             // top contributors
  assert.match(r.text, /Defender Arsenal:.*Vest|Defender Arsenal:.*vest/i);
  const line = r.text.split('\n').find(l => /Loot:/.test(l));
  assert.ok(line, 'loot line present');
  assert.match(line, /gross ₦105,000/);                          // 5% of 2m + 5k
  assert.match(line, /insurance absorbed -₦84,000/);             // exact cut
  const taken = money(line.match(/taken (₦[\d,]+)/)[1]);
  const tithe = money(line.match(/tithe -₦([\d,]+)/)[1]);
  const kept = money(line.match(/kept ₦([\d,]+)/)[1]);
  assert.equal(105000 - 84000 - (line.match(/forces seized -₦([\d,]+)/)
    ? money(line.match(/forces seized -₦([\d,]+)/)[1]) : 0), taken, 'chain closes to taken');
  assert.equal(taken - tithe, kept, 'taken - tithe = kept');
  assert.equal(bw - b.wallet, taken, 'defender loses exactly taken');
  assert.equal(a.wallet - aw, kept, 'attacker banks exactly kept');
  assert.match(r.text, /Attacker Losses:/);
  assert.match(r.text, /Defender Losses:.*\d/);
  assert.ok(b.units.militant + b.units.bodyguard < bUnits, 'defender losses are real');
  assert.match(r.text, /Ammo left: 4/);
  assert.ok(ids(r).includes('.shoot Bola'), 'named revenge/again door commits');
  assert.ok(!ids(r).includes('.shoot'), 'no dead bare .shoot door');
  assert.ok(ids(r).includes('.buy insurance'), 'shield door');
  assert.ok(rows(r).includes('.shoot Bola'), 'quick-menu select-and-apply row');
});

test('scenedelta8: miss narrates held line, losses, rematch/hire doors', async () => {
  const p = make(); const { a, b } = arm(p);
  a.units = { militant: 10 }; a.items = { pistol: 1 };
  b.units = { pmc: 20, bodyguard: 20 }; b.items = { vest: 5 };
  const aUnits = a.units.militant;
  const r = await say(p, '.shoot @Bola');
  assert.match(r.text, /Shot fired — MISSED|MISSED/);
  assert.match(r.text, /Bola held the line|held/i);
  assert.match(r.text, /ATK Power:/); assert.match(r.text, /DEF Power:/);
  assert.match(r.text, /Attacker Losses:.*\d/);
  assert.match(r.text, /Defender Losses:/);
  assert.ok(a.units.militant < aUnits, 'attacker losses are real');
  assert.match(r.text, /Ammo left: 4/);
  assert.ok(ids(r).includes('.shoot Bola'), 'rematch door names the target');
  assert.ok(ids(r).includes('.hire all'), 'rebuild door after losses');
  assert.ok(!ids(r).includes('.wallet'), 'no generic wallet door');
});

test('scenedelta8: low ammo hit pushes exact restock door, no dead doors', async () => {
  const p = make(); const { a } = arm(p); a.ammo = 1;
  const r = await say(p, '.shoot @Bola');
  assert.match(r.text, /Ammo left: 0/);
  assert.ok(ids(r).includes('.buy ammo'), 'restock commits when empty');
  assert.ok(!ids(r).includes('.shoot Bola'), 'no shoot-again door with no ammo');
  assert.ok(!ids(r).includes('.shoot'), 'no dead bare .shoot door');
  assert.ok(rows(r).includes('.buy ammo'), 'quick-menu restock row');
});

test('scenedelta8: bare shoot teaches tag/reply/name, doors commit', async () => {
  const p = make(); arm(p);
  const r = await say(p, '.shoot', { mentions: [] });
  assert.match(r.text, /\.shoot @/);
  assert.match(r.text, /reply/i);
  assert.match(r.text, /ammo/i);
  assert.ok(!ids(r).includes('.hq'), 'no generic hq door');
});
