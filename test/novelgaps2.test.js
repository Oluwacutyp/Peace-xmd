import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
import { CONTRIB_PRICE, buybackValue, imbalanceOf, gluttonStageName } from '../src/novelgaps2.js';
import { ALL_COMMANDS } from '../src/registry.js';

const mk = (rng = () => 0.1) => { const p = new Peace({ rng, owner: 'owner@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = async (p, text, extra = {}) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });
const rich = p => { const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.energy = 10015; j.stones = 50000; j.cores = 50; ensureNovel(u); return { u, j }; };

test('registry 3699, novelgaps2 commands present, no collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['doppelganger','energyshare','nestcrystal','celestialmark','gluttonraise',
    'alphavow','sectbuyback','contributionexchange','manaki','crystaloverfill'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
  assert.ok(all.length >= 6733, 'names shrank below 6733');
});

test('helpers: contrib price, buyback, imbalance, glutton stage', () => {
  assert.equal(CONTRIB_PRICE, 1000);
  assert.equal(buybackValue(10, 2), 9000);
  assert.equal(imbalanceOf({ sharedOut: 30, sharedIn: 5 }), 25);
  assert.equal(gluttonStageName(0), 'Dormant');
  assert.equal(gluttonStageName(9), 'Apex Glutton');
});

test('doppelganger swap counter wins, blood attracts copies', async () => {
  const p = mk(() => 0.5); const { j } = rich(p);
  assert.match((await say(p, '.doppelganger')).text, /DOPPELGANGER SWAMP/);
  const before = j.cores;
  assert.match((await say(p, '.doppelganger fight swap')).text, /COPY DOWN/);
  assert.equal(j.cores, before + 2);
  assert.match((await say(p, '.doppelganger fight blood')).text, /copy wins/);
});

test('energyshare permanent, imbalance, evolution price', async () => {
  const p = mk(); rich(p);
  // Recipient must have played (energyshare mechanics): energy
  // given to nobody no longer deducts or evolves a ghost.
  const bea = p.user('bea@s.whatsapp.net', 'Bea'); ensureNovel(bea);
  assert.match((await say(p, '.energyshare')).text, /ENERGY SHARE/);
  assert.match((await say(p, '.energyshare @Bea 30')).text, /evolve/);
  assert.equal(ensureNovel(bea).deep.sharedIn, 30);
  assert.match((await say(p, '.energyshare @Bea 99')).text, /1-50/);
});

test('nest crystal sync/absorb/revive + celestial mark spend', async () => {
  const p = mk(() => 0.9); rich(p);
  assert.match((await say(p, '.nestcrystal absorb')).text, /below 50%/);
  for (let i = 0; i < 4; i++) await say(p, '.nestcrystal sync');
  assert.match((await say(p, '.nestcrystal absorb')).text, /ABSORBED/);
  assert.match((await say(p, '.nestcrystal revive')).text, /revive/);
  assert.match((await say(p, '.celestialmark spend')).text, /costs 20/);
});

test('glutton feast stages + medallion cure, alpha vow', async () => {
  const p = mk(); rich(p);
  for (let i = 0; i < 4; i++) await say(p, '.gluttonraise feast');
  assert.match((await say(p, '.gluttonraise')).text, /Hungry/);
  assert.match((await say(p, '.gluttonraise cure')).text, /Human again/);
  assert.match((await say(p, '.alphavow swear')).text, /VOW SWORN/);
  assert.match((await say(p, '.alphavow break')).text, /VOW BROKEN/);
});

test('sect buyback points -> contribution exchange', async () => {
  const p = mk(); const { j } = rich(p);
  j.mats = { ore: 10, herbs: 0 }; j.cores = 2; j.sect = 'testsect';
  assert.match((await say(p, '.sectbuyback sell')).text, /9,000 points/);
  const before = j.contribution;
  assert.match((await say(p, '.contributionexchange buy 5')).text, /Bought \*5 contribution\*/);
  assert.equal(j.contribution, before + 5);
  assert.match((await say(p, '.contributionexchange audience')).text, /100,000/);
});

test('manaki paths exclusive, crystal overfill', async () => {
  const p = mk(() => 0.1); rich(p);
  assert.match((await say(p, '.manaki train')).text, /Choose a path/);
  assert.match((await say(p, '.manaki path mana')).text, /MANA PATH/);
  assert.match((await say(p, '.manaki train')).text, /Mana 55/);
  assert.match((await say(p, '.crystaloverfill channel')).text, /CRYSTAL BROKE/);
  const p2 = mk(() => 0.9); rich(p2);
  await say(p2, '.manaki path ki');
  assert.match((await say(p2, '.crystaloverfill channel')).text, /Ki path/);
});
