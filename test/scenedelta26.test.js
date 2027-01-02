// Scene-delta-door refine/cores/hiddenquest walls: exact missing,
// why, working forge/earn/chase door that commits, never flat print.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A = 'a@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text) => p.handle({ from: A, name: 'Ada', chat: '', text,
  isGroup: false, isAdmin: true, botAdmin: true, mentions: [] });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3;
const setup = () => { const p = make(); const a = p.user(A, 'Ada');
  a.created = Date.now() - 72 * H; const j = ensureJ(a);
  j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng'; j.realm = 0;
  return { p, a, j }; };

test('scenedelta26: refine no-item wall exact', async () => {
  const { p, a, j } = setup();
  j.weapon = null; j.armor = null; j.mats.ore = 0; a.wallet = 0; j.cores = 0;
  let r = await dm(p, '.refine weapon');
  assert.match(r.text, /no weapon/i);
  assert.match(r.text, /15 monster cores|15 cores/);
  assert.match(r.text, /3 more ore|Ore 0\/3/);
  assert.match(r.text, /50,000/);
  assert.ok(ids(r).includes('.travel desert') || ids(r).includes('.explore')
    || ids(r).includes('.mercenary escort') || ids(r).includes('.contracts'),
    'gather/earn door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.ok(!ids(r).includes('.forge weapon'), 'no dead forge door when short');
  assert.doesNotMatch(r.text, /^No weapon to refine\. \.forge weapon$/m);
  j.mats.ore = 3; a.wallet = 50000;
  r = await dm(p, '.refine weapon');
  assert.ok(ids(r).includes('.forge weapon'), 'forge door commits when affordable');
  assert.equal(j.weapon, null); assert.equal(j.mats.ore, 3); assert.equal(a.wallet, 50000);
});

test('scenedelta26: cores list/absorb-zero wall exact', async () => {
  const { p, j } = setup();
  j.cores = 0;
  let r = await dm(p, '.cores');
  assert.match(r.text, /Monster cores 0|Monster cores: 0/);
  assert.match(r.text, /\+15 qi/);
  assert.match(r.text, /1 more/);
  assert.ok(ids(r).includes('.explore'), 'hunt door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.ok(!ids(r).includes('.cores absorb'), 'no dead absorb door at zero');
  assert.doesNotMatch(r.text, /sell in \.auction/);
  r = await dm(p, '.cores absorb');
  assert.match(r.text, /1 more/);
  assert.ok(ids(r).includes('.explore'), 'absorb-zero hunt door');
  assert.doesNotMatch(r.text, /^No monster cores\. Hunt:/m);
  j.cores = 4;
  r = await dm(p, '.cores');
  assert.match(r.text, /60 qi/);
  assert.ok(ids(r).includes('.cores absorb'), 'absorb door commits when held');
  assert.equal(j.cores, 4);
});

test('scenedelta26: hiddenquest chase wall exact', async () => {
  const { p, a, j } = setup();
  j.deaths = 0; j.chaos = 3; j.food = 1; j.servants = [{}];
  j.hidden = {}; j.mats.herbs = 2; a.wallet = 0;
  const r = await dm(p, '.hiddenquest');
  assert.match(r.text, /chaos 3\/5|3\/5/);
  assert.match(r.text, /2 more/);
  assert.match(r.text, /cook|food|stew/i);
  assert.match(r.text, /servant/i);
  assert.ok(ids(r).includes('.cook') || ids(r).includes('.contracts')
    || ids(r).includes('.servant hire'), 'chase door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.doesNotMatch(r.text, /Keep living in the world\.$/m);
  assert.deepEqual(j.hidden, {});
});

test('scenedelta26: no flat refine/cores/hiddenquest shape remains', () => {
  const src = readFileSync(new URL('../src/jianghu.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /return R\(`No \$\{kind\} to refine\. \.forge \$\{kind\}`\)/);
  assert.doesNotMatch(src, /'No monster cores\. Hunt: \.explore \.contracts'/);
  assert.doesNotMatch(src, /sell in \.auction economy/);
  assert.doesNotMatch(src, /Keep living in the world\./);
});
