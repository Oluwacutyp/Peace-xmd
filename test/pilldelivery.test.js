import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Peace } from '../src/engine.js';
import { buildBizCard, cardTarget, cardNumber, deliverBizCard }
  from '../src/vcard.js';

const card = buildBizCard({ number: '2348000000001', name: 'Peace' });
const deps = (over = {}) => {
  const sent = [], relayed = [];
  return { sent, relayed, key: { remoteJid: 'g@g.us',
      participant: '2348000000002@s.whatsapp.net' }, card,
    hasPills: true, userJid: '2348000000001@s.whatsapp.net',
    generate: (t, c) => ({ message: c, key: { id: 'm1' } }),
    relay: async (t, m, o) => relayed.push([t, m, o]),
    send: async (t, c) => sent.push([t, c]), ...over };
};

test('pills: channel/broadcast/status refused in words, no action, no false claim', async () => {
  const p = new Peace({ owner: '2348000000001@s.whatsapp.net', rng: () => 0.5 });
  for (const chat of ['123@newsletter', 'status@broadcast', '123@broadcast']) {
    const r = await p.handle({ from: '2348000000002@s.whatsapp.net',
      name: 'Ada', chat, text: '.pills', isGroup: false });
    assert.match(r.text, /DM only/, chat);
    assert.doesNotMatch(r.text, /Tap a pill/, chat);
    assert.ok(!r.action, chat);
  }
  const g = await p.handle({ from: '2348000000002@s.whatsapp.net',
    name: 'Ada', chat: 'g@g.us', text: '.pills', isGroup: true });
  assert.equal(g.action.type, 'bizcard');
  const dm = await p.handle({ from: '2348000000002@s.whatsapp.net',
    name: 'Ada', chat: '2348000000002@s.whatsapp.net',
    text: '.pills', isGroup: false });
  assert.equal(dm.action.type, 'bizcard');
});

test('cardTarget: device stripped, phone alt preferred, channel never', () => {
  assert.equal(cardTarget({ remoteJid: 'g@g.us',
    participant: '2348000000002:4@s.whatsapp.net' }),
    '2348000000002@s.whatsapp.net');
  assert.equal(cardTarget({ remoteJid: '123456789012345@lid',
    remoteJidAlt: '2348000000002@s.whatsapp.net' }),
    '2348000000002@s.whatsapp.net');
  assert.equal(cardTarget({ remoteJid: 'g@g.us',
    participant: '123456789012345@lid' }), '123456789012345@lid');
  assert.equal(cardTarget({ remoteJid: '123@newsletter',
    participant: '2348000000002@s.whatsapp.net' }), '');
  assert.equal(cardTarget({ remoteJid: 'status@broadcast',
    participant: '2348000000002@s.whatsapp.net' }), '');
  assert.equal(cardTarget({ remoteJid: 'g@g.us',
    participant: '123@g.us' }), '');
});

test('cardNumber: LID never dressed as phone, bare owner digits ok', () => {
  assert.equal(cardNumber('123456789012345@lid',
    '2348000000001:2@s.whatsapp.net'), '2348000000001');
  assert.equal(cardNumber('2348000000001', ''), '2348000000001');
  assert.equal(cardNumber('123456789012345@lid', '999@lid'), '');
  assert.equal(cardNumber('', ''), '');
});

test('deliver: pills relay, plain fallback honest, both-fail friendly, refused silent', async () => {
  let d = deps();
  let out = await deliverBizCard(d);
  assert.equal(out.mode, 'pills');
  assert.equal(d.relayed[0][0], '2348000000002@s.whatsapp.net');
  assert.equal(d.sent.length, 0);

  d = deps({ relay: async () => { throw new Error('relay refused'); } });
  out = await deliverBizCard(d);
  assert.equal(out.mode, 'plain');
  assert.ok(d.sent[0][1].contacts, 'plain card sent');
  assert.match(d.sent[1][1].text, /pills are unavailable/);

  d = deps({ hasPills: false });
  out = await deliverBizCard(d);
  assert.equal(out.mode, 'plain');
  assert.match(d.sent[1][1].text, /plain contact card/);

  d = deps({ hasPills: false,
    send: async () => { throw new Error('403'); } });
  await assert.rejects(deliverBizCard(d),
    e => /could not be delivered/.test(e.friendly || ''));

  d = deps({ key: { remoteJid: '123@newsletter',
    participant: '2348000000002@s.whatsapp.net' } });
  out = await deliverBizCard(d);
  assert.equal(out.mode, 'refused');
  assert.equal(d.sent.length + d.relayed.length, 0, 'nothing sent anywhere');
});

test('adapter: bizcard is confirm-after, wired through deliverBizCard', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  const confirm = src.slice(src.indexOf('CONFIRM_AFTER ='),
    src.indexOf('SILENT_ACTION_FAIL'));
  assert.match(confirm, /'bizcard'/);
  assert.match(src, /deliverBizCard\(/);
  assert.match(src, /cardNumber\(peace\.owner, sock\.user\?\.id\)/);
});
