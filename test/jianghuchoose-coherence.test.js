import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { NOVEL_COMMANDS } from '../src/novelsystems.js';

// Jianghu choose doors: sect join/leave/errand, skills learn/train,
// travel, system choose/promote, path choose/direct, systemshop,
// crystalshop, shadow, form. Bogus words fell through to list/status
// unnamed or usage-refused unnamed, extra words were ignored while
// joining/leaving/spending, and inherited keys (constructor/
// __proto__) passed truthiness checks: joining an undefined sect,
// burning the wallet/shadow points into NaN, travelling to Object,
// binding an undefined system/path, and throwing in shops/form.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena';
  const u = p.user('u@s.whatsapp.net', 'Peace'); u.wallet = 1000000;
  const j = ensureJ(u); j.stones = 1000; j.energy = 100; j.crystals = 100;
  j.shadowPts = 5; j.blood = 100; j.realm = 5;
  return { p, u, j }; };
const say = (p, text) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true });

test('sect/skills bogus and inherited named, nothing done', async () => {
  for (const c of ['.sect boguszz', '.sect join boguszz',
    '.sect join constructor', '.sect join __proto__']) {
    const { p, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor|__proto__)”/, c);
    assert.equal(j.sect, null, c);
  }
  for (const c of ['.skills boguszz', '.skills learn boguszz',
    '.skills learn constructor', '.skills train constructor']) {
    const { p, u, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(u.wallet, 1000000, c);
    assert.equal(Object.hasOwn(j.skills, 'constructor'), false, c);
  }
});

test('sect/skills extra named, clean and bare doors kept', async () => {
  const { p, u, j } = mk();
  assert.match((await say(p, '.sect join azure extra')).text, /Extra “extra”/);
  assert.equal(j.sect, null);
  assert.match((await say(p, '.sect join azure')).text, /Azure Sword Sect/);
  assert.equal(j.sect, 'azure');
  j.contribution = 50;
  assert.match((await say(p, '.sect leave extra')).text, /Extra “extra”/);
  assert.equal(j.sect, 'azure'); assert.equal(j.contribution, 50);
  assert.match((await say(p, '.sect errand extra')).text, /Extra “extra”/);
  assert.match((await say(p, '.skills learn voidstep extra')).text, /Extra “extra”/);
  assert.equal(u.wallet, 1000000);
  assert.match((await say(p, '.skills learn voidstep')).text, /Void Step/);
  assert.doesNotMatch((await say(p, '.sect')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.sect join')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.skills')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.skills learn')).text, /Unknown “/);
});

test('travel inherited named, clean and bare doors kept', async () => {
  for (const c of ['.travel constructor', '.travel __proto__', '.travel boguszz']) {
    const { p, j } = mk(); const region = j.region, energy = j.energy;
    assert.match((await say(p, c)).text, /Unknown region “(constructor|__proto__|boguszz)”/, c);
    assert.equal(j.region, region, c); assert.equal(j.energy, energy, c);
  }
  const { p, j } = mk();
  assert.match((await say(p, '.travel bamboo')).text, /Windstride/);
  assert.equal(j.region, 'bamboo');
  assert.doesNotMatch((await say(p, '.travel')).text, /Unknown region/);
});

test('system/path bogus and inherited named, nothing bound', async () => {
  for (const c of ['.system boguszz', '.system choose boguszz',
    '.system choose constructor']) {
    const { p, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(j.system, null, c);
  }
  for (const c of ['.path boguszz', '.path choose boguszz',
    '.path choose constructor', '.path constructor']) {
    const { p, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(j.path, null, c); assert.equal(j.system, null, c);
  }
});

test('system/path extra named, clean and bare doors kept', async () => {
  const { p, j } = mk();
  assert.match((await say(p, '.system choose vampire extra')).text, /Extra “extra”/);
  assert.equal(j.system, null);
  assert.match((await say(p, '.system promote extra')).text, /Extra “extra”/);
  assert.match((await say(p, '.system choose vampire')).text, /SYSTEM ACTIVATED/);
  assert.equal(j.system, 'vampire');
  assert.match((await say(p, '.path choose cultivator extra')).text, /Extra “extra”/);
  assert.equal(j.path, null);
  assert.match((await say(p, '.path cultivator extra')).text, /Extra “extra”/);
  assert.match((await say(p, '.path choose cultivator')).text, /Path chosen/);
  assert.equal(j.path, 'cultivator');
  assert.doesNotMatch((await say(p, '.system')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.system choose')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.path')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.path choose')).text, /Unknown “/);
});

test('shops/shadow/form bogus, inherited, extra named; clean kept', async () => {
  for (const c of ['.systemshop boguszz', '.systemshop constructor',
    '.crystalshop boguszz', '.crystalshop constructor',
    '.shadow boguszz', '.shadow constructor', '.shadow __proto__',
    '.form boguszz', '.form constructor']) {
    const { p, j } = mk();
    assert.match((await say(p, c)).text, /Unknown “(boguszz|constructor|__proto__)”/, c);
    assert.equal(j.stones, 1000, c); assert.equal(j.crystals, 100, c);
    assert.equal(j.shadowPts, 5, c); assert.equal(j.blood, 100, c);
    assert.deepEqual(j.shadow, {}, c);
  }
  const { p, j } = mk();
  assert.match((await say(p, '.systemshop bloodpack extra')).text, /Extra “extra”/);
  assert.equal(j.stones, 1000);
  assert.match((await say(p, '.systemshop bloodpack')).text, /bought/);
  assert.equal(j.stones, 995);
  assert.match((await say(p, '.crystalshop cell extra')).text, /Extra “extra”/);
  assert.equal(j.crystals, 100);
  assert.match((await say(p, '.crystalshop cell')).text, /Mutant Cell/);
  assert.equal(j.crystals, 98);
  assert.match((await say(p, '.shadow cloak extra')).text, /Extra “extra”/);
  assert.equal(j.shadowPts, 5);
  assert.match((await say(p, '.shadow cloak')).text, /Shadow Cloak/);
  assert.equal(j.shadowPts, 4);
  assert.match((await say(p, '.form golden extra')).text, /Extra “extra”/);
  assert.equal(j.blood, 100);
  assert.match((await say(p, '.form golden')).text, /AWAKENED/);
  assert.equal(j.blood, 60);
  for (const c of ['.systemshop', '.crystalshop', '.shadow', '.form'])
    assert.doesNotMatch((await say(p, c)).text, /Unknown “/, c);
  assert.equal(NOVEL_COMMANDS.length, 3049);
});
