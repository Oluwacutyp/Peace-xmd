import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { DOC_VARIANTS, THUMB_GEOMETRIES, parseDocThumb,
  buildDocumentMessage, wrapDocVariant, makeThumb, buildImagePdf,
  sendDocThumbs, DOCTHUMB_COMMANDS } from '../src/docthumb.js';

test('parse: variant, geometry, title, gallery bounded, junk teaches', () => {
  assert.deepEqual(parseDocThumb(''),
    { variants: ['doc'], geometry: 'square', title: 'PEACE' });
  assert.deepEqual(parseDocThumb('card wide Galaxy Pass'),
    { variants: ['card'], geometry: 'wide', title: 'Galaxy Pass' });
  const all = parseDocThumb('all');
  assert.ok(all.variants.length >= 2 && all.variants.length <= 5);
  assert.match(parseDocThumb('banana').error, /docthumb/);
  assert.ok(Object.keys(DOC_VARIANTS).length >= 5);
  assert.equal(THUMB_GEOMETRIES.square.w, 720);
});

test('build: thumb fields stamped, no mutation, pdf pageCount', () => {
  const prepared = { url: 'x', fileLength: 9 };
  const thumb = Buffer.from('thumb');
  const dm = buildDocumentMessage(prepared, { variant: 'doc',
    geometry: 'wide', title: 'Galaxy', thumb });
  assert.equal(dm.mimetype, 'image/jpeg');
  assert.equal(dm.fileName, 'Galaxy.jpg');
  assert.equal(dm.title, 'Galaxy.jpg');
  assert.equal(dm.caption, 'Galaxy');
  assert.equal(dm.jpegThumbnail, thumb);
  assert.equal(dm.thumbnailWidth, 1280);
  assert.equal(dm.thumbnailHeight, 720);
  assert.equal(prepared.jpegThumbnail, undefined);
  const pdf = buildDocumentMessage(prepared, { variant: 'pdf', title: 'Galaxy', thumb });
  assert.equal(pdf.mimetype, 'application/pdf');
  assert.equal(pdf.fileName, 'Galaxy.pdf');
  assert.equal(pdf.pageCount, 1);
});

test('wrap: caption wrapper, thumbpath fields, interactive card', () => {
  const dm = { fileName: 'PEACE.jpg' };
  assert.deepEqual(wrapDocVariant('doc', dm), { documentMessage: dm });
  assert.equal(wrapDocVariant('caption', dm)
    .documentWithCaptionMessage.message.documentMessage, dm);
  const tp = wrapDocVariant('thumbpath', dm, { imageMessage:
    { thumbnailDirectPath: '/v/t', thumbnailSha256: 'a', thumbnailEncSha256: 'b' } });
  assert.equal(tp.documentMessage.thumbnailDirectPath, '/v/t');
  assert.equal(tp.documentMessage.thumbnailSha256, 'a');
  assert.equal(tp.documentMessage.thumbnailEncSha256, 'b');
  assert.equal(dm.thumbnailDirectPath, undefined, 'no mutation');
  const card = wrapDocVariant('card', dm, { title: 'Galaxy' });
  const im = card.interactiveMessage;
  assert.equal(im.header.hasMediaAttachment, true);
  assert.equal(im.header.documentMessage, dm);
  assert.match(im.body.text, /Galaxy/);
  const btn = JSON.parse(im.nativeFlowMessage.buttons[0].buttonParamsJson);
  assert.ok(btn.display_text && !btn.display_text.startsWith('.'),
    'meaning label, not raw command');
});

test('pdf: real one-page PDF embedding the jpeg', () => {
  const jpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 0xff, 0xd9]);
  const pdf = buildImagePdf(jpg, 100, 50);
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  assert.match(pdf.toString('latin1'), /\/DCTDecode/);
  assert.match(pdf.toString('latin1'), /\/Count 1/);
  assert.ok(pdf.includes(jpg));
});

test('send: prepare->generate->relay per variant, thumbpath prepares image, fallback honest', async () => {
  const calls = [];
  const r = await sendDocThumbs({ chat: 'c@g.us', botJid: '1@s.whatsapp.net',
    imageBuf: Buffer.from([0xff, 0xd8, 1]), variants: ['doc', 'thumbpath'],
    geometry: 'square', title: 'PEACE', paceMs: 0,
    makeThumb: async () => Buffer.from('t'),
    prepare: async m => { calls.push(Object.keys(m)[0]);
      return m.document ? { documentMessage: {} } : { imageMessage:
        { thumbnailDirectPath: '/v', thumbnailSha256: 'a', thumbnailEncSha256: 'b' } }; },
    upload: async () => {},
    generate: (c, m) => ({ message: m, key: { id: 'ID' + calls.length } }),
    relay: async () => { calls.push('relay'); } });
  assert.equal(r.mode, 'doc'); assert.equal(r.sent, 2);
  assert.deepEqual(calls, ['document', 'relay', 'document', 'image', 'relay']);
  let fell = null;
  const r2 = await sendDocThumbs({ chat: 'c', botJid: 'b',
    imageBuf: Buffer.from('x'), variants: ['doc'], paceMs: 0,
    makeThumb: async () => null,
    prepare: async () => { throw new Error('boom'); }, upload: async () => {},
    generate: () => {}, relay: async () => {},
    sendFallback: async w => { fell = w; } });
  assert.equal(r2.mode, 'fallback'); assert.match(fell, /boom/);
});

test('command + no hardcode/external inherited', () => {
  assert.equal(DOCTHUMB_COMMANDS[0].name, 'docthumb');
  const act = DOCTHUMB_COMMANDS[0].run({ arg: 'card' });
  assert.equal(act.action.type, 'docThumb');
  assert.deepEqual(act.action.variants, ['card']);
  const src = fs.readFileSync(new URL('../src/docthumb.js', import.meta.url), 'utf8');
  assert.ok(!/923196201575|catbox|silent-media|SILENT/.test(src),
    'no hardcoded number / external host / foreign branding');
  assert.ok(!/fetch\(/.test(src), 'zero network');
});
