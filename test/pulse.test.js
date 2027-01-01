import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { pulseTick, optedGroups } from '../src/pulse.js';
import { recordStreak } from '../src/gamepools.js';
import { metricsSnapshot } from '../src/corepack.js';
import { ALL_COMMANDS } from '../src/registry.js';

const OWNER = '2348000000000@s.whatsapp.net';
const G = '120363000000000000@g.us';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.5 });
const say = (p, text, extra = {}) => p.handle({ from: OWNER, name: 'peace', chat: G, isGroup: true, isAdmin: true, text, ...extra });

test('registry invariant: minimum count, zero collisions, worldpulse present', () => {
  assert.ok(ALL_COMMANDS.length >= 2550);
  const names = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(names).size, names.length);
  assert.ok(ALL_COMMANDS.some(c => c.name === 'worldpulse'));
});

test('pulse announces boss spawn + season turn only to opted-in groups, once', async () => {
  const p = mk();
  await say(p, '.worldpulse on');
  assert.deepEqual(optedGroups(p.db), [G]);
  await say(p, '.raid start');
  const sent = [];
  const send = async (chat, text) => sent.push([chat, text]);
  await pulseTick(p, send);
  assert.ok(sent.some(([, t]) => /RAID BOSS/.test(t)), JSON.stringify(sent));
  const n = sent.length;
  await pulseTick(p, send);
  assert.equal(sent.filter(([, t]) => /RAID BOSS/.test(t)).length, 1, 'no repeat announce');
  // season turn: force seasonAt back 8 days
  p.withChatScope(G, true, () => { p.db.world.seasonAt = Date.now() - 8 * 86400e3; });
  await pulseTick(p, send);
  assert.ok(sent.slice(n).some(([, t]) => /WORLD TURN/.test(t)), JSON.stringify(sent.slice(n)));
});

test('pulse auto-expires scramble/maths/trivia with reveal, no command needed', async () => {
  const p = mk();
  await say(p, '.scramble easy');
  await say(p, '.maths easy');
  await say(p, '.trivia');
  const g = p.db.games[G];
  g.scramble.at = Date.now() - 1001599;
  p.db.math[G].at = Date.now() - 1001599;
  g.trivia.at = Date.now() - 1001599;
  const sent = [];
  await pulseTick(p, async (chat, text) => sent.push(text));
  assert.ok(sent.some(t => /Scramble expired/.test(t)), JSON.stringify(sent));
  assert.ok(sent.some(t => /Maths expired/.test(t)));
  assert.ok(sent.some(t => /Trivia expired/.test(t)));
  assert.equal(g.scramble, undefined);
  assert.equal(p.db.math[G], undefined);
  assert.equal(g.trivia, undefined);
});

test('streaks across scramble/trivia/maths/raid feed gamestats', async () => {
  const p = mk();
  await say(p, '.ping');
  const u = Object.values(p.db.scopes).flatMap(s => Object.values(s.users))[0];
  recordStreak(u, 'scramble', true); recordStreak(u, 'scramble', true);
  recordStreak(u, 'trivia', false);
  assert.equal(u.streaks.scramble.cur, 2);
  assert.equal(u.streaks.scramble.best, 2);
  assert.equal(u.streaks.trivia.cur, 0);
  const r = await say(p, '.gamestats');
  assert.match(r.text, /scramble 🔥2/);
});

test('metrics: command counts, slow, reconnects, memory trend', async () => {
  const p = mk();
  await say(p, '.ping');
  p.db.pulse ??= {}; p.db.pulse.reconnects = 3;
  const m = metricsSnapshot(p);
  assert.ok(m.commandsRun >= 1);
  assert.ok(Array.isArray(m.slowCommands));
  assert.equal(m.reconnects, 3);
  assert.ok(Array.isArray(m.rssTrend));
});

test('daily chronicle recap to opted groups once per WAT day', async () => {
  const p = mk();
  await say(p, '.worldpulse on');
  await say(p, '.world');
  const sent = [];
  await pulseTick(p, async (c, t) => sent.push(t));
  assert.ok(sent.some(t => /CHRONICLE RECAP/.test(t)), JSON.stringify(sent));
  const n = sent.filter(t => /CHRONICLE RECAP/.test(t)).length;
  await pulseTick(p, async (c, t) => sent.push(t));
  assert.equal(sent.filter(t => /CHRONICLE RECAP/.test(t)).length, n);
});
