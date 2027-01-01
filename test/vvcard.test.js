import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sendNativeCard, BIZ_INTERACTIVE_NODES } from '../src/nativecard.js';
import { vaultRecord, vaultEnvelope, revealViewOnce } from '../src/viewonce.js';

test('card relay carries biz interactive native_flow node (all cards)', async () => {
  let relayOpts = null, genContent = null;
  const sock = { waUploadToServer: async () => {} };
  await sendNativeCard(sock, 'c@g.us',
    { text: 'wallet body', cardTitle: 'Wallet',
      buttons: [{ label: 'Deposit', id: '.deposit all' }],
      media: { buffer: Buffer.from('img'), mimetype: 'image/png' } },
    { prepare: async () => ({ imageMessage: { url: 'u', mediaKey: Buffer.from('k') } }),
      generate: (chat, content) => { genContent = content;
        return { key: { id: 'M1' }, message: content }; },
      relay: async (chat, msg, opts) => { relayOpts = opts; },
      userJid: '234@s.whatsapp.net' });
  assert.ok(genContent.viewOnceMessage.message.interactiveMessage);
  assert.deepEqual(relayOpts.additionalNodes, BIZ_INTERACTIVE_NODES);
  const biz = relayOpts.additionalNodes[0];
  assert.equal(biz.tag, 'biz');
  assert.equal(biz.content[0].tag, 'interactive');
  assert.equal(biz.content[0].attrs.type, 'native_flow');
  assert.equal(biz.content[0].content[0].attrs.name, 'quick_reply');
  // Septorch benchmark shows forwarded-after-download; ours must not:
  const im = genContent.viewOnceMessage.message.interactiveMessage;
  assert.equal(im.contextInfo?.isForwarded, undefined);
  assert.equal(im.contextInfo?.forwardingScore, undefined);
  assert.equal(im.header.hasMediaAttachment, true);
});

test('vv vault persists envelope across restart, mediaKey round-trips', async () => {
  const db = {};
  const msg = { key: { id: 'V1', remoteJid: '123@lid', remoteJidAlt: '234@s.whatsapp.net',
      participant: '999@lid', participantAlt: '234@s.whatsapp.net', fromMe: false },
    message: { viewOnceMessageV2: { message: { imageMessage: {
      url: 'https://mmg.whatsapp.net/x', directPath: '/x',
      mediaKey: Buffer.from([1, 2, 3, 250]), mimetype: 'image/jpeg' } } } } };
  assert.equal(vaultRecord(db, msg), true);
  // simulate restart: JSON round-trip of db
  const db2 = JSON.parse(JSON.stringify(db));
  const env = vaultEnvelope(db2, '123@lid', 'V1');
  assert.ok(env, 'vault hit after restart');
  assert.ok(Buffer.isBuffer(env.message.viewOnceMessageV2.message.imageMessage.mediaKey));
  assert.deepEqual([...env.message.viewOnceMessageV2.message.imageMessage.mediaKey], [1, 2, 3, 250]);
  assert.equal(env.key.participantAlt, '234@s.whatsapp.net');

  // quoted copy stripped by WhatsApp (no mediaKey/url) still reveals via vault
  const sent = [];
  const r = await revealViewOnce({
    quoted: { key: { id: 'V1', remoteJid: '123@lid', participant: '999@lid' },
      message: { viewOnceMessageV2: { message: { imageMessage: {} } } } },
    store: null, vault: db2, chat: '123@lid',
    download: async e => {
      assert.ok(e.message.viewOnceMessageV2.message.imageMessage.mediaKey?.length,
        'download gets real mediaKey, not stripped quoted copy');
      return Buffer.from('jpeg-bytes'); },
    send: async p => sent.push(p) });
  assert.equal(r.ok, true);
  assert.equal(sent[0].image.toString(), 'jpeg-bytes');
});

test('vv vault ignores non-viewonce, caps size', () => {
  const db = {};
  assert.equal(vaultRecord(db, { key: { id: 'T1', remoteJid: 'c@g.us' },
    message: { conversation: 'hi' } }), false);
  for (let i = 0; i < 80; i++)
    vaultRecord(db, { key: { id: 'V' + i, remoteJid: 'c@g.us' },
      message: { viewOnceMessage: { message: { videoMessage: { mediaKey: Buffer.from('k') } } } } });
  assert.ok(Object.keys(db.vvVault).length <= 60);
  assert.ok(vaultEnvelope(db, 'c@g.us', 'V79'));
});
