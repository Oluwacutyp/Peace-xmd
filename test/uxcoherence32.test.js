import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER = '2348000000000@s.whatsapp.net';
const SELF = '2348111111111@s.whatsapp.net';
const BOT = '2348222222222@s.whatsapp.net';
const OTHER = '2348333333333@s.whatsapp.net';
const THIRD = '2348444444444@s.whatsapp.net';
const mk = () => new Peace({ rng: () => 0.5, owner: OWNER });
const rec = (p, jid) => {
  for (const sc of Object.values(p.db.scopes || {}))
    if (sc.users?.[jid]) return sc.users[jid];
  return null;
};
const say = (p, text, extra = {}) => p.handle({
  from: SELF, name: 'Bob', chat: 'g@g.us', text, mentions: [],
  isGroup: true, isAdmin: true, botAdmin: true, botJid: BOT, ...extra });
const as = (p, jid, text, extra = {}) => say(p, text, { from: jid, name: 'X', ...extra });

test('rps: challenger can cancel, escrow refunded, no hostage', async () => {
  const p = mk(); await say(p, '.wallet');
  await as(p, OTHER, '.wallet'); // UX38: played target, stale pin updated
  await say(p, '.rps @o rock 50000', { mentions: [OTHER] });
  assert.equal(rec(p, SELF).wallet, 50000);
  const stranger = await as(p, THIRD, '.rps cancel');
  assert.match(stranger.text, /nothing/i);
  assert.equal(rec(p, SELF).wallet, 50000, 'stranger cannot cancel');
  const r = await say(p, '.rps cancel');
  assert.match(r.text, /cancel/i);
  assert.match(r.text, /refund/i);
  assert.equal(rec(p, SELF).wallet, 100000, 'escrow back');
  // Door kept: a fresh challenge still escrows and settles.
  await say(p, '.rps @o rock 1000', { mentions: [OTHER] });
  assert.equal(rec(p, SELF).wallet, 99000);
});

test('ttt: live pot cannot be overwritten away; resign pays opponent', async () => {
  const p = mk(); await say(p, '.wallet'); await as(p, OTHER, '.wallet');
  await say(p, '.ttt @o 40000', { mentions: [OTHER] });
  await as(p, OTHER, '.ttt accept');
  assert.equal(rec(p, SELF).wallet, 60000);
  assert.equal(rec(p, OTHER).wallet, 60000);
  const hijack = await as(p, THIRD, '.ttt @t 1000', { mentions: [SELF] });
  assert.match(hijack.text, /live|pot|escrow/i);
  assert.match(hijack.text, /nothing/i);
  const overwrite = await say(p, '.ttt @t 1000', { mentions: [THIRD] });
  assert.match(overwrite.text, /nothing/i);
  assert.equal(rec(p, SELF).wallet, 60000, 'pot intact');
  assert.equal(rec(p, OTHER).wallet, 60000, 'pot intact');
  const stranger = await as(p, THIRD, '.ttt resign');
  assert.match(stranger.text, /nothing/i);
  const r = await say(p, '.ttt resign');
  assert.match(r.text, /resign/i);
  assert.equal(rec(p, SELF).wallet, 60000, 'resigner forfeits');
  assert.equal(rec(p, OTHER).wallet, 140000, 'opponent takes pot');
});

test('connect4: live pot cannot be overwritten away; pending cancel + resign doors', async () => {
  const p = mk(); await say(p, '.wallet'); await as(p, OTHER, '.wallet');
  await say(p, '.connect4 @o 40000', { mentions: [OTHER] });
  const cancel = await say(p, '.connect4 cancel');
  assert.match(cancel.text, /cancel/i);
  assert.equal(rec(p, SELF).wallet, 100000, 'no escrow moved pending');
  await say(p, '.connect4 @o 40000', { mentions: [OTHER] });
  await as(p, OTHER, '.connect4 accept');
  assert.equal(rec(p, SELF).wallet, 60000);
  const overwrite = await as(p, OTHER, '.connect4 @t 1000', { mentions: [THIRD] });
  assert.match(overwrite.text, /nothing/i);
  assert.equal(rec(p, SELF).wallet, 60000, 'pot intact');
  assert.equal(rec(p, OTHER).wallet, 60000, 'pot intact');
  const r = await as(p, OTHER, '.connect4 resign');
  assert.match(r.text, /resign/i);
  assert.equal(rec(p, SELF).wallet, 140000, 'opponent takes pot');
  assert.equal(rec(p, OTHER).wallet, 60000, 'resigner forfeits');
});
