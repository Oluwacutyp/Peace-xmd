// Self-command mode: owner testing from the bot account's own self-chat.
// Live bug 2026-12-31: paired + owner personal replies fine, but every
// fromMe message was dropped, so .menu in self-chat got silence.
import test from 'node:test';
import assert from 'node:assert/strict';
import { isSelfChatKey, SelfCommandGuard, normalizeJid } from '../src/selfchat.js';
import { Peace } from '../src/engine.js';

const BOT = '2348083508163@s.whatsapp.net';
const BOT_LID = '123456789012345@lid';
const user = { id: '2348083508163:12@s.whatsapp.net', lid: BOT_LID };

test('self-chat recognised by own number (device suffix stripped) and own LID', () => {
  assert.equal(normalizeJid(user.id), BOT);
  assert.equal(isSelfChatKey({ remoteJid: BOT, fromMe: true }, user), true);
  assert.equal(isSelfChatKey({ remoteJid: BOT_LID, fromMe: true }, user), true);
  // LID-addressed chat carrying the phone JID as alt (Baileys 7 shape)
  assert.equal(isSelfChatKey(
    { remoteJid: BOT_LID, remoteJidAlt: BOT, fromMe: true }, { id: user.id }), true);
  assert.equal(isSelfChatKey(
    { remoteJid: BOT, remoteJidAlt: BOT_LID, fromMe: true }, { lid: BOT_LID }), true);
});

test('fromMe anywhere else is NOT self-chat (groups, other DMs, status)', () => {
  assert.equal(isSelfChatKey({ remoteJid: '120363@g.us', fromMe: true }, user), false);
  assert.equal(isSelfChatKey(
    { remoteJid: '2348065574087@s.whatsapp.net', fromMe: true }, user), false);
  assert.equal(isSelfChatKey({ remoteJid: 'status@broadcast', fromMe: true }, user), false);
  assert.equal(isSelfChatKey({ remoteJid: BOT, fromMe: false }, user), false);
  assert.equal(isSelfChatKey({ remoteJid: BOT, fromMe: true }, null), false);
});

test('guard admits dot commands only', () => {
  const g = new SelfCommandGuard();
  assert.equal(g.admit({ id: 'A1', body: '.menu' }).ok, true);
  assert.equal(g.admit({ id: 'A2', body: '  .house  ' }).ok, true);
  assert.equal(g.admit({ id: 'A3', body: 'hello' }).ok, false);
  assert.equal(g.admit({ id: 'A4', body: '!menu' }).ok, false);
  assert.equal(g.admit({ id: 'A5', body: '. menu' }).ok, true); // dot+space tolerated (owner 2026-12-31), engine known-check gates
  assert.equal(g.admit({ id: 'A6', body: '' }).ok, false);
});

test('guard dedupes redelivered message ids', () => {
  const g = new SelfCommandGuard();
  assert.equal(g.admit({ id: 'D1', body: '.ping' }).ok, true);
  assert.equal(g.admit({ id: 'D1', body: '.ping' }).ok, false);
  assert.equal(g.admit({ id: 'D2', body: '.ping' }).ok, true);
});

test('loop guard: bot-sent ids never re-enter, even after restart (persisted)', () => {
  const persisted = [];
  const g = new SelfCommandGuard({ onSent: ids => persisted.push(...ids) });
  g.noteSent('BOTMSG1');
  assert.equal(g.admit({ id: 'BOTMSG1', body: '.menu' }).ok, false);
  assert.deepEqual(persisted, ['BOTMSG1']);
  const g2 = new SelfCommandGuard({ sentIds: persisted }); // restart
  assert.equal(g2.admit({ id: 'BOTMSG1', body: '.menu' }).ok, false);
});

test('loop guard: bot reply text echo consumed once, owner retype still works', () => {
  const g = new SelfCommandGuard();
  g.noteSentText('.menu'); // e.g. .echo .menu reply, echo races the send ack
  assert.equal(g.admit({ id: 'E1', body: '.menu' }).ok, false); // the echo
  assert.equal(g.admit({ id: 'E2', body: '.menu' }).ok, true);  // owner again
});

test('loop guard: house footer / button footer / signature never re-enter', () => {
  const g = new SelfCommandGuard();
  assert.equal(g.admit({ id: 'F1',
    body: '.house\n\n✦ Think Creativity · Think Peace ✦\nPowered by peacethefirst' }).ok, false);
  assert.equal(g.admit({ id: 'F2',
    body: '🥷 menu\n\n.menu jianghu  ·  .menu economy  ·  .house' }).ok, false);
  assert.equal(g.admit({ id: 'F3',
    body: '.menu\n\n.menu jianghu  ·  .house' }).ok, false);
});

test('non-owner users get replies (public default, no owner-only lock)', async () => {
  const p = new Peace({ owner: '2348065574087' }); // bare number, as deployed env
  const stranger = '2347011112222@s.whatsapp.net';
  const menu = await p.handle({ from: stranger, chat: stranger, text: '.menu' });
  assert.ok(menu?.text?.length > 20, 'stranger .menu replies');
  const ping = await p.handle({ from: stranger, chat: stranger, text: '.ping' });
  assert.ok(ping?.text, 'stranger .ping replies');
  assert.equal(p.db.settings.mode, 'public');
});

test('bare-number PEACE_OWNER is recognised as owner (deployed env shape)', async () => {
  const p = new Peace({ owner: '2348065574087' });
  assert.equal(p.owner, '2348065574087@s.whatsapp.net');
  const out = await p.handle({ from: '2348065574087@s.whatsapp.net',
    chat: '2348065574087@s.whatsapp.net', text: '.mode' });
  assert.match(out.text, /public|self/i);
  assert.doesNotMatch(out.text, /owner only/i);
  const stranger = await p.handle({ from: '2347011112222@s.whatsapp.net',
    chat: '2347011112222@s.whatsapp.net', text: '.mode self' });
  assert.match(stranger.text, /owner only/i);
});
