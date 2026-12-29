import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { buildBizCard, PILL_TYPES, cardTarget } from '../src/vcard.js';

test('bizcard: vcard + pills payload shape (field-78 native shape)', () => {
  const card = buildBizCard({ number: '2348012345678', name: 'Peace-xmd' });
  assert.equal(card.displayName, 'Peace-xmd');
  assert.match(card.vcard, /BEGIN:VCARD/);
  assert.match(card.vcard, /FN:Peace-xmd/);
  assert.match(card.vcard, /waid=2348012345678:\+2348012345678/);
  assert.match(card.vcard, /X-WA-BIZ-NAME:Peace-xmd/);
  const pills = card.contextInfo.businessInteractionPills;
  assert.equal(pills.businessJid, '2348012345678@s.whatsapp.net');
  assert.equal(pills.entryPoint, 2); // CONTACT_CARD_SHARING
  assert.deepEqual(pills.pills.map(p => p.pillType), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  assert.equal(PILL_TYPES.CALL, 3);
  assert.equal(PILL_TYPES.ORDER, 12);
});

test('bizcard: name escaped, bad number refused, subset pills', () => {
  const card = buildBizCard({ number: '+234 801 234 5678', name: 'A;B,C\\D', pills: ['chat', 'call'] });
  assert.match(card.vcard, /FN:A\\;B\\,C\\\\D/);
  assert.deepEqual(card.contextInfo.businessInteractionPills.pills.map(p => p.pillType), [2, 3]);
  assert.throws(() => buildBizCard({ number: 'abc' }), /number/);
  assert.throws(() => buildBizCard({ number: '2348012345678', pills: ['nope'] }), /pill/);
});

test('bizcard: DM stays DM, group goes to sender DM (participantAlt wins)', () => {
  assert.equal(cardTarget({ remoteJid: 'a@s.whatsapp.net' }), 'a@s.whatsapp.net');
  assert.equal(cardTarget({ remoteJid: 'g@g.us', participant: 'p@s.whatsapp.net' }), 'p@s.whatsapp.net');
  assert.equal(cardTarget({ remoteJid: 'g@g.us', participant: 'lid@lid', participantAlt: 'p@s.whatsapp.net' }),
    'p@s.whatsapp.net');
});

test('bizcard: Baileys 7.3 proto encodes field 78 natively, round-trips', async () => {
  const { proto, generateWAMessageFromContent } = await import('@whiskeysockets/baileys');
  assert.ok('businessInteractionPills' in proto.ContextInfo.prototype);
  assert.equal(proto.ContextInfo.BusinessInteractionPills.PillType.CALL, 3);
  const card = buildBizCard({ number: '2348012345678', name: 'Peace-xmd' });
  const gen = generateWAMessageFromContent('a@s.whatsapp.net',
    { contactMessage: card }, { userJid: '2348012345678:1@s.whatsapp.net' });
  const bytes = proto.Message.encode(proto.Message.fromObject(gen.message)).finish();
  assert.ok(Buffer.from(bytes).includes(Buffer.from([0xf2, 0x04]))); // field 78, wire 2
  const dec = proto.Message.toObject(proto.Message.decode(bytes));
  const pills = dec.contactMessage.contextInfo.businessInteractionPills;
  assert.equal(pills.entryPoint, 2);
  assert.equal(pills.pills.length, 12);
});

test('commands: .pills/.bizcard/.business/.vcard emit bizcard action', async () => {
  const p = new Peace({ owner: 'owner@s.whatsapp.net' });
  for (const t of ['.pills', '.bizcard', '.business', '.vcard']) {
    const r = await p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'a@s.whatsapp.net', text: t });
    assert.equal(r.action?.type, 'bizcard', t);
  }
  const named = await p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us',
    text: '.pills My Shop', isGroup: true });
  assert.equal(named.action.name, 'My Shop');
  assert.match(named.text, /DM/);
});
