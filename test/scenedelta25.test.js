// Scene-delta-door cook/servant/transform walls: exact missing, why,
// working earn/gather/choose door that commits, never flat print.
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
  j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng';
  return { p, a, j }; };

test('scenedelta25: cook herbs/cash wall exact', async () => {
  const { p, a, j } = setup();
  j.mats.herbs = 0; a.wallet = 0; j.food = 0;
  const r = await dm(p, '.cook');
  assert.match(r.text, /wants 2 herbs/);
  assert.match(r.text, /2 more herbs/);
  assert.match(r.text, /16,000/);
  assert.match(r.text, /\+25 energy/);
  assert.ok(ids(r).includes('.travel bamboo') || ids(r).includes('.explore'),
    'gather door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.ok(!ids(r).includes('.cook'), 'no dead cook door');
  assert.doesNotMatch(r.text, /Stew wants 2 herbs \(have 0\)/);
  assert.equal(j.mats.herbs, 0); assert.equal(a.wallet, 0); assert.equal(j.food, 0);
});

test('scenedelta25: servant train/list wall exact', async () => {
  const { p, a, j } = setup();
  j.servants = []; a.wallet = 100000; j.stones = 0;
  let r = await dm(p, '.servant train');
  assert.match(r.text, /300,000/);
  assert.match(r.text, /200,000 more/);
  assert.ok(ids(r).includes('.mercenary escort') || ids(r).includes('.explore'),
    'earn door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.doesNotMatch(r.text, /^No servants\. \.servant hire$/m);
  r = await dm(p, '.servant');
  assert.match(r.text, /300,000/);
  assert.match(r.text, /200,000/);
  assert.ok(!ids(r).includes('.servant train'), 'no dead train door');
  a.wallet = 300000;
  r = await dm(p, '.servant train');
  assert.ok(ids(r).includes('.servant hire'), 'hire door commits when affordable');
  assert.equal(j.servants.length, 0); assert.equal(a.wallet, 300000);
});

test('scenedelta25: transform/evolve no-system wall exact', async () => {
  const { p, j } = setup();
  j.system = null;
  let r = await dm(p, '.transform');
  assert.match(r.text, /no system/i);
  assert.match(r.text, /30/);
  assert.ok(ids(r).some(id => id.startsWith('.system choose ')),
    'choose door commits');
  assert.ok(rows(r).some(id => id.startsWith('.system choose ')),
    'quick-menu choose row');
  assert.doesNotMatch(r.text, /^Choose a system first: \.system$/m);
  r = await dm(p, '.evolve');
  assert.match(r.text, /no system/i);
  assert.ok(ids(r).some(id => id.startsWith('.system choose ')));
  assert.equal(j.system, null);
});

test('scenedelta25: no flat cook/servant/transform shape remains', () => {
  const src = readFileSync(new URL('../src/jianghu.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /Stew wants 2 herbs \(have/);
  assert.doesNotMatch(src, /'No servants\. \.servant hire'/);
  assert.doesNotMatch(src, /return R\('Choose a system first: \.system'\)/);
});
