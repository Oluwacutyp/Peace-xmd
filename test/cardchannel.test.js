import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nativeCardContent, isChannelJid, channelPayload } from '../src/nativecard.js';
import { admitSelfMessage, SelfCommandGuard } from '../src/selfchat.js';

test('native card is unwrapped interactive with prepared header + all buttons', () => {
  const c = nativeCardContent({ text: 'dense', cardTitle: 'Wallet',
    buttons: [{ label: 'Deposit', id: '.deposit all' }, { label: 'Galaxy', id: '.galaxy' }] },
    { imageMessage: { url: 'u', mimetype: 'image/png' } }, ['a@s.whatsapp.net']);
  // Unwrapped on purpose: viewOnce-wrapped interactive is blocked
  // on WhatsApp Web/iOS and couldn't-load live (2026-12-31).
  assert.equal(c.viewOnceMessage, undefined);
  const im = c.interactiveMessage;
  assert.equal(im.header.hasMediaAttachment, true);
  assert.equal(im.header.imageMessage.url, 'u');
  assert.equal(im.body.text, 'dense');
  assert.deepEqual(im.nativeFlowMessage.buttons.map(b => JSON.parse(b.buttonParamsJson).id),
    ['.deposit all', '.galaxy']);
  assert.deepEqual(im.contextInfo.mentionedJid, ['a@s.whatsapp.net']);
});

test('channel jid admitted under selfreply, plain payload no buttons/quote', () => {
  const guard = new SelfCommandGuard();
  const r = admitSelfMessage({ key: { fromMe: true, id: '1', remoteJid: '123@newsletter' },
    body: '.wallet', settings: { selfreply: true },
    user: { id: '234:1@s.whatsapp.net' }, guard });
  assert.equal(r.ok, true);
  assert.equal(isChannelJid('123@newsletter'), true);
  const p = channelPayload({ text: 'hi', buttons: ['.menu'],
    media: { buffer: Buffer.from('x'), mimetype: 'image/png' } });
  assert.equal(p.image.toString(), 'x');
  assert.match(p.caption, /hi/);
  assert.equal(p.interactive, undefined);
});
