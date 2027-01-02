import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER = '2348000000000@s.whatsapp.net';
const SELF = '2348111111111@s.whatsapp.net';
const BOT = '2348222222222@s.whatsapp.net';
const OTHER = '2348333333333@s.whatsapp.net';
const mk = () => new Peace({ rng: () => 0.5, owner: OWNER });
const rec = (p, jid) => {
  for (const sc of Object.values(p.db.scopes || {}))
    if (sc.users?.[jid]) return sc.users[jid];
  return null;
};
const say = (p, text, extra = {}) => p.handle({
  from: SELF, name: 'Bob', chat: 'g@g.us', text, mentions: [],
  isGroup: true, isAdmin: true, botAdmin: true, botJid: BOT, ...extra });

test('rps: Peace cannot hold your escrow hostage', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const extra of [{ mentions: [BOT] }, { quotedFrom: BOT }]) {
    const r = await say(p, '.rps @x rock 50000', extra);
    assert.match(r.text, /Peace itself/i);
    assert.match(r.text, /nothing/i);
  }
  assert.equal(rec(p, SELF).wallet, 100000, 'no escrow locked');
  assert.equal(rec(p, BOT), null, 'no seeded Peace account');
  // Door kept: PvP vs a person still escrows and settles.
  // UX38: the person must have played — a stranger challenge
  // locks no escrow. Stale pin updated to a played target.
  await say(p, '.wallet', { from: OTHER, name: 'Ola' });
  const ok = await say(p, '.rps @other rock 1000', { mentions: [OTHER] });
  assert.match(ok.text, /RPS challenge/);
  assert.equal(rec(p, SELF).wallet, 99000);
});

test('ttt/connect4: Peace is not a PvP opponent, no dead challenge', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const cmd of ['.ttt @x 1000', '.connect4 @x 1000']) {
    const r = await say(p, cmd, { mentions: [BOT] });
    assert.match(r.text, /Peace itself/i, cmd);
    assert.match(r.text, /nothing/i, cmd);
  }
  const q = await say(p, '.ttt 1000', { quotedFrom: BOT });
  assert.match(q.text, /Peace itself/i);
  assert.equal(rec(p, SELF).wallet, 100000);
  assert.equal(rec(p, BOT), null, 'no seeded Peace account');
  // Doors kept: challenging a person still opens (UX38:
  // played target; stale pin updated).
  await say(p, '.wallet', { from: OTHER, name: 'Ola' });
  assert.match((await say(p, '.ttt @other 1000', { mentions: [OTHER] })).text, /TTT challenge/);
  assert.match((await say(p, '.connect4 @other 1000', { mentions: [OTHER] })).text, /CONNECT 4 challenge/);
});

test('solo doors kept: rps/ttt vs Devon still play free', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.rps rock')).text, /Devon/);
  assert.match((await say(p, '.ttt')).text, /Your move/);
  assert.equal(rec(p, SELF).wallet, 100000);
});
