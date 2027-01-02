// Scene-delta-door novelsystems bonds/escrows/entries/auctions/
// fusion-crystal flat walls: exact missing, why (escrow/bond held
// while it stands), working earn/gather door that commits, never
// a flat "escrows N stones (you hold X)." database print.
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
  const b = p.user(B, 'Bea'); b.created = Date.now() - 72 * H;
  ensureJ(b).energy = 100;
  return { p, a, j, n: ensureNovel(a) }; };

test('scenedelta19: bounty/tribute escrow walls exact', async () => {
  const { p, j, n } = setup();
  j.stones = 100;
  let r = await dm(p, '.vendettaboard post @b 250', A, 'Ada', [B]);
  assert.match(r.text, /wants 250/); assert.match(r.text, /150 more/);
  assert.match(r.text, /escrow/i, 'why named: stones held while it stands');
  assert.ok(ids(r).includes('.sect errand'), 'errand earn door commits');
  assert.ok(rows(r).includes('.sect errand'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Bounty escrows 250 stones \(you hold/);
  // Tribute truce escrow.
  n.higher.faction = 'courtremnant';
  r = await dm(p, '.factionpact truce dragonpalace 250');
  if (!/wants 250/.test(r.text)) { // faction id differs; surface it
    assert.fail('tribute wall not reached: ' + r.text.slice(0, 200)); }
  assert.match(r.text, /150 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /Tribute escrows 250 stones \(you hold/);
});

test('scenedelta19: tourney entry + infringement bond exact', async () => {
  const { p, j, n } = setup();
  n.immortalSect.id = 'jadecourt'; j.stones = 100;
  let r = await dm(p, '.heirtourney open 250');
  assert.match(r.text, /wants 250/); assert.match(r.text, /150 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /Entry escrows 250 stones \(you hold/);
  j.stones = 20; n.poisonCrafted = 3; j.stones = 200;
  await dm(p, '.poisonpatent patent Jade Formula');
  j.stones = 20;
  r = await dm(p, '.patentsuit sue @b Jade Formula', A, 'Ada', [B]);
  assert.match(r.text, /wants 50/); assert.match(r.text, /30 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /bonds 50 stones \(you hold/);
});

test('scenedelta19: apex fusion crystal wall exact + gather doors', async () => {
  const { p, j, n } = setup();
  n.offspring = [
    { name: 'One', form: 'Apex Cub', gen: 2, branch2: 'apex', power: 90, xp: 0 },
    { name: 'Two', form: 'Guardian Cub', gen: 2, branch2: 'guardian', power: 90, xp: 0 }];
  n.beastCrystals = 3; j.cores = 30;
  const r = await dm(p, '.petfusion fuse Apex');
  assert.match(r.text, /wants 8/); assert.match(r.text, /5 more/);
  assert.ok(ids(r).includes('.beastcrystal hunt'), 'crystal hunt door commits');
  assert.ok(rows(r).includes('.beastcrystal hunt'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Apex fusion burns 8 beast crystals \(have/);
});

test('scenedelta19: no flat bond/escrow/entry/fusion wall remains', () => {
  const ns = readFileSync(new URL('../src/novelsystems.js', import.meta.url), 'utf8');
  for (const flat of [/escrows \$\{[^}]+\} stones[^\n]*\(you hold \$\{j\.stones\}\)/,
    /bonds \$\{[^}]+\} stones[^\n]*\(you hold \$\{j\.stones\}\)/,
    /bonds 50 stones \(you hold/,
    /You hold \$\{j\.stones\} stones[^\n]*escrows while you lead/,
    /escrows until close/,
    /Dowry escrow holds \$\{amount\} stones \(you hold/,
    /burns [^`\n]*beast crystals \(have \$\{n\.beastCrystals\}\)/])
    assert.doesNotMatch(ns, flat);
});
