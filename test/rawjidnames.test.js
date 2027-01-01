import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderRelayMessage, renderDirectSend, renderDisplayNames }
  from '../src/nametag.js';

const users = {
  '2348000000002@s.whatsapp.net': { name: 'Stephanie Devon' },
  '12345678901234@lid': { name: 'Lid Person' },
  '2348000000003@s.whatsapp.net': { name: 'Player' },
};

test('rawjid: relay text renders known phone + LID JIDs, tags exact JIDs', () => {
  const msg = { extendedTextMessage: { text:
    'hi 2348000000002@s.whatsapp.net and 12345678901234@lid!' } };
  renderRelayMessage(msg, users);
  assert.equal(msg.extendedTextMessage.text,
    'hi @Stephanie Devon and @Lid Person!');
  assert.deepEqual(msg.extendedTextMessage.contextInfo.mentionedJid.sort(),
    ['12345678901234@lid', '2348000000002@s.whatsapp.net']);
});

test('rawjid: relay card/poll/caption/button raw JIDs render, ids+urls untouched', () => {
  const msg = { interactiveMessage: {
    body: { text: 'pay 2348000000002@s.whatsapp.net' },
    nativeFlowMessage: { buttons: [{ name: 'cta_url',
      buttonParamsJson: JSON.stringify({
        display_text: 'Open 12345678901234@lid',
        url: 'https://x/2348000000002@s.whatsapp.net',
        id: '.give 2348000000002@s.whatsapp.net 100' }) }] },
  } };
  renderRelayMessage(msg, users);
  assert.equal(msg.interactiveMessage.body.text, 'pay @Stephanie Devon');
  const btn = JSON.parse(
    msg.interactiveMessage.nativeFlowMessage.buttons[0].buttonParamsJson);
  assert.equal(btn.display_text, 'Open @Lid Person');
  assert.equal(btn.url, 'https://x/2348000000002@s.whatsapp.net');
  assert.equal(btn.id, '.give 2348000000002@s.whatsapp.net 100');
  const poll = { pollCreationMessageV6: {
    name: '2348000000002@s.whatsapp.net wins?',
    options: [{ optionName: '12345678901234@lid' }] } };
  renderRelayMessage(poll, users);
  assert.equal(poll.pollCreationMessageV6.name, '@Stephanie Devon wins?');
  assert.equal(poll.pollCreationMessageV6.options[0].optionName, '@Lid Person');
});

test('rawjid: unknown / Player / group JIDs stay exactly as typed', () => {
  const msg = { extendedTextMessage: { text:
    '2348999999999@s.whatsapp.net 2348000000003@s.whatsapp.net ' +
    '120363000000000000@g.us' } };
  renderRelayMessage(msg, users);
  assert.equal(msg.extendedTextMessage.text,
    '2348999999999@s.whatsapp.net 2348000000003@s.whatsapp.net ' +
    '120363000000000000@g.us');
  assert.equal(msg.extendedTextMessage.contextInfo, undefined);
});

test('rawjid: exact suffix only — digits twin never names wrong person', () => {
  // Only the LID is known; the phone JID with same digits is unknown.
  const msg = { extendedTextMessage: { text: '12345678901234@s.whatsapp.net' } };
  renderRelayMessage(msg, users);
  assert.equal(msg.extendedTextMessage.text, '12345678901234@s.whatsapp.net');
  assert.equal(msg.extendedTextMessage.contextInfo, undefined);
  const reply = { text: '12345678901234@s.whatsapp.net' };
  renderDisplayNames(reply, users);
  assert.equal(reply.text, '12345678901234@s.whatsapp.net');
  assert.equal(reply.mentions, undefined);
  const direct = renderDirectSend(
    { text: '2348000000002@lid' }, users); // only phone twin known
  assert.equal(direct.text, '2348000000002@lid');
});

test('rawjid: engine + direct boundaries render known raw JIDs with mentions', () => {
  const reply = { text: 'hi 12345678901234@lid',
    cardTitle: 'for 2348000000002@s.whatsapp.net' };
  renderDisplayNames(reply, users);
  assert.equal(reply.text, 'hi @Lid Person');
  assert.equal(reply.cardTitle, 'for @Stephanie Devon');
  assert.deepEqual(reply.mentions.sort(),
    ['12345678901234@lid', '2348000000002@s.whatsapp.net']);
  const direct = renderDirectSend(
    { caption: '🖼️ 2348000000002@s.whatsapp.net' }, users);
  assert.equal(direct.caption, '🖼️ @Stephanie Devon');
  assert.deepEqual(direct.mentions, ['2348000000002@s.whatsapp.net']);
});

test('rawjid: quoted original + vcard raw JIDs untouched; mixed forms compose', () => {
  const msg = { extendedTextMessage: {
    text: '@2348000000002 meet 12345678901234@lid',
    contextInfo: { quotedMessage:
      { conversation: 'said 2348000000002@s.whatsapp.net' } } } };
  renderRelayMessage(msg, users);
  assert.equal(msg.extendedTextMessage.text,
    '@Stephanie Devon meet @Lid Person');
  assert.equal(msg.extendedTextMessage.contextInfo.quotedMessage.conversation,
    'said 2348000000002@s.whatsapp.net');
  const card = { contactMessage: { displayName: 'x',
    vcard: 'TEL:2348000000002@s.whatsapp.net' } };
  renderRelayMessage(card, users);
  assert.match(card.contactMessage.vcard, /2348000000002@s\.whatsapp\.net/);
});
