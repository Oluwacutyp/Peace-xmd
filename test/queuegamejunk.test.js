// Next50 probe (next49 residual: reminders/games stored shapes):
// db.schedules='banana' crashed .getschedule/.delschedule
// (filter not a function), junk entries crashed on null.chat;
// db.games='banana' / per-chat string crashed .scramble
// (cannot create property on string); a junk db.math entry
// trapped every plain number as a wrong answer forever, and
// junk trivia/scramble subgames trapped plain replies.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const G = '120363000000000000@g.us';
const ME = '2348065574087@s.whatsapp.net';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const grp = (p, text) => p.handle({ from: ME, name: 'P', chat: G,
  text, isGroup: true, isAdmin: true, botAdmin: true });

test('queuegamejunk: junk schedules never crash the doors', async () => {
  const p = mk(); p.db.schedules = 'banana';
  assert.match((await grp(p, '.getschedule')).text, /Nothing scheduled/);
  assert.match((await grp(p, '.delschedule 1')).text,
    /Nothing scheduled here/);
  const q = mk(); q.db.schedules = {};
  assert.match((await grp(q, '.getschedule')).text, /Nothing scheduled/);
  const r = mk();
  r.db.schedules = [null, 'x', { chat: G, at: 'soon', text: 42 },
    { chat: G, at: Date.now() + 36e5, from: ME, text: 'real one' },
    { at: Date.now() + 36e5, text: 'no chat' }];
  const listed = await grp(r, '.getschedule');
  assert.match(listed.text, /real one/);
  assert.doesNotMatch(listed.text, /no chat/);
  assert.match((await grp(r, '.delschedule 1')).text, /Schedule deleted/);
  assert.deepEqual(r.db.schedules, []);
  const s = mk(); s.db.reminders = 'banana';
  assert.match((await grp(s, '.remind 10m stretch')).text, /Reminder in/);
  assert.equal(s.db.reminders.length, 1);
});

test('queuegamejunk: junk games/math never crash or trap', async () => {
  const p = mk(); p.db.games = 'banana';
  assert.match((await grp(p, '.scramble')).text, /Unscramble/);
  const q = mk(); q.db.games = { [G]: 'banana' };
  assert.match((await grp(q, '.scramble')).text, /Unscramble/);
  const r = mk(); r.db.math = 'banana';
  assert.match((await grp(r, '.maths easy')).text, /MATH CHALLENGE/);
  const s = mk(); s.db.math = { [G]: 'banana' };
  assert.equal(await grp(s, '42'), null);
  assert.match((await grp(s, '.ans 42')).text, /No live math game/);
  const t = mk();
  t.db.games = { [G]: { scramble: 42, trivia: 'banana',
    hotpotato: 'banana', wcg: 'banana' } };
  assert.equal(await grp(t, 'hello'), null);
  assert.match((await grp(t, '.trivia')).text, /\?/);
  assert.match((await grp(t, '.hotpotato join')).text, /joined/);
  assert.match((await grp(t, '.wcg start')).text, /Word Chain/);
});

test('queuegamejunk: real queues and games still work', async () => {
  const p = mk();
  assert.match((await grp(p, '.setschedule 30m hello')).text,
    /Scheduled in 30m/);
  assert.match((await grp(p, '.getschedule')).text, /hello/);
  assert.match((await grp(p, '.delschedule 1')).text, /Schedule deleted/);
  assert.match((await grp(p, '.maths easy')).text, /MATH CHALLENGE/);
  const ans = p.db.math[G].ans;
  assert.match((await grp(p, `.ans ${ans}`)).text, /wins/);
  assert.match((await grp(p, '.scramble')).text, /Unscramble/);
  const word = p.db.games[G].scramble.word;
  assert.match((await grp(p, `.scramble ${word}`)).text, /Correct/);
});
