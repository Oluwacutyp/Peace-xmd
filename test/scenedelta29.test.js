// Scene-delta-door evolve-final/systemshop/transform walls: exact
// distance/landing, why, working doors, never flat print or dead door.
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
  j.system = 'vampire'; return { p, a, j }; };

test('scenedelta29: evolve final + success exact, no dead doors', async () => {
  const { p, j } = setup();
  j.evolution = 3; j.realm = 1; j.blood = 50; j.statPoints = 2;
  let r = await dm(p, '.evolve');
  assert.match(r.text, /Final evolution|Night Sovereign/);
  assert.match(r.text, /125/); // vessel cap 120 + realm 5
  assert.ok(!ids(r).includes('.evolve'), 'no dead evolve at final tier');
  assert.ok(ids(r).includes('.transform'), 'transform door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  j.evolution = 0; j.realm = 0; j.sysLevel = 5; j.cores = 30; j.blood = 0;
  r = await dm(p, '.evolve');
  assert.match(r.text, /Vampire Noble/);
  assert.match(r.text, /25.*50|cap 50/);
  assert.match(r.text, /5 cores| cores 5/);
  assert.match(r.text, /Blood Prince/); assert.match(r.text, /Lv10/); assert.match(r.text, /50 cores/);
  assert.ok(!ids(r).includes('.transform'), 'no dead transform at blood 0');
  assert.equal(j.evolution, 1); assert.equal(j.cores, 5);
});

test('scenedelta29: systemshop list exact distance, only working buys', async () => {
  const { p, j } = setup(); j.stones = 12; j.blood = 80;
  let r = await dm(p, '.systemshop');
  assert.match(r.text, /12 stones|stones: 12/);
  assert.match(r.text, /3 more|3 stones more/); // xppotion 15
  assert.match(r.text, /8 more|8 stones more/); // evolutionstone 20
  assert.match(r.text, /100|waste|cap/); // bloodpack landing/cap why
  assert.ok(ids(r).includes('.systemshop bloodpack'));
  assert.ok(ids(r).includes('.systemshop statpoint'));
  assert.ok(!ids(r).includes('.systemshop xppotion'), 'unaffordable not offered');
  assert.ok(rows(r).includes('.systemshop statpoint'), 'quick-buy row');
  j.stones = 0;
  r = await dm(p, '.systemshop');
  assert.ok(!ids(r).some(x => x.startsWith('.systemshop ')), 'no dead buy at 0 stones');
  assert.ok(ids(r).includes('.sect errand'), 'earn door commits');
});

test('scenedelta29: systemshop buy landing + next door exact', async () => {
  const { p, j } = setup();
  j.sysLevel = 2; j.sysXp = 180; j.stones = 20; j.bankedSysXp = 0;
  const r = await dm(p, '.systemshop xppotion');
  assert.match(r.text, /bought|XP Potion/);
  assert.match(r.text, /200\/200/); assert.match(r.text, /130/); // banked
  assert.match(r.text, /5 stones|stones 5/);
  assert.ok(ids(r).includes('.system promote'), 'promote door commits at cap');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.equal(j.stones, 5); assert.equal(j.sysXp, 200); assert.equal(j.bankedSysXp, 130);
});

test('scenedelta29: transform success + re-transform exact, nothing re-burned', async () => {
  const { p, j } = setup(); j.blood = 80;
  j.novel = { ...(j.novel || {}), hunger: 80, meat: 0 };
  let r = await dm(p, '.transform');
  assert.match(r.text, /Night Lord Form/);
  assert.match(r.text, /50\/100|blood 50/);
  assert.match(r.text, /60\/100|hunger 60/);
  assert.match(r.text, /30 minutes|30m/);
  assert.ok(ids(r).includes('.contracts'), 'hunt door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.equal(j.blood, 50); assert.equal(j.novel.hunger, 60);
  r = await dm(p, '.transform');
  assert.match(r.text, /already|still|remaining|left/i);
  assert.match(r.text, /29m|30m|29 minutes|30 minutes/);
  assert.ok(!ids(r).includes('.transform'), 'no dead re-transform door');
  assert.equal(j.blood, 50); assert.equal(j.novel.hunger, 60);
});

test('scenedelta29: no flat evolve/systemshop/transform shape remains', () => {
  const src = readFileSync(new URL('../src/jianghu.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /Final evolution: \$\{s\.evolutions\[j\.evolution\]\}\.`\)/);
  assert.doesNotMatch(src, /Your stones: \$\{j\.stones\}`/);
  assert.doesNotMatch(src, /Hunt while it lasts: \.contracts \.duel`/);
});
