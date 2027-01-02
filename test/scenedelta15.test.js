// Scene-delta-door blood/celestial/reserve flat walls: form (40) and
// transform (30) blood walls, nestcrystal revive/absorb and
// celestialmark celestial walls, energyshare reserve refusal — each
// names exact missing, why, and a working refill/earn/give door that
// commits, never a flat "Need N (have X)." database print. Transform's
// old refill prose named cores/cook, which restore qi/energy, not blood.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
const A = 'a@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text) => p.handle({ from: A, name: 'Ada', chat: '',
  text, isGroup: false, isAdmin: true, botAdmin: true, mentions: [] });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3;

test('scenedelta15: blood walls name missing + working refill door', async () => {
  const p = make(); const a = p.user(A, 'Ada'); a.created = Date.now() - 72 * H;
  const j = ensureJ(a);
  j.system = 'werewolf'; j.blood = 12; j.stones = 10; j.cells = 0;
  let r = await dm(p, '.form alpha');
  assert.match(r.text, /wants 40/); assert.match(r.text, /28 more/);
  assert.match(r.text, /\+50/); assert.match(r.text, /62/);
  assert.ok(ids(r).includes('.systemshop bloodpack'), 'bloodpack commits');
  assert.ok(rows(r).includes('.systemshop bloodpack'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Need 40 blood\/energy \(have/);
  // Transform: no stones for a pack, a cell in hand — cell door only,
  // and the old cores/cook refill lie is gone.
  j.system = 'vampire'; j.blood = 5; j.stones = 0; j.cells = 1;
  r = await dm(p, '.transform');
  assert.match(r.text, /wants 30/); assert.match(r.text, /25 more/);
  assert.ok(ids(r).includes('.cells absorb'), 'cell refill commits');
  assert.ok(!ids(r).includes('.systemshop bloodpack'), 'unaffordable pack not offered');
  assert.doesNotMatch(r.text, /cores absorb, \.cook/);
  assert.doesNotMatch(r.text, /Need 30 blood \(have/);
});

test('scenedelta15: celestial walls name missing + earn door', async () => {
  const p = make(); const a = p.user(A, 'Ada'); a.created = Date.now() - 72 * H;
  const j = ensureJ(a); j.energy = 100;
  const n = ensureNovel(a);
  n.deep = { energy: 7, nest: { sync: 30, celestial: 4, points: 4 } };
  let r = await dm(p, '.nestcrystal revive');
  assert.match(r.text, /wants 10/); assert.match(r.text, /6 more/);
  assert.match(r.text, /sync 30%/); assert.match(r.text, /50%/);
  assert.ok(ids(r).includes('.nestcrystal sync'), 'sync earn door commits');
  assert.ok(rows(r).includes('.nestcrystal sync'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Need 10 celestial energy .*\(have/);
  r = await dm(p, '.nestcrystal absorb');
  assert.match(r.text, /below 50%/); assert.match(r.text, /20 more|20 points/);
  assert.ok(ids(r).includes('.nestcrystal sync'));
  // Sync ready: absorb itself is the commit door for the mark.
  n.deep.nest.sync = 80; n.deep.nest.celestial = 12; n.deep.nest.points = 4;
  r = await dm(p, '.celestialmark spend');
  assert.match(r.text, /costs 20/);
  assert.match(r.text, /8 more celestial/); assert.match(r.text, /6 more points/);
  assert.ok(ids(r).includes('.nestcrystal absorb'), 'absorb earn door commits');
  assert.doesNotMatch(r.text, /\(have 12\/4\)/);
});

test('scenedelta15: energyshare reserve names shortfall + max give', async () => {
  const p = make(); const a = p.user(A, 'Ada'); a.created = Date.now() - 72 * H;
  ensureJ(a);
  const n = ensureNovel(a);
  n.deep = { energy: 7, nest: { sync: 0, celestial: 0, points: 0 } };
  p.user('b@s.whatsapp.net', 'Bea');
  const r = await dm(p, '.energyshare @Bea 25');
  assert.match(r.text, /reserve 7/i); assert.match(r.text, /18 short|18 more/);
  assert.match(r.text, /permanent/i);
  assert.ok(ids(r).includes('.energyshare Bea 7'), 'max-give door commits');
  assert.ok(rows(r).includes('.energyshare Bea 7'), 'quick-menu row');
  assert.doesNotMatch(r.text, /cannot give what you do not hold\.$/m);
});

test('scenedelta15: no flat blood/celestial/reserve wall remains', () => {
  const jh = readFileSync(new URL('../src/jianghu.js', import.meta.url), 'utf8');
  assert.doesNotMatch(jh, /Need (30|40) [^`]*\(have/);
  const ng = readFileSync(new URL('../src/novelgaps2.js', import.meta.url), 'utf8');
  assert.doesNotMatch(ng, /Need 10 celestial energy/);
  assert.doesNotMatch(ng, /cannot give what you do not hold/);
});
