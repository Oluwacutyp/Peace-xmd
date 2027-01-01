// .selfreply — owner toggle: bot processes its OWN dot commands in
// groups/DMs (Muse testing from the bot account via WhatsApp Web),
// loop-guarded so bot replies never re-enter. Default off = the
// previous behaviour (own commands only in self-chat).
import test from 'node:test';
import assert from 'node:assert/strict';
import { SelfCommandGuard, admitSelfMessage, selfReplyEnabled }
  from '../src/selfchat.js';
import { Peace } from '../src/engine.js';

const BOT = '2348083508163@s.whatsapp.net';
const user = { id: '2348083508163:12@s.whatsapp.net', lid: '123456789012345@lid' };
const GROUP = '120363000000000000@g.us';
const OWNER = '2348065574087@s.whatsapp.net';

test('default off: own group/DM commands ignored, self-chat still works', () => {
  const g = new SelfCommandGuard();
  assert.equal(selfReplyEnabled({}), false);
  assert.equal(selfReplyEnabled({ selfreply: true }), true);
  assert.equal(admitSelfMessage({ key: { remoteJid: GROUP, fromMe: true, id: 'G1' },
    body: '.wallet', settings: {}, user, guard: g }).ok, false);
  assert.equal(admitSelfMessage({ key: { remoteJid: OWNER, fromMe: true, id: 'D1' },
    body: '.wallet', settings: {}, user, guard: g }).ok, false);
  // self-chat unchanged (owner testing there always worked)
  assert.equal(admitSelfMessage({ key: { remoteJid: BOT, fromMe: true, id: 'S1' },
    body: '.wallet', settings: {}, user, guard: g }).ok, true);
});

test('on: own dot commands admitted in group + DM, nothing else', () => {
  const g = new SelfCommandGuard();
  const s = { selfreply: true };
  assert.equal(admitSelfMessage({ key: { remoteJid: GROUP, fromMe: true, id: 'G2' },
    body: '.imagine galaxy cat', settings: s, user, guard: g }).ok, true);
  assert.equal(admitSelfMessage({ key: { remoteJid: OWNER, fromMe: true, id: 'D2' },
    body: '.products', settings: s, user, guard: g }).ok, true);
  // plain chat from the bot account never triggers
  assert.equal(admitSelfMessage({ key: { remoteJid: GROUP, fromMe: true, id: 'G3' },
    body: 'hello group', settings: s, user, guard: g }).ok, false);
  // other people's messages are not this path at all
  assert.equal(admitSelfMessage({ key: { remoteJid: GROUP, fromMe: false, id: 'G4' },
    body: '.wallet', settings: s, user, guard: g }).ok, false);
  // status/broadcast never
  assert.equal(admitSelfMessage({ key: { remoteJid: 'status@broadcast', fromMe: true, id: 'G5' },
    body: '.wallet', settings: s, user, guard: g }).ok, false);
});

test('on: no loop — bot reply ids, reply-text echo, footer all refused', () => {
  const g = new SelfCommandGuard();
  const s = { selfreply: true };
  g.noteSent('BOTREPLY1', false); // in-memory only outside self-chat
  assert.equal(admitSelfMessage({ key: { remoteJid: GROUP, fromMe: true, id: 'BOTREPLY1' },
    body: '.menu', settings: s, user, guard: g }).ok, false);
  g.noteSentText('.play Asake Lonely At The Top'); // echo races send ack
  assert.equal(admitSelfMessage({ key: { remoteJid: GROUP, fromMe: true, id: 'E1' },
    body: '.play Asake Lonely At The Top', settings: s, user, guard: g }).ok, false);
  // tester retyping the same command after the echo still works
  assert.equal(admitSelfMessage({ key: { remoteJid: GROUP, fromMe: true, id: 'E2' },
    body: '.play Asake Lonely At The Top', settings: s, user, guard: g }).ok, true);
  assert.equal(admitSelfMessage({ key: { remoteJid: GROUP, fromMe: true, id: 'F1' },
    body: '.house\n\n✦ Think Creativity · Think Peace ✦', settings: s, user, guard: g }).ok, false);
  // redelivery of an admitted command executes once
  assert.equal(admitSelfMessage({ key: { remoteJid: GROUP, fromMe: true, id: 'E2' },
    body: '.play Asake Lonely At The Top', settings: s, user, guard: g }).ok, false);
});

test('.selfreply command: owner-only, persisted setting, status rich', async () => {
  const p = new Peace({ owner: '2348065574087' });
  const say = (from, text) => p.handle({ from, chat: from, text });
  assert.equal(p.db.settings.selfreply ?? false, false); // default off
  const st = await say(OWNER, '.selfreply status');
  assert.match(st.text, /off/i);
  assert.match(st.text, /\.selfreply on/);
  const on = await say(OWNER, '.selfreply on');
  assert.match(on.text, /on/i);
  assert.equal(p.db.settings.selfreply, true);
  assert.match((await say(OWNER, '.selfreply')).text, /on/i); // bare = status
  const stranger = await say('2347011112222@s.whatsapp.net', '.selfreply off');
  assert.match(stranger.text, /owner only/i);
  assert.equal(p.db.settings.selfreply, true); // stranger changed nothing
  await say(OWNER, '.selfreply off');
  assert.equal(p.db.settings.selfreply, false);
  assert.match((await say(OWNER, '.selfreply banana')).text, /on\|off\|status/);
});
