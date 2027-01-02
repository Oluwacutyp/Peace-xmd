// Scene-delta-door jianghu path-switch/book/celestial-forge walls:
// exact missing per resource, why, working earn door that commits,
// never a flat "costs N (have X)" database print.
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

test('scenedelta23: path-switch wall exact', async () => {
  const { p, j } = setup();
  j.path = 'cultivator'; j.stones = 30;
  let r = await dm(p, '.path choose vampire');
  assert.match(r.text, /wants 100/);
  assert.match(r.text, /70 more/);
  assert.match(r.text, /[Vv]ampire/);
  assert.ok(ids(r).includes('.sect errand'), 'earn door commits');
  assert.ok(rows(r).includes('.sect errand'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Switching costs 100 stones \(have 30\)/);
  assert.equal(j.path, 'cultivator', 'path unmoved on wall');
  assert.equal(j.stones, 30, 'stones unmoved on wall');
  r = await dm(p, '.path vampire info');
  assert.match(r.text, /70 more/);
  assert.ok(!ids(r).includes('.path choose vampire'), 'no dead choose door');
  j.system = 'vampire';
  r = await dm(p, '.system choose dragon');
  assert.match(r.text, /Vampire System/);
  assert.match(r.text, /do not switch|never switch|bound/i);
  assert.ok(ids(r).includes('.evolve') || ids(r).includes('.system'),
    'growth door, not dead choose');
  assert.ok(!ids(r).includes('.system choose dragon'));
  assert.equal(j.system, 'vampire');
});

test('scenedelta23: book/original/train walls exact', async () => {
  const { p, j } = setup();
  j.stones = 10;
  let r = await dm(p, '.ability book shadow');
  assert.match(r.text, /wants 40/);
  assert.match(r.text, /30 more/);
  assert.match(r.text, /Shadow/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.ok(rows(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /costs 40 stones \(have 10\)/);
  assert.equal(j.stones, 10);
  r = await dm(p, '.ability original shadow');
  assert.match(r.text, /wants 200/);
  assert.match(r.text, /190 more/);
  assert.match(r.text, /deeper|3 books|three/i);
  r = await dm(p, '.ability train shadow');
  assert.match(r.text, /Learn first/);
  assert.match(r.text, /40 stones|30 more/);
  assert.ok(!ids(r).includes('.ability book shadow') || j.stones >= 40,
    'no dead book door when short');
  j.abilities.shadow = { level: 1, sub: 1 }; j.books.shadow = 0; j.stones = 50;
  r = await dm(p, '.ability train shadow');
  assert.match(r.text, /No shadow books|0 books|books.*0/i);
  assert.ok(ids(r).includes('.ability book shadow'), 'book door commits when affordable');
  assert.ok(rows(r).includes('.ability book shadow'), 'quick-menu row');
});

test('scenedelta23: celestial-forge multi-resource wall exact', async () => {
  const { p, a, j } = setup();
  j.mats.ore = 5; j.cores = 10; j.stones = 40;
  let r = await dm(p, '.forge celestial weapon');
  assert.match(r.text, /7 more ore/);
  assert.match(r.text, /20 more.*cores|20 more monster cores/);
  assert.match(r.text, /60 more.*stones/);
  assert.match(r.text, /body|current gear gives no help/i);
  assert.ok(ids(r).includes('.travel desert') || ids(r).includes('.explore'),
    'ore door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.doesNotMatch(r.text, /needs 12 ore · 30 monster cores · 100 stones \(have/);
  assert.equal(j.mats.ore, 5); assert.equal(j.cores, 10); assert.equal(j.stones, 40);
  // Normal forge: ore + fee both named.
  j.realm = 0; j.mats.ore = 1; a.wallet = 10000;
  r = await dm(p, '.forge weapon');
  assert.match(r.text, /2 more ore/);
  assert.match(r.text, /40,?000 more|₦40,?000/);
  assert.ok(ids(r).includes('.travel desert') || ids(r).includes('.explore')
    || ids(r).includes('.contracts'), 'working door');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.doesNotMatch(r.text, /^Need 3 ore \(have 1\)/m);
  assert.equal(j.mats.ore, 1); assert.equal(a.wallet, 10000);
});

test('scenedelta23: no flat path/book/forge wall remains', () => {
  const src = readFileSync(new URL('../src/jianghu.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /Switching costs 100 stones \(have/);
  assert.doesNotMatch(src, /costs \$\{cost\} stones \(have/);
  assert.doesNotMatch(src, /Celestial \$\{kind\} needs 12 ore/);
  assert.doesNotMatch(src, /Need \$\{oreNeed\} ore \(have/);
  assert.doesNotMatch(src, /Forge fee \$\{fmt\(cost\)\}\. Wallet/);
});
