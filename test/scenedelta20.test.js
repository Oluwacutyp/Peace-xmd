// Scene-delta-door novelsystems royalty/citation, contribution/
// merit/citizen-point, herbs-only and antidote/poison multi-resource
// flat walls: exact missing, why, working earn/gather door that
// commits, never a flat "(have X)" database print.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text, from = A, name = 'Ada', mentions = []) => p.handle({ from, name,
  chat: '', text, isGroup: false, isAdmin: true, botAdmin: true, mentions });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3;
const setup = () => { const p = make(); const a = p.user(A, 'Ada');
  a.created = Date.now() - 72 * H; const j = ensureJ(a);
  j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng';
  j.profession = 'herbalist';
  const b = p.user(B, 'Bea'); b.created = Date.now() - 72 * H;
  ensureJ(b).energy = 100;
  return { p, a, j, n: ensureNovel(a) }; };

test('scenedelta20: citation royalty + contribution/merit/citizen walls exact', async () => {
  const { p, j, n } = setup();
  await dm(p, '.renewalsunset');
  const w = p.db.novelWorld;
  w.authPanelPrecedents.push({ candidate: B, candidateName: 'Bea' });
  w.authPanelRejections[A] = { at: Date.now() };
  j.stones = 2;
  let r = await dm(p, '.renewalsunset precedent cite');
  assert.match(r.text, /wants 5/); assert.match(r.text, /3 more/);
  assert.match(r.text, /royalty/i, 'why named: citation pays its holder');
  assert.ok(ids(r).includes('.sect errand'), 'earn door commits');
  assert.ok(rows(r).includes('.sect errand'), 'quick-menu row');
  assert.doesNotMatch(r.text, /royalty to its candidate \(you hold/);
  // Contribution: sect court shop.
  n.discipleRank = 'Outer Disciple'; j.contribution = 10;
  r = await dm(p, '.sectshop buy herbs');
  assert.match(r.text, /wants 40 contribution/); assert.match(r.text, /30 more/);
  assert.ok(ids(r).includes('.sect errand'), 'errand pays contribution');
  assert.ok(rows(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /Need 40 contribution \(have/);
  // Merit vault.
  n.merit = 4;
  r = await dm(p, '.meritvault unlock shield');
  assert.match(r.text, /needs 10 merit/); assert.match(r.text, /6 more/);
  assert.ok(ids(r).includes('.meritvault deed defend'), 'deed door commits');
  assert.ok(rows(r).includes('.meritvault deed defend'));
  // Citizen points: settlement building.
  n.citizen.pts = 10; n.citizen.lifetime = 20;
  r = await dm(p, '.settlementbuild build wall');
  assert.match(r.text, /wants 30 citizen points/); assert.match(r.text, /20 more/);
  assert.ok(ids(r).includes('.settlement serve'), 'serve door commits');
  assert.ok(rows(r).includes('.settlement serve'));
  assert.doesNotMatch(r.text, /costs 30 citizen points \(spendable/);
  // Native merit: sect decree, tribute priced to close.
  n.crownedHeir = true; n.immortalSect = { id: 'jadecourt', merit: 10, rank: 4, joinedAt: 0, stipendAt: 0 };
  j.stones = 50;
  r = await dm(p, '.sectregalia decree tribute');
  assert.match(r.text, /wants 30 native merit/); assert.match(r.text, /20 more/);
  assert.ok(ids(r).includes('.immortalsect tribute stones 20'), 'tribute closes it');
  assert.ok(rows(r).includes('.immortalsect tribute stones 20'));
  assert.doesNotMatch(r.text, /spends 30 native merit \(you hold/);
});

test('scenedelta20: herbs-only walls exact + gather door', async () => {
  const { p, j, n } = setup();
  j.mats.herbs = 3;
  let r = await dm(p, '.pillforge brew spirit');
  assert.match(r.text, /wants 8 herbs/); assert.match(r.text, /5 more/);
  assert.ok(ids(r).includes('.profession work'), 'herb gather door commits');
  assert.ok(rows(r).includes('.profession work'), 'quick-menu row');
  assert.doesNotMatch(r.text, /needs 8 herbs \(have/);
  // Vaccination herbs (antidote dose carried).
  n.antidotes = [{ id: 'cleardew', quality: 80 }];
  r = await dm(p, '.patentsuit vaccine');
  assert.match(r.text, /wants 6 herbs/); assert.match(r.text, /3 more/);
  assert.ok(ids(r).includes('.profession work'));
  assert.doesNotMatch(r.text, /burns 6 herbs with the antidote dose \(have/);
});

test('scenedelta20: antidote/poison multi-resource walls exact', async () => {
  const { p, j, n } = setup();
  j.mats.herbs = 4; j.stones = 10; n.beastCrystals = 0;
  let r = await dm(p, '.antidote brew meridian');
  assert.match(r.text, /12 herbs/); assert.match(r.text, /8 more herbs/);
  assert.match(r.text, /50 more stones/); assert.match(r.text, /1 more beast crystals/);
  assert.ok(ids(r).includes('.profession work'), 'herb door');
  assert.ok(ids(r).includes('.sect errand'), 'stone door');
  assert.ok(ids(r).includes('.beastcrystal hunt'), 'crystal door');
  assert.ok(rows(r).includes('.beastcrystal hunt'), 'quick-menu row');
  assert.doesNotMatch(r.text, /\(have 4\/10\/0\)/);
  // Poison brew: herbs + crystal.
  j.mats.herbs = 3;
  r = await dm(p, '.poisoncraft brew');
  assert.match(r.text, /5 more herbs/); assert.match(r.text, /1 more beast crystals/);
  assert.ok(ids(r).includes('.profession work'));
  assert.ok(ids(r).includes('.beastcrystal hunt'));
  assert.doesNotMatch(r.text, /Brewing poison needs 8 herbs \+ 1 beast crystal \(have/);
  // Poison extract: impurity wall names missing + pill door.
  n.impurity = 7;
  r = await dm(p, '.poisoncraft extract');
  assert.match(r.text, /wants 20 impurity/); assert.match(r.text, /13 more/);
  assert.ok(ids(r).includes('.profession work') || ids(r).includes('.pillforge brew mortal'),
    'a door that works now commits');
  assert.doesNotMatch(r.text, /needs 20 impurity in your own meridians \(have/);
});

test('scenedelta20: no flat royalty/ledger/herb/antidote wall remains', () => {
  const ns = readFileSync(new URL('../src/novelsystems.js', import.meta.url), 'utf8');
  for (const flat of [/Citing [^`\n]*royalty to [^`\n]*\(you hold \$\{j\.stones\}\)/,
    /Need \$\{item\[3\]\} contribution \(have/,
    /needs \$\{item\[2\]\} merit \(you/,
    /spends (10|30) (native merit|of the regent's native merit) \(you hold/,
    /costs \$\{cost\} citizen points \(spendable/,
    /costs 20 citizen points of political capital \(spendable/,
    /bonds 20 citizen points \(spendable/,
    /needs \$\{tier\[2\]\} herbs \(have/,
    /Tending needs 2 herbs \(have/,
    /needs 10 herbs \(have \$\{j\.mats\.herbs\}\)/,
    /duel needs \$\{r\.herbs\} herbs from each brewer \(you hold/,
    /Both brewers need \$\{r\.herbs\} herbs/,
    /burns (5|6|10) herbs [^`\n]*\(have \$\{j\.mats\.herbs\}\)/,
    /burns \$\{[A-Z_]+_HERBS\} herbs \((have|you hold)/,
    /Master teaching burns \$\{MASTER_TEACH_HERBS\}/,
    /needs \$\{r\.herbs\} herbs \+ \$\{r\.stones \+ royalty\} stones/,
    /Brewing poison needs 8 herbs \+ 1 beast crystal \(have/,
    /Extracting poison needs 20 impurity[^`\n]*\(have/,
    /Cleansing the Lv\$\{scar\} scar[^`\n]*\(have/])
    assert.doesNotMatch(ns, flat);
});
