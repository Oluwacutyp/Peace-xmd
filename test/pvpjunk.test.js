// Next52 probe (next51 residual: ttt/duel per-user game keys
// unprobed): junk PvP entries minted — a string bet on a live
// ttt/connect4 resign paid a ₦1,999,999,998 pot nobody escrowed;
// junk rpsPvp/tttPvp/c4 trapped their doors forever ("already
// undefined", "not yours to exit") or crashed internal. Junk
// solo entries crashed .ttt/.guess/.hangman/.wordle/.riddle and
// trapped .emojiguess at NaNs left.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const G = '120363000000000000@g.us';
const ME = '2348065574087@s.whatsapp.net';
const YOU = '2348012345678@s.whatsapp.net';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const grp = (p, text, from = ME, mentions) => p.handle({ from,
  name: 'P', chat: G, text, isGroup: true, isAdmin: true,
  botAdmin: true, mentions });

test('pvpjunk: junk PvP entries never mint, trap or crash',
  async () => {
    const p = mk(); await grp(p, '.ping');
    p.db.games = { [G]: { tttPvp: { x: ME, o: YOU,
      bet: '999999999', board: Array(9).fill(''), turn: ME,
      state: 'live' } } };
    const resign = await grp(p, '.ttt resign');
    assert.doesNotMatch(resign.text, /1,999,999,998|takes the pot/);
    assert.match(resign.text, /No PvP TTT game standing/);
    p.db.games = { [G]: { c4: { red: ME, yellow: YOU,
      bet: '999999999', state: 'live',
      board: Array.from({ length: 6 }, () => Array(7).fill('')),
      turn: ME } } };
    const c4 = await grp(p, '.connect4 resign');
    assert.doesNotMatch(c4.text, /1,999,999,998|takes the pot/);
    assert.match(c4.text, /No Connect 4 game standing/);
    p.db.games = { [G]: { rpsPvp: { from: YOU, to: ME,
      choice: 'rock', bet: '999999999', at: Date.now() } } };
    const decline = await grp(p, '.rps decline');
    assert.doesNotMatch(decline.text, /escrow refunded/);
    // Junk standing entries no longer trap the doors.
    p.db.games = { [G]: { tttPvp: 'banana' } };
    assert.match((await grp(p, '.ttt @2348012345678 1000', ME,
      [YOU])).text, /TTT challenge/);
    p.db.games = { [G]: { c4: 'banana' } };
    assert.match((await grp(p, '.connect4 cancel')).text,
      /No Connect 4 game standing/);
    p.db.games = { [G]: { rpsPvp: 'banana' } };
    assert.match((await grp(p, '.rps cancel')).text,
      /No RPS challenge standing/);
    p.db.games = { [G]: { tttPvp: { x: ME, o: YOU, bet: 1000,
      board: null, turn: ME, state: 'live' } } };
    assert.doesNotMatch((await grp(p, '.ttt 1')).text,
      /failed \(internal\)/);
    p.db.games = { [G]: { rpsPvp: { from: 123, to: ME,
      choice: 'banana', bet: 1000, at: 1 } } };
    assert.doesNotMatch((await grp(p, '.rps rock')).text,
      /failed \(internal\)/);
  });

test('pvpjunk: junk solo entries never crash or trap', async () => {
  const cases = [
    [{ ttt: 'XXXXXXXXX' }, '.ttt 1'],
    [{ guess: 'banana', guessState: 'junk' }, '.guess 50'],
    [{ hang: { word: 123, cat: 'x', got: 'a', missed: [],
      wrong: 0 } }, '.hangman a'],
    [{ wordle: { word: 'crane', tries: 'banana' } },
      '.wordle crane'],
    [{ riddle: { q: 'q?', a: 'banana', hint: 'h',
      at: Date.now() } }, '.riddle banana'],
    [{ emoji: { e: 'x', a: [42], hint: 'h', at: 'banana' } },
      '.emojiguess x'],
  ];
  for (const [games, text] of cases) {
    const p = mk(); p.db.games = { [G]: games };
    const out = await grp(p, text);
    assert.doesNotMatch(out.text, /failed \(internal\)|NaN/, text);
  }
});

test('pvpjunk: real PvP and solo flows still work', async () => {
  const p = mk(); await grp(p, '.ping');
  assert.match((await grp(p, '.rps @2348012345678 rock 1000',
    ME, [YOU])).text, /RPS challenge/);
  assert.match((await grp(p, '.rps paper', YOU)).text, /wins/);
  assert.match((await grp(p, '.ttt @2348012345678 1000', ME,
    [YOU])).text, /TTT challenge/);
  assert.match((await grp(p, '.ttt accept', YOU)).text,
    /TTT LIVE/);
  assert.match((await grp(p, '.ttt 5')).text, /\(O\) — \.ttt/);
  assert.match((await grp(p, '.ttt resign', YOU)).text,
    /takes the pot ₦2,000/);
  assert.match((await grp(p, '.connect4 @2348012345678 1000',
    ME, [YOU])).text, /CONNECT 4 challenge/);
  assert.match((await grp(p, '.connect4 accept', YOU)).text,
    /CONNECT 4 LIVE/);
  assert.match((await grp(p, '.connect4 4')).text,
    /🟡\) — \.connect4/);
  // Real stored solo shapes are kept, not cleaned away.
  p.db.games[G].guess = 42;
  p.db.games[G].guessState = { lo: 1, hi: 100, tries: 2 };
  assert.match((await grp(p, '.guess 42')).text, /Correct in 3/);
  p.db.games[G].wordle = { word: 'crane', tries: ['slate'] };
  assert.match((await grp(p, '.wordle crane')).text, /CRANE.*in 2/);
  p.db.games[G].hang = { word: 'elephant', cat: 'Animal',
    got: ['e'], missed: ['z'], wrong: 1 };
  assert.match((await grp(p, '.hangman l')).text, /wrong 1\/6/);
  p.db.games[G].riddle = { q: 'What am I?', a: ['echo'],
    hint: 'Mountains', at: Date.now() };
  assert.match((await grp(p, '.riddle echo')).text, /Correct/);
});
