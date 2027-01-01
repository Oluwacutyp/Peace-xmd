import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AlbumStore, clampAlbumCount, collectAlbum, sendVoAlbum,
  albumMediaOf } from '../src/voalbum.js';
import { ALL_COMMANDS } from '../src/registry.js';

const img = (key, extra = {}) => ({ imageMessage:
  { mediaKey: Buffer.from(key), url: `u/${key}`, ...extra } });
const vid = key => ({ videoMessage: { mediaKey: Buffer.from(key) } });
const dl = async env => {
  const m = albumMediaOf(env.message);
  return Buffer.from(m.node.url || Buffer.from(m.node.mediaKey).toString());
};

test('voalbum registered with aliases, count 3685', () => {
  const c = ALL_COMMANDS.find(x => x.name === 'voalbum');
  assert.ok(c); assert.deepEqual(c.aliases, ['viewoncealbum', 'voa']);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const names = ALL_COMMANDS.flatMap(x => [x.name, ...(x.aliases || [])]);
  assert.equal(names.length, 10092);
  assert.equal(new Set(names).size, names.length, 'no collisions');
});

test('count clamps 2-10, default 10', () => {
  assert.equal(clampAlbumCount(''), 10);
  assert.equal(clampAlbumCount('1'), 2);
  assert.equal(clampAlbumCount('3'), 3);
  assert.equal(clampAlbumCount('99'), 10);
  assert.equal(clampAlbumCount('x'), 10);
});

test('collect: sender-scoped, dedupe, stop at same-sender text, chronological', async () => {
  const store = new AlbumStore(50);
  const A = '111@s.whatsapp.net', B = '222@s.whatsapp.net', chat = 'g@g.us';
  const put = (id, participant, message, fromMe = false) =>
    store.record({ id, chat, participant, message, fromMe });
  put('0', A, img('old'));                    // before A's text: excluded
  put('1', A, { conversation: 'hi' });        // stop boundary
  put('2', A, img('a2'));
  put('3', B, img('b1'));                     // other sender: skipped
  put('4', A, img('a2'));                     // duplicate mediaKey
  put('5', A, vid('a3'));
  put('6', A, img('a4'), true);               // fromMe: skipped
  const quoted = { key: { remoteJid: chat, id: '7', participant: A },
    message: img('a5') };
  const { items, failed, quotedMedia } = await collectAlbum(
    { quoted, store, chat, want: 10, download: dl });
  assert.equal(quotedMedia, true); assert.equal(failed, 0);
  assert.deepEqual(items.map(i => i.buffer.toString()),
    ['u/a2', 'a3', 'u/a5']);
  assert.deepEqual(items.map(i => i.kind), ['image', 'video', 'image']);
});

test('collect: want limits, download failure counted, no quoted media honest', async () => {
  const store = new AlbumStore(50);
  const A = '111@s.whatsapp.net', chat = 'g@g.us';
  store.record({ id: '1', chat, participant: A, message: img('x1') });
  store.record({ id: '2', chat, participant: A, message: img('x2') });
  const quoted = { key: { remoteJid: chat, id: '3', participant: A },
    message: img('x3') };
  const two = await collectAlbum({ quoted, store, chat, want: 2, download: dl });
  assert.equal(two.items.length, 2);
  const bad = await collectAlbum({ quoted, store, chat, want: 10,
    download: async () => { throw new Error('gone'); } });
  assert.equal(bad.items.length, 0); assert.equal(bad.failed, 3);
  const none = await collectAlbum({ quoted: { key: { id: '9' },
    message: { conversation: 'yo' } }, store, chat, want: 10, download: dl });
  assert.equal(none.quotedMedia, false); assert.equal(none.items.length, 0);
});

test('send: album parent counts, viewOnce children, association indexes, order', async () => {
  const sent = [], relayed = [], sleeps = [];
  const sock = { user: { id: 'me@s.whatsapp.net' }, waUploadToServer: 'up',
    sendMessage: async (chat, payload) => { sent.push([chat, payload]);
      return { key: { id: 'PARENT', participant: 'me@s.whatsapp.net' } }; },
    relayMessage: async (chat, message, opts) =>
      relayed.push([chat, message, opts]) };
  const prepare = async (content, opts) => {
    assert.equal(opts.upload, 'up');
    const kind = Object.keys(content)[0];
    return { [`${kind}Message`]: { uploaded: content[kind].toString() } };
  };
  let n = 0;
  const generate = (chat, content, opts) => {
    assert.equal(opts.userJid, 'me@s.whatsapp.net');
    return { key: { id: `C${n++}` }, message: content };
  };
  const items = [{ kind: 'image', buffer: Buffer.from('i1') },
    { kind: 'video', buffer: Buffer.from('v1') },
    { kind: 'image', buffer: Buffer.from('i2') }];
  const out = await sendVoAlbum({ sock, chat: 'g@g.us', items, prepare,
    generate, sleep: async ms => sleeps.push(ms), spacingMs: 400 });
  assert.deepEqual(sent, [['g@g.us',
    { album: { expectedImageCount: 2, expectedVideoCount: 1 } }]]);
  assert.equal(out.images, 2); assert.equal(out.videos, 1);
  assert.equal(relayed.length, 3);
  assert.deepEqual(sleeps, [400, 400]);
  relayed.forEach(([, message, opts], i) => {
    const node = message.imageMessage || message.videoMessage;
    assert.equal(node.viewOnce, true);
    const assoc = message.messageContextInfo.messageAssociation;
    assert.equal(assoc.associationType, 1); // MEDIA_ALBUM
    assert.equal(assoc.messageIndex, i);
    assert.deepEqual(assoc.parentMessageKey,
      { remoteJid: 'g@g.us', id: 'PARENT', participant: 'me@s.whatsapp.net' });
    assert.equal(opts.messageId, `C${i}`);
  });
  assert.equal(relayed[1][1].videoMessage.uploaded, 'v1');
});
