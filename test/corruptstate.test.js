// Corrupted persisted/imported state must never render negative
// wallet or NaN XP, and a repaired balance is named as repaired —
// never presented as a vouched-for balance.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true });
const userOf = p => p.db.scopes['group:g@g.us'].users['a@s.whatsapp.net'];

test('corrupt wallet/bank/xp/level repaired honestly, renders clean', async () => {
  const p = make(); await say(p, '.wallet');
  const u = userOf(p);
  u.wallet = -5000; u.bank = 'x'; u.xp = 'y'; u.level = 'z';
  const w = await say(p, '.wallet');
  assert.doesNotMatch(w.text, /NaN|₦-/);
  assert.match(w.text, /state repaired/i);
  assert.match(w.text, /not a balance we can vouch/i);
  assert.equal(userOf(p).wallet, 0);
  assert.equal(userOf(p).level, 1);
  for (const c of ['.shop weapons', '.profile', '.leaderboard']) {
    const r = await say(p, c);
    assert.doesNotMatch(r.text, /NaN|₦-/, c);
  }
  assert.match((await say(p, '.profile')).text, /Level 1 · 0\/1000 XP/);
});

test('healthy state untouched, no repair note', async () => {
  const p = make(); await say(p, '.wallet');
  const before = userOf(p).wallet;
  const w = await say(p, '.wallet');
  assert.equal(userOf(p).wallet, before);
  assert.doesNotMatch(w.text, /state repaired/i);
});

test('charsave import with corrupt numerics never poisons state', async () => {
  const { createHmac } = await import('node:crypto');
  const p = make(); await say(p, '.wallet');
  const before = userOf(p).wallet;
  await say(p, '.charsave export'); // seats per-host secret
  const secret = p.db.settings.charsaveSecret;
  assert.ok(secret);
  const payload = Buffer.from(JSON.stringify({ v: 2, name: 'Ada',
    wallet: 'x', bank: -9, safe: null, level: 'z', xp: 'y',
    items: { pistol: 'q' }, jianghu: { realm: 0, stage: 1 },
    nonce: 'corrupt1', trust: 'untrusted' })).toString('base64url');
  const sum = createHmac('sha256', secret).update(payload).digest('hex').slice(0, 16);
  const imp = await say(p, `.charsave import PEACE1.${payload}.${sum}`);
  assert.doesNotMatch(imp.text, /NaN/);
  assert.equal(userOf(p).wallet, before);
  assert.ok(Number.isFinite(userOf(p).level) && userOf(p).level >= 1);
  assert.ok(Number.isFinite(userOf(p).xp));
  const w = await say(p, '.wallet');
  assert.doesNotMatch(w.text, /NaN|₦-/);
});
