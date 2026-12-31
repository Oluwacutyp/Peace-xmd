import test from 'node:test';
import assert from 'node:assert/strict';
import { buildLivePhoto, sendLivePhoto, zoomClipArgs, MOTION_PHOTO_ASSOC } from '../src/livephoto.js';

test('build parent image + child video MOTION_PHOTO association', () => {
  const { parent, child } = buildLivePhoto({
    imageMessage: { caption: 'x' }, videoMessage: { seconds: 3 },
    parentKey: { id: 'ABC', remoteJid: '1@g.us' } });
  assert.equal(MOTION_PHOTO_ASSOC, 12);
  assert.equal(parent.imageMessage.caption, 'x');
  assert.equal(child.videoMessage.motionPhotoPresentationOffsetMs, 1500);
  assert.equal(child.videoMessage.gifPlayback, false);
  const a = child.messageContextInfo.messageAssociation;
  assert.equal(a.associationType, 12);
  assert.equal(a.parentMessageKey.id, 'ABC');
});

test('zoom clip args: 3s zoompan, local generated audio, no external fetch', () => {
  const args = zoomClipArgs('/tmp/in.jpg', '/tmp/out.mp4');
  const s = args.join(' ');
  assert.match(s, /zoompan/); assert.match(s, /720x720/);
  assert.match(s, /sine|anullsrc/); assert.doesNotMatch(s, /https?:/);
});

test('send relays parent then child, fallback separate on failure', async () => {
  const calls = [];
  const sock = { user: { id: '9@s.whatsapp.net' }, waUploadToServer: async () => ({}),
    relayMessage: async (chat, msg, opts) => calls.push(['relay', opts.messageId, msg]),
    sendMessage: async (chat, content) => calls.push(['send', content]) };
  const prepare = async (media) => media.video
    ? { videoMessage: { seconds: 3 } } : { imageMessage: {} };
  let n = 0;
  const generate = (chat, content) => ({ key: { id: 'ID' + (++n), remoteJid: chat }, message: content });
  const r = await sendLivePhoto({ sock, chat: '1@g.us', stillBuf: Buffer.from('i'),
    clipBuf: Buffer.from('v'), caption: '🌌', prepare, generate, delayMs: 0 });
  assert.equal(r.ok, true); assert.equal(calls.length, 2);
  assert.ok(calls[0][2].imageMessage);
  assert.equal(calls[1][2].messageContextInfo.messageAssociation.parentMessageKey.id, 'ID1');
  const bad = { ...sock, relayMessage: async () => { throw new Error('no'); } };
  calls.length = 0;
  const r2 = await sendLivePhoto({ sock: bad, chat: '1@g.us', stillBuf: Buffer.from('i'),
    clipBuf: Buffer.from('v'), caption: '🌌', prepare, generate, delayMs: 0 });
  assert.equal(r2.fallback, true);
  assert.ok(calls.some(c => c[0] === 'send' && c[1].image));
  assert.ok(calls.some(c => c[0] === 'send' && c[1].video));
});
