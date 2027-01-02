import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PACKS, packById, contentsJson, buildWastickers, crc32,
  userPackAdd, userPackRemove, packCard } from '../src/stickerpacks.js';
import { ALL_COMMANDS } from '../src/registry.js';

test('galaxy + orisha packs, art files exist', () => {
  assert.deepEqual(PACKS.map(p => p.id), ['peacethefirst', 'peacexmd', 'orisha', 'savage']);
  for (const p of PACKS) {
    assert.ok(p.stickers.length >= 6, p.id);
    assert.ok(fs.existsSync(p.tray), p.tray);
    for (const s of p.stickers) assert.ok(fs.existsSync(s.file), s.file);
    assert.equal(p.publisher, 'peacethefirst');
  }
  assert.equal(packById('peace').id, 'peacethefirst');
  assert.equal(packById('xmd').id, 'peacexmd');
  assert.equal(packById('orisha').id, 'orisha');
  assert.equal(packById('nope'), null);
});

test('wastickers zip: contents.json + tray + webp, crc valid', () => {
  const pack = PACKS[0];
  const files = pack.stickers.map((s, i) => ({ name: `${i}.webp`, buffer: Buffer.from('webp' + i), emojis: s.emojis }));
  const zip = buildWastickers(pack, files, Buffer.from('traypng'));
  assert.equal(zip.subarray(0, 2).toString(), 'PK');
  assert.ok(zip.includes(Buffer.from('contents.json')));
  assert.ok(zip.includes(Buffer.from('tray.png')));
  assert.ok(zip.includes(Buffer.from('0.webp')));
  const cj = contentsJson(pack, files);
  assert.equal(cj.sticker_packs[0].identifier, pack.id);
  assert.equal(cj.sticker_packs[0].tray_image_file, 'tray.png');
  assert.equal(cj.sticker_packs[0].stickers.length, files.length);
  assert.equal(crc32(Buffer.from('123456789')), 0xCBF43926);
});

test('user pack add/remove cap', () => {
  const u = {};
  const wb = n => { const b = Buffer.alloc(30); b.write('RIFF', 0);
    b.write('WEBP', 8); b[20] = n; return b.toString('base64'); };
  assert.equal(userPackAdd(u, wb(1)).ok, true);
  assert.equal(userPackAdd(u, wb(1)).ok, false); // dupe
  for (let i = 0; i < 40; i++) userPackAdd(u, wb(i + 2));
  assert.equal(u.stickerPack.length, 30);
  assert.equal(userPackRemove(u, 1).ok, true);
  assert.equal(u.stickerPack.length, 29);
  assert.equal(userPackRemove(u, 99).ok, false);
});

test('command registered + card', async () => {
  const c = ALL_COMMANDS.find(x => x.name === 'stickerpack');
  assert.ok(c);
  const r = await c.run({ arg: '', args: [], peace: { db: { users: {} } }, from: '1@s.whatsapp.net' });
  assert.match(r.text, /peacethefirst/);
  assert.match(packCard(PACKS[1]), /Peace-xmd/);
  const r2 = await c.run({ arg: 'peacexmd', args: ['peacexmd'], peace: { db: { users: {} } }, from: '1@s.whatsapp.net' });
  assert.equal(r2.action.type, 'stickerpack');
  assert.equal(r2.action.pack, 'peacexmd');
});

import { isAnimatedWebp, stickerMeta, buildNativePackZip,
  sendNativeStickerPack } from '../src/stickerpacks.js';
import os from 'node:os'; import path from 'node:path';

// Structurally valid WebP: VP8X chunk (+ ANIM/ANMF when animated).
// Animation truth is ANIM+frames, never a lone VP8X flag (bytes win).
const chunk = (type, payload) => { const h = Buffer.alloc(8);
  h.write(type, 0); h.writeUInt32LE(payload.length, 4);
  return Buffer.concat([h, payload,
    ...(payload.length % 2 ? [Buffer.alloc(1)] : [])]); };
const vp8x = flags => { const p = Buffer.alloc(10); p[0] = flags;
  p.writeUIntLE(511, 4, 3); p.writeUIntLE(511, 7, 3);
  const parts = [chunk('VP8X', p)];
  if (flags & 0x02) { parts.push(chunk('ANIM', Buffer.alloc(6)));
    const f = Buffer.alloc(16); f.writeUIntLE(100, 12, 3);
    parts.push(chunk('ANMF', f)); }
  const body = Buffer.concat([Buffer.from('WEBP'), ...parts]);
  const head = Buffer.alloc(8); head.write('RIFF', 0);
  head.writeUInt32LE(body.length, 4);
  return Buffer.concat([head, body]); };

test('animated webp detection: VP8X flag + ANIM chunk, static no', () => {
  assert.equal(isAnimatedWebp(vp8x(0x02)), true);
  assert.equal(isAnimatedWebp(vp8x(0x00)), false);
  const anim = Buffer.concat([vp8x(0), Buffer.from('ANIMxxxx')]);
  assert.equal(isAnimatedWebp(anim), false); // stray letters != animation
  assert.equal(isAnimatedWebp(Buffer.from('notwebp')), false);
  assert.equal(isAnimatedWebp(null), false);
});

test('native pack zip + metadata: sticker-N names, tray, labels, animated', () => {
  const pack = PACKS[0];
  const files = pack.stickers.map((s, i) => ({ buffer: i === 1 ? vp8x(2) : vp8x(0),
    emojis: s.emojis, label: s.label }));
  const zip = buildNativePackZip(pack, files, vp8x(0));
  for (let i = 1; i <= files.length; i++)
    assert.ok(zip.includes(Buffer.from(`sticker-${i}.webp`)), i);
  assert.ok(zip.includes(Buffer.from('tray_icon.webp')));
  const meta = stickerMeta(pack, files);
  assert.equal(meta[0].fileName, 'sticker-1.webp');
  assert.equal(meta[0].isAnimated, false);
  assert.equal(meta[1].isAnimated, true);
  assert.equal(meta[0].isLottie, false);
  assert.equal(meta[0].mimetype, 'image/webp');
  assert.ok(meta[0].accessibilityLabel.length > 3);
  assert.deepEqual(meta[0].emojis, pack.stickers[0].emojis);
  assert.throws(() => buildNativePackZip(pack, files.slice(0, 2), vp8x(0)), /3/);
});

test('native relay: encrypted sticker-pack upload, any bot number, cleanup', async () => {
  const pack = PACKS[1];
  const files = pack.stickers.map((s, i) => ({ buffer: i < 2 ? vp8x(2) : vp8x(0),
    emojis: s.emojis, label: s.label }));
  const encPath = path.join(os.tmpdir(), `peace-enc-${process.pid}.bin`);
  fs.writeFileSync(encPath, 'enc');
  const seen = {};
  const baileys = { MEDIA_HKDF_KEY_MAPPING: {}, MEDIA_PATH_MAP: {},
    encryptedStream: async (zip, type, opts) => { seen.zip = zip; seen.type = type;
      seen.logger = opts.logger;
      return { encFilePath: encPath, fileLength: zip.length,
        fileSha256: Buffer.alloc(32, 1), fileEncSha256: Buffer.alloc(32, 2),
        mediaKey: Buffer.alloc(32, 3) }; } };
  const sock = { user: { id: '2348000000000:4@s.whatsapp.net' }, logger: console,
    waUploadToServer: async (p, o) => { seen.uploadPath = p; seen.uploadOpts = o;
      return { directPath: '/v/t62/sticker-pack.enc' }; },
    relayMessage: async (chat, message, opts) => { seen.chat = chat;
      seen.message = message; seen.relayOpts = opts; } };
  const generate = (chat, content, opts) => { seen.genChat = chat;
    seen.genOpts = opts; return { key: { id: 'MSG1' }, message: content }; };
  const r = await sendNativeStickerPack({ sock, chat: '123@g.us', pack, files,
    trayWebp: vp8x(0), baileys, generate, now: 1700000000000 });
  assert.equal(r.ok, true); assert.equal(r.animated, 2);
  assert.equal(seen.type, 'sticker-pack');
  assert.equal(baileys.MEDIA_HKDF_KEY_MAPPING['sticker-pack'], 'Sticker Pack');
  assert.equal(baileys.MEDIA_PATH_MAP['sticker-pack'], '/mms/sticker-pack');
  assert.equal(seen.uploadOpts.mediaType, 'sticker-pack');
  assert.equal(seen.uploadOpts.fileEncSha256B64, Buffer.alloc(32, 2).toString('base64'));
  assert.equal(fs.existsSync(encPath), false); // encrypted temp cleaned
  const sp = seen.message.stickerPackMessage;
  assert.equal(sp.name, pack.name); assert.equal(sp.publisher, 'peacethefirst');
  assert.equal(sp.stickers.length, files.length);
  assert.equal(sp.stickers.filter(s => s.isAnimated).length, 2);
  assert.equal(sp.directPath, '/v/t62/sticker-pack.enc');
  assert.equal(sp.trayIconFileName, 'tray_icon.webp');
  assert.equal(sp.stickerPackSize, seen.zip.length);
  assert.equal(sp.mediaKeyTimestamp, 1700000000);
  assert.match(sp.stickerPackId, /^peacexmd-/);
  assert.equal(seen.relayOpts.messageId, 'MSG1');
  assert.equal(seen.genOpts.userJid, sock.user.id);
});

test('no hardcoded bot number / external pack host in source', () => {
  const src = fs.readFileSync(new URL('../src/stickerpacks.js', import.meta.url), 'utf8')
    + fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.ok(!src.includes('923196201575'));
  assert.ok(!src.includes('workers.dev'));
  assert.ok(!src.includes('SILENT TECH'));
  assert.match(packCard(PACKS[0]), /native|tap.*add/i);
});
