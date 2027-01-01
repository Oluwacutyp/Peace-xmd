// Bundled card art reader (assets/cards/): lazy, bounded LRU so
// dozens of cards never pin RAM on the 256MB host. Missing asset
// (sparse deploy) leaves the reply exactly as before.
//
// Photoreal override: a model-generated asset under
// assets/cards/photoreal/<same relative path> replaces the
// procedural card only when photoreal/manifest.json lists it as
// inspected and the bytes hash-match the manifest — unapproved,
// corrupt or swapped bytes fall back to the procedural card, and
// rerunning the procedural generators never clobbers photoreal.
import fs from 'node:fs'; import path from 'node:path';
import crypto from 'node:crypto';
const _cardsDir = path.join(path.dirname(
  new URL(import.meta.url).pathname), '..', 'assets', 'cards');
const _fileOk = file => /^[a-z0-9][a-z0-9/-]*\.jpg$/.test(
  String(file || '')) && !String(file).includes('..');
let _photoManifest; // undefined = unread, null = absent/corrupt
function photoManifest() {
  if (_photoManifest !== undefined) return _photoManifest;
  _photoManifest = null;
  try {
    const p = path.join(_cardsDir, 'photoreal', 'manifest.json');
    if (fs.statSync(p).size > 65536) return _photoManifest;
    const parsed = JSON.parse(fs.readFileSync(p, 'utf8'));
    const assets = parsed?.assets;
    if (!assets || typeof assets !== 'object') return _photoManifest;
    const clean = {};
    for (const [file, e] of Object.entries(assets).slice(0, 256)) {
      if (!_fileOk(file) || e?.inspected !== true ||
          !/^[0-9a-f]{64}$/.test(String(e?.sha256 || '')) ||
          !Number.isInteger(e?.bytes) || e.bytes < 10000 ||
          e.bytes > 262144) continue;
      clean[file] = e;
    }
    _photoManifest = clean;
  } catch { _photoManifest = null; }
  return _photoManifest;
}
export function photorealCard(file) {
  if (!_fileOk(file)) return Buffer.alloc(0);
  const entry = photoManifest()?.[file];
  if (!entry) return Buffer.alloc(0);
  let buf; try { buf = fs.readFileSync(
    path.join(_cardsDir, 'photoreal', file)); }
  catch { return Buffer.alloc(0); }
  if (buf.length !== entry.bytes || buf[0] !== 0xff || buf[1] !== 0xd8 ||
      crypto.createHash('sha256').update(buf).digest('hex') !== entry.sha256)
    return Buffer.alloc(0);
  return buf;
}
const _art = new Map();
export function cardArt(file) {
  if (!_fileOk(file)) return Buffer.alloc(0);
  if (_art.has(file)) { const buf = _art.get(file); _art.delete(file); _art.set(file, buf); return buf; }
  let buf = photorealCard(file);
  if (!buf.length) { try { buf = fs.readFileSync(path.join(_cardsDir, file)); }
    catch { buf = Buffer.alloc(0); } }
  _art.set(file, buf); while (_art.size > 12) _art.delete(_art.keys().next().value); return buf;
}
// Attach a bundled card as native in-bubble media; no-op when absent
// or when the reply already carries media (never displace a card).
export const attachCard = (out, file, title) => {
  if (!out || out.media) return out;
  const buf = cardArt(file);
  if (buf.length) { out.exactButtons = true; out.nativeCard = true;
    out.cardTitle = title;
    out.media = { type: 'image', buffer: buf, mimetype: 'image/jpeg', caption: out.text }; }
  return out;
};

// Runtime-composed per-command card: 3,049 novelsystems commands
// shared 39 family-hall JPEGs (~158 commands per image, same
// title). Per-command bundled JPEGs would add ~190MB — impossible
// on the 256MB host — so each command's own card is composed at
// runtime instead: deterministic seeded scene (family palette,
// moon, ridges, lanterns) + the command's own name rendered in an
// own bitmap font, encoded as PNG with node:zlib only. Zero
// bundled bytes, zero network, bounded LRU (8) so composed cards
// never pin RAM; family JPEG stays the fallback if composition
// ever fails. Composed scene itself is not photoreal — families
// with a manifest photoreal hall serve that instead (below),
// and the 🎨 provider door stays either way.
import zlib from 'node:zlib';
const FONT = {
A:'01110 10001 10001 11111 10001 10001 10001',B:'11110 10001 10001 11110 10001 10001 11110',
C:'01110 10001 10000 10000 10000 10001 01110',D:'11100 10010 10001 10001 10001 10010 11100',
E:'11111 10000 10000 11110 10000 10000 11111',F:'11111 10000 10000 11110 10000 10000 10000',
G:'01110 10001 10000 10111 10001 10001 01111',H:'10001 10001 10001 11111 10001 10001 10001',
I:'01110 00100 00100 00100 00100 00100 01110',J:'00111 00010 00010 00010 00010 10010 01100',
K:'10001 10010 10100 11000 10100 10010 10001',L:'10000 10000 10000 10000 10000 10000 11111',
M:'10001 11011 10101 10101 10001 10001 10001',N:'10001 11001 10101 10011 10001 10001 10001',
O:'01110 10001 10001 10001 10001 10001 01110',P:'11110 10001 10001 11110 10000 10000 10000',
Q:'01110 10001 10001 10001 10101 10010 01101',R:'11110 10001 10001 11110 10100 10010 10001',
S:'01111 10000 10000 01110 00001 00001 11110',T:'11111 00100 00100 00100 00100 00100 00100',
U:'10001 10001 10001 10001 10001 10001 01110',V:'10001 10001 10001 10001 10001 01010 00100',
W:'10001 10001 10001 10101 10101 10101 01010',X:'10001 01010 00100 00100 00100 01010 10001',
Y:'10001 01010 00100 00100 00100 00100 00100',Z:'11111 00001 00010 00100 01000 10000 11111',
'0':'01110 10001 10011 10101 11001 10001 01110','1':'00100 01100 00100 00100 00100 00100 01110',
'2':'01110 10001 00001 00010 00100 01000 11111','3':'11111 00010 00100 00010 00001 10001 01110',
'4':'00010 00110 01010 10010 11111 00010 00010','5':'11111 10000 11110 00001 00001 10001 01110',
'6':'00110 01000 10000 11110 10001 10001 01110','7':'11111 00001 00010 00100 01000 01000 01000',
'8':'01110 10001 10001 01110 10001 10001 01110','9':'01110 10001 10001 01111 00001 00010 01100',
' ':'00000 00000 00000 00000 00000 00000 00000','-':'00000 00000 00000 01110 00000 00000 00000',
"'":'00100 00100 01000 00000 00000 00000 00000','.':'00000 00000 00000 00000 00000 01100 01100',
',':'00000 00000 00000 00000 01100 00100 01000',':':'00000 01100 01100 00000 01100 01100 00000',
'!':'00100 00100 00100 00100 00100 00000 00100','?':'01110 10001 00001 00110 00100 00000 00100',
'&':'01100 10010 10100 01000 10101 10010 01101','/':'00001 00010 00010 00100 01000 01000 10000',
'(':'00010 00100 01000 01000 01000 00100 00010',')':'01000 00100 00010 00010 00010 00100 01000',
'+':'00000 00100 00100 01110 00100 00100 00000','*':'00000 10101 01110 10101 00000 00000 00000'};
const _crc = (() => { const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) { let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c; } return t; })();
const crc32 = buf => { let c = -1;
  for (let i = 0; i < buf.length; i++) c = _crc[(c ^ buf[i]) & 255] ^ (c >>> 8);
  return (c ^ -1) >>> 0; };
const pngChunk = (type, data) => { const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length); const body = Buffer.concat(
    [Buffer.from(type, 'ascii'), data]); const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body)); return Buffer.concat([len, body, crc]); };
const hashOf = s => { let h = 2166136261;
  for (const c of String(s)) { h ^= c.codePointAt(0);
    h = Math.imul(h, 16777619); } return h >>> 0; };
const hsl = (h, s, l) => { const f = n => { const k = (n + h / 30) % 12;
    return Math.round(255 * (l - s * Math.min(l, 1 - l) *
      Math.max(-1, Math.min(k - 3, 9 - k, 1)))); };
  return [f(0), f(8), f(4)]; };
const _composed = new Map();
export function composedCard(seed, title, subtitle) {
  const clean = s => String(s || '').toUpperCase()
    .replace(/[^A-Z0-9 '&\/().,:!?+*-]/g, ' ').replace(/\s+/g, ' ')
    .trim().slice(0, 90);
  const name = clean(title) || 'PEACE GALAXY';
  const sub = clean(subtitle).slice(0, 60);
  const key = `${seed}|${name}|${sub}`;
  if (_composed.has(key)) { const b = _composed.get(key);
    _composed.delete(key); _composed.set(key, b); return b; }
  const W = 1024, H = 640, px = new Uint8Array(W * H * 3);
  let state = hashOf(seed) || 1;
  const rnd = () => { state ^= state << 13; state ^= state >>> 17;
    state ^= state << 5; state >>>= 0; return state / 4294967296; };
  const hue = hashOf(String(seed).split('|')[0]) % 360;
  const top = hsl(hue, 0.62, 0.07), mid = hsl(hue, 0.55, 0.20),
    accent = hsl((hue + 42) % 360, 0.9, 0.68);
  const moonX = 120 + rnd() * 780, moonY = 80 + rnd() * 150,
    moonR = 34 + rnd() * 30;
  const ridge = (base, amp) => { const a = rnd() * 9, b = rnd() * 9,
      c = rnd() * 9, p1 = rnd() * 6.28, p2 = rnd() * 6.28;
    return x => base + Math.sin(x / 190 + p1) * amp +
      Math.sin(x / 67 + p2) * amp * 0.45 + Math.sin(x / 23 + a + b + c) * 4; };
  const r1 = ridge(400, 46), r2 = ridge(478, 34), r3 = ridge(548, 22);
  const stars = Array.from({ length: 130 },
    () => [rnd() * W, rnd() * 380, rnd()]);
  const ry1 = new Float32Array(W), ry2 = new Float32Array(W),
    ry3 = new Float32Array(W);
  for (let x = 0; x < W; x++) { ry1[x] = r1(x); ry2[x] = r2(x); ry3[x] = r3(x); }
  const moonR2 = moonR * moonR, glowR2 = moonR2 * 6.25;
  for (let y = 0; y < H; y++) {
    const t = y / H;
    let br, bg, bb;
    if (t < 0.55) { const f = t / 0.55;
      br = top[0] + (mid[0] - top[0]) * f;
      bg = top[1] + (mid[1] - top[1]) * f;
      bb = top[2] + (mid[2] - top[2]) * f;
    } else { const f = (t - 0.55) / 0.45;
      br = mid[0] + (top[0] * 0.6 - mid[0]) * f;
      bg = mid[1] + (top[1] * 0.6 - mid[1]) * f;
      bb = mid[2] + (top[2] * 0.6 - mid[2]) * f; }
    const dy = y - moonY, dy2 = dy * dy;
    let o = y * W * 3;
    for (let x = 0; x < W; x++, o += 3) {
      let r = br, g = bg, b = bb;
      const dx = x - moonX, d2 = dx * dx + dy2;
      if (d2 < moonR2) { const s2 = 0.82 + 0.18 *
          Math.sin((x + y) / 9 + hue); r = 245 * s2; g = 238 * s2; b = 205 * s2; }
      else if (d2 < glowR2) { const f = 0.20 * (1 - d2 / glowR2);
        r += accent[0] * f; g += accent[1] * f; b += accent[2] * f; }
      if (y > ry1[x]) { r *= 0.55; g *= 0.55; b *= 0.55; }
      if (y > ry2[x]) { r *= 0.62; g *= 0.62; b *= 0.62; }
      if (y > ry3[x]) { r *= 0.5; g *= 0.5; b *= 0.5; }
      px[o] = r; px[o + 1] = g; px[o + 2] = b;
    }
  }
  const dot = (cx, cy, rad, col, alpha = 1) => {
    for (let y = Math.max(0, cy - rad); y < Math.min(H, cy + rad); y++)
      for (let x = Math.max(0, cx - rad); x < Math.min(W, cx + rad); x++) {
        const dx = x - cx, dy = y - cy;
        if (dx * dx + dy * dy > rad * rad) continue;
        const o = (y * W + x) * 3;
        px[o] += (col[0] - px[o]) * alpha;
        px[o + 1] += (col[1] - px[o + 1]) * alpha;
        px[o + 2] += (col[2] - px[o + 2]) * alpha;
      } };
  for (const [sx, sy, sb] of stars)
    dot(sx | 0, sy | 0, sb > 0.85 ? 2 : 1, [255, 250, 230], 0.35 + sb * 0.6);
  for (let i = 0; i < 26; i++) { // lanterns along the near ridge
    const x = 30 + rnd() * (W - 60), y = r3(x) + 14 + rnd() * 46;
    dot(x | 0, y | 0, 7, accent, 0.22); dot(x | 0, y | 0, 3, accent, 0.95); }
  const rect = (x0, y0, x1, y1, col) => {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const o = (y * W + x) * 3;
      px[o] = col[0]; px[o + 1] = col[1]; px[o + 2] = col[2]; } };
  rect(18, 18, W - 18, 22, accent); rect(18, H - 22, W - 18, H - 18, accent);
  rect(18, 18, 22, H - 18, accent); rect(W - 22, 18, W - 18, H - 18, accent);
  const text = (s, cx, y, scale, col) => {
    const w = s.length * 6 * scale - scale;
    let x = Math.round(cx - w / 2);
    for (const ch of s) { const glyph = FONT[ch] || FONT[' '];
      const rows = glyph.split(' ');
      for (let gy = 0; gy < 7; gy++) for (let gx = 0; gx < 5; gx++)
        if (rows[gy][gx] === '1')
          rect(x + gx * scale, y + gy * scale,
            x + (gx + 1) * scale, y + (gy + 1) * scale, col);
      x += 6 * scale; } };
  const wrap = (s, max) => { const lines = []; let line = '';
    for (const w of s.split(' ')) {
      if (line && (line + ' ' + w).length > max) { lines.push(line); line = w; }
      else line = line ? line + ' ' + w : w; }
    if (line) lines.push(line); return lines.slice(0, 3); };
  const lines = wrap(name, 24);
  const scale = lines.some(l => l.length > 18) ? 5 : 7;
  lines.forEach((l, i) => { text(l, W / 2 + 3, 238 + i * 9 * scale + 3,
      scale, [0, 0, 0]); text(l, W / 2, 238 + i * 9 * scale, scale,
      [255, 248, 232]); });
  const subY = 238 + lines.length * 9 * scale + 26;
  if (sub) text(sub.slice(0, 44), W / 2, Math.min(subY, 520), 3, accent);
  text('PEACE GALAXY', W / 2, H - 58, 3, accent);
  const raw = Buffer.alloc(H * (1 + W * 3));
  for (let y = 0; y < H; y++) { const ro = y * (1 + W * 3);
    raw[ro] = 1; // Sub filter: gradients compress hard
    for (let i = 0; i < W * 3; i++) { const v = px[y * W * 3 + i];
      raw[ro + 1 + i] = (v - (i >= 3 ? px[y * W * 3 + i - 3] : 0)) & 255; } }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  const buf = Buffer.concat([Buffer.from(
    [137, 80, 78, 71, 13, 10, 26, 10]), pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw, { level: 6 })),
    pngChunk('IEND', Buffer.alloc(0))]);
  _composed.set(key, buf);
  while (_composed.size > 8) _composed.delete(_composed.keys().next().value);
  return buf;
}
// Attach a composed per-command card; a manifest-listed
// photoreal family hall (fallbackFile) wins over the procedural
// composed scene — caption/cardTitle keep the command's own
// name — and the family JPEG stays the fallback when
// composition fails. No-op when the reply already carries media.
export const attachComposed = (out, seed, title, subtitle, fallbackFile) => {
  if (!out || out.media) return out;
  const photo = fallbackFile ? photorealCard(fallbackFile)
    : Buffer.alloc(0);
  if (photo.length) { out.exactButtons = true; out.nativeCard = true;
    out.cardTitle = title;
    out.media = { type: 'image', buffer: photo,
      mimetype: 'image/jpeg', caption: out.text }; return out; }
  let buf = Buffer.alloc(0);
  try { buf = composedCard(seed, title, subtitle); } catch { buf = Buffer.alloc(0); }
  if (buf.length) { out.exactButtons = true; out.nativeCard = true;
    out.cardTitle = title;
    out.media = { type: 'image', buffer: buf,
      mimetype: 'image/png', caption: out.text }; return out; }
  return attachCard(out, fallbackFile, title);
};
