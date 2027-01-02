// Next53 probe (next52 residual: scramble object sub-shape
// at/durationMs/prizes and hotpotato live sub-shape
// holder/expiresAt unprobed): a junk scramble prize minted
// ₦999,999,999, junk at/duration/prizes paid ₦NaN and poisoned
// the wallet, an uppercase word could never match the
// lowercased answer; junk hotpotato holder crashed .hotpotato
// status internal and trapped join behind a live game whose
// string/far-future expiry never booms, and duplicate lobby
// entries started a one-real-player game.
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

test('scramblepotatojunk: junk scramble never mints, NaNs or traps',
  async () => {
    const p = mk(); await grp(p, '.ping');
    p.db.games = { [G]: { scramble: { word: 'peace',
      tier: 'medium', mixed: 'ecape', at: Date.now(),
      durationMs: 75000, minPrize: 999999999,
      maxPrize: 999999999 } } };
    const mint = await grp(p, '.scramble peace');
    assert.doesNotMatch(mint.text, /999,999,999/);
    assert.match(mint.text, /Unknown tier|Unscramble/);
    p.db.games = { [G]: { scramble: { word: 'peace',
      at: 'banana', durationMs: 'banana', minPrize: 'x',
      maxPrize: 'y', mixed: 123 } } };
    const nan = await grp(p, '.scramble peace');
    assert.doesNotMatch(nan.text, /NaN/);
    assert.ok(Number.isFinite(p.user(ME).wallet));
    // Uppercase stored word can never equal the lowercased arg.
    p.db.games = { [G]: { scramble: { word: 'PEACE',
      at: Date.now(), durationMs: 75000, minPrize: 8000,
      maxPrize: 25000, mixed: 'ECAPE' } } };
    assert.doesNotMatch((await grp(p, '.scramble peace')).text,
      /Not it/);
    // Far-future start / endless duration never expires.
    p.db.games = { [G]: { scramble: { word: 'peace',
      at: Date.now() + 1e12, durationMs: 1e12, minPrize: 8000,
      maxPrize: 25000, mixed: 'ecape' } } };
    assert.doesNotMatch((await grp(p, '.scramble zzzzz')).text,
      /Not it/);
  });

test('scramblepotatojunk: junk hotpotato never crashes or traps',
  async () => {
    const p = mk(); await grp(p, '.ping');
    p.db.games = { [G]: { hotpotato: { players: [ME, YOU],
      state: 'live', holder: 123, expiresAt: 'banana' } } };
    assert.doesNotMatch((await grp(p, '.hotpotato status')).text,
      /failed \(internal\)/);
    assert.match((await grp(p, '.hotpotato join')).text, /joined/);
    // Far-future fuse: boom never comes, join trapped forever.
    p.db.games = { [G]: { hotpotato: { players: [ME, YOU],
      state: 'live', holder: ME,
      expiresAt: Date.now() + 1e12 } } };
    assert.match((await grp(p, '.hotpotato join')).text, /joined/);
    // Holder who is not a player: settle paid junk survivors.
    p.db.games = { [G]: { hotpotato: { players: [ME, YOU],
      state: 'live', holder: 'nobody@s.whatsapp.net',
      expiresAt: Date.now() - 1000 } } };
    assert.doesNotMatch((await grp(p, '.hotpotato status')).text,
      /BOOM|Survivors/);
    // Duplicate lobby entries are one real player, not a game.
    p.db.games = { [G]: { hotpotato: { players: [ME, ME],
      state: 'lobby' } } };
    assert.doesNotMatch((await grp(p, '.hotpotato start')).text,
      /HOT POTATO LIVE/);
  });

test('scramblepotatojunk: real scramble and hotpotato still play',
  async () => {
    const p = mk(); await grp(p, '.ping');
    assert.match((await grp(p, '.scramble easy')).text,
      /Unscramble/);
    const word = p.db.games[G].scramble.word;
    assert.match((await grp(p, `.scramble ${word}`)).text,
      /Correct/);
    // Legacy string scramble still answers for its flat prize.
    p.db.games = { [G]: { scramble: 'peace' } };
    assert.match((await grp(p, '.scramble peace')).text,
      /Correct/);
    p.db.games = {};
    assert.match((await grp(p, '.hotpotato join')).text, /joined/);
    assert.match((await grp(p, '.hotpotato join', YOU)).text,
      /joined/);
    assert.match((await grp(p, '.hotpotato start')).text,
      /HOT POTATO LIVE/);
    p.db.games[G].hotpotato.expiresAt = Date.now() - 1;
    assert.match((await grp(p, '.hotpotato status')).text, /BOOM/);
  });
