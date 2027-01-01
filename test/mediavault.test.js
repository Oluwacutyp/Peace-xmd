import test from 'node:test';
import assert from 'node:assert/strict';
import { indexMedia, parseTimeline, searchVault, vaultCommand,
  tombstoneMedia, vaultEnvelope } from '../src/mediavault.js';
import { ALL_COMMANDS } from '../src/registry.js';

const msg = (id, chat, from, ts, node, name = 'Ada') => ({
  key: { id, remoteJid: chat, participant: from },
  messageTimestamp: ts, pushName: name, message: node });
const voice = (sec = 42) => ({ audioMessage: { ptt: true, seconds: sec,
  mimetype: 'audio/ogg; codecs=opus', mediaKey: Buffer.from('k'.repeat(32)),
  directPath: '/v/x' } });
const photo = cap => ({ imageMessage: { caption: cap, mimetype: 'image/jpeg',
  mediaKey: Buffer.from('i'.repeat(32)), directPath: '/v/y' } });
const G = '120@g.us', A = '234801@s.whatsapp.net', B = '234802@s.whatsapp.net';
// 2027-01-01 13:00 WAT = 12:00 UTC
const NOW = Date.UTC(2027, 0, 1, 12, 0);
const wat = (d, h, m = 0) => Date.UTC(2027, 0, d, h - 1, m) / 1000;

test('index: voice/photo indexed with sender/time/caption, view-once + bot + opt-out excluded, envelope survives JSON', () => {
  const db = { groups: {} };
  assert.equal(indexMedia(db, msg('1', G, A, wat(1, 9), voice())), true);
  assert.equal(indexMedia(db, msg('2', G, B, wat(1, 10), photo('galaxy art'))), true);
  assert.equal(indexMedia(db, msg('3', G, A, wat(1, 10),
    { imageMessage: { viewOnce: true, mediaKey: Buffer.from('z'.repeat(32)) } })), false);
  const bot = msg('4', G, A, wat(1, 10), voice()); bot.key.fromMe = true;
  assert.equal(indexMedia(db, bot), false);
  db.groups[G] = { mediavault: 'off' };
  assert.equal(indexMedia(db, msg('5', G, A, wat(1, 11), voice())), false);
  const round = JSON.parse(JSON.stringify(db));
  const env = vaultEnvelope(round, G, '1');
  assert.ok(Buffer.isBuffer(env.message.audioMessage.mediaKey));
  assert.equal(env.key.participant, A);
});

test('timeline parser: today default, yesterday, clock range, last hours, date', () => {
  const today = parseTimeline('', NOW);
  assert.equal(new Date(today.from).toISOString(), '2026-12-31T23:00:00.000Z'); // 00:00 WAT
  const y = parseTimeline('yesterday 1am-2pm', NOW);
  assert.equal(new Date(y.from).toISOString(), '2026-12-31T00:00:00.000Z');
  assert.equal(new Date(y.to).toISOString(), '2026-12-31T13:00:00.000Z');
  const last = parseTimeline('last 3h', NOW);
  assert.equal(NOW - last.from, 3 * 3600e3);
  const range = parseTimeline('9:30-11', NOW);
  assert.equal(new Date(range.from).toISOString(), '2027-01-01T08:30:00.000Z');
});

test('search: type + sender + caption filters, newest first, tombstone excluded', () => {
  const db = { groups: {} };
  indexMedia(db, msg('1', G, A, wat(1, 9), voice()));
  indexMedia(db, msg('2', G, B, wat(1, 10), photo('galaxy art')));
  indexMedia(db, msg('3', G, A, wat(1, 11), voice(7)));
  indexMedia(db, msg('4', '999@g.us', A, wat(1, 11), voice()));
  const all = searchVault(db, G, { from: 0, to: NOW });
  assert.deepEqual(all.map(e => e.id), ['3', '2', '1']);
  assert.deepEqual(searchVault(db, G, { from: 0, to: NOW, kind: 'voice' }).map(e => e.id), ['3', '1']);
  assert.deepEqual(searchVault(db, G, { from: 0, to: NOW, sender: B }).map(e => e.id), ['2']);
  assert.deepEqual(searchVault(db, G, { from: 0, to: NOW, q: 'galaxy' }).map(e => e.id), ['2']);
  tombstoneMedia(db, G, '3');
  assert.deepEqual(searchVault(db, G, { from: 0, to: NOW, kind: 'voice' }).map(e => e.id), ['1']);
});

test('command: list with resend buttons, resend action carries context, privacy purge own/admin/off', () => {
  const db = { groups: {} };
  indexMedia(db, msg('1', G, A, wat(1, 9), voice()));
  indexMedia(db, msg('2', G, B, wat(1, 10), photo('galaxy art')));
  const ctx = over => ({ peace: { db }, chat: G, from: A, mentions: [],
    isGroup: true, isAdmin: false, args: [], arg: '', now: NOW, ...over });
  const list = vaultCommand(ctx({ args: ['voice'], arg: 'voice' }));
  assert.match(list.text, /Ada/); assert.match(list.text, /0:42/);
  assert.ok(list.buttons.some(b => (b.id || b) === '.mediavault resend 1'));
  const resend = vaultCommand(ctx({ args: ['resend', '2'], arg: 'resend 2' }));
  assert.equal(resend.action.type, 'mediavaultResend');
  assert.match(resend.action.context, /galaxy art/);
  // stranger cannot purge another's, sender can purge own, admin purge all
  assert.match(vaultCommand(ctx({ args: ['purge', '2'], arg: 'purge 2' })).text, /only.*own|admin/i);
  assert.match(vaultCommand(ctx({ args: ['purge', 'mine'], arg: 'purge mine' })).text, /1/);
  assert.equal(searchVault(db, G, { from: 0, to: NOW }).length, 1);
  assert.match(vaultCommand(ctx({ isAdmin: true, args: ['off'], arg: 'off' })).text, /OFF/);
  assert.equal(indexMedia(db, msg('9', G, A, wat(1, 12), voice())), false);
});

test('registry: vault primary + voices/media aliases, no collisions', () => {
  const names = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(names).size, names.length);
  assert.ok(ALL_COMMANDS.some(c => c.name === 'mediavault' &&
    c.aliases.includes('voices') && c.aliases.includes('media')));
});

test('engine contract + purge while OFF + mention token is not a caption word', async () => {
  const { MEDIAVAULT_COMMANDS } = await import('../src/mediavault.js');
  assert.equal(typeof MEDIAVAULT_COMMANDS[0].run, 'function');
  const db = { groups: {} };
  indexMedia(db, msg('1', G, A, wat(1, 9), voice()));
  indexMedia(db, msg('2', G, B, wat(1, 10), photo('galaxy art')));
  const ctx = over => ({ peace: { db }, chat: G, from: A, mentions: [],
    isGroup: true, isAdmin: true, args: [], arg: '', now: NOW, cmd: 'media', ...over });
  // ".media @234802 galaxy" — mention filters sender, galaxy filters caption
  const hit = vaultCommand(ctx({ args: ['@234802', 'galaxy'], mentions: [B] }));
  assert.match(hit.text, /galaxy art/);
  assert.ok(hit.buttons.every(b => b.label && !b.label.startsWith('.')));
  // off stops indexing/search but purge (promised in the off text) works
  assert.match(vaultCommand(ctx({ args: ['off'] })).text, /OFF/);
  assert.match(vaultCommand(ctx({ args: ['purge', 'all'] })).text, /emptied/);
  assert.equal(searchVault(db, G, { from: 0, to: NOW }).length, 0);
  // invalid clock/date do not silently become a window
  assert.equal(parseTimeline('13pm-2pm', NOW).label, 'today');
  assert.equal(parseTimeline('2027-02-31', NOW).label, 'today');
});
