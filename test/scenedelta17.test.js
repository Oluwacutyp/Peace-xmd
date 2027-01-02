// Scene-delta-door novel stones/cores flat walls: pact earnest,
// point-store, medallion cure, glutton feast, recipe/egg/convert
// cores, purge/qistage stones, and multi-resource rites
// (cure/detox/curse/tree/scar) — each names exact missing, why,
// and a working earn door that commits, never a flat
// "needs N (have X)." database print.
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
const setup = () => { const p = make(); const a = p.user(A, 'Ada');
  a.created = Date.now() - 72 * H; const j = ensureJ(a);
  j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng';
  return { p, a, j, n: ensureNovel(a) }; };

test('scenedelta17: pact/store/medallion/feast walls name missing + door', async () => {
  const { p, j } = setup();
  j.stones = 40;
  let r = await dm(p, '.blueprintpact sign');
  assert.match(r.text, /wants 100/); assert.match(r.text, /60 more/);
  assert.ok(ids(r).includes('.sect errand'), 'errand earn door commits');
  assert.ok(rows(r).includes('.sect errand'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Need 100 stones as pact earnest \(have/);
  r = await dm(p, '.pointstore buy jadeslip');
  assert.match(r.text, /wants 60/); assert.match(r.text, /20 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /Need 60 spirit stones \(have/);
  // Glutton feast: cores wall.
  j.cores = 1;
  r = await dm(p, '.gluttonraise feast');
  assert.match(r.text, /wants 3/); assert.match(r.text, /2 more/);
  assert.ok(ids(r).includes('.explore'), 'hunt door commits');
  assert.doesNotMatch(r.text, /Feasting needs 3 monster cores \(have/);
  // Raise to stage 1 (4 feasts), then medallion cure stones wall.
  j.cores = 12;
  for (let i = 0; i < 4; i++) await dm(p, '.gluttonraise feast');
  j.stones = 10;
  r = await dm(p, '.gluttonraise cure');
  assert.match(r.text, /wants 50/); assert.match(r.text, /40 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /Need 50 stones for medallion/);
});

test('scenedelta17: recipe/egg/convert/purge/qistage walls exact', async () => {
  const { p, j, n } = setup();
  j.cores = 7; j.stones = 20;
  let r = await dm(p, '.recipe fangblade');
  assert.match(r.text, /wants 15/); assert.match(r.text, /8 more/);
  assert.ok(ids(r).includes('.explore'));
  assert.doesNotMatch(r.text, /recipe needs 15 monster cores \(have/);
  r = await dm(p, '.pet adopt Shadow');
  assert.match(r.text, /wants 10/); assert.match(r.text, /3 more/);
  assert.ok(ids(r).includes('.explore'));
  assert.doesNotMatch(r.text, /egg costs 10 monster cores \(have/);
  r = await dm(p, '.beastcrystal convert 2');
  assert.match(r.text, /wants 10/); assert.match(r.text, /3 more/);
  assert.doesNotMatch(r.text, /Converting needs 5 monster cores per/);
  n.dual.path = 'qi';
  r = await dm(p, '.dualpath purge');
  assert.match(r.text, /wants 50/); assert.match(r.text, /30 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /meridians costs 50 stones \(have/);
  n.beastHuman.line = 'natural';
  r = await dm(p, '.beasthuman manufactured');
  assert.match(r.text, /wants 60/); assert.match(r.text, /40 more/);
  assert.doesNotMatch(r.text, /from your blood costs 60 stones \(have/);
  j.realm = 1;
  r = await dm(p, '.qistage train');
  assert.match(r.text, /wants 30/); assert.match(r.text, /10 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /^Training costs 30 spirit stones\.$/m);
});

test('scenedelta17: multi-resource rites name both missing + doors', async () => {
  const { p, j, n } = setup();
  j.profession = 'herbalist';
  n.crippled = true; j.mats.herbs = 4; j.stones = 20;
  let r = await dm(p, '.deathodds cure');
  assert.match(r.text, /10 herbs/); assert.match(r.text, /6 more herbs/);
  assert.match(r.text, /50 stones/); assert.match(r.text, /30 more stones/);
  assert.ok(ids(r).includes('.profession work'), 'herb door commits');
  assert.ok(ids(r).includes('.sect errand'), 'stone door commits');
  assert.ok(rows(r).includes('.profession work'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Cure quest needs 10 herbs \+ 50 stones \(have/);
  n.impurity = 50; j.mats.herbs = 2; j.stones = 10;
  r = await dm(p, '.pillpoison detox');
  assert.match(r.text, /6 more herbs/); assert.match(r.text, /20 more stones/);
  assert.doesNotMatch(r.text, /Detox rite needs 8 herbs \+ 30 stones \(have/);
  n.curse.retainer = 'Ashen'; j.mats.herbs = 1; j.stones = 10;
  r = await dm(p, '.curse remove');
  assert.match(r.text, /5 more herbs/); assert.match(r.text, /30 more stones/);
  assert.doesNotMatch(r.text, /Curse-removal rite needs 6 herbs \+ 40 stones \(have/);
  n.beastCrystals = 1; j.mats.herbs = 3; j.stones = 20;
  r = await dm(p, '.spirittree plant');
  assert.match(r.text, /2 more beast crystals/);
  assert.match(r.text, /7 more herbs/); assert.match(r.text, /30 more stones/);
  assert.ok(ids(r).includes('.beastcrystal hunt'), 'crystal door commits');
  assert.doesNotMatch(r.text, /spirit tree needs 3 beast crystals \+ 10 herbs \+ 50 stones \(have/);
  n.scarMutations[j.region] = 1; j.mats.herbs = 4; j.stones = 5;
  r = await dm(p, '.scarmutation purge');
  assert.match(r.text, /6 more herbs/); assert.match(r.text, /15 more stones/);
  assert.doesNotMatch(r.text, /mutation needs 10 herbs \+ 20 stones \(have/);
});

test('scenedelta17: no flat novel stones/cores wall remains', () => {
  const ng = readFileSync(new URL('../src/novelgaps.js', import.meta.url), 'utf8');
  const ng2 = readFileSync(new URL('../src/novelgaps2.js', import.meta.url), 'utf8');
  const ns = readFileSync(new URL('../src/novelsystems.js', import.meta.url), 'utf8');
  assert.doesNotMatch(ng, /Need \$\{price\} spirit stones \(have/);
  assert.doesNotMatch(ng, /Need 100 stones as pact earnest \(have/);
  assert.doesNotMatch(ng2, /Feasting needs 3 monster cores \(have/);
  assert.doesNotMatch(ng2, /Need 50 stones for medallion/);
  assert.doesNotMatch(ns, /recipe needs \$\{cores\} monster cores \(have/);
  assert.doesNotMatch(ns, /Cure quest needs 10 herbs \+ 50 stones \(have/);
  assert.doesNotMatch(ns, /meridians costs 50 stones \(have/);
  assert.doesNotMatch(ns, /Converting needs 5 monster cores per/);
  assert.doesNotMatch(ns, /egg costs 10 monster cores \(have/);
  assert.doesNotMatch(ns, /from your blood costs 60 stones \(have/);
  assert.doesNotMatch(ns, /Curse-removal rite needs 6 herbs \+ 40 stones \(have/);
  assert.doesNotMatch(ns, /spirit tree needs 3 beast crystals \+ 10 herbs \+ 50 stones \(have/);
  assert.doesNotMatch(ns, /Detox rite needs 8 herbs \+ 30 stones \(have/);
  assert.doesNotMatch(ns, /mutation needs 10 herbs \+ 20 stones \(have/);
  assert.doesNotMatch(ns, /Training costs 30 spirit stones\.'/);
});
