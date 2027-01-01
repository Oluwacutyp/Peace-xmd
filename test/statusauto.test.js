import test from 'node:test';
import assert from 'node:assert';
import { handleStatusAuto, pickStatusEmoji, statusTextOf,
  isStatusPost } from '../src/statusauto.js';
import { Peace } from '../src/engine.js';

const OWNER = '2348065574087@s.whatsapp.net';
const say = (p, text) => p.handle({ from: OWNER, chat: OWNER, text,
  isGroup: false, isOwner: true });

const statusMsg = (over = {}) => ({
  key: { remoteJid: 'status@broadcast', id: 'ST1', fromMe: false,
    participant: '123456789@lid',
    participantAlt: '2348012345678@s.whatsapp.net' },
  messageTimestamp: Math.floor(Date.now() / 1000),
  message: { imageMessage: { caption: 'Happy birthday to me 🎂' } },
  ...over });

function fakeSock(failFirstReact = false) {
  const calls = { receipt: [], read: [], react: [] };
  let reactTries = 0;
  return { calls,
    sendReceipt: async (...a) => { calls.receipt.push(a); },
    readMessages: async k => { calls.read.push(k); },
    sendMessage: async (jid, content, opts) => {
      calls.react.push([jid, content, opts]);
      if (failFirstReact && ++reactTries === 1) throw new Error('lid fanout');
      return { key: { id: 'R1' } };
    } };
}

test('append backlog status: explicit read receipt class=status + content emoji, LID alt in statusJidList', async () => {
  const sock = fakeSock();
  const db = { settings: { autoview: true, autolike: true } };
  const r = await handleStatusAuto({ sock, db, msg: statusMsg(), type: 'append' });
  assert.equal(r.viewed, true);
  assert.equal(r.reacted, '🎂'); // birthday caption -> content emoji
  assert.deepEqual(sock.calls.receipt[0],
    ['status@broadcast', '2348012345678@s.whatsapp.net', ['ST1'], 'read', 'status']); // alt-first receipt too
  assert.equal(sock.calls.read.length, 0); // not privacy-gated readMessages
  assert.deepEqual(sock.calls.react[0][2].statusJidList,
    ['2348012345678@s.whatsapp.net']); // phone alt, not @lid
  assert.equal(sock.calls.react[0][1].react.key.participant, '123456789@lid');
  // dedupe: same status again does nothing
  const r2 = await handleStatusAuto({ sock, db, msg: statusMsg(), type: 'notify' });
  assert.equal(r2.skipped, 'seen');
  assert.equal(sock.calls.react.length, 1);
  assert.equal(db.statusAuto.last.reacted, '🎂');
});

test('react fanout failure retries with participant jid, errors logged not silent', async () => {
  const sock = fakeSock(true);
  const db = { settings: { autolike: true, statusReactMode: 'fixed',
    statusReactEmoji: '🔥' } };
  const r = await handleStatusAuto({ sock, db, msg: statusMsg(), type: 'notify' });
  assert.equal(r.reacted, '🔥');
  assert.equal(sock.calls.react.length, 2);
  assert.deepEqual(sock.calls.react[1][2].statusJidList, ['123456789@lid']);
});

test('emoji modes: random pool, fixed, content keywords + media fallback', () => {
  assert.equal(pickStatusEmoji({ settings: { statusReactMode: 'random' },
    msg: statusMsg(), rng: () => 0 }), '❤️');
  assert.equal(pickStatusEmoji({ settings: { statusReactMode: 'fixed',
    statusReactEmoji: '🌌' }, msg: statusMsg() }), '🌌');
  const vid = statusMsg({ message: { videoMessage: { caption: 'new song out' } } });
  assert.equal(pickStatusEmoji({ settings: {}, msg: vid }), '🎵');
  const plain = statusMsg({ message: { imageMessage: {} } });
  assert.ok(pickStatusEmoji({ settings: {}, msg: plain, rng: () => 0.5 }));
  assert.equal(statusTextOf(vid), 'new song out');
});

test('skips: own, reactions, protocol, expired, toggles off', async () => {
  const sock = fakeSock();
  const db = { settings: { autoview: true, autolike: true } };
  const own = statusMsg(); own.key.fromMe = true;
  assert.equal((await handleStatusAuto({ sock, db, msg: own })).skipped, 'own');
  const react = statusMsg({ message: { reactionMessage: { text: '❤️' } } });
  assert.equal(isStatusPost(react), false);
  assert.equal((await handleStatusAuto({ sock, db, msg: react })).skipped, 'not-post');
  const old = statusMsg({ messageTimestamp: Math.floor(Date.now() / 1000) - 90000 });
  assert.equal((await handleStatusAuto({ sock, db, msg: old })).skipped, 'expired');
  const off = await handleStatusAuto({ sock, db: { settings: {} },
    msg: statusMsg() });
  assert.equal(off.skipped, 'off');
  assert.equal(sock.calls.receipt.length + sock.calls.react.length, 0);
});

test('commands: autolike mode/emoji settable, autostatus syncs both + diagnostic', async () => {
  const p = new Peace({ owner: OWNER });
  assert.match((await say(p, '.autolike random')).text, /random/);
  assert.equal(p.db.settings.autolike, true);
  assert.equal(p.db.settings.statusReactMode, 'random');
  assert.match((await say(p, '.autolike 🔥')).text, /🔥/);
  assert.equal(p.db.settings.statusReactMode, 'fixed');
  assert.equal(p.db.settings.statusReactEmoji, '🔥');
  assert.match((await say(p, '.autolike content')).text, /content/);
  assert.match((await say(p, '.autostatus on')).text, /Auto-status/);
  assert.equal(p.db.settings.autoview, true);
  assert.equal(p.db.settings.autolike, true);
  assert.match((await say(p, '.autostatus status')).text, /view.*on.*react.*on/s);
  await say(p, '.autostatus off');
  assert.equal(p.db.settings.autoview, false);
  assert.equal(p.db.settings.autolike, false);
});
