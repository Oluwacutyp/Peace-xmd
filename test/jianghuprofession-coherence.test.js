import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { NOVEL_COMMANDS } from '../src/novelsystems.js';

// Jianghu profession doors: profession, forge, alchemy, contracts/
// mercenary, story picks, awaken reroll, family, soulforge. Bogus
// words fell through to list/status unnamed, inherited keys
// (constructor/__proto__) bound an undefined profession, a bogus
// celestial kind silently forged a weapon, partial story numbers
// acted as pick 1, a bogus awaken word rolled, and extra words
// were ignored while choosing/working/forging/brewing/contracting/
// picking/rerolling/knighting/binding/striking.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena';
  const u = p.user('u@s.whatsapp.net', 'Peace'); u.wallet = 5000000;
  const j = ensureJ(u); j.stones = 1000; j.energy = 100; j.crystals = 100;
  j.cores = 100; j.blood = 100; j.realm = 5; j.mats.ore = 50; j.mats.herbs = 50;
  j.weapon = { name: 'Iron Sword', power: 50, tier: 1 };
  return { p, u, j }; };
const say = (p, text, mentions) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, mentions });

test('profession bogus/inherited/extra named, clean and bare kept', async () => {
  for (const c of ['.profession boguszz', '.profession constructor', '.profession __proto__']) {
    const { p, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor|__proto__)”/, c);
    assert.equal(j.profession, null, c);
  }
  const { p, u, j } = mk();
  assert.match((await say(p, '.profession merchant extra')).text, /Extra “extra”/);
  assert.equal(j.profession, null);
  assert.match((await say(p, '.profession merchant')).text, /Profession: \*merchant\*/);
  assert.match((await say(p, '.profession work extra')).text, /Extra “extra”/);
  assert.equal(u.wallet, 5000000); assert.equal(j.profXp, 0);
  assert.match((await say(p, '.profession work')).text, /Caravan/);
  assert.doesNotMatch((await say(p, '.profession')).text, /Unknown “/);
});

test('forge/alchemy bogus kind and extra named, clean and bare kept', async () => {
  for (const c of ['.forge boguszz', '.forge constructor',
    '.forge celestial boguszz', '.forge celestial constructor']) {
    const { p, u, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(j.mats.ore, 50, c); assert.equal(j.cores, 100, c);
    assert.equal(j.stones, 1000, c); assert.equal(u.wallet, 5000000, c);
    assert.equal(j.weapon.name, 'Iron Sword', c);
  }
  const { p, u, j } = mk();
  assert.match((await say(p, '.forge weapon extra')).text, /Extra “extra”/);
  assert.equal(u.wallet, 5000000); assert.equal(j.mats.ore, 50);
  assert.match((await say(p, '.forge celestial weapon extra')).text, /Extra “extra”/);
  assert.equal(j.cores, 100);
  assert.match((await say(p, '.forge weapon')).text, /forge roars/);
  assert.match((await say(p, '.forge celestial armor')).text, /CELESTIAL ARMOR FORGED/);
  assert.doesNotMatch((await say(p, '.forge')).text, /Unknown “/);
  for (const c of ['.alchemy boguszz', '.alchemy constructor']) {
    const m = mk();
    assert.match((await say(m.p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(m.j.mats.herbs, 50, c); assert.equal(m.j.pills, 0, c);
  }
  const m = mk();
  assert.match((await say(m.p, '.alchemy brew extra')).text, /Extra “extra”/);
  assert.equal(m.j.mats.herbs, 50);
  assert.match((await say(m.p, '.alchemy brew')).text, /Pill|furnace/);
  assert.doesNotMatch((await say(m.p, '.alchemy')).text, /Unknown “/);
});

test('mercenary bogus/extra named, clean and bare kept', async () => {
  for (const c of ['.mercenary boguszz', '.mercenary constructor']) {
    const { p, u, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(u.wallet, 5000000, c); assert.equal(j.energy, 100, c);
  }
  const { p, u, j } = mk();
  assert.match((await say(p, '.mercenary escort extra')).text, /Extra “extra”/);
  assert.equal(u.wallet, 5000000); assert.equal(j.energy, 100);
  assert.match((await say(p, '.mercenary escort')).text, /Contract (complete|failed)/);
  assert.doesNotMatch((await say(p, '.mercenary')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.contracts')).text, /Unknown “/);
});

test('story bogus/partial/extra named, clean and bare kept', async () => {
  for (const c of ['.story boguszz', '.story constructor', '.story 1abc',
    '.story 1.9', '.story 01', '.story +1']) {
    const { p, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “/, c);
    assert.equal(j.story, 'prologue', c); assert.deepEqual(j.flags, {}, c);
  }
  const { p, j } = mk();
  assert.match((await say(p, '.story 1 extra')).text, /Extra “extra”/);
  assert.equal(j.story, 'prologue');
  assert.match((await say(p, '.story restart extra')).text, /Extra “extra”/);
  assert.doesNotMatch((await say(p, '.story')).text, /Unknown “/);
  assert.match((await say(p, '.story 2')).text, /Next:/);
  assert.equal(j.story, 'granary');
  assert.match((await say(p, '.story restart')).text, /Story restarted/);
  assert.equal(j.story, 'prologue');
});

test('awaken bogus/extra named, clean and bare kept', async () => {
  for (const c of ['.awaken boguszz', '.awaken constructor']) {
    const { p, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(j.talent, null, c); assert.equal(j.stones, 1000, c);
  }
  const { p, j } = mk();
  j.talent = { name: 'Common Root', mult: 1 };
  assert.match((await say(p, '.awaken reroll extra')).text, /Extra “extra”/);
  assert.equal(j.stones, 1000); assert.equal(j.talent.name, 'Common Root');
  assert.match((await say(p, '.awaken')).text, /Awakened talent/);
  assert.match((await say(p, '.awaken reroll')).text, /AWAKENING/);
  assert.equal(j.stones, 950);
});

test('family/soulforge bogus/extra named, clean kept, registry intact', async () => {
  for (const c of ['.family boguszz', '.family constructor',
    '.soulforge boguszz', '.soulforge constructor']) {
    const { p, u, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(j.family, null, c); assert.equal(j.soulbound, null, c);
    assert.equal(u.wallet, 5000000, c);
  }
  const { p, u, j } = mk();
  assert.match((await say(p, '.family knight extra', ['v@s.whatsapp.net'])).text, /Extra “extra”/);
  assert.equal(j.rep, 0);
  assert.match((await say(p, '.family join Azure House')).text, /Joined \*Azure House\*/);
  assert.match((await say(p, '.family knight', ['v@s.whatsapp.net'])).text, /knight of Peace/);
  assert.match((await say(p, '.soulforge bind extra')).text, /Extra “extra”/);
  assert.equal(j.cores, 100); assert.equal(j.soulbound, null);
  assert.match((await say(p, '.soulforge bind')).text, /soul-bound/);
  assert.match((await say(p, '.soulforge strike extra')).text, /Extra “extra”/);
  assert.match((await say(p, '.soulforge strike')).text, /SOUL STRIKE/);
  assert.doesNotMatch((await say(p, '.family')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.soulforge')).text, /Unknown “/);
  assert.equal(Object.keys(NOVEL_COMMANDS).length, 3049);
});
