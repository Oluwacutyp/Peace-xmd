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

test('rob/clash/shoot: yourself and Peace are not loot, no XP/record farm', async () => {
  const p = mk(); await say(p, '.wallet');
  const me = rec(p, SELF); me.items.pistol = 1; me.ammo = 5;
  for (const t of [SELF, BOT]) {
    for (const cmd of ['.rob @x', '.clash @x', '.shoot @x']) {
      const r = await say(p, cmd, { mentions: [t] });
      assert.match(r.text, /yourself|Peace itself/i, `${cmd} -> ${t}`);
      assert.match(r.text, /nothing/i, `${cmd} -> ${t}`);
    }
  }
  assert.equal(me.wallet, 100000);
  assert.equal(me.wins, 0); assert.equal(me.losses, 0);
  assert.equal(me.ammo, 5); assert.equal(me.xp || 0, 0);
  assert.equal(me.heat || 0, 0);
  assert.equal(rec(p, BOT), null, 'no seeded Peace account created');
  // Door kept: clashing another player still fights.
  await p.handle({ from: OTHER, name: 'Ada', chat: 'g@g.us', text: '.wallet',
    mentions: [], isGroup: true, botJid: BOT });
  rec(p, OTHER).created = Date.now() - 10 * 864e5;
  const ok = await say(p, '.clash @other', { mentions: [OTHER] });
  assert.match(ok.text, /CLASH/);
});

test('give: Peace is not a wallet, nothing sent, no seeded account', async () => {
  const p = mk(); await say(p, '.wallet');
  const r = await say(p, '.give @x 1000', { mentions: [BOT] });
  assert.match(r.text, /Peace itself/i);
  assert.match(r.text, /nothing sent/i);
  assert.equal(rec(p, SELF).wallet, 100000);
  assert.equal(rec(p, BOT), null, 'no seeded Peace account created');
  // servercap29: give reads an existing operative only.
  await say(p, '.wallet', { from: OTHER, name: 'Ada' });
  const ok = await say(p, '.give @other 1000', { mentions: [OTHER] });
  assert.match(ok.text, /Bob → .*₦1,000/);
  assert.equal(rec(p, SELF).wallet, 99000);
});

test('joint: Peace is neither ally nor target, no dead invite', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const mentions of [[BOT, OTHER], [OTHER, BOT]]) {
    const r = await say(p, '.joint @a @b', { mentions });
    assert.match(r.text, /Peace itself/i);
    assert.match(r.text, /nothing|no invite/i);
  }
  const q = await say(p, '.joint @other', { mentions: [OTHER], quotedFrom: BOT });
  assert.match(q.text, /Peace itself/i);
  assert.deepEqual(p.db.jointInvites || {}, {});
  assert.equal(rec(p, BOT), null, 'no seeded Peace account created');
  // servercap29: joint reads existing operatives only.
  await say(p, '.wallet', { from: OTHER, name: 'Ada' });
  await say(p, '.wallet', { from: THIRD, name: 'Tola' });
  const ok = await say(p, '.joint @other @third', { mentions: [OTHER, THIRD] });
  assert.match(ok.text, /JOINT CLASH INVITE/);
});
