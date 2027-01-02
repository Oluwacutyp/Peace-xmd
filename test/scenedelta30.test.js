// Scene-delta-door system-choose/awaken/dailyquest-claim/form walls:
// exact distance/landing, why, working doors, never flat or dead.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A = 'a@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text) => p.handle({ from: A, name: 'Ada', chat: '', text,
  isGroup: false, isAdmin: true, botAdmin: true, mentions: [] });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3;
const setup = () => { const p = make(); const a = p.user(A, 'Ada');
  a.created = Date.now() - 72 * H; const j = ensureJ(a);
  j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng'; j.realm = 0; j.stage = 1;
  return { p, a, j }; };

test('scenedelta30: system list/choose/already exact, no dead transform', async () => {
  const { p, j } = setup(); j.system = null; j.blood = 20;
  let r = await dm(p, '.system');
  assert.match(r.text, /one binding|binds once/i);
  assert.match(r.text, /no switch|does not switch|never switch/i);
  assert.match(r.text, /blood/); assert.match(r.text, /rage/);
  assert.match(r.text, /Night Sovereign|final/i);
  assert.ok(rows(r).includes('.system choose dragon'), 'choose rows for all four');
  r = await dm(p, '.system choose vampire');
  assert.match(r.text, /SYSTEM ACTIVATED/);
  assert.match(r.text, /Lv1/); assert.match(r.text, /0\/100/);
  assert.match(r.text, /100 XP/); assert.match(r.text, /\+3/);
  assert.match(r.text, /Fledgling/); assert.match(r.text, /Vampire Noble/);
  assert.match(r.text, /Blood Swipe/); assert.match(r.text, /Shadow Cloak/);
  assert.match(r.text, /20\/100/); assert.match(r.text, /10 more|30/);
  assert.ok(!ids(r).includes('.transform'), 'no dead transform at blood 20');
  assert.ok(ids(r).includes('.dailyquest'), 'daily door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  j.sysXp = 40;
  r = await dm(p, '.system choose vampire');
  assert.match(r.text, /already bound/i);
  assert.match(r.text, /40\/100/);
  assert.equal(j.sysXp, 40, 're-choose resets nothing');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
});

test('scenedelta30: awaken existing/reroll-short/success exact', async () => {
  const { p, j } = setup();
  j.talent = { name: 'Heavenly Root', mult: 1.25 }; j.stones = 20;
  let r = await dm(p, '.awaken');
  assert.match(r.text, /Heavenly Root/); assert.match(r.text, /×1\.25|1\.25/);
  assert.match(r.text, /25%/);
  assert.match(r.text, /50 stones/); assert.match(r.text, /30 more/);
  assert.match(r.text, /10%|3%/); // better-roll odds named
  assert.ok(!ids(r).includes('.awaken reroll'), 'no dead reroll at 20 stones');
  assert.ok(ids(r).includes('.sect errand'), 'earn door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  r = await dm(p, '.awaken reroll');
  assert.match(r.text, /30 more/);
  assert.ok(!ids(r).includes('.awaken reroll'), 'no dead reroll door');
  assert.equal(j.stones, 20); assert.equal(j.talent.name, 'Heavenly Root');
  j.talent = null; j.stones = 0;
  r = await dm(p, '.awaken');
  assert.match(r.text, /AWAKENING/); assert.match(r.text, /Mortal/);
  assert.match(r.text, /45%/); assert.match(r.text, /55%/);
  assert.match(r.text, /50 stones/);
  assert.ok(ids(r).includes('.path'), 'path door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  j.stones = 60;
  r = await dm(p, '.awaken reroll');
  assert.match(r.text, /AWAKENING/);
  assert.match(r.text, /10 stones|stones 10/);
  assert.equal(j.stones, 10);
});

test('scenedelta30: dailyquest claim landing exact, no refill lie', async () => {
  const { p, j } = setup(); j.system = 'vampire';
  j.sysLevel = 2; j.sysXp = 180; j.blood = 95; j.bankedSysXp = 0;
  j.quests = { cultivate: 1, explore: 1 }; j.daily = {}; j.dailyDay = '';
  let r = await dm(p, '.dailyquest claim');
  assert.match(r.text, /Daily quests complete/);
  assert.match(r.text, /\+60/);
  assert.match(r.text, /200\/200/); assert.match(r.text, /40/); // banked
  assert.match(r.text, /100\/100/); assert.match(r.text, /waste|cap/i);
  assert.match(r.text, /Cultivate/); assert.match(r.text, /Explore/);
  assert.doesNotMatch(r.text, /energy refilled/);
  assert.ok(ids(r).includes('.system promote'), 'promote door at cap');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.equal(j.sysXp, 200); assert.equal(j.bankedSysXp, 40); assert.equal(j.blood, 100);
  j.sysLevel = 1; j.sysXp = 0; j.blood = 50; j.bankedSysXp = 0;
  j.quests = { cook: 1 }; j.daily = {}; j.dailyDay = '';
  r = await dm(p, '.dailyquest claim');
  assert.match(r.text, /\+20/); assert.match(r.text, /20\/100/);
  assert.match(r.text, /80/); // XP to cap
  assert.match(r.text, /70\/100/); // blood landed
  assert.ok(ids(r).includes('.dailyquest'), 'next quest door commits');
});

test('scenedelta30: form list/success/re-form exact, nothing re-burned', async () => {
  const { p, j } = setup(); j.system = null; j.path = null;
  j.realm = 0; j.evolution = 0; j.shadow = {}; j.blood = 80; j.form = null;
  let r = await dm(p, '.form');
  assert.match(r.text, /True Alpha/); assert.match(r.text, /1\.8/);
  assert.match(r.text, /Golden/); assert.match(r.text, /1\.7/);
  assert.match(r.text, /Shadow Ash/); assert.match(r.text, /2\.0|×2/);
  assert.match(r.text, /40/); // blood cost named
  assert.ok(!ids(r).some(x => x.startsWith('.form ')), 'no dead form door while locked');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  j.realm = 3;
  r = await dm(p, '.form golden');
  assert.match(r.text, /Golden Form/); assert.match(r.text, /AWAKENED/);
  assert.match(r.text, /40\/100|blood 40/);
  assert.match(r.text, /30 minutes|30m/);
  assert.ok(ids(r).includes('.contracts'), 'hunt door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.equal(j.blood, 40);
  r = await dm(p, '.form golden');
  assert.match(r.text, /already|still|remaining|left/i);
  assert.match(r.text, /29m|30m|29 minutes|30 minutes/);
  assert.ok(!ids(r).includes('.form golden'), 'no dead re-form door');
  assert.equal(j.blood, 40, 're-form burns nothing');
});

test('scenedelta30: no flat choose/awaken/claim/form shape remains', () => {
  const src = readFileSync(new URL('../src/jianghu.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /Daily quests: \.dailyquest · stats: \.sysstats · transform: \.transform/);
  assert.doesNotMatch(src, /blood\/energy refilled/);
  assert.doesNotMatch(src, /Reroll needs 50 spirit stones\./);
  assert.doesNotMatch(src, /Reroll fate: \.awaken reroll \(50 stones\)/);
  assert.doesNotMatch(src, /\.form alpha \(True Alpha\) · \.form golden · \.form shadowash/);
});
