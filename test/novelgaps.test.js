import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
import { markSlotsFree, resistanceOf, tourneyContrib } from '../src/novelgaps.js';
import { ALL_COMMANDS } from '../src/registry.js';

const mk = (rng = () => 0.1) => { const p = new Peace({ rng, owner: 'owner@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = async (p, text, extra = {}) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });
const rich = p => { const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.energy = 10015; j.stones = 50000; ensureNovel(u); return { u, j }; };

test('registry 3666, gap commands present, no collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['pointstore','secttourney','technique9','forcedbond','scenttrack',
    'poolalloc','manasteel','resist20','soulpurity','apocalypsestage','loyalfollower',
    'blueprintpact','evoltier']) assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
  assert.ok(all.length >= 6733, 'names shrank below 6733');
});

test('helpers: mark slots, resistance 20%, tourney contrib', () => {
  assert.equal(markSlotsFree({ marks: [1, 2] }), 3);
  assert.equal(resistanceOf(150), 30);
  assert.equal(tourneyContrib(12), 12);
  assert.equal(tourneyContrib(13), 23);
});

test('point store hidden stock sells out', async () => {
  const p = mk(); rich(p);
  assert.match((await say(p, '.pointstore')).text, /POINT STORE/);
  for (let i = 0; i < 14; i++) await say(p, '.pointstore buy spiritblade');
  assert.match((await say(p, '.pointstore buy spiritblade')).text, /SOLD OUT/);
});

test('tourney lethal forfeits, fight wins contribution', async () => {
  const p = mk(() => 0.01); const { j } = rich(p);
  const before = j.contribution;
  assert.match((await say(p, '.secttourney fight')).text, /WIN 1\/13/);
  assert.equal(j.contribution, before + 1);
  assert.match((await say(p, '.secttourney fight lethal')).text, /FORFEIT/);
});

test('forced bond 5 slots + scent track', async () => {
  const p = mk(); rich(p);
  for (let i = 0; i < 5; i++)
    assert.match((await say(p, `.forcedbond target${i}`)).text, /FORCED BOND/);
  assert.match((await say(p, '.forcedbond target9')).text, /5 mark slots/);
  assert.match((await say(p, '.scenttrack')).text, /scent trail/);
});

test('pool alloc bounds, manasteel cap, technique, purity, pact', async () => {
  const p = mk(); rich(p);
  assert.match((await say(p, '.poolalloc 999 999')).text, /exceeds pool/);
  assert.match((await say(p, '.poolalloc 100 20')).text, /Allocated/);
  assert.match((await say(p, '.manasteel')).text, /MANA STEEL/);
  assert.match((await say(p, '.technique9 train')).text, /progress|TECHNIQUE LEVEL/);
  assert.match((await say(p, '.soulpurity refine')).text, /Soul purity/);
  assert.match((await say(p, '.blueprintpact sign')).text, /PACT SIGNED/);
  assert.match((await say(p, '.loyalfollower bind Ant Queen')).text, /Loyal Follower/);
  assert.match((await say(p, '.evoltier hunt')).text, /Tier points|EVOLUTION/);
  assert.match((await say(p, '.apocalypsestage')).text, /WORLD EVOLUTION/);
  assert.match((await say(p, '.resist20')).text, /RESISTANCE/);
});
