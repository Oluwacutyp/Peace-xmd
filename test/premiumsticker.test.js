// Stephanie via Merlin: premium-sticker own road — animated/lottie
// honesty. Animation truth from bytes (proper RIFF chunk walk),
// never caller flags or stray ANIM letters; house premium bounds;
// list/card narration names animated vs still honestly.
import test from 'node:test'; import assert from 'node:assert/strict';
import { webpInfo, isAnimatedWebp, animatedBound, stickerMeta,
  contentsJson, buildNativePackZip, userPackAdd, userPackListCard,
  packCard, PACKS, ANIMATED_MAX_FRAMES } from '../src/stickerpacks.js';

const chunk = (t, p) => { const h = Buffer.alloc(8);
  h.write(t, 0, 'ascii'); h.writeUInt32LE(p.length, 4);
  return Buffer.concat([h, p, p.length % 2 ? Buffer.alloc(1) : Buffer.alloc(0)]); };
const webp = (...cs) => { const body = Buffer.concat([Buffer.from('WEBP'), ...cs]);
  const h = Buffer.alloc(8); h.write('RIFF', 0);
  h.writeUInt32LE(body.length, 4); return Buffer.concat([h, body]); };
const still = webp(chunk('VP8L', Buffer.from([0x2f, 0, 0, 0, 0])));
const exifStill = webp(chunk('VP8L', Buffer.from([0x2f, 0, 0, 0, 0])),
  chunk('EXIF', Buffer.from('xxANIMyyANMFzz')));
const vp8x = anim => { const p = Buffer.alloc(10);
  if (anim) p[0] = 0x02;
  p.writeUIntLE(511, 4, 3); p.writeUIntLE(511, 7, 3); return p; };
const anmf = d => { const p = Buffer.alloc(16);
  p.writeUIntLE(d, 12, 3); return chunk('ANMF', p); };
const animated = (frames = [100, 250], loop = 0) => {
  const anim = Buffer.alloc(6); anim.writeUInt16LE(loop, 4);
  return webp(chunk('VP8X', vp8x(true)), chunk('ANIM', anim),
    ...frames.map(anmf));
};

test('animation truth from bytes, not letters or flags', () => {
  assert.equal(isAnimatedWebp(still), false);
  assert.equal(isAnimatedWebp(exifStill), false, 'EXIF ANIM letters are not animation');
  // Lone VP8X animation flag without ANIM/frames: not animated.
  assert.equal(isAnimatedWebp(webp(chunk('VP8X', vp8x(true)))), false);
  const info = webpInfo(animated());
  assert.deepEqual([info.animated, info.frames, info.durationMs, info.loop,
    info.width, info.height], [true, 2, 350, 0, 512, 512]);
  // Caller flags never override bytes, either direction.
  assert.equal(stickerMeta(PACKS[0], [{ buffer: still, animated: true }])[0].isAnimated, false);
  assert.equal(stickerMeta(PACKS[0], [{ buffer: animated(), animated: false }])[0].isAnimated, true);
  assert.equal(contentsJson(PACKS[0],
    [{ name: '0.webp', buffer: still, animated: true }])
    .sticker_packs[0].animated_sticker_pack, false);
  assert.equal(contentsJson(PACKS[0],
    [{ name: '0.webp', buffer: animated() }])
    .sticker_packs[0].animated_sticker_pack, true);
  // Truncated chunk: unreadable, never animated.
  const trunc = Buffer.from(animated()); trunc.writeUInt32LE(99999, 16);
  assert.equal(webpInfo(trunc), null);
  assert.equal(isAnimatedWebp(trunc), false);
  assert.equal(webpInfo(Buffer.from('{"v":"5.7","layers":[]}')), null);
});

test('premium bounds + lottie honesty', () => {
  assert.equal(animatedBound(animated()).ok, true);
  const many = animated(Array(ANIMATED_MAX_FRAMES + 1).fill(10));
  assert.match(animatedBound(many).why, /too long.*frames/);
  assert.match(animatedBound(animated([9000, 9000])).why, /too long.*18s/);
  const files = [still, still, animated()];
  assert.ok(buildNativePackZip(PACKS[0], files.map(buffer => ({ buffer })), still));
  assert.throws(() => buildNativePackZip(PACKS[0],
    [still, still, many].map(buffer => ({ buffer })), still), /too long/);
  // Lottie/JSON refused by name; isLottie false is enforced fact.
  assert.throws(() => buildNativePackZip(PACKS[0],
    [still, still, Buffer.from('{"v":"5.7"}')].map(buffer => ({ buffer })), still),
    /lottie.*not supported/);
  assert.equal(stickerMeta(PACKS[0], [{ buffer: animated() }])[0].isLottie, false);
  const u = {};
  assert.equal(userPackAdd(u, animated().toString('base64')).ok, true);
  const refused = userPackAdd(u, many.toString('base64'));
  assert.equal(refused.ok, false); assert.match(refused.why, /too long/);
});

test('narration: animated named, still honest', () => {
  const u = { stickerPack: [animated().toString('base64'),
    still.toString('base64')] };
  const card = userPackListCard(u);
  assert.match(card, /🎞️ 1 animated/);
  assert.match(card, /1\. sticker 1 🎞️ animated \(2 frames · 0\.4s · loops\)/);
  assert.match(card, /2\. sticker 2\n/);
  assert.match(packCard(PACKS[3]), /still pack \(no fake animation\)/);
});
