import test from 'node:test';
import assert from 'node:assert/strict';
import { PACKS, userPackAdd, userPackRemove, userPackFiles,
  buildNativePackZip, zipStore, stickerMeta } from '../src/stickerpacks.js';
import { ALL_COMMANDS } from '../src/registry.js';
const webp = n => { const b = Buffer.alloc(30); b.write('RIFF',0); b.write('WEBP',8); b[20]=n||0; return b; };
const b64 = n => webp(n).toString('base64');

test('corrupt/non-webp user pack refused, never throws', () => {
  const u = { stickerPack: 'corrupt' };
  assert.equal(userPackAdd(u, b64(1)).ok, true);
  assert.equal(userPackAdd({}, Buffer.from('not webp at all').toString('base64')).ok, false);
  assert.equal(userPackRemove({ stickerPack: 42 }, 1).ok, false);
  assert.equal(userPackAdd(null, b64(1)).ok, false);
});
test('legacy oversize pack capped at 30 valid, dropped named', () => {
  // Distinct stickers (duplicates collapse — add door refuses them).
  const distinct = i => { const b = Buffer.alloc(30); b.write('RIFF', 0);
    b.write('WEBP', 8); b[20] = i & 255; b[21] = i >> 8;
    return b.toString('base64'); };
  const u = { stickerPack: [...Array(10000)].map((_, i) => distinct(i))
    .concat(['garbage!!', 42]) };
  const r = userPackFiles(u);
  assert.equal(r.files.length, 30);
  assert.ok(r.dropped >= 9970);
  assert.ok(r.files.every(f => Buffer.isBuffer(f.buffer)));
});
test('native zip bounds: huge/non-webp/traversal refused, meta cleaned', () => {
  const big = Buffer.concat([webp(0), Buffer.alloc(2e6)]);
  assert.throws(() => buildNativePackZip(PACKS[0],
    [{buffer:big},{buffer:webp(1)},{buffer:webp(2)}]), /large|bound|cap/i);
  assert.throws(() => buildNativePackZip(PACKS[0],
    [{buffer:Buffer.from('nope')},{buffer:webp(1)},{buffer:webp(2)}]), /webp/i);
  assert.throws(() => zipStore([{name:'../../evil',buffer:Buffer.from('x')}]), /name/i);
  const m = stickerMeta(PACKS[0], [{buffer:webp(0),
    label:'a\u202e'+'x'.repeat(5000), emojis:Array(99).fill('🌌')}])[0];
  assert.ok(m.accessibilityLabel.length <= 80 && !m.accessibilityLabel.includes('\u202e'));
  assert.ok(m.emojis.length <= 3);
});
test('command: unknown pack name-not-JID bounded, remove strict', async () => {
  const c = ALL_COMMANDS.find(x => x.name === 'stickerpack');
  const ctx = args => ({ arg: args.join(' '), args,
    peace:{db:{users:{}}}, from:'1@s.whatsapp.net', u:{stickerPack:[b64(1),b64(2)]} });
  const r = await c.run(ctx(['2348000000000@s.whatsapp.net']));
  assert.ok(!r.text.includes('@s.whatsapp.net'), r.text.slice(0,120));
  const r2 = await c.run(ctx(['x'.repeat(5000)]));
  assert.ok(r2.text.length < 1000);
  const c2 = ctx(['remove','1abc']);
  const r3 = await c.run(c2);
  assert.match(r3.text, /no sticker|⚠️/);
  assert.equal(c2.u.stickerPack.length, 2);
});
