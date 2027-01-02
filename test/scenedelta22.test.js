// Scene-delta-door pet-XP/offspring/legacy-point walls: exact
// missing, why, working earn/feed door that commits, never a flat
// "needs N (have X). Feed:" database print.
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
const setup = async () => { const p = make(); const a = p.user(A, 'Ada');
  a.created = Date.now() - 72 * H; const j = ensureJ(a);
  j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng'; j.cores = 10;
  const b = p.user(B, 'Bea'); b.created = Date.now() - 72 * H;
  ensureJ(b).energy = 100;
  await dm(p, '.pet');
  return { p, a, j, n: ensureNovel(a), w: p.db.novelWorld }; };

test('scenedelta22: pet evolve/feed/sink XP walls exact', async () => {
  const { p, n } = await setup();
  n.pet = { name: 'Shadow', form: 'Spirit Cub', xp: 30, level: 1,
    power: 30, branch: null, evolutions: 0 };
  n.beastCrystals = 1;
  let r = await dm(p, '.pet evolve swift');
  assert.match(r.text, /wants 100 pet XP/);
  assert.match(r.text, /70 more pet XP/);
  assert.match(r.text, /2 feeds|feed.*\+40/);
  assert.match(r.text, /Stormwing|AGI/);
  assert.ok(ids(r).includes('.pet feed'), 'feed door commits');
  assert.ok(rows(r).includes('.pet feed'), 'quick-menu row');
  assert.doesNotMatch(r.text, /needs 100 pet XP to evolve \(have 30\)\. Feed:/);
  assert.equal(n.pet.xp, 30, 'no XP moved on wall');
  assert.equal(n.beastCrystals, 1, 'no crystal moved on wall');
  // Branch-choice screen names exact missing too.
  r = await dm(p, '.pet evolve');
  assert.match(r.text, /70 more pet XP/);
  assert.match(r.text, /swift/);
  // Feed wall at zero crystals: crystal gate, hunt door commits.
  n.beastCrystals = 0;
  r = await dm(p, '.pet feed');
  assert.match(r.text, /wants 1, 1 more/);
  assert.ok(ids(r).includes('.beastcrystal hunt'), 'hunt door commits');
  assert.ok(rows(r).includes('.beastcrystal hunt'), 'quick-menu row');
  assert.doesNotMatch(r.text, /^No beast crystals to feed\. \.beastcrystal hunt/);
  r = await dm(p, '.beastcrystal sink pet');
  assert.match(r.text, /wants 1, 1 more/);
  assert.ok(ids(r).includes('.beastcrystal hunt'));
  assert.doesNotMatch(r.text, /^No beast crystals\. \.beastcrystal hunt/);
});

test('scenedelta22: offspring branch/feed XP walls exact', async () => {
  const { p, n } = await setup();
  n.pet = { name: 'Shadow', form: 'Stormwing', xp: 0, level: 6,
    power: 150, branch: 'swift', evolutions: 1 };
  n.offspring = [{ name: 'Tempest', form: 'Tempest Roc', gen: 2,
    lineage: 'swift+swift', parents: ['Shadow', 'wild swift beast'],
    power: 100, xp: 50, evolutions: 0, branch2: null }];
  n.beastCrystals = 0;
  let r = await dm(p, '.petbreed evolve apex');
  assert.match(r.text, /wants 100 XP/);
  assert.match(r.text, /50 more XP/);
  assert.match(r.text, /Apex Predator|STR/);
  assert.ok(ids(r).includes('.beastcrystal hunt'), 'gather door commits');
  assert.ok(!ids(r).includes('.petbreed feed'),
    'no dead feed door at zero crystals');
  assert.doesNotMatch(r.text, /needs 100 XP to branch \(have 50\)\. Feed:/);
  // With crystals in hand the feed door itself commits.
  n.beastCrystals = 2;
  r = await dm(p, '.petbreed evolve apex');
  assert.ok(ids(r).includes('.petbreed feed'), 'feed door commits');
  assert.ok(rows(r).includes('.petbreed feed'), 'quick-menu row');
  // Branch-choice screen names exact missing.
  r = await dm(p, '.petbreed evolve');
  assert.match(r.text, /50 more XP/);
  assert.match(r.text, /apex/);
  // Feed wall at zero crystals.
  n.beastCrystals = 0;
  r = await dm(p, '.petbreed feed');
  assert.match(r.text, /wants 1, 1 more/);
  assert.ok(ids(r).includes('.beastcrystal hunt'));
  assert.doesNotMatch(r.text, /^No beast crystals to feed\. \.beastcrystal hunt/);
});

test('scenedelta22: legacy spend/contribute walls exact', async () => {
  const { p, j, n } = await setup();
  n.legacyPts = 2; n.reincarnations = 1; n.generation = 2;
  n.pastLife = { gen: 2, stage: 0, fragments: 0 };
  let r = await dm(p, '.reincarnate spend wil');
  assert.match(r.text, /wants 5 legacy points/);
  assert.match(r.text, /3 more legacy points/);
  assert.ok(ids(r).includes('.pastlife remember'), 'earn door commits');
  assert.ok(rows(r).includes('.pastlife remember'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Legacy spending costs 5 legacy points \(have 2\)/);
  assert.equal(n.legacyPts, 2, 'no legacy moved on wall');
  // Death unclaimed: claim door commits and names the gain.
  n.heir = { name: 'Ashen', at: Date.now() };
  j.deaths = 1; n.deathsAccounted = 0; n.reincarnations = 0;
  r = await dm(p, '.reincarnate spend citizen');
  assert.match(r.text, /3 more legacy points/);
  assert.ok(ids(r).includes('.reincarnate claim'), 'claim door commits');
  // Heir-faction contribution wall + honest under-floor usage.
  n.heirFaction = 'true';
  r = await dm(p, '.heirfaction contribute 5');
  assert.match(r.text, /wants 5 legacy points/);
  assert.match(r.text, /3 more legacy points/);
  assert.ok(ids(r).includes('.reincarnate claim'));
  assert.doesNotMatch(r.text, /Usage: \.heirfaction contribute <legacyPts> \(you hold 2\)/);
  r = await dm(p, '.heirfaction contribute 0');
  assert.match(r.text, /Usage: \.heirfaction contribute/);
});

test('scenedelta22: no flat pet/offspring/legacy wall remains', () => {
  const ns = readFileSync(new URL('../src/novelsystems.js', import.meta.url), 'utf8');
  for (const flat of [/needs \$\{need\} pet XP to evolve \(have/,
    /needs 100 XP to branch \(have/,
    /Legacy spending costs 5 legacy points \(have/,
    /Usage: \.heirfaction contribute <legacyPts> \(you hold/,
    /No beast crystals to feed\. \.beastcrystal hunt/,
    /No beast crystals\. \.beastcrystal hunt · convert/])
    assert.doesNotMatch(ns, flat);
});
