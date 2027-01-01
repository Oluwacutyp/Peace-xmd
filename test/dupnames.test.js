import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderRelayMessage, renderDirectSend, renderDisplayNames,
  resolveByName } from '../src/nametag.js';

const users = {
  '2348000000002@s.whatsapp.net': { name: 'Stephanie' },
  '2348000000999@s.whatsapp.net': { name: 'Stephanie' },
  '123456789012345@lid': { name: 'Stephanie' },
  '2348000000007@s.whatsapp.net': { name: 'Mary Jane' },
};

test('dupnames: engine distinguishes same-name people in one message', () => {
  const reply = { text:
    '@2348000000002 vs @2348000000999 vs 123456789012345@lid' };
  renderDisplayNames(reply, users);
  assert.equal(reply.text,
    '@Stephanie (…0002) vs @Stephanie (…0999) vs @Stephanie (…2345)');
  assert.deepEqual(reply.mentions.sort(), [
    '123456789012345@lid', '2348000000002@s.whatsapp.net',
    '2348000000999@s.whatsapp.net']);
  assert.ok(!reply.text.includes('@s.whatsapp.net'));
  assert.ok(!reply.text.includes('@lid'));
});

test('dupnames: lone or repeated same person stays plain; distinct names plain', () => {
  const lone = { text: 'hi @2348000000002 and @2348000000002 again' };
  renderDisplayNames(lone, users);
  assert.equal(lone.text, 'hi @Stephanie and @Stephanie again');
  const mixed = { text: '@2348000000002 meet @2348000000007' };
  renderDisplayNames(mixed, users);
  assert.equal(mixed.text, '@Stephanie meet @Mary Jane');
});

test('dupnames: direct + relay distinguish, mentions intact', () => {
  const direct = renderDirectSend(
    { text: '@2348000000002 @2348000000999' }, users);
  assert.equal(direct.text, '@Stephanie (…0002) @Stephanie (…0999)');
  assert.deepEqual(direct.mentions.sort(), [
    '2348000000002@s.whatsapp.net', '2348000000999@s.whatsapp.net']);
  const msg = { extendedTextMessage: {
    text: '@2348000000999 pay @2348000000002' } };
  renderRelayMessage(msg, users);
  assert.equal(msg.extendedTextMessage.text,
    '@Stephanie (…0999) pay @Stephanie (…0002)');
  assert.deepEqual(
    msg.extendedTextMessage.contextInfo.mentionedJid.sort(), [
      '2348000000002@s.whatsapp.net', '2348000000999@s.whatsapp.net']);
});

test('dupnames: suffix extends on last-4 collision; phone/LID twins split', () => {
  const collide = {
    '234811110002@s.whatsapp.net': { name: 'Ada' },
    '234822220002@s.whatsapp.net': { name: 'Ada' },
  };
  const r = { text: '@234811110002 @234822220002' };
  renderDisplayNames(r, collide);
  assert.equal(r.text, '@Ada (…10002) @Ada (…20002)');
  const twins = {
    '2348000000002@s.whatsapp.net': { name: 'Ada' },
    '2348000000002@lid': { name: 'Ada' },
  };
  const t = { text: '2348000000002@s.whatsapp.net 2348000000002@lid' };
  renderDisplayNames(t, twins);
  assert.equal(t.text, '@Ada (…0002) @Ada (…0002 LID)');
  assert.deepEqual(t.mentions.sort(), [
    '2348000000002@lid', '2348000000002@s.whatsapp.net']);
});

test('dupnames: command-by-name ambiguity lists distinguished candidates', () => {
  const out = resolveByName(users, 'Stephanie 500');
  assert.deepEqual(out.ambiguous.sort(), [
    'Stephanie (…0002)', 'Stephanie (…0999)', 'Stephanie (…2345)']);
  // Unique name still resolves; unknown stays unknown.
  assert.equal(resolveByName(users, 'Mary Jane 5').jid,
    '2348000000007@s.whatsapp.net');
  assert.equal(resolveByName(users, 'Nobody 5'), null);
});

test('dupnames: unknown digits honest; surfaces share one message scope', () => {
  const reply = {
    text: '@2348000000002 and @2348999999999',
    media: { caption: 'for @2348000000999' },
  };
  renderDisplayNames(reply, users);
  assert.equal(reply.text, '@Stephanie (…0002) and @2348999999999');
  assert.equal(reply.media.caption, 'for @Stephanie (…0999)');
});
