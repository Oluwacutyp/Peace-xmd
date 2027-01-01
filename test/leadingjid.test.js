import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderRelayMessage, renderDirectSend, renderDisplayNames }
  from '../src/nametag.js';

const users = {
  '2348000000002@s.whatsapp.net': { name: 'Stephanie Devon' },
  '12345678901234@lid': { name: 'Lid Person' },
  '2348000000003@s.whatsapp.net': { name: 'Player' },
};

test('leadingjid: engine renders @phone-JID + @LID whole, no suffix leftover', () => {
  const reply = { text:
    'hi @2348000000002@s.whatsapp.net and @12345678901234@lid!' };
  renderDisplayNames(reply, users);
  assert.equal(reply.text, 'hi @Stephanie Devon and @Lid Person!');
  assert.deepEqual(reply.mentions.sort(),
    ['12345678901234@lid', '2348000000002@s.whatsapp.net']);
});

test('leadingjid: direct caption + relay text/button render, mentions merged', () => {
  const direct = renderDirectSend(
    { caption: '🖼️ @2348000000002@s.whatsapp.net' }, users);
  assert.equal(direct.caption, '🖼️ @Stephanie Devon');
  assert.deepEqual(direct.mentions, ['2348000000002@s.whatsapp.net']);
  const msg = { interactiveMessage: {
    body: { text: 'pay @12345678901234@lid' },
    nativeFlowMessage: { buttons: [{ name: 'cta_url',
      buttonParamsJson: JSON.stringify({
        display_text: 'Open @2348000000002@s.whatsapp.net',
        url: 'https://x/@2348000000002@s.whatsapp.net',
        id: '.give @2348000000002@s.whatsapp.net 100' }) }] },
  } };
  renderRelayMessage(msg, users);
  assert.equal(msg.interactiveMessage.body.text, 'pay @Lid Person');
  const btn = JSON.parse(
    msg.interactiveMessage.nativeFlowMessage.buttons[0].buttonParamsJson);
  assert.equal(btn.display_text, 'Open @Stephanie Devon');
  assert.equal(btn.url, 'https://x/@2348000000002@s.whatsapp.net');
  assert.equal(btn.id, '.give @2348000000002@s.whatsapp.net 100');
  assert.deepEqual(
    msg.interactiveMessage.contextInfo.mentionedJid.sort(),
    ['12345678901234@lid', '2348000000002@s.whatsapp.net']);
});

test('leadingjid: unknown / Player / group / wrong-suffix stay exactly as typed', () => {
  const text = '@2348999999999@s.whatsapp.net ' +
    '@2348000000003@s.whatsapp.net @120363000000000000@g.us ' +
    '@12345678901234@s.whatsapp.net @2348000000002@lid ' +
    '@2348000000002@g.us';
  const reply = { text };
  renderDisplayNames(reply, users);
  assert.equal(reply.text, text);
  assert.equal(reply.mentions, undefined);
  const msg = { extendedTextMessage: { text } };
  renderRelayMessage(msg, users);
  assert.equal(msg.extendedTextMessage.text, text);
  assert.equal(msg.extendedTextMessage.contextInfo, undefined);
});

test('leadingjid: quoted/vcard untouched; all three forms compose', () => {
  const msg = { extendedTextMessage: {
    text: '@2348000000002 meet @12345678901234@lid + 2348000000002@s.whatsapp.net',
    contextInfo: { quotedMessage:
      { conversation: 'said @2348000000002@s.whatsapp.net' } } } };
  renderRelayMessage(msg, users);
  assert.equal(msg.extendedTextMessage.text,
    '@Stephanie Devon meet @Lid Person + @Stephanie Devon');
  assert.equal(msg.extendedTextMessage.contextInfo.quotedMessage.conversation,
    'said @2348000000002@s.whatsapp.net');
  const card = { contactMessage: { displayName: 'x',
    vcard: 'TEL:@2348000000002@s.whatsapp.net' } };
  renderRelayMessage(card, users);
  assert.match(card.contactMessage.vcard, /@2348000000002@s\.whatsapp\.net/);
});

test('leadingjid: email-like and double-@ forms are not rewritten', () => {
  const text = 'mail x@2348000000002@s.whatsapp.net @@12345678901234@lid';
  const reply = { text };
  renderDisplayNames(reply, users);
  assert.equal(reply.text, text);
  assert.equal(reply.mentions, undefined);
});
