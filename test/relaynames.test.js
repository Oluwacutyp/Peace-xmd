import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { renderRelayMessage } from '../src/nametag.js';

const users = {
  '2348000000002@s.whatsapp.net': { name: 'Stephanie Devon' },
  '12345678901234@lid': { name: 'Lid Person' },
  '2348000000003@s.whatsapp.net': { name: 'Player' },
};

test('relaynames: group-status extended text names + tags known person', () => {
  const msg = { groupStatusMessageV2: { message: { extendedTextMessage:
    { text: 'hi @2348000000002', backgroundArgb: 1, font: 1 } } } };
  renderRelayMessage(msg, users);
  const inner = msg.groupStatusMessageV2.message.extendedTextMessage;
  assert.equal(inner.text, 'hi @Stephanie Devon');
  assert.deepEqual(inner.contextInfo.mentionedJid,
    ['2348000000002@s.whatsapp.net']);
});

test('relaynames: interactive card body/header/button labels render, ids untouched', () => {
  const msg = { interactiveMessage: {
    header: { title: 'For @12345678901234', hasMediaAttachment: false },
    body: { text: '💸 +₦100 → @2348000000002' },
    footer: { text: '✦ Peace ✦' },
    nativeFlowMessage: { messageVersion: 1, buttons: [{ name: 'quick_reply',
      buttonParamsJson: JSON.stringify(
        { display_text: 'Pay @2348000000002', id: '.give 2348000000002 100' }) }] },
    contextInfo: { mentionedJid: ['2348000000002@s.whatsapp.net'] },
  } };
  renderRelayMessage(msg, users);
  const card = msg.interactiveMessage;
  assert.equal(card.header.title, 'For @Lid Person');
  assert.equal(card.body.text, '💸 +₦100 → @Stephanie Devon');
  const btn = JSON.parse(card.nativeFlowMessage.buttons[0].buttonParamsJson);
  assert.equal(btn.display_text, 'Pay @Stephanie Devon');
  assert.equal(btn.id, '.give 2348000000002 100'); // id never rewritten
  assert.deepEqual(card.contextInfo.mentionedJid.sort(),
    ['12345678901234@lid', '2348000000002@s.whatsapp.net']);
});

test('relaynames: enccomment parent conversation + poll v6 name/options render', () => {
  const parent = { conversation: 'thread for @2348000000002',
    messageContextInfo: { messageSecret: Buffer.alloc(32) } };
  renderRelayMessage(parent, users);
  assert.equal(parent.conversation, 'thread for @Stephanie Devon');
  const poll = { pollCreationMessageV6: {
    name: 'Best @12345678901234 moment?',
    options: [{ optionName: '@2348000000002 wins' }, { optionName: 'draw' }],
    selectableOptionsCount: 1 } };
  renderRelayMessage(poll, users);
  assert.equal(poll.pollCreationMessageV6.name, 'Best @Lid Person moment?');
  assert.equal(poll.pollCreationMessageV6.options[0].optionName,
    '@Stephanie Devon wins');
});

test('relaynames: media caption in relay names LID + tags it', () => {
  const msg = { imageMessage: { caption: '🖼️ @12345678901234',
    mimetype: 'image/jpeg', url: 'https://x/@2348000000002' } };
  renderRelayMessage(msg, users);
  assert.equal(msg.imageMessage.caption, '🖼️ @Lid Person');
  assert.deepEqual(msg.imageMessage.contextInfo.mentionedJid,
    ['12345678901234@lid']);
  assert.equal(msg.imageMessage.url, 'https://x/@2348000000002'); // url untouched
});

test('relaynames: unknown / Player keep honest @digits, no mentions invented', () => {
  const msg = { extendedTextMessage:
    { text: '@2348999999999 @2348000000003' } };
  renderRelayMessage(msg, users);
  assert.equal(msg.extendedTextMessage.text, '@2348999999999 @2348000000003');
  assert.equal(msg.extendedTextMessage.contextInfo, undefined);
});

test('relaynames: quoted original + vcard + non-text payloads untouched', () => {
  const msg = { extendedTextMessage: { text: 'see above',
    contextInfo: { stanzaId: 'x', quotedMessage:
      { conversation: 'hi @2348000000002' } } } };
  renderRelayMessage(msg, users);
  assert.equal(msg.extendedTextMessage.contextInfo.quotedMessage.conversation,
    'hi @2348000000002'); // someone else's words never rewritten
  const card = { contactMessage: { displayName: 'Stephanie Devon',
    vcard: 'BEGIN:VCARD\nTEL;type=CELL:+2348000000002\nEND:VCARD' } };
  renderRelayMessage(card, users);
  assert.match(card.contactMessage.vcard, /\+2348000000002/);
  for (const payload of [null, undefined, 'text',
    { protocolMessage: { type: 30, memberLabel: { label: 'PEACE' } } },
    { stickerMessage: { mimetype: 'image/webp' } }])
    assert.equal(renderRelayMessage(payload, users), payload);
});

test('relaynames: no-tag relay untouched; whatsapp wrapper routes relays', () => {
  const msg = { conversation: 'hello galaxy' };
  assert.equal(renderRelayMessage(msg, users), msg);
  assert.equal(msg.conversation, 'hello galaxy');
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(src, /renderDirectSend, renderRelayMessage/);
  assert.match(src, /message = renderRelayMessage\(message, scopeUsers\(peace\.db,/);
  // Rendered text is what the self-guard notes (echo matches).
  assert.ok(src.indexOf('renderRelayMessage(message') <
    src.indexOf('message?.conversation'));
});
