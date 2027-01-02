// Scene-delta-door seed 2 (shield family): a refusal a database
// could print fails. Exact remaining + voice + alternative/commit
// door, zero-token prewritten, no reference wording.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const G = '123@g.us', A = '234801@s.whatsapp.net', B = '234802@s.whatsapp.net';
const mk = () => new Peace({ owner: '234800@s.whatsapp.net', rng: () => 0.5 });
const say = (p, from, text, extra = {}) =>
  p.handle({ from, name: from === A ? 'Ada' : 'Bola', chat: G, text,
    isGroup: true, isAdmin: true, botAdmin: true, mentions: [], ...extra });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const scoped = (p, id) => p.db.scopes['group:' + G].users[id];

test('scenedelta2: newbie shield names exact remaining, voice, rival door', async () => {
  const p = mk();
  await say(p, B, '.wallet'); await say(p, A, '.wallet');
  const a = scoped(p, A), b = scoped(p, B);
  a.wallet = 9000000; a.units = { assassin: 10 }; a.items = { pistol: 1 };
  b.wallet = 100000; b.created = Date.now() - 17 * 3600e3; // 31h of 48h left
  for (const cmd of ['.rob @x', '.clash @x', '.shoot @x']) {
    const r = await say(p, A, cmd, { mentions: [B] });
    assert.match(r.text, /newbie shield/i, cmd);
    assert.match(r.text, /31h/, `${cmd} exact remaining: ${r.text}`);
    assert.match(r.text, /giant|dwarf|farm|newcomer/i, `${cmd} voice`);
    assert.match(r.text, /strike|attack/i, `${cmd} early-lift condition`);
    assert.ok(ids(r).includes('.topmembers'),
      `${cmd} alternative door (rival your size): ${ids(r)}`);
  }
  const shot = await say(p, A, '.shoot @x', { mentions: [B] });
  assert.match(shot.text, /No ammo spent/);
  // shieldUntil branch (arrival shield): exact h+m, not a rounded day count
  b.attackedFirst = true; b.shieldUntil = Date.now() + 5.5 * 3600e3;
  const r2 = await say(p, A, '.rob @x', { mentions: [B] });
  assert.match(r2.text, /5h 30m/, `shieldUntil exact: ${r2.text}`);
  assert.ok(ids(r2).includes('.topmembers'));
});

test('scenedelta2: rob broke/vault/usage refusals have voice, exacts, doors', async () => {
  const p = mk();
  await say(p, B, '.wallet'); await say(p, A, '.wallet');
  const a = scoped(p, A), b = scoped(p, B);
  a.items = { pistol: 1 };
  b.created = 1; b.wallet = 2500; b.bank = 80000;
  const broke = await say(p, A, '.rob @x', { mentions: [B] });
  assert.match(broke.text, /2,500/, 'exact pocket');
  assert.match(broke.text, /10,000/, 'exact threshold');
  assert.match(broke.text, /pocket|echo|dry|empty/i, 'voice');
  assert.match(broke.text, /vault/i, 'alternative: the bank is fat');
  assert.match(broke.text, /80,000/, 'exact alternative pool');
  assert.ok(ids(broke).includes('.topmembers'), 'richer-rival door');
  b.wallet = 50000; b.bank = 3000;
  const vault = await say(p, A, '.rob @x vault', { mentions: [B] });
  assert.match(vault.text, /3,000/, 'exact vault');
  assert.match(vault.text, /10,000/);
  assert.match(vault.text, /street|pocket|wallet/i, 'alternative pool named');
  assert.ok(ids(vault).includes('.topmembers'));
  const usage = await say(p, A, '.rob');
  assert.doesNotMatch(usage.text, /^Usage:/, 'not a bare usage receipt');
  assert.match(usage.text, /tag|mention|name/i, 'teaches the form');
  assert.match(usage.text, /\.rob @/);
  const clashUsage = await say(p, A, '.clash');
  assert.doesNotMatch(clashUsage.text, /^Usage:/);
  assert.match(clashUsage.text, /tag|mention|name/i);
});

test('scenedelta2: clan raid + gangwar ambush shield bounce exact remaining', async () => {
  const p = mk();
  await say(p, A, '.gang create Night Owls');
  await say(p, B, '.gang create Day Hawks');
  const foe = p.db.gangs['day-hawks'];
  foe.treasury = 5000000; foe.shieldUntil = Date.now() + 7.25 * 3600e3;
  const raid = await say(p, A, '.clan raid day-hawks');
  assert.match(raid.text, /vault shield is ACTIVE/);
  assert.match(raid.text, /7h 15m/, `raid exact remaining: ${raid.text}`);
  assert.match(raid.text, /heat \+3/);
  assert.ok(ids(raid).includes('.gang list'), 'alternative target door');
  const p2 = mk();
  await say(p2, A, '.gang create Night Owls');
  await say(p2, B, '.gang create Day Hawks');
  p2.db.gangs['day-hawks'].shieldUntil = Date.now() + 2.5 * 3600e3;
  const amb = await say(p2, A, '.gangwar ambush day-hawks');
  assert.match(amb.text, /shield ACTIVE/);
  assert.match(amb.text, /2h 30m/, `ambush exact remaining: ${amb.text}`);
  assert.ok(ids(amb).includes('.gang list'));
});

test('scenedelta2: clan shield buy refusals exacts, shortfall, rank door', async () => {
  const p = mk();
  await say(p, A, '.gang create Night Owls');
  const g = p.db.gangs['night-owls'];
  g.treasury = 400000;
  const poor = await say(p, A, '.clan shield');
  assert.match(poor.text, /600,000/, `exact shortfall: ${poor.text}`);
  assert.match(poor.text, /deposit/i, 'commit door named');
  assert.ok(ids(poor).some(id => id.startsWith('.clan deposit')),
    `deposit button: ${ids(poor)}`);
  g.shieldUntil = Date.now() + 3.5 * 3600e3;
  const active = await say(p, A, '.clan shield');
  assert.match(active.text, /already ACTIVE/);
  assert.match(active.text, /3h 30m/, `exact remaining: ${active.text}`);
  assert.match(active.text, /bounce|raid/i, 'consequence while it holds');
  // rank refusal: a fresh operative cannot raise the shield
  await say(p, B, '.gang join night-owls');
  const rank = await say(p, B, '.clan shield');
  assert.match(rank.text, /Lieutenant/);
  assert.match(rank.text, /promot|earn|climb|rank/i, 'how the door opens');
  assert.ok(ids(rank).includes('.clan'), 'clan door');
});
