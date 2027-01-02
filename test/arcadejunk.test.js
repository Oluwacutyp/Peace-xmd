// Next51 probe (next50 residual: blackjack/mines/squid/flag
// stored shapes): junk mines/bj entries crashed cashout/hit/
// stand and a string bet minted ~₦999B on cashout; junk squid
// trapped the lobby (start said already running, players/join
// crashed); junk flag trapped guessflag/hint/ans forever. Worse,
// a legit mines board picked to completion divided by zero:
// mult Infinity, cashout paid ₦∞, wallet ∞ (repaired to 0 on
// next access). Starting mines/blackjack over a live game also
// silently ate the first bet.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const G = '120363000000000000@g.us';
const ME = '2348065574087@s.whatsapp.net';
const YOU = '2348012345678@s.whatsapp.net';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const grp = (p, text, from = ME) => p.handle({ from, name: 'P',
  chat: G, text, isGroup: true, isAdmin: true, botAdmin: true });

test('arcadejunk: junk entries never crash, trap or mint', async () => {
  const p = mk(); await grp(p, '.ping');
  p.db.games = { [G]: { ['mines:' + ME]: 'banana' } };
  assert.match((await grp(p, '.mines cashout')).text, /No live mines/);
  p.db.games = { [G]: { ['mines:' + ME]:
    { bet: '999999999', mult: 999, bombs: [1], picked: [] } } };
  const cash = await grp(p, '.mines cashout');
  assert.match(cash.text, /No live mines/);
  assert.doesNotMatch(cash.text, /Cashed out/);
  p.db.games = { [G]: { ['bj:' + ME]: 'banana' } };
  assert.match((await grp(p, '.hit')).text, /No blackjack/);
  assert.match((await grp(p, '.stand')).text, /No blackjack/);
  p.db.games = { [G]: { ['bj:' + ME]:
    { bet: '999999999', hand: ['10', '9'], dealer: ['10', '8'] } } };
  assert.match((await grp(p, '.stand')).text, /No blackjack/);
  p.db.games = { [G]: { squid: 'banana' } };
  assert.match((await grp(p, '.squidgame start')).text, /LOBBY OPEN/);
  const q = mk();
  q.db.games = { [G]: { squid: { host: ME, phase: 'lobby',
    players: 'banana', alive: [] } } };
  assert.match((await grp(q, '.squidjoin')).text, /No lobby/);
  assert.match((await grp(q, '.squidgame start')).text, /LOBBY OPEN/);
  const r = mk(); r.db.games = { [G]: { flag: 'banana' } };
  assert.match((await grp(r, '.guessflag')).text, /Guess the flag/);
  const hint = await grp(r, '.hintflag');
  assert.match(hint.text, /Capital:/);
  assert.doesNotMatch(hint.text, /Capital: n /);
});

test('arcadejunk: completing a mines board pays finite, never ∞',
  async () => {
    const p = mk(); await grp(p, '.ping');
    assert.match((await grp(p, '.mines 10000 20')).text,
      /Mines started/);
    const game = p.db.games[G]['mines:' + ME];
    let last = null;
    for (let t = 1; t <= 25; t++)
      if (!game.bombs.includes(t))
        last = await grp(p, `.mines pick ${t}`);
    assert.match(last.text, /cleared/i);
    assert.doesNotMatch(last.text, /∞|Infinity/);
    assert.equal(p.db.games[G]['mines:' + ME], undefined);
    assert.match((await grp(p, '.mines cashout')).text,
      /No live mines/);
    // Pre-fix stored complete board (mult Infinity, or null after
    // a JSON round-trip) repairs to a finite cashout, bet kept.
    for (const mult of [Infinity, null]) {
      const q = mk(); await grp(q, '.ping');
      const bombs = Array.from({ length: 20 }, (_, i) => i + 1);
      q.db.games = { [G]: { ['mines:' + ME]:
        { bet: 10000, bombs, picked: [21, 22, 23, 24, 25], mult } } };
      const out = await grp(q, '.mines cashout');
      assert.match(out.text, /Cashed out/);
      assert.doesNotMatch(out.text, /∞|Infinity/);
    }
  });

test('arcadejunk: real arcade flows still work, live bet kept',
  async () => {
    const p = mk(); await grp(p, '.ping');
    assert.match((await grp(p, '.mines 10000 1')).text,
      /Mines started/);
    const again = await grp(p, '.mines 10000 1');
    assert.match(again.text, /already live/);
    assert.ok(p.db.games[G]['mines:' + ME]);
    assert.match((await grp(p, '.mines cashout')).text,
      /Cashed out/);
    const bj = await grp(p, '.blackjack 10000');
    assert.match(bj.text, /You:|BLACKJACK/);
    if (/You:/.test(bj.text)) {
      assert.match((await grp(p, '.blackjack 10000')).text,
        /already live/);
      assert.match((await grp(p, '.stand')).text,
        /win|Push|house wins/);
    }
    assert.match((await grp(p, '.squidgame start')).text,
      /LOBBY OPEN/);
    assert.match((await grp(p, '.squidjoin', YOU)).text, /joined/);
    assert.match((await grp(p, '.squidgame play')).text,
      /GREEN LIGHT/);
    // Real mid-game stored shapes survive the cleaner.
    p.db.games[G].squid = { host: ME, phase: 'quiz',
      players: [ME, YOU], alive: [ME, YOU], light: 'green',
      steps: { [ME]: 5, [YOU]: 5 }, correct: [],
      quiz: ['Largest ocean on Earth?', 'pacific'],
      bridge: [], glassStep: {} };
    assert.match((await grp(p, '.squidgame answer pacific')).text,
      /correct/);
    p.db.games[G].squid = { host: ME, phase: 'glass',
      players: [ME, YOU], alive: [ME, YOU], light: 'green',
      steps: { [ME]: 5, [YOU]: 5 }, correct: [ME],
      quiz: ['Largest ocean on Earth?', 'pacific'],
      bridge: ['l', 'r', 'l', 'r', 'l'],
      glassStep: { [ME]: 0, [YOU]: 0 } };
    assert.match((await grp(p, '.squidgame step l')).text,
      /panel 1\/5 holds/);
    assert.match((await grp(p, '.guessflag')).text,
      /Guess the flag/);
    const country = p.db.games[G].flag[1];
    assert.match((await grp(p, `.flagans ${country}`)).text,
      /correct/);
  });
