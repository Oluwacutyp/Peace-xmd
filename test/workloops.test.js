import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, JOBS, SCENES, sceneCard, jobRank, JOB_RANKS } from '../src/jianghu.js';
import { ALL_COMMANDS } from '../src/registry.js';

const mk = (rng = () => 0.5) => { const p = new Peace({ rng, owner: 'owner@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = async (p, text, extra = {}) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });

test('crafts hub, workplace scene card + unicode table + buttons', async () => {
  const p = mk();
  const hub = await say(p, '.crafts');
  assert.match(hub.text, /WORK & CRAFT/);
  assert.match(hub.text, /╔/); // Forbes-style table
  assert.ok(hub.buttons.length >= 3);
  const scene = await say(p, '.workplace blacksmith');
  assert.match(scene.text, /Thunder Forge|blacksmith/i);
  assert.match(scene.text, /[╭│╰]/); // unicode scene frame
  assert.equal(scene.media?.mimetype, 'image/svg+xml');
  assert.match(scene.media.buffer.toString(), /<svg/);
  assert.ok(scene.buttons.some(b => (b.id || b).includes('.jobs')));
  const mine = await say(p, '.workplace mine');
  assert.match(mine.text, /miner|mine/i);
  assert.equal(mine.media?.mimetype, 'image/svg+xml');
});

test('jobs board generated, shift is a sequence with choices and event', async () => {
  const p = mk(() => 0.2);
  const u = p.user('u@s.whatsapp.net'); u.wallet = 1000000;
  const j = ensureJ(u); j.energy = 100; j.profession = 'miner';
  const board = await say(p, '.jobs');
  assert.match(board.text, /JOB BOARD/);
  assert.match(board.text, /╔/);
  assert.ok(j.work.board.length >= 5);
  const before = u.wallet;
  const acc = await say(p, '.job accept 1');
  assert.match(acc.text, /SHIFT|approach|choose/i);
  assert.equal(j.work.activeShift.stage, 'approach');
  const step = await say(p, '.job choose 2'); // push hard
  assert.equal(j.work.activeShift.stage, 'event');
  assert.match(step.text, /event|choose/i);
  const done = await say(p, '.job choose 1');
  assert.equal(j.work.activeShift, null);
  assert.match(done.text, /quality|grade|shift complete/i);
  assert.ok(u.wallet !== before || Object.values(j.mats).some(v => v > 0) || j.stones > 10);
  const prof = j.work.activeShiftProf || 'miner';
  assert.ok(Object.values(j.work.mastery).some(m => m.xp > 0 && m.shifts >= 1));
});

test('learning: lessons, mastery per profession, exam gates rank', async () => {
  const p = mk(() => 0.1);
  const u = p.user('u@s.whatsapp.net'); u.wallet = 5000000;
  const j = ensureJ(u); j.energy = 100;
  const lesson = await say(p, '.learn blacksmith');
  assert.match(lesson.text, /lesson|master/i);
  assert.ok(j.work.mastery.blacksmith.xp > 0);
  assert.equal(j.profession, 'blacksmith');
  j.work.mastery.blacksmith.xp = 500; // past Journeyman threshold, rank still gated
  const sheet = await say(p, '.mastery');
  assert.match(sheet.text, /blacksmith/i);
  assert.match(sheet.text, /exam/i);
  const exam = await say(p, '.learn blacksmith exam');
  assert.match(exam.text, /exam|rank/i);
  assert.ok(j.work.mastery.blacksmith.rank >= 1);
});

test('commissions: accept from board and deliver goods for premium', async () => {
  const p = mk(() => 0.3);
  const u = p.user('u@s.whatsapp.net'); u.wallet = 100000;
  const j = ensureJ(u); j.energy = 100;
  await say(p, '.jobs');
  assert.ok(j.work.commissions.length >= 2);
  const c = j.work.commissions[0];
  await say(p, '.job accept c1');
  // stock the deliverable
  if (c.good === 'cores') j.cores = 99; else if (c.good === 'stones') j.stones = 999;
  else if (c.good === 'pills') j.pills = 99; else if (c.good === 'food') j.food = 99;
  else j.mats[c.good] = 99;
  const before = u.wallet;
  const r = await say(p, '.job deliver');
  assert.match(r.text, /commission|delivered/i);
  assert.ok(u.wallet > before);
});

test('player orders: escrow buy order filled by another player', async () => {
  const p = mk();
  const u = p.user('u@s.whatsapp.net'); u.wallet = 1000000;
  const v = p.user('v@s.whatsapp.net', 'Rival'); v.wallet = 0;
  ensureJ(v).mats.ore = 10;
  const post = await say(p, '.orders post buy ore 4 20000');
  assert.match(post.text, /order/i);
  assert.equal(u.wallet, 1000000 - 80000); // escrowed
  const fill = await p.handle({ from: 'v@s.whatsapp.net', name: 'Rival', chat: 'g@g.us',
    text: '.orders fill 1', isGroup: true });
  assert.match(fill.text, /filled|order/i);
  assert.equal(ensureJ(u).mats.ore, 4);
  assert.equal(v.wallet, 80000);
  assert.equal(ensureJ(v).mats.ore, 6);
});

test('craftsmen table ranks players; supply chain works for every profession', async () => {
  const p = mk(() => 0.5);
  const u = p.user('u@s.whatsapp.net'); u.wallet = 1000000;
  const j = ensureJ(u); j.energy = 1000;
  await say(p, '.learn chef');
  const table = await say(p, '.craftsmen');
  assert.match(table.text, /CRAFTSMEN/);
  assert.match(table.text, /Peace/);
  // Supply consumes inputs by design (anti-mint): seed every chain input.
  j.mats.ore = 100; j.mats.herbs = 100; j.cores = 100; j.stones = 100;
  for (const prof of ['healer','scholar','merchant','assassin','blacksmith','alchemist',
    'arraymaster','beastmaster','talisman','chef','miner','herbalist']) {
    j.profession = prof; j.energy = 100;
    const r = await say(p, '.supply');
    assert.match(r.text, /Supply chain/, prof);
  }
});

test('registry count grew and menu lists crafts', () => {
  assert.ok(ALL_COMMANDS.length >= 240, String(ALL_COMMANDS.length));
  assert.ok(ALL_COMMANDS.some(c => c.name === 'crafts'));
  assert.ok(ALL_COMMANDS.some(c => c.name === 'jobs'));
});

// station jobs (parallel lane, merged)
test('jobs board, take smith job, shift pays + yields + mastery', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net'); const j = ensureJ(u); j.energy = 100;
  assert.match((await say(p, '.jobs')).text, /CULTIVATION JOBS/);
  assert.match((await say(p, '.jobs smith')).text, /Forge Apprentice/);
  assert.equal(j.job, 'smith');
  const wallet0 = u.wallet, ore0 = j.mats.ore;
  const r = await say(p, '.shift');
  assert.match(r.text, /Shift done/); assert.match(r.text, /╔/);
  assert.ok(u.wallet > wallet0); assert.ok(j.mats.ore > ore0);
  assert.ok(j.jobs.smith > 0); assert.equal(j.shifts, 1);
});

test('every job has a scene; scene cards render; profession synergy', async () => {
  for (const job of Object.values(JOBS)) assert.ok(SCENES[job.scene], job.name);
  assert.match(sceneCard('mine'), /⛏️/);
  const p = mk(); const u = p.user('u@s.whatsapp.net'); const j = ensureJ(u); j.energy = 100;
  await say(p, '.profession blacksmith'); await say(p, '.jobs smith');
  assert.match((await say(p, '.shift')).text, /synergy/);
  assert.match((await say(p, '.scene cultivate')).text, /Meditation Pool/);
  assert.match((await say(p, '.scene')).text, /SCENES/);
});

test('mastery ranks + promotion + worktable Forbes table', async () => {
  assert.equal(JOB_RANKS[jobRank(0)], 'Apprentice');
  assert.equal(JOB_RANKS[jobRank(100)], 'Journeyman');
  assert.equal(JOB_RANKS[jobRank(1600)], 'Grandmaster');
  const p = mk(); const u = p.user('u@s.whatsapp.net'); const j = ensureJ(u); j.energy = 100;
  await say(p, '.jobs minehand'); j.jobs.minehand = 95;
  assert.match((await say(p, '.shift')).text, /PROMOTION EXAM PASSED/);
  const t = await say(p, '.worktable');
  assert.match(t.text, /WORK TABLE/); assert.match(t.text, /┌/); assert.match(t.text, /Spirit Minehand/);
});

test('shift guards: no job, low energy; registry has 4 new commands', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net'); const j = ensureJ(u);
  assert.match((await say(p, '.shift')).text, /No job yet/);
  await say(p, '.jobs guard'); j.energy = 1;
  assert.match((await say(p, '.shift')).text, /Need 18 energy/);
  for (const n of ['jobs', 'shift', 'scene', 'worktable'])
    assert.ok(ALL_COMMANDS.some(c => c.name === n), n);
});
