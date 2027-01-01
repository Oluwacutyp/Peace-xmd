import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace, priceOf, findItem } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { riddleFor } from '../src/season.js';
const W = 7 * 86400e3;
const mk = (rng = () => 0.5, weeksAgo = 0) => {
  const p = new Peace({ owner: 'o@s.whatsapp.net', rng,
    fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
  p.db.settings.seasonStart = Date.now() - weeksAgo * W;
  return p;
};
const say = (p, t, from = 'a@s.whatsapp.net', name = 'Ada') =>
  p.handle({ from, name, chat: '', text: t });
const seq = (...vals) => { let i = 0; return () => vals[Math.min(i++, vals.length - 1)]; };

test('season map native card: cities, intl, chapters, locker, pass; dates relative to start', async () => {
  const p = mk(() => 0.5, 3); await say(p, '.register');
  const s = await say(p, '.season');
  assert.equal(s.nativeCard, true);
  assert.match(s.text, /GALAXY SEASON/);
  for (const c of ['Lagos', 'Ibadan', 'Port Harcourt', 'Enugu', 'Kano', 'Abuja'])
    assert.match(s.text, new RegExp(c));
  assert.match(s.text, /London/); assert.match(s.text, /Dubai/);
  assert.match(s.text, /Evidence Locker/);
  assert.match(s.text, /Galaxy Pass/);
  assert.match(s.text, /Chapter 3/); // week 3 = current chapter
  assert.match(s.text, /🔒.*Enugu|Enugu.*🔒/); // unlocks week 4
  const lore = await say(p, '.lore');
  assert.match(lore.text, /Chapter 3/);
  assert.ok(lore.text.length > 200, 'real lore text');
});

test('heist lagos: success loot + shard, NO timer; traffic can kill getaway', async () => {
  const p = mk(seq(0, 0.5, 0.5)); await say(p, '.register'); await say(p, '.buy pistol');
  const before = p.user('a@s.whatsapp.net').wallet;
  const h = await say(p, '.heist lagos');
  assert.match(h.text, /success|breached|loot/i);
  assert.ok(p.user('a@s.whatsapp.net').wallet > before);
  assert.match(h.text, /shard/i);
  const again = await say(p, '.heist lagos');
  assert.doesNotMatch(again.text, /again in|cooldown/i); // no artificial timer — forces react instead
  const p2 = mk(seq(0, 0)); await say(p2, '.register'); await say(p2, '.buy pistol');
  const t = await say(p2, '.heist lagos');
  assert.match(t.text, /traffic|go-slow/i);
  assert.equal(p2.user('a@s.whatsapp.net').wallet, 100000 - priceOf(findItem('pistol')), 'traffic fail = no loot kept (100k starter - season-priced pistol)');
});

test('locked city + intl level gate refused honestly', async () => {
  const p = mk(() => 0); await say(p, '.register');
  const locked = await say(p, '.heist enugu');
  assert.match(locked.text, /opens|locked/i);
  const gated = await say(p, '.heist london');
  assert.match(gated.text, /level 9/i);
  await say(p, '.buy pistol');
  const ok = await say(p, '.heist lagos');
  assert.doesNotMatch(ok.text, /again in/i);
});

test('enugu riddle gate: riddle first, wrong refused, right raids', async () => {
  const p = mk(seq(0, 0.5, 0.5), 4); await say(p, '.register'); p.user('a@s.whatsapp.net').level = 10; await say(p, '.buy pistol');
  const r = await say(p, '.heist enugu');
  assert.match(r.text, /riddle/i);
  const wrong = await say(p, '.heist enugu banana');
  assert.match(wrong.text, /wrong|oracle/i);
  assert.match(r.text, /\.heist enugu <answer>/);
  const right = await say(p, `.heist enugu ${riddleFor(4).answer}`);
  assert.match(right.text, /success|breached|loot/i);
});

test('kano needs crew of 5+ gang members', async () => {
  const p = mk(() => 0, 5); await say(p, '.register'); p.user('a@s.whatsapp.net').level = 10;
  const no = await say(p, '.heist kano');
  assert.match(no.text, /crew of 5/i);
  p.db.gangs = { g1: { id: 'g1', name: 'Crew', leader: 'a@s.whatsapp.net',
    members: ['a@s.whatsapp.net', 'b@s.whatsapp.net', 'c@s.whatsapp.net', 'd@s.whatsapp.net', 'e@s.whatsapp.net'],
    wins: 0, losses: 0, treasury: 0 } };
  const yes = await say(p, '.heist kano');
  assert.doesNotMatch(yes.text, /crew of 5/i);
});

test('galaxy pass: buy in-game, abuja +25% and locker breach; shards claim set bonus once', async () => {
  const p = mk(seq(0, 0.5, 0.5), 6); await say(p, '.register');
  const u = p.user('a@s.whatsapp.net'); u.wallet = 200_000_000; u.level = 10; u.items = { pistol: 1 }; u.ammo = 12;
  const pass = await say(p, '.pass');
  assert.match(pass.text, /Galaxy Pass/);
  const buy = await say(p, '.pass buy');
  assert.match(buy.text, /Galaxy Pass/);
  assert.equal(u.wallet, 200_000_000 - 25_000_000);
  const lockerBefore = p.db.seasonLocker ?? 100_000_000;
  const h = await say(p, '.heist abuja');
  assert.match(h.text, /\+25%|pass bonus/i);
  assert.match(h.text, /Evidence Locker/i);
  assert.ok((p.db.seasonLocker ?? 0) < lockerBefore, 'locker pool drained by breach');
  const sh = await say(p, '.shards');
  assert.match(sh.text, /1\/6|shards/i);
  const claim = await say(p, '.shards claim');
  assert.match(claim.text, /need|incomplete|missing/i);
  u.shards = { lagos: 1, ibadan: 1, ph: 1, enugu: 1, kano: 1, abuja: 1 };
  const w0 = u.wallet;
  const c1 = await say(p, '.shards claim');
  assert.ok(u.wallet > w0, c1.text);
  const c2 = await say(p, '.shards claim');
  assert.match(c2.text, /already/i);
});

test('registry: lore/shards primaries, count honest', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['season', 'lore', 'shards', 'pass', 'heist']) assert.ok(names.includes(n), n);
  assert.equal(ALL_COMMANDS.length, 3681);
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});
