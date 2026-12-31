import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { ensureJ } from '../src/jianghu.js';
import { RAID_BOSSES, pickRaidBoss, rollRaidLoot } from '../src/livingworld.js';
import {
  drawFromPool, HANG_WORDS, renderGallows, SCRAMBLE_CONFIG, scrambleWord,
  computeSpeedPrize, TRIVIA_BANK, TRUTH_BANK, DARE_BANK, WYR_BANK, FACTS_BANK,
  JOKES_BANK, PICKUP_BANK, ROAST_BANK, COMPLIMENT_BANK, EIGHTBALL_BANK,
  MATH_TIERS, generateMathQuestion,
} from '../src/gamepools.js';

const mk = (rng = Math.random, extra = {}) => { const p = new Peace({
  owner: 'owner@s.whatsapp.net', rng, ...extra,
}); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const sayAs = (p, from, name, text, extra = {}) => p.handle({
  from, name, chat: 'g@g.us', text, isGroup: true, ...extra,
});
const say = (p, text, extra = {}) => sayAs(p, 'a@s.whatsapp.net', 'Ada', text, extra);

test('expanded banks rotate without immediate repeats', () => {
  assert.ok(HANG_WORDS.length >= 40);
  assert.ok(TRIVIA_BANK.length >= 25);
  assert.ok(TRUTH_BANK.length >= 20);
  assert.ok(DARE_BANK.length >= 20);
  assert.ok(WYR_BANK.length >= 20);
  assert.ok(FACTS_BANK.length >= 20);
  assert.ok(JOKES_BANK.length >= 20);
  assert.ok(PICKUP_BANK.length >= 15);
  assert.ok(ROAST_BANK.length >= 15);
  assert.ok(COMPLIMENT_BANK.length >= 15);
  assert.equal(EIGHTBALL_BANK.length, 20);

  let seed = 0.13;
  const rng = () => { seed = (seed * 16807) % 2147483647 / 2147483647; return seed; };
  const p = mk(rng);
  const sample = ['alpha', 'beta', 'gamma', 'delta'];
  const seen = [];
  for (let i = 0; i < sample.length; i++) seen.push(drawFromPool(p, 'test:pool', sample));
  assert.equal(new Set(seen).size, sample.length);
  const next = drawFromPool(p, 'test:pool', sample);
  assert.notEqual(next, seen[seen.length - 1]);
});

test('hangman blocks repeat guesses and shows visual gallows', async () => {
  const p = mk(() => 0.25);
  const start = await say(p, '.hangman new');
  assert.match(start.text, /\+---+/);
  assert.match(start.text, /Hangman/);

  const g = p.db.games['g@g.us'].hang;
  const wrongLetter = [...'abcdefghijklmnopqrstuvwxyz'].find(ch => !g.word.includes(ch));
  const r1 = await say(p, `.hangman ${wrongLetter}`);
  assert.match(r1.text, /wrong 1\/6/);
  assert.match(r1.text, /O/);
  const r2 = await say(p, `.hangman ${wrongLetter}`);
  assert.match(r2.text, /already tried/i);
  assert.match(r2.text, /wrong 1\/6/);
  assert.equal(renderGallows(6).includes('X'), true);
});

test('scramble twists words, times rounds, and scales prize by speed', async () => {
  assert.notEqual(scrambleWord('diamond', () => 0.1), 'diamond');
  assert.equal(computeSpeedPrize(0, 60_000, 5_000, 15_000), 15_000);
  assert.equal(computeSpeedPrize(60_000, 60_000, 5_000, 15_000), 5_000);
  assert.equal(computeSpeedPrize(30_000, 60_000, 5_000, 15_000), 10_000);

  const p = mk(() => 0.3);
  const start = await say(p, '.scramble hard');
  assert.match(start.text, /Hard/);
  assert.match(start.text, /90s/);
  const active = p.db.games['g@g.us'].scramble;
  assert.ok(SCRAMBLE_CONFIG.hard.words.includes(active.word));
  assert.notEqual(active.mixed, active.word);

  const wrong = await say(p, '.scramble zzzzz');
  assert.match(wrong.text, /Not it.*s left/);

  const before = p.user('a@s.whatsapp.net').wallet;
  active.at = Date.now() - 5_000;
  const win = await say(p, `.scramble ${active.word}`);
  assert.match(win.text, /Correct!/);
  assert.ok(p.user('a@s.whatsapp.net').wallet > before + active.minPrize);

  await say(p, '.scramble easy');
  p.db.games['g@g.us'].scramble.at = Date.now() - 65_000;
  const expired = await say(p, '.scramble guess');
  assert.match(expired.text, /Time's up!/);
});

test('joke falls back cleanly to local rotating bank on fetch error', async () => {
  const p = mk(() => 0.2, { fetchImpl: async () => { throw new Error('offline'); } });
  const r = await say(p, '.joke');
  assert.match(r.text, /😂/);
});

test('tiered math generates solvable rotating questions from easy to impossible', async () => {
  const p = mk(() => 0.42);
  for (const tier of Object.keys(MATH_TIERS)) {
    const q = generateMathQuestion(tier, p.rng, p);
    assert.equal(typeof q.ans, 'number');
    assert.ok(Number.isFinite(q.ans));
    assert.ok(q.prompt.length > 0);
  }
  const start = await say(p, '.maths impossible');
  assert.match(start.text, /IMPOSSIBLE/);
  const live = p.db.math['g@g.us'];
  assert.ok(live);
  assert.match((await say(p, `.ans ${live.ans + 1}`)).text, /Wrong/);
  const before = p.user('b@s.whatsapp.net').wallet;
  const win = await sayAs(p, 'b@s.whatsapp.net', 'Bola', `.ans ${live.ans}`);
  assert.match(win.text, /wins ₦/);
  assert.match(win.text, /Impossible/);
  assert.ok(p.user('b@s.whatsapp.net').wallet >= before + MATH_TIERS.impossible.prize);

  const m2 = await say(p, '.math hard');
  assert.match(m2.text, /HARD/);
  assert.match((await say(p, '.math tiers')).text, /impossible/);
  assert.ok(ALL_COMMANDS.some(c => c.name === 'maths'));
});

test('raid spawns varied bosses, shares loot across raiders, rolls RPG drops, keeps final-blow bonus', async () => {
  assert.ok(RAID_BOSSES.length >= 6);
  const b1 = pickRaidBoss({ tick: 0, lastBoss: 'Ironhide Boar King' }, () => 0.0);
  assert.notEqual(b1.name, 'Ironhide Boar King');

  const seq = [0.2, 0.5, 0.99, 0.3, 0.7, 0.1, 0.6];
  let idx = 0;
  const p = mk(() => seq[idx++ % seq.length]);
  const uA = p.user('a@s.whatsapp.net', 'Ada'); ensureJ(uA).energy = 100;
  const uB = p.user('b@s.whatsapp.net', 'Bola'); ensureJ(uB).energy = 100;
  const wA0 = uA.wallet, wB0 = uB.wallet;

  const start = await say(p, '.raid start');
  assert.match(start.text, /RAID BOSS/);
  p.db.world.raid.hp = 5000;
  await say(p, '.raid attack'); // Ada contributes first
  p.db.world.raid.hp = 1;
  const kill = await sayAs(p, 'b@s.whatsapp.net', 'Bola', '.raid attack'); // Bola gets final blow
  assert.match(kill.text, /SLAIN/);
  assert.match(kill.text, /FINAL BLOW/);
  assert.match(kill.text, /Ada/);
  assert.match(kill.text, /Bola/);
  assert.ok(uA.wallet > wA0, 'contributor should get shared payout');
  assert.ok(uB.wallet > wB0, 'final blow player should get payout + bonus');

  // Direct weighted loot roll test: legendary equips real gear
  const lucky = mk(() => 0.985);
  const lu = lucky.user('l@s.whatsapp.net', 'Lucky');
  const lj = ensureJ(lu);
  const drop = rollRaidLoot(lucky, lu, lj, { level: 3, rarityBoost: 0 }, false);
  assert.match(drop, /Legendary/);
  assert.ok(lj.weapon || lj.armor);
});
