// Next54 probe (next53 residual: trivia/wcg sub-shapes only
// lightly validated): a junk trivia answer index past D could
// never be picked and revealed "Answer: undefined", empty
// options revealed a blank answer, and a string/far-future
// start never expired so plain a-d replies were hijacked
// forever; junk wcg last word (uppercase/digit-ending) trapped
// the chain behind a letter no lowercased word can start with,
// a string player count poisoned to "banana1", and a 100k
// used list / 5k last word bloated every reply.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const G = '120363000000000000@g.us';
const ME = '2348065574087@s.whatsapp.net';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const grp = (p, text, from = ME) => p.handle({ from,
  name: 'P', chat: G, text, isGroup: true, isAdmin: true,
  botAdmin: true });

test('triviawcgjunk: junk trivia never impossible, blank or eternal',
  async () => {
    const p = mk(); await grp(p, '.ping');
    // Answer index past D: unpickable, reveal was "undefined".
    p.db.games = { [G]: { trivia: { cat: 'X', q: 'Pick?',
      o: ['a', 'b', 'c', 'd', 'e', 'f'], a: 5, at: Date.now() } } };
    assert.doesNotMatch((await grp(p, '.trivia d')).text,
      /undefined|Wrong/);
    // Empty option: blank answer reveal.
    p.db.games = { [G]: { trivia: { q: 'Pick?',
      o: ['', 'b', 'c', 'd'], a: 0, at: Date.now() } } };
    assert.doesNotMatch((await grp(p, '.trivia b')).text, /Wrong/);
    // String/far-future start never expires: plain "a" hijacked.
    for (const at of ['banana', Date.now() + 1e12]) {
      p.db.games = { [G]: { trivia: { q: 'Pick?',
        o: ['a', 'b', 'c', 'd'], a: 0, at } } };
      assert.doesNotMatch((await grp(p, '.trivia a')).text,
        /Correct|Wrong/);
    }
    // Oversize question/options/cat are not door-produced.
    p.db.games = { [G]: { trivia: { cat: { x: 1 },
      q: 'Q'.repeat(5000), o: ['a', 'b', 'c', 'd'], a: 0,
      at: Date.now() } } };
    assert.doesNotMatch((await grp(p, '.trivia a')).text,
      /Correct|Wrong/);
  });

test('triviawcgjunk: junk wcg never traps, poisons or bloats',
  async () => {
    const p = mk(); await grp(p, '.ping');
    // Uppercase/digit-ending last: no word can ever follow.
    for (const last of ['PEACE', 'peace1', 'p'.repeat(5000) + 'e']) {
      p.db.games = { [G]: { wcg: { last, used: [last],
        players: {}, alive: true } } };
      const r = await grp(p, '.wcg elephant');
      assert.doesNotMatch(r.text, /Must start with/);
      assert.ok(r.text.length < 1000);
    }
    // String player count poisoned to "banana1" on a real word.
    p.db.games = { [G]: { wcg: { last: 'peace', used: ['peace'],
      players: { [ME]: 'banana' }, alive: true } } };
    await grp(p, '.wcg elephant');
    assert.notEqual(
      p.db.games[G].wcg?.players?.[ME], 'banana1');
    // 100k used list: chain bloat / scan cost on 256MB.
    p.db.games = { [G]: { wcg: { last: 'peace',
      used: Array(100000).fill('x'), players: {}, alive: true } } };
    assert.doesNotMatch((await grp(p, '.wcg elephant')).text,
      /Chain: 100001/);
    // Broken chain link / duplicate used words.
    p.db.games = { [G]: { wcg: { last: 'tiger',
      used: ['peace', 'tiger'], players: {}, alive: true } } };
    assert.doesNotMatch((await grp(p, '.wcg rabbit')).text, /✅/);
  });

test('triviawcgjunk: real trivia and wcg still play', async () => {
  const p = mk(); await grp(p, '.ping');
  assert.match((await grp(p, '.trivia')).text, /answer \.trivia/);
  const a = p.db.games[G].trivia.a;
  assert.match((await grp(p, '.trivia ' + 'abcd'[a])).text,
    /Correct/);
  assert.match((await grp(p, '.wcg start')).text, /Word Chain/);
  assert.match((await grp(p, '.wcg elephant')).text, /✅/);
  assert.equal(p.db.games[G].wcg.players[ME], 1);
  assert.match((await grp(p, '.wcg tiger')).text, /Chain: 3/);
  assert.match((await grp(p, '.wcg stop')).text, /stopped/);
});
