import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PACKS, packById, contentsJson, buildWastickers, crc32,
  userPackAdd, userPackRemove, packCard } from '../src/stickerpacks.js';
import { ALL_COMMANDS } from '../src/registry.js';

test('two galaxy packs, art files exist', () => {
  assert.deepEqual(PACKS.map(p => p.id), ['peacethefirst', 'peacexmd']);
  for (const p of PACKS) {
    assert.ok(p.stickers.length >= 6, p.id);
    assert.ok(fs.existsSync(p.tray), p.tray);
    for (const s of p.stickers) assert.ok(fs.existsSync(s.file), s.file);
    assert.equal(p.publisher, 'peacethefirst');
  }
  assert.equal(packById('peace').id, 'peacethefirst');
  assert.equal(packById('xmd').id, 'peacexmd');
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
  assert.equal(userPackAdd(u, 'AAAA').ok, true);
  assert.equal(userPackAdd(u, 'AAAA').ok, false); // dupe
  for (let i = 0; i < 40; i++) userPackAdd(u, 'B' + i);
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
