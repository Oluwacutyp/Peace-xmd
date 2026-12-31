import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureWorld, worldMods, SEASONS } from '../src/worldstate.js';
import { TRIVIA_BANK, TRUTH_BANK, DARE_BANK, WYR_BANK, FACTS_BANK, HANG_WORDS,
  PICKUP_BANK, ROAST_BANK, COMPLIMENT_BANK, WORDLE_WORDS, RIDDLE_BANK, EMOJI_BANK } from '../src/gamepools.js';

const mk = (rng = () => 0.5) => { const p = new Peace({ owner: 'owner@s.whatsapp.net', rng }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const sayAs = (p, from, name, text, extra = {}) => p.handle({ from, name, chat: 'g@g.us', text, isGroup: true, ...extra });
const say = (p, text, extra = {}) => sayAs(p, 'a@s.whatsapp.net', 'Ada', text, extra);
const B = 'b@s.whatsapp.net';

test('season/event/faction modifiers are wired, not display-only', async () => {
  const p = mk();
  const w = ensureWorld(p);
  w.season = 3; // Winter Tribulation qi 1.2
  assert.equal(SEASONS[3].qi, 1.2);
  assert.ok(worldMods(w).qi > 1);
  w.season = 0; assert.ok(worldMods(w).loot > 1);
  w.season = 1; assert.ok(worldMods(w).contract > 1);
  // cultivate gains more qi in winter than spring, same rng
  const gains = [];
  for (const season of [0, 3]) {
    const q = mk(() => 0.5); const ww = ensureWorld(q); ww.season = season; ww.event = 'festival';
    const u = q.user('a@s.whatsapp.net'); ensureJ(u).energy = 100;
    const before = ensureJ(u).qi + (ensureJ(u).bankedQi || 0);
    await say(q, '.cultivate');
    gains.push(ensureJ(u).qi + (ensureJ(u).bankedQi || 0) - before);
  }
  assert.ok(gains[1] > gains[0], `winter qi ${gains[1]} > spring ${gains[0]}`);
  // faction mood moves market sell price
  const q = mk(); const ww = ensureWorld(q);
  const u = q.user('a@s.whatsapp.net'); const j = ensureJ(u); j.mats.ore = 10;
  ww.factions.merchants.mood = 100;
  const before = u.wallet;
  const r = await say(q, '.market sell ore 1');
  assert.ok(u.wallet - before > ww.prices.ore * 0.9, r.text);
  assert.match(r.text, /mood|territory|bonus/i);
});

test('auto-rotate seasons/events lazily with chronicle + world effects', () => {
  const p = mk(); const w = ensureWorld(p);
  w.season = 0; w.event = 'festival';
  w.seasonAt = Date.now() - 8 * 24 * 3600e3; // > 7d season
  w.eventAt = Date.now() - 25 * 3600e3;      // > 24h event
  const herbsBefore = w.prices.herbs;
  ensureWorld(p);
  assert.notEqual(w.season, 0);
  assert.notEqual(w.event, 'festival');
  assert.ok(w.chronicle.some(c => /season|event/i.test(c)), w.chronicle.join('|'));
  // drought spikes herbs / beasttide spawns raid, via forced turn
  const p2 = mk(); const w2 = ensureWorld(p2);
  w2.event = 'war'; w2.eventAt = Date.now() - 25 * 3600e3; w2.seasonAt = Date.now();
  // war -> next event in rotation; keep turning until drought or beasttide seen with effect
  let sawEffect = false;
  for (let i = 0; i < 4 && !sawEffect; i++) {
    const hp = w2.prices.herbs, raid = w2.raid;
    w2.eventAt = Date.now() - 25 * 3600e3; ensureWorld(p2);
    if (w2.event === 'drought' && w2.prices.herbs > hp) sawEffect = true;
    if (w2.event === 'beasttide' && w2.raid && w2.raid !== raid) sawEffect = true;
  }
  assert.ok(sawEffect, `event=${w2.event} herbs=${w2.prices.herbs} raid=${!!w2.raid}`);
});

test('territory passive bonuses + treasury trickle claim', async () => {
  const p = mk(); const w = ensureWorld(p);
  const u = p.user('a@s.whatsapp.net'); const j = ensureJ(u);
  j.sect = 'azure'; // righteous faction
  w.territory.qinghe = 'righteous'; w.territory.bamboo = 'righteous';
  j.territoryClaimAt = Date.now() - 2 * 24 * 3600e3;
  const before = u.wallet;
  const r = await say(p, '.territory claim');
  assert.ok(u.wallet > before, r.text);
  assert.match(r.text, /trickle|treasury/i);
  const r2 = await say(p, '.territory');
  assert.match(r2.text, /bonus|trickle|tax|yield/i);
});

test('.nextmove hub gives 3 state-aware actions', async () => {
  const p = mk(); const w = ensureWorld(p);
  await say(p, '.raid start');
  const r = await say(p, '.nextmove');
  assert.match(r.text, /raid/i);
  assert.ok((r.text.match(/^\d\./gm) || []).length >= 3, r.text);
  const r2 = await say(p, '.today');
  assert.match(r2.text, /energy|season|market|quest/i);
});

test('pools expanded big with rotation banks for new games', () => {
  assert.ok(TRIVIA_BANK.length >= 50, TRIVIA_BANK.length);
  assert.ok(TRUTH_BANK.length >= 35 && DARE_BANK.length >= 35 && WYR_BANK.length >= 35);
  assert.ok(FACTS_BANK.length >= 40 && HANG_WORDS.length >= 70);
  assert.ok(PICKUP_BANK.length >= 30 && ROAST_BANK.length >= 30 && COMPLIMENT_BANK.length >= 30);
  assert.ok(WORDLE_WORDS.length >= 60 && RIDDLE_BANK.length >= 25 && EMOJI_BANK.length >= 25);
  assert.ok(WORDLE_WORDS.every(w => /^[a-z]{5}$/.test(w)));
});

test('PvP ttt wager escrow settles, gamestats tracked', async () => {
  const p = mk();
  const a = p.user('a@s.whatsapp.net'), b = p.user(B);
  a.wallet = 100000; b.wallet = 100000;
  let r = await say(p, '.ttt @b 10000', { mentions: [B] });
  assert.match(r.text, /challenge|accept/i);
  r = await sayAs(p, B, 'Bola', '.ttt accept');
  assert.match(r.text, /escrow|pot|move/i);
  assert.equal(a.wallet, 90000); assert.equal(b.wallet, 90000);
  // X:1 O:4 X:2 O:5 X:3 wins
  for (const [from, name, mv] of [['a@s.whatsapp.net','Ada',1],[B,'Bola',4],['a@s.whatsapp.net','Ada',2],[B,'Bola',5],['a@s.whatsapp.net','Ada',3]])
    r = await sayAs(p, from, name, `.ttt ${mv}`);
  assert.match(r.text, /win/i);
  assert.equal(a.wallet, 110000); assert.equal(b.wallet, 90000);
  const gs = await say(p, '.gamestats');
  assert.match(gs.text, /win/i); assert.match(gs.text, /1/);
  const top = await say(p, '.topgames');
  assert.match(top.text, /Ada|Bola/);
});

test('PvP rps wager escrow settles', async () => {
  const p = mk();
  const a = p.user('a@s.whatsapp.net'), b = p.user(B);
  a.wallet = 50000; b.wallet = 50000;
  let r = await say(p, '.rps @b rock 5000', { mentions: [B] });
  assert.match(r.text, /challenge/i);
  assert.equal(a.wallet, 45000);
  r = await sayAs(p, B, 'Bola', '.rps scissors');
  assert.match(r.text, /win/i);
  assert.equal(a.wallet, 55000); assert.equal(b.wallet, 45000);
});

test('wordle riddle emojiguess flows pay out', async () => {
  const p = mk(() => 0.1);
  let r = await say(p, '.wordle new');
  assert.match(r.text, /wordle/i);
  const word = p.db.games['g@g.us'].wordle.word;
  const before = p.user('a@s.whatsapp.net').wallet;
  r = await say(p, `.wordle ${word}`);
  assert.match(r.text, /🟩/); assert.ok(p.user('a@s.whatsapp.net').wallet > before);
  r = await say(p, '.riddle');
  assert.match(r.text, /riddle/i);
  const ans = p.db.games['g@g.us'].riddle.a[0];
  r = await say(p, `.riddle ${ans}`);
  assert.match(r.text, /correct|win/i);
  r = await say(p, '.emojiguess');
  const eans = p.db.games['g@g.us'].emoji.a[0];
  r = await say(p, `.emojiguess ${eans}`);
  assert.match(r.text, /correct|win/i);
});

test('connect4 PvP and hotpotato flows', async () => {
  const p = mk();
  const a = p.user('a@s.whatsapp.net'), b = p.user(B);
  let r = await say(p, '.connect4 @b', { mentions: [B] });
  assert.match(r.text, /challenge|accept/i);
  r = await sayAs(p, B, 'Bola', '.connect4 accept');
  assert.match(r.text, /🔴|🟡|⚪/);
  // A drops col1 x4 interleaved B col2
  for (const [from, name, col] of [['a@s.whatsapp.net','Ada',1],[B,'Bola',2],['a@s.whatsapp.net','Ada',1],[B,'Bola',2],['a@s.whatsapp.net','Ada',1],[B,'Bola',2],['a@s.whatsapp.net','Ada',1]])
    r = await sayAs(p, from, name, `.connect4 ${col}`);
  assert.match(r.text, /win|four/i);
  // hotpotato
  r = await say(p, '.hotpotato join');
  r = await sayAs(p, B, 'Bola', '.hotpotato join');
  r = await say(p, '.hotpotato start');
  assert.match(r.text, /potato|holder|pass/i);
  const hp = p.db.games['g@g.us'].hotpotato;
  hp.expiresAt = Date.now() - 1000;
  r = await say(p, '.hotpotato status');
  assert.match(r.text, /boom|explod|burn/i);
});

test('registry carries new commands, no collisions', () => {
  for (const n of ['nextmove','today','wordle','riddle','connect4','emojiguess','hotpotato','gamestats','topgames'])
    assert.ok(ALL_COMMANDS.some(c => c.name === n || (c.aliases||[]).includes(n)), n);
  const seen = new Set(); let dup = 0;
  for (const c of ALL_COMMANDS) for (const n of [c.name, ...(c.aliases || [])]) { if (seen.has(n)) dup++; seen.add(n); }
  assert.equal(dup, 0);
});
