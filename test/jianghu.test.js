import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, jPower, qiNeed, REALMS } from '../src/jianghu.js';
import { ALL_COMMANDS } from '../src/registry.js';

const mk = (rng = () => 0.5) => { const p = new Peace({ rng, owner: 'owner@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = async (p, text, extra = {}) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });

test('jianghu hub, story branching with effects', async () => {
  const p = mk();
  assert.match((await say(p, '.jianghu')).text, /GALAXY/);
  assert.match((await say(p, '.story')).text, /Barefoot in Qinghe/);
  const r = await say(p, '.story 2');
  assert.match(r.text, /saved harvest/);
  const j = ensureJ(p.user('u@s.whatsapp.net'));
  assert.equal(j.story, 'granary'); assert.equal(j.rep, 3);
  await say(p, '.story 1'); assert.equal(j.flags.mother, true);
});

test('sect join, errand, skills learn', async () => {
  const p = mk(); p.user('u@s.whatsapp.net').wallet = 1000000;
  assert.match((await say(p, '.sect')).text, /Azure Sword/);
  await say(p, '.sect join shadow');
  const j = ensureJ(p.user('u@s.whatsapp.net'));
  assert.equal(j.sect, 'shadow');
  assert.match((await say(p, '.sect errand')).text, /contribution/);
  assert.ok(j.contribution > 0);
  const before = jPower(p.user('u@s.whatsapp.net'));
  await say(p, '.skills learn voidstep');
  assert.ok(jPower(p.user('u@s.whatsapp.net')) > before);
});

test('cultivate to bottleneck then breakthrough', async () => {
  const p = mk(() => 0.1); // low roll = success path
  const u = p.user('u@s.whatsapp.net'), j = ensureJ(u);
  j.qi = qiNeed(j);
  assert.match((await say(p, '.breakthrough')).text, /Promotion quest/); // every stage gated
  j.promotion = { gate: 'realm', realm: 0, stage: 1 };
  const r = await say(p, '.breakthrough');
  assert.match(r.text, /BREAKTHROUGH/);
  assert.equal(j.stage, 2);
  j.stage = 9; j.qi = qiNeed(j); j.trial={kind:'cultivate',label:'Cultivate',need:1,at:0,level:10,rank:'C',forRealm:0}; j.quests.cultivate=1;
  await say(p, '.breakthrough');
  assert.equal(j.realm, 1); assert.equal(REALMS[j.realm], 'Qi Condensation');
});

test('travel, explore, contract, forge, alchemy, profession', async () => {
  const p = mk(() => 0.9); const u = p.user('u@s.whatsapp.net'); u.wallet = 5000000;
  const j = ensureJ(u); j.energy = 500;
  await say(p, '.travel desert'); assert.equal(j.region, 'desert');
  await say(p, '.explore'); // loot path at rng .9
  j.mats.ore = 10; j.mats.herbs = 8;
  assert.match((await say(p, '.forge weapon')).text, /forge roars/);
  assert.ok(j.weapon.power > 0);
  await say(p, '.profession alchemist');
  assert.match((await say(p, '.alchemy brew')).text, /Pill|furnace/);
  await say(p, '.profession merchant');
  assert.match((await say(p, '.profession work')).text, /Caravan/);
  assert.match((await say(p, '.contracts')).text, /MERCENARY BOARD/);
});

test('duel, free pass claim, VIP dormant', async () => {
  const p = mk(() => 0.5); const u = p.user('u@s.whatsapp.net'); u.wallet = 5000000;
  p.user('v@s.whatsapp.net', 'Rival');
  const r = await say(p, '.duel @v', { mentions: ['v@s.whatsapp.net'] });
  assert.match(r.text, /DUEL/);
  const j = ensureJ(u); j.passXp = 250;
  assert.match((await say(p, '.pass claim')).text, /claimed/);
  assert.match((await say(p, '.pass vip')).text, /dormant/);
  assert.match((await say(p, '.pass chest')).text, /dormant/);
  assert.equal(j.vip, 0);
});

test('arcade mines, wheel, blackjack', async () => {
  const p = mk(() => 0.5); const u = p.user('u@s.whatsapp.net'); u.wallet = 1000000;
  assert.match((await say(p, '.arcade')).text, /ARCADE/);
  assert.match((await say(p, '.mines 10000 3')).text, /Mines started/);
  const pick = await say(p, '.mines pick 1');
  assert.match(pick.text, /Safe|BOOM/);
  if (/Safe/.test(pick.text)) assert.match((await say(p, '.mines cashout')).text, /Cashed out/);
  assert.match((await say(p, '.wheel 10000')).text, /Wheel spins/);
  const bj = await say(p, '.blackjack 10000');
  assert.match(bj.text, /BLACKJACK|You:/);
  if (/You:/.test(bj.text)) assert.match((await say(p, '.stand')).text, /win|Push|house wins/);
});

test('registry counts jianghu + arcade, no duplicate names', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  assert.equal(new Set(names).size, names.length);
  assert.ok(ALL_COMMANDS.filter(c => c.category === 'jianghu').length >= 15);
  assert.ok(ALL_COMMANDS.filter(c => c.category === 'arcade').length >= 5);
});

test('cultivation online pack: dual world, auction, cores, servant, refine, aura, cook, hidden', async () => {
  const p = mk(() => 0.1); const u = p.user('u@s.whatsapp.net'); u.wallet = 9000000;
  const j = ensureJ(u); j.energy = 500;
  assert.match((await say(p, '.vrmmo login')).text, /LOGIN/);
  assert.equal(j.world, 'vr');
  assert.match((await say(p, '.auction')).text, /AUCTION HOUSE/);
  assert.match((await say(p, '.auction bid manual 2000000')).text, /SOLD/);
  j.cores = 40;
  assert.match((await say(p, '.cores absorb 10')).text, /Absorbed 10/);
  assert.match((await say(p, '.servant hire')).text, /servant contract/);
  assert.match((await say(p, '.servant train')).text, /trained/);
  j.mats.ore = 10; await say(p, '.forge weapon');
  assert.match((await say(p, '.refine weapon')).text, /refined|Refining failed/);
  j.stones = 100;
  assert.match((await say(p, '.aura')).text, /Sword aura/);
  j.mats.herbs = 5;
  assert.match((await say(p, '.cook')).text, /stew/);
  j.deaths = 1;
  assert.match((await say(p, '.hiddenquest')).text, /HIDDEN QUEST/);
  await say(p, '.sect join flying'); assert.equal(j.sect, 'flying');
});

test('system paths: choose, daily quest, stats, transform, evolve, shop', async () => {
  const p = mk(() => 0.5); const u = p.user('u@s.whatsapp.net'); u.wallet = 1000000;
  const j = ensureJ(u); j.energy = 500;
  assert.match((await say(p, '.system')).text, /Choose your path/);
  assert.match((await say(p, '.system choose dragon')).text, /SYSTEM ACTIVATED/);
  assert.match((await say(p, '.system choose vampire')).text, /bound/);
  await say(p, '.cultivate');
  assert.match((await say(p, '.dailyquest claim')).text, /Daily quests complete/);
  j.statPoints = 2;
  assert.match((await say(p, '.sysstats add str')).text, /STR/);
  j.blood = 80;
  assert.match((await say(p, '.transform')).text, /True Dragon Form/);
  j.sysLevel = 5; j.cores = 30;
  assert.match((await say(p, '.evolve')).text, /EVOLUTION/);
  j.stones = 50;
  assert.match((await say(p, '.systemshop statpoint')).text, /System Shop/);
});

test('living world: market moves, faction memory, territory, supply, raid, GM, legacy, character code', async () => {
  const p = mk(() => 0.1); const u = p.user('u@s.whatsapp.net'); u.wallet = 9000000;
  const j = ensureJ(u); j.energy = 500; j.mats.ore = 20; j.mats.herbs = 20; j.cores = 20; j.stones = 20;
  assert.match((await say(p, '.world')).text, /LIVING WORLD/);
  const before = p.db.world.prices.ore;
  assert.match((await say(p, '.market sell ore 10')).text, /moved the market/);
  assert.notEqual(p.db.world.prices.ore, before);
  assert.match((await say(p, '.faction merchants')).text, /remember/);
  await say(p, '.sect join azure');
  assert.match((await say(p, '.territory war bamboo')).text, /FALLS|War lost/);
  await say(p, '.profession blacksmith');
  assert.match((await say(p, '.supply')).text, /Supply chain/);
  assert.match((await say(p, '.raid start')).text, /RAID BOSS/);
  p.db.world.raid.hp = 1;
  assert.match((await say(p, '.raid attack')).text, /SLAIN/);
  assert.match((await say(p, '.gm')).text, /GM SPEAKS/);
  await say(p, '.gm accept');
  j.mats.ore = 50; j.mats.herbs = 50; j.cores = 50; j.stones = 50;
  assert.match((await say(p, '.gm deliver')).text, /GM quest complete/);
  assert.match((await say(p, '.legacy')).text, /Titles/);
  const exp = await say(p, '.charsave export');
  process.env.PEACE_CHARSAVE_SECRET = 'test-shared-secret';
  const exp2 = await say(p, '.charsave export');
  const code = exp2.text.match(/PEACE1\.[A-Za-z0-9_-]+\.[0-9a-f]{16}/)[0];
  const p2 = mk(() => 0.5);
  const imp = await p2.handle({ from:'x@s.whatsapp.net', name:'X', chat:'g@g.us', text:'.charsave import ' + code, isGroup:true });
  assert.match(imp.text, /imported/);
  assert.match((await say(p, '.season')).text, /Season|Spring|Summer|Autumn|Winter/);
});
