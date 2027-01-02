// Scene-delta-door novelsystems stones long tail: branchevolve
// cores+crystals, patent register/license, regalia forge, breeding
// lot, heir-duel stake, syndicate share, hall build + capstone —
// each names exact missing, why, and a working earn door that
// commits, never a flat "costs N stones (you hold X)." print.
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
  return { p, a, j, n: ensureNovel(a) }; };

test('scenedelta18: branchevolve names both missing + doors', async () => {
  const { p, j, n } = setup();
  j.system = 'vampire'; j.evolution = 0; j.cores = 7; j.crystals = 0;
  j.stones = 40; n.soul.essence = 30; n.soul.orbs = 0;
  let r = await dm(p, '.branchevolve shadow');
  assert.match(r.text, /20 cores/); assert.match(r.text, /13 more cores/);
  assert.match(r.text, /1 more crystals?/);
  assert.match(r.text, /30\/100/, 'soul essence progress named');
  assert.ok(ids(r).includes('.explore'), 'core hunt door commits');
  assert.ok(ids(r).includes('.soulhunt wolf'), 'crystal progress door commits');
  assert.ok(rows(r).includes('.explore'), 'quick-menu row');
  assert.doesNotMatch(r.text, /costs 20 cores \+ 1 crystals \(have/);
  // Orb in hand: crack door lands the crystal at once.
  n.soul.orbs = 1; j.cores = 25;
  r = await dm(p, '.branchevolve shadow');
  assert.match(r.text, /1 more crystals?/);
  assert.ok(ids(r).includes('.soulhunt orb'), 'orb crack door commits');
});

test('scenedelta18: patent/license/forge stone walls exact', async () => {
  const { p, j, n } = setup();
  n.poisonCrafted = 3; j.stones = 40;
  let r = await dm(p, '.poisonpatent patent Jade Formula');
  assert.match(r.text, /wants 100/); assert.match(r.text, /60 more/);
  assert.ok(ids(r).includes('.sect errand'), 'errand earn door commits');
  assert.ok(rows(r).includes('.sect errand'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Registering a patent costs 100 stones \(you hold/);
  // Bea registers, Ada licenses short.
  const b = p.user(B, 'Bea'); b.created = Date.now() - 72 * H;
  const bj = ensureJ(b), bn = ensureNovel(b);
  bj.energy = 100; bj.stones = 200; bn.poisonCrafted = 3;
  await dm(p, '.poisonpatent patent Jade Formula', B, 'Bea');
  j.stones = 10;
  r = await dm(p, '.poisonpatent license Jade Formula');
  assert.match(r.text, /wants 50/); assert.match(r.text, /40 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /Licensing .* costs 50 stones \(you hold/);
  n.crownedHeir = true; n.immortalSect.rank = 4; j.stones = 50;
  r = await dm(p, '.sectregalia forge crown');
  assert.match(r.text, /wants 200/); assert.match(r.text, /150 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /Forging the .* costs 200 stones \(you hold/);
});

test('scenedelta18: lot/stake/share stone walls exact', async () => {
  const { p, j, n } = setup();
  j.stones = 100;
  await dm(p, '.petfusion market'); // warm world defaults
  const w = p.db.novelWorld;
  w.petLots.push({ id: 7, seller: B, sellerName: 'Bea', price: 300,
    offspring: { name: 'Cub', form: 'Spirit Cub', gen: 3, power: 90 }, at: Date.now() });
  let r = await dm(p, '.petfusion market buy 7');
  assert.match(r.text, /wants 300/); assert.match(r.text, /200 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /Lot #7 costs 300 stones \(you hold/);
  w.studSyndicates.push({ id: 8, owner: B, ownerName: 'Bea', price: 500,
    members: { [B]: 'Bea' }, hires: 0,
    stud: { name: 'Old One', form: 'Origin', gen: 6, pedigree: 10 }, at: Date.now() });
  r = await dm(p, '.petsource syndicate join 8');
  assert.match(r.text, /wants 200/); assert.match(r.text, /100 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /A syndicate share costs 200 stones \(you hold/);
  // Heir-duel stake: both native-sect, Ada short.
  const b = p.user(B, 'Bea'); b.created = Date.now() - 72 * H;
  ensureJ(b).energy = 100;
  n.immortalSect.id = 'jadecourt';
  ensureNovel(b).immortalSect.id = 'jadecourt';
  r = await dm(p, '.heirduel challenge @b 250', A, 'Ada', [B]);
  assert.match(r.text, /wants 250/); assert.match(r.text, /150 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /Stake is 250 stones \(you hold/);
});

test('scenedelta18: hall build/capstone walls + no flat tail remains', async () => {
  const { p, j, n } = setup();
  n.hunterGuild = true; j.stones = 100;
  await dm(p, '.hallpool'); // warm world defaults
  const hall = p.db.novelWorld.hunterHall;
  hall.fund = 5000; hall.level = 5; hall.upgrades = { infirmary: 2 };
  let r = await dm(p, '.hallpool upgrade trainingyard');
  assert.match(r.text, /wants 1500/); assert.match(r.text, /1400 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.ok(rows(r).includes('.sect errand'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Building the .* costs 1500 stones \(you hold/);
  r = await dm(p, '.hallcapstone capstone infirmary');
  assert.match(r.text, /wants 2500/); assert.match(r.text, /2400 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /capstone costs 2500 stones \(you hold/);
  const ns = readFileSync(new URL('../src/novelsystems.js', import.meta.url), 'utf8');
  for (const flat of [/costs \$\{cores\} cores \+ \$\{crystals\} crystals \(have/,
    /Registering a patent costs 100 stones \(you hold/,
    /Licensing \$\{patent\.name\} costs 50 stones \(you hold/,
    /Forging the \$\{piece\[1\]\} costs \$\{piece\[2\]\} stones \(you hold/,
    /Lot #\$\{lot\.id\} costs \$\{lot\.price\} stones \(you hold/,
    /Stud lot #\$\{lot\.id\} costs \$\{lot\.price\} stones \(you hold/,
    /Memory lot #\$\{lot\.id\} costs \$\{lot\.price\} stones \(you hold/,
    /Stake is \$\{stake\} stones \(you hold/,
    /Matching the stake needs \$\{duel\.stake\} stones \(you hold/,
    /Matching the stake needs \$\{race\.stake\} stones \(you hold/,
    /A syndicate share costs 200 stones \(you hold/,
    /A syndicate share costs \$\{GEN10_SYNDICATE_SHARE\} stones \(you hold/,
    /Share #\$\{listing\.id\} \(syndicate #\$\{lot\.id\}, \$\{lot\.stud\.name\}\) costs \$\{listing\.price\} stones \(you hold/,
    /Building the \$\{label\} costs \$\{cost\} stones \(you hold/,
    /The \$\{label\} capstone costs \$\{price\} stones \(you hold/])
    assert.doesNotMatch(ns, flat);
});
