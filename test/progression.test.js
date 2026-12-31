import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, qiNeed, gainQi, bodyPower, jPower, breakthroughChance, tempering } from '../src/jianghu.js';
const mk = (rng = () => 0.1) => { const p = new Peace({ rng, owner: 'owner@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = async (p, text, extra = {}) => p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });

test('XP overflow banks at bottleneck, tempers body, fights above level', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net'); const j = ensureJ(u);
  j.qi = qiNeed(j) - 10;
  const bodyBefore = bodyPower(u);
  const banked = gainQi(u, 500);
  assert.equal(j.qi, qiNeed(j)); // capped at bottleneck, not lost, not promoted
  assert.equal(j.stage, 1);
  assert.equal(banked, 490);
  assert.equal(j.bankedQi, 490);
  assert.ok(tempering(j) > 0 && tempering(j) <= 0.35);
  assert.ok(bodyPower(u) > bodyBefore); // partial strength while stuck
  assert.ok(jPower(u) > bodyBefore);
});

test('promotion quest gates every stage; banked qi releases on breakthrough', async () => {
  const p = mk(() => 0.1); const u = p.user('u@s.whatsapp.net'); const j = ensureJ(u);
  j.qi = qiNeed(j); j.bankedQi = 100000;
  assert.match((await say(p, '.breakthrough')).text, /promotion quest|level trial/i);
  assert.equal(j.stage, 1);
  await say(p, '.trial start');
  j.quests[j.trial.kind] = (j.quests[j.trial.kind] || 0) + j.trial.need;
  assert.match((await say(p, '.trial claim')).text, /Trial complete/);
  assert.match((await say(p, '.breakthrough')).text, /BREAKTHROUGH/);
  assert.equal(j.stage, 2);
  assert.equal(j.qi, qiNeed(j)); // banked released up to next bottleneck
  assert.ok(j.bankedQi > 0); // remainder stays banked for next gate
});

test('equipment does not move body breakthrough; celestial soulbound does', () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net'); const j = ensureJ(u);
  const bare = breakthroughChance(u, false);
  j.weapon = { name: 'God Blade', power: 5000, tier: 5, refine: 5 };
  j.armor = { name: 'God Armour', power: 5000, tier: 5, refine: 5 };
  assert.equal(breakthroughChance(u, false), bare); // bought/dropped gear: no body help
  assert.ok(jPower(u) > bodyPower(u)); // but combat gear still fights
  j.soulbound = { name: 'Celestial Blade', power: 900, grade: 'celestial', skill: 'Soul Strike' };
  assert.ok(breakthroughChance(u, false) > bare); // soulbound celestial grows with body
});

test('system XP banks at level cap until promotion quest, then releases one level', async () => {
  const p = mk(() => 0.1); const u = p.user('u@s.whatsapp.net'); const j = ensureJ(u);
  j.system = 'vampire'; j.sysLevel = 10; j.sysXp = 990; j.stones = 999;
  await say(p, '.systemshop xppotion'); // +150 XP: 10 fills cap, 140 banks
  assert.equal(j.sysLevel, 10);
  assert.equal(j.sysXp, 1000);
  assert.equal(j.bankedSysXp, 140);
  assert.match((await say(p, '.system promote')).text, /promotion quest|trial/i);
  await say(p, '.trial start');
  j.quests[j.trial.kind] = (j.quests[j.trial.kind] || 0) + j.trial.need;
  await say(p, '.trial claim');
  assert.match((await say(p, '.system promote')).text, /Lv11/);
  assert.equal(j.sysLevel, 11);
  assert.equal(j.bankedSysXp, 0);
  assert.equal(j.sysXp, 140); // released into new level
});
