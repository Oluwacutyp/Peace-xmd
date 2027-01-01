import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildBizCard, cardTarget } from '../src/vcard.js';
import { channelPayload, nativeCardContent } from '../src/nativecard.js';

test('bizcard: name/description cannot inject vcard lines or bidi-spoof', () => {
  const c = buildBizCard({ number: '2348012345678',
    name: 'A\rTEL;waid=9999999:+9999999\u202Eevil @2348012345678',
    description: 'x\x00\x07y\r\nFN:Evil' });
  assert.ok(!/[\r\x00-\x08\x0b\x0c\x0e-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(c.vcard), c.vcard);
  assert.ok(!/@2348012345678/.test(c.displayName));
  assert.match(c.vcard, /waid=2348012345678/);
  assert.throws(() => buildBizCard({ number: '2348012345678', pills: Array(65).fill(2) }), /pills/);
  assert.throws(() => buildBizCard({ number: '2348012345678', pills: ['x'.repeat(500)] }),
    e => e.message.length < 120);
});

test('bizcard target: DM only, never channel/group/foreign-shaped', () => {
  assert.equal(cardTarget({ remoteJid: 'a@s.whatsapp.net' }), 'a@s.whatsapp.net');
  assert.equal(cardTarget({ remoteJid: 'g@g.us', participant: 'p@s.whatsapp.net' }), 'p@s.whatsapp.net');
  assert.equal(cardTarget({ remoteJid: '123@newsletter' }), '');
  assert.equal(cardTarget({ remoteJid: 'g@g.us', participantAlt: 'h@g.us' }), '');
  assert.equal(cardTarget({}), '');
});

test('channel payload: media honesty (svg/string/upper/filepath/audio caption)', () => {
  const svg = channelPayload({ text: 'hi', media: { buffer: Buffer.from('<svg/>'), mimetype: 'image/svg+xml' } });
  assert.equal(svg.image, undefined); assert.match(svg.text, /media omitted/);
  const str = channelPayload({ text: 'hi', media: { buffer: 'nope', mimetype: 'image/png' } });
  assert.equal(str.image, undefined); assert.match(str.text, /media omitted/);
  const up = channelPayload({ text: 'hi', media: { buffer: Buffer.from('x'), mimetype: 'IMAGE/PNG' } });
  assert.ok(Buffer.isBuffer(up.image));
  const missing = channelPayload({ text: 'hi', media: { filePath: '/nope/x.mp4', mimetype: 'video/mp4' } });
  assert.equal(missing.video, undefined); assert.match(missing.text, /media omitted/);
  const aud = channelPayload({ text: 'important', media: { filePath: '/nope/x.mp3', mimetype: 'audio/mpeg' } });
  assert.match(aud.text, /important/); assert.match(aud.text, /media omitted/);
  assert.deepEqual(channelPayload(null), { text: '' });
  const t = channelPayload({ text: 'a'.repeat(4093) + '😀😀' }).text;
  assert.ok(!/[\ud800-\udbff]$/.test(t.slice(0, -14)) || t.length <= 4096);
  assert.ok(t.length <= 4096);
});

test('native card: mentions/title/body/button bounded, foreign mentions dropped', () => {
  const c = nativeCardContent({ text: 'x'.repeat(9000), cardTitle: 'T\u202E' + 'y'.repeat(500),
    buttons: [{ label: 'L', id: 'z'.repeat(900) }] }, {},
    ['evil@g.us', 'a@s.whatsapp.net', 'a@s.whatsapp.net', 123, null]);
  const im = c.interactiveMessage;
  assert.ok(im.body.text.length <= 4096);
  assert.ok(im.header.title.length <= 80 && !im.header.title.includes('\u202E'));
  assert.deepEqual(im.contextInfo.mentionedJid, ['a@s.whatsapp.net']);
  assert.ok(JSON.parse(im.nativeFlowMessage.buttons[0].buttonParamsJson).id.length <= 256);
});
