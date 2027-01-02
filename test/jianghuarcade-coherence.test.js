import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { NOVEL_COMMANDS } from '../src/novelsystems.js';

// Jianghu arcade doors: pass/arcade/mines/wheel/blackjack/vrmmo/
// auction/cores/cook/aura/servant/refine/hiddenquest/transform/
// evolve/trial/cells/quest/shift/scene/worktable. Already-guarded
// doors (pass/arcade/auction/cores/cook/aura/hiddenquest/transform/
// evolve/quest/shift/worktable) keep their guards; the gaps were
// unnamed bet words, partial mines tiles acting as tile 1, vrmmo/
// servant/cells bogus+extra acting, refine bogus/armour silently
// refining the weapon, trial bogus starting a trial, scene
// constructor throwing internal, auction bid misnaming the amount.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena';
  const u = p.user('u@s.whatsapp.net', 'Peace'); u.wallet = 5000000;
  const j = ensureJ(u); j.stones = 1000; j.energy = 500; j.crystals = 100;
  j.cores = 100; j.blood = 100; j.realm = 5; j.mats.herbs = 50;
  j.weapon = { name: 'Iron Sword', power: 50, tier: 1 };
  j.armor = { name: 'Iron Mail', power: 40, tier: 1 };
  j.system = 'vampire'; j.sysLevel = 10; j.cells = 3; j.job = 'smith';
  return { p, u, j }; };
const say = (p, text) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true });

test('mines/wheel/blackjack bet words and partial tiles named, clean kept', async () => {
  for (const c of ['.mines boguszz', '.mines constructor', '.mines 10000abc',
    '.wheel boguszz', '.wheel 10000abc', '.blackjack boguszz']) {
    const { p, u } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor|10000abc)”/, c);
    assert.equal(u.wallet, 5000000, c);
  }
  for (const c of ['.mines pick 1abc', '.mines pick 1.9', '.mines pick 01',
    '.mines pick +1', '.mines pick constructor']) {
    const { p, u } = mk();
    assert.match((await say(p, '.mines 10000 1')).text, /Mines started/);
    assert.match((await say(p, c)).text, /Unknown “/, c);
    assert.equal(u.wallet, 4990000, c);
    assert.match((await say(p, '.mines cashout')).text, /Cashed out/, c);
  }
  const { p, u } = mk();
  assert.match((await say(p, '.wheel 10000')).text, /Wheel spins/);
  assert.doesNotMatch((await say(p, '.arcade')).text, /Unknown “/);
  assert.match((await say(p, '.arcade boguszz')).text, /Extra “boguszz”/);
});

test('vrmmo/servant bogus and extra named, clean and bare kept', async () => {
  for (const c of ['.vrmmo boguszz', '.vrmmo constructor',
    '.servant boguszz', '.servant constructor']) {
    const { p, u, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(j.world, 'real', c); assert.equal(u.wallet, 5000000, c);
    assert.equal(j.servants.length, 0, c);
  }
  const { p, u, j } = mk();
  assert.match((await say(p, '.vrmmo login extra')).text, /Extra “extra”/);
  assert.equal(j.world, 'real');
  assert.match((await say(p, '.vrmmo login')).text, /LOGIN/);
  assert.equal(j.world, 'vr');
  assert.match((await say(p, '.vrmmo logout extra')).text, /Extra “extra”/);
  assert.equal(j.world, 'vr');
  assert.match((await say(p, '.vrmmo logout')).text, /Logout/);
  assert.doesNotMatch((await say(p, '.vrmmo')).text, /Unknown “/);
  assert.match((await say(p, '.servant hire extra')).text, /Extra “extra”/);
  assert.equal(u.wallet, 5000000); assert.equal(j.servants.length, 0);
  assert.match((await say(p, '.servant hire')).text, /servant contract/);
  assert.match((await say(p, '.servant train extra')).text, /Extra “extra”/);
  assert.equal(j.stones, 1000);
  assert.match((await say(p, '.servant train')).text, /Servants trained/);
  assert.doesNotMatch((await say(p, '.servant')).text, /Unknown “/);
});

test('auction bid id named, refine bogus/armour/extra named, clean kept', async () => {
  for (const c of ['.auction bid boguszz 1000000', '.auction bid constructor 1000000']) {
    const { p, u } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(u.wallet, 5000000, c);
  }
  const { p, u } = mk();
  assert.match((await say(p, '.auction bid manual boguszz')).text, /not an amount/);
  assert.equal(u.wallet, 5000000);
  assert.doesNotMatch((await say(p, '.auction')).text, /Unknown “/);
  for (const c of ['.refine boguszz', '.refine constructor']) {
    const m = mk();
    assert.match((await say(m.p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(m.j.cores, 100, c); assert.equal(m.j.weapon.power, 50, c);
  }
  const m = mk();
  assert.match((await say(m.p, '.refine weapon extra')).text, /(Unknown|Extra) “(weapon )?extra”/);
  assert.equal(m.j.cores, 100);
  assert.match((await say(m.p, '.refine armour')).text, /Iron Mail \+1/);
  assert.equal(m.j.weapon.power, 50);
  assert.match((await say(m.p, '.refine')).text, /Iron Sword \+1/);
});

test('trial bogus/extra named nothing started or claimed, clean kept', async () => {
  for (const c of ['.trial boguszz', '.trial constructor']) {
    const { p, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(j.trial, null, c);
  }
  const { p, j } = mk();
  assert.match((await say(p, '.trial start extra')).text, /(Unknown|Extra) “(start )?extra”/);
  assert.equal(j.trial, null);
  assert.match((await say(p, '.trial claim')).text, /not done/);
  assert.equal(j.trial, null);
  j.stage = 9; // major gate: quest applies
  assert.match((await say(p, '.trial start')).text, /MAJOR PROMOTION QUEST/);
  assert.ok(j.trial);
  j.quests[j.trial.kind] = (j.quests[j.trial.kind] || 0) + j.trial.need;
  assert.match((await say(p, '.trial claim extra')).text, /(Unknown|Extra) “(claim )?extra”/);
  assert.ok(j.trial);
  assert.match((await say(p, '.trial claim')).text, /Trial complete/);
  assert.equal(j.trial, null);
  assert.match((await say(p, '.trial')).text, /Promotion already earned/);
  j.promotion = null; j.stage = 1;
  assert.match((await say(p, '.trial')).text, /No promotion quest needed/);
});

test('cells/scene bogus, inherited and extra named, clean and bare kept', async () => {
  for (const c of ['.cells boguszz', '.cells constructor',
    '.scene boguszz', '.scene constructor', '.scene __proto__']) {
    const { p, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor|__proto__)”/, c);
    assert.equal(j.cells, 3, c);
  }
  const { p, j } = mk();
  assert.match((await say(p, '.cells absorb extra')).text, /Extra “extra”/);
  assert.equal(j.cells, 3);
  assert.match((await say(p, '.cells absorb')).text, /Mutant cell absorbed/);
  assert.equal(j.cells, 2);
  assert.doesNotMatch((await say(p, '.cells')).text, /Unknown “/);
  assert.match((await say(p, '.scene forge extra')).text, /Extra “extra”/);
  assert.match((await say(p, '.scene forge')).text, /Thunder Forge/);
  assert.doesNotMatch((await say(p, '.scene')).text, /Unknown “/);
});

test('already-guarded doors kept, shift inherited job honest, registry intact', async () => {
  const { p, u, j } = mk();
  for (const c of ['.pass boguszz', '.cook boguszz', '.aura boguszz',
    '.hiddenquest boguszz', '.transform boguszz', '.evolve boguszz',
    '.quest boguszz', '.shift boguszz', '.worktable boguszz', '.cores boguszz']) {
    assert.match((await say(p, c)).text, /(Unknown|Extra) “boguszz”/, c);
  }
  assert.equal(u.wallet, 5000000); assert.equal(j.shifts, 0);
  assert.match((await say(p, '.shift')).text, /Shift done/);
  j.job = 'constructor';
  assert.match((await say(p, '.shift')).text, /No job yet/);
  assert.doesNotMatch((await say(p, '.worktable')).text, /Unknown “/);
  assert.equal(Object.keys(NOVEL_COMMANDS).length, 3049);
});
