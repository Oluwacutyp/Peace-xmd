// Live 2027-01-01 screenshot: ".promote admin" replied
// "✅ @ promoted." (empty mention), then "That didn't complete
// (participants): Timed out waiting for response to query
// 25338.29015-297…" (internal query id leaked), then a generic
// "That hit a snag" — three messages, none true.
// Root family: (1) a word arg was digit-stripped into the empty
// JID '@s.whatsapp.net' and sent to groupParticipantsUpdate, which
// hung on the query; (2) success text was sent BEFORE the action
// ran; (3) the action error leaked e.message verbatim; (4) the
// action ran inside the 25s send-queue task while its own bound
// was 90s, so the queue watchdog fired the snag while the action
// was still running and later reported again.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Peace } from '../src/engine.js';
import { resolveGroupTargets, validUserJid, phoneJidFromArg,
  friendlyActionError, participantOutcome } from '../src/grouptargets.js';
import { sendTimeoutForReply } from '../src/corepack.js';

const OWNER = '2348065574087@s.whatsapp.net';
const BOT = '2348083508163@s.whatsapp.net';
const GROUP = '120363000000000000@g.us';
const mk = () => { const p = new Peace({ owner: OWNER }); return p; };
const run = (p, text, extra = {}) => p.handle({ from: OWNER, chat: GROUP,
  text, isGroup: true, isAdmin: true, botAdmin: true, botJid: BOT, ...extra });

test('word arg never becomes an empty JID target', () => {
  assert.equal(phoneJidFromArg('admin'), null);
  assert.equal(phoneJidFromArg('hello123'), null);
  assert.equal(phoneJidFromArg('+234 806 557 4087'), OWNER);
  assert.equal(phoneJidFromArg('2348065574087'), OWNER);
  assert.equal(validUserJid('@s.whatsapp.net'), false);
  assert.equal(validUserJid(OWNER), true);
  assert.equal(validUserJid('12345678901234@lid'), true);
  assert.equal(validUserJid(''), false);
});

test('.promote admin promotes the sender (what the owner meant)', async () => {
  const r = await run(mk(), '.promote admin');
  assert.deepEqual(r.action.targets, [OWNER]);
  assert.match(r.text, /@2348065574087/);
  assert.doesNotMatch(r.text, /@ promoted/);
});

test('.promote me / quoted / mention / number all resolve; junk refuses richly, no action', async () => {
  assert.deepEqual((await run(mk(), '.promote me')).action.targets, [OWNER]);
  assert.deepEqual((await run(mk(), '.promote',
    { quotedFrom: '2348011112222@s.whatsapp.net' })).action.targets,
    ['2348011112222@s.whatsapp.net']);
  assert.deepEqual((await run(mk(), '.promote @x',
    { mentions: ['2348011112222@s.whatsapp.net'] })).action.targets,
    ['2348011112222@s.whatsapp.net']);
  assert.deepEqual((await run(mk(), '.kick 2348011112222')).action.targets,
    ['2348011112222@s.whatsapp.net']);
  const junk = await run(mk(), '.kick banana');
  assert.equal(junk.action, undefined);
  assert.match(junk.text, /\.kick @user/);
  const bare = await run(mk(), '.demote');
  assert.equal(bare.action, undefined);
  assert.match(bare.text, /reply to their message|\.demote @user/);
});

test('resolveGroupTargets: mentions win, invalid mentions dropped', () => {
  const ctx = { mentions: ['@s.whatsapp.net', OWNER], args: [], from: BOT };
  assert.deepEqual(resolveGroupTargets(ctx).targets, [OWNER]);
  assert.deepEqual(resolveGroupTargets(
    { mentions: [], args: ['admin'], from: OWNER }, { selfWords: true }).targets,
    [OWNER]);
  assert.equal(resolveGroupTargets(
    { mentions: [], args: ['admin'], from: OWNER }).targets.length, 0);
});

test('action errors are friendly — no query ids, no internals', () => {
  const e = new Error('Timed out waiting for response to query 25338.29015-297');
  const msg = friendlyActionError('participants', e);
  assert.doesNotMatch(msg, /25338|query|participants/);
  assert.match(msg, /timed out|try again/i);
  assert.doesNotMatch(friendlyActionError('participants',
    new Error('not-authorized 403 internal stack')), /403|internal/);
  assert.match(friendlyActionError('participants',
    Object.assign(new Error('x'), { friendly: 'Already an admin.' })),
    /Already an admin/);
});

test('participantOutcome reads Baileys per-target statuses', () => {
  assert.equal(participantOutcome([{ status: '200', jid: OWNER }]).ok, true);
  const bad = participantOutcome([{ status: '403', jid: OWNER }]);
  assert.equal(bad.ok, false);
  assert.match(bad.reason, /refused|admin/i);
  assert.equal(participantOutcome(undefined).ok, true);
  assert.equal(participantOutcome([]).ok, true);
});

test('send queue budget covers action replies (no watchdog snag duplicate)', () => {
  assert.ok(sendTimeoutForReply({ action: { type: 'participants' } }) >= 100000);
  assert.ok(sendTimeoutForReply({ actions: [{ type: 'participants' }] }) >= 100000);
  assert.equal(sendTimeoutForReply({ text: 'hi' }), 25000);
});

test('whatsapp adapter: no raw e.message in action-failure replies', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /didn't complete \(\$\{a\.type\}\): \$\{String\(e\.message/);
  assert.match(src, /friendlyActionError/);
  // Confirmation-after-action for participant changes: the adapter
  // must not send the success text before the update lands.
  assert.match(src, /CONFIRM_AFTER/);
});
