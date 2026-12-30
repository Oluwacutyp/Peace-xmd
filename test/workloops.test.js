import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, JOBS, SCENES, sceneCard, jobRank, JOB_RANKS } from '../src/jianghu.js';
import { ALL_COMMANDS } from '../src/registry.js';
const mk = (rng = () => 0.5) => new Peace({ rng, owner: 'owner@s.whatsapp.net' });
const say = async (p, text, extra = {}) => p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });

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
