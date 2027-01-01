import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, NOVEL_COMMANDS } from '../src/novelsystems.js';

// Hand-written novel commands (213 of 3,049): bogus sub-doors used to
// fall through to status, extra words on action doors acted, and
// no-arg/numeric doors acted on junk (.enlighten bogus spent energy,
// .absorbcore bogus absorbed every core, .fakerating 10junk set 10).
// Per-command whitelist in cmd(): bare stays status/action, known subs
// with exact arity (99 = free text), bogus/extra named, nothing done.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = (p, text, from = 'u@s.whatsapp.net', name = 'Peace') =>
  p.handle({ from, name, chat: 'g@g.us', text, isGroup: true });
const rich = p => { const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.stones = 100000; j.cores = 100; j.energy = 1000;
  const n = ensureNovel(u); n.discipleRank = 'Inner Disciple';
  n.hunger = 50; n.meat = 5; return { u, j, n }; };
const snap = (u, j, n) => JSON.stringify([j.stones, j.cores, j.energy,
  n.hunger, n.meat, n.fame, n.fakeRating, u.wallet]);

test('bogus sub-doors named, nothing done (hand-written families)', async () => {
  const p = mk(); const { u, j, n } = rich(p);
  for (const t of ['.disciple bogus', '.yieldbid bogus', '.hunger bogus',
    '.moon bogus', '.soulhunt bogus', '.bloodbank bogus', '.recipe bogus',
    '.raidrole bogus', '.sectexam bogus', '.missionhall bogus',
    '.elderlaw bogus', '.traitsteal bogus', '.claimbid bogus',
    '.buybackcompound bogus', '.petfusion bogus', '.guildraid bogus']) {
    const before = snap(u, j, n);
    assert.match((await say(p, t)).text, /Unknown “bogus”/, t);
    assert.equal(snap(u, j, n), before, t);
  }
});

test('extra words on action doors refused; clean doors act', async () => {
  const p = mk(); const { u, j, n } = rich(p);
  for (const t of ['.disciple stipend extra', '.hunger eat extra',
    '.soulhunt wolf extra', '.bloodbank noble extra',
    '.moon howl extra', '.sectshop buy herbs extra']) {
    const before = snap(u, j, n);
    assert.match((await say(p, t)).text, /Extra “extra”/, t);
    assert.equal(snap(u, j, n), before, t);
  }
  assert.match((await say(p, '.hunger eat')).text, /Feast/);
  assert.match((await say(p, '.disciple stipend')).text, /Monthly stipend/);
  assert.ok(j.stones > 100000);
});

test('no-arg and numeric doors refuse junk, clean forms act', async () => {
  const p = mk(); const { u, j, n } = rich(p);
  for (const t of ['.enlighten bogus', '.ladders bogus', '.statcap bogus',
    '.absorbcore bogus', '.absorbcore 0 5 extra', '.absorbcore 1junk',
    '.fakerating 10junk', '.fakerating 50 extra', '.huntlaw bogus',
    '.huntlaw hunt 0 extra', '.huntlaw hunt junk']) {
    const before = snap(u, j, n);
    assert.match((await say(p, t)).text, /Unknown|Usage/, t);
    assert.equal(snap(u, j, n), before, t);
  }
  assert.match((await say(p, '.fakerating 50')).text, /now reads 50/);
  assert.match((await say(p, '.fakerating off')).text, /Mask off/);
  assert.match((await say(p, '.absorbcore 0 5')).text, /Absorbed 5/);
  assert.equal(j.cores, 95);
  assert.match((await say(p, '.huntlaw 0')).text, /EXP yield/);
  assert.match((await say(p, '.enlighten')).text, /tablet hums/);
});

test('free-text and value doors stay open', async () => {
  const p = mk(); const { j, n } = rich(p);
  assert.match((await say(p, '.packrules set No hunting pack kin')).text,
    /Pack rule 1\/5 carved/);
  assert.match((await say(p, '.missionhall post 5000 Guard the caravan please')).text,
    /MISSION|posted|escrow/i);
  assert.match((await say(p, '.curse accept Ashen Retainer the Tall')).text,
    /kneels/);
  assert.match((await say(p, '.soulhunt wolf')).text, /Spirit Wolf slain/);
  assert.match((await say(p, '.recipe fangblade')).text, /crafted|needs/);
  assert.match((await say(p, '.manual library')).text, /SECT LIBRARY/);
  assert.ok(n.packRules.length === 1 && j.energy < 1000);
});

test('mention-first and advertised status doors preserved', async () => {
  const p = mk(); rich(p);
  p.user('v@s.whatsapp.net', 'Rival');
  assert.match((await say(p, '.elderlaw @v@s.whatsapp.net')).text,
    /NON-INTERVENTION|within the law/);
  assert.match((await say(p, '.relicprovenance provenance')).text,
    /PROVENANCE|provenance/i);
  assert.match((await say(p, '.yieldbid precedent cite')).text,
    /precedent|PRECEDENT/i);
});

test('branchevolve bogus branch named once a system is chosen', async () => {
  const p = mk(); const { j } = rich(p);
  j.system = 'vampire';
  const r = await say(p, '.branchevolve bogus');
  assert.match(r.text, /Unknown “bogus”|Choose a system/);
  const bare = await say(p, '.branchevolve');
  assert.doesNotMatch(bare.text, /Unknown/);
});

test('bare doors still status; registry intact', async () => {
  const p = mk(); rich(p);
  assert.match((await say(p, '.disciple')).text, /DISCIPLE/);
  assert.match((await say(p, '.yieldbid')).text, /YIELD-ROYALTY/);
  assert.match((await say(p, '.hunger')).text, /HUNGER/);
  assert.equal(NOVEL_COMMANDS.length, 3049);
});
