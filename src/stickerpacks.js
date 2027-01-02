// Sticker packs — peacethefirst + Peace-xmd galaxy art, native
// stickerPackMessage relay (owner-shared protocol snippet mined
// clean 2027-01-01: zip of sticker-N.webp + tray_icon.webp,
// encryptedStream 'sticker-pack' media type, waUploadToServer,
// generateWAMessageFromContent + relayMessage; animated/label
// metadata per sticker). NOT inherited: the snippet's hardcoded
// bot-number gate (works on any paired number), its external
// pack zip host + third-party art/branding (own packs built from
// repo assets only). Fallback stays honest: loose stickers +
// .wastickers import file if the native relay fails.
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import { withTimeout } from './watchdog.js';
const A = 'assets/';
// Scale law: every pack surface bounded + cleaned (bidi/C0 out),
// name-not-JID in user text, zero-token deterministic.
export const cleanPackText = (v, max = 80) =>
  String(v ?? '').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '')
    .trim().slice(0, max);
export const isWebp = buf => Buffer.isBuffer(buf) && buf.length >= 12
  && buf.toString('ascii', 0, 4) === 'RIFF'
  && buf.toString('ascii', 8, 12) === 'WEBP';
const cleanEmojis = e => (Array.isArray(e) ? e : [])
  .filter(x => typeof x === 'string' && x.length <= 16)
  .map(x => cleanPackText(x, 16)).filter(Boolean).slice(0, 3);
export const PACKS = [
  { id: 'peacethefirst', name: 'peacethefirst 🌌', publisher: 'peacethefirst',
    description: 'The first ninja over the galaxy — avatar, ridge and lotus, the house story in stickers.',
    tray: A + 'house/peacethefirst-avatar-1024.png',
    stickers: [
      ['house/peacethefirst-avatar-1024.png', ['🥷🏼', '🌌'], 'peacethefirst galaxy avatar'],
      ['menu/galaxy-portrait.jpg', ['🌌', '✨'], 'galaxy portrait'],
      ['menu/galaxy-planet.jpg', ['🪐', '🌌'], 'galaxy planet walk'],
      ['menu/galaxy-ridge.jpg', ['🌌', '🏔️'], 'galaxy ridge'],
      ['cards/breakthrough-lotus.jpg', ['🪷', '☯️'], 'breakthrough lotus galaxy'],
      ['house/peace-xmd-square-1080.png', ['🥷🏼', '💜'], 'Peace-xmd galaxy emblem'],
      ['cards/land-market.jpg', ['🏙️', '🌅'], 'Lagos land market galaxy'],
      ['cards/cars-dealership.jpg', ['🏎️', '🌌'], 'galaxy cars dealership'],
    ].map(([f, emojis, label]) => ({ file: A + f, emojis, label })) },
  { id: 'peacexmd', name: 'Peace-xmd 🥷🏼', publisher: 'peacethefirst',
    description: 'The bot itself, savage and smiling — emblem, menu and banner for every group war.',
    tray: A + 'house/peace-xmd-square-1080.png',
    stickers: [
      ['house/peace-xmd-square-1080.png', ['🥷🏼', '🌌'], 'Peace-xmd galaxy emblem'],
      ['house/peace-xmd-menu-1080x1350.png', ['📋', '🌌'], 'Peace-xmd galaxy menu'],
      ['house/peace-xmd-banner-1500x500.png', ['🌌', '✨'], 'Peace-xmd galaxy banner'],
      ['cards/breakthrough-lotus.jpg', ['🪷', '⚡'], 'breakthrough lotus galaxy'],
      ['cards/weapon.jpg', ['⚔️', '🔫'], 'galaxy weapon'],
      ['cards/cars-dealership.jpg', ['🏎️', '💜'], 'galaxy cars dealership'],
      ['cards/land-market.jpg', ['🏦', '🏙️'], 'Lagos land market galaxy'],
      ['menu/galaxy-portrait.jpg', ['🌌', '🥷🏼'], 'galaxy portrait'],
    ].map(([f, emojis, label]) => ({ file: A + f, emojis, label })) },
  // Orisha pack (owner 2027-01-01): Yoruba tradition in stickers —
  // peacethefirst standing as Shango, god of thunder, and the pantheon
  // over house galaxy art. Own assets only, symbols labelled honestly.
  { id: 'orisha', name: 'Orisha 🪘', publisher: 'peacethefirst',
    description: 'Thunder, iron, river and ocean — the pantheon rides the galaxy art.',
    tray: A + 'house/peacethefirst-avatar-1024.png',
    stickers: [
      ['house/peacethefirst-avatar-1024.png', ['⚡', '🪘'], 'peacethefirst as Shango, god of thunder'],
      ['cards/weapon.jpg', ['⚔️', '🔩'], 'Ogun, iron and the road'],
      ['menu/galaxy-planet.jpg', ['🌻', '💛'], 'Oshun, sweet river water'],
      ['menu/galaxy-portrait.jpg', ['🌊', '🐚'], 'Yemoja, mother of the ocean'],
      ['cards/breakthrough-lotus.jpg', ['🕊️', '🤍'], 'Obatala, white cloth and peace'],
      ['menu/galaxy-ridge.jpg', ['🔮', '🌿'], 'Orunmila, wisdom and Ifa'],
      ['house/peace-xmd-square-1080.png', ['🛤️', '🔴'], 'Eshu, keeper of crossroads'],
      ['cards/land-market.jpg', ['🌪️', '🟣'], 'Oya, storm wind and change'],
    ].map(([f, emojis, label]) => ({ file: A + f, emojis, label })) },
  // Savage pack (Stephanie via Merlin 2027-01-01): own savage
  // stickers from house galaxy art only — weapon, ninja and ridge
  // with savage labels. No third-party art, no copied pack.
  { id: 'savage', name: 'Savage 🥷🏼🔥', publisher: 'peacethefirst',
    description: 'No mercy, all galaxy — blade out, ridge taken, lotus burning. Send it when words are too soft.',
    tray: A + 'cards/weapon.jpg',
    stickers: [
      ['cards/weapon.jpg', ['⚔️', '🔥'], 'savage blade out, no mercy'],
      ['house/peacethefirst-avatar-1024.png', ['🥷🏼', '💀'], 'savage ninja stare'],
      ['house/peace-xmd-square-1080.png', ['🔥', '🌌'], 'savage Peace-xmd emblem'],
      ['menu/galaxy-ridge.jpg', ['🏔️', '⚔️'], 'savage ridge taken'],
      ['menu/galaxy-planet.jpg', ['🪐', '💥'], 'savage planet walk'],
      ['menu/galaxy-portrait.jpg', ['🥷🏼', '🔥'], 'savage galaxy portrait'],
      ['cards/breakthrough-lotus.jpg', ['🪷', '⚡'], 'savage lotus breakthrough'],
      ['cards/cars-dealership.jpg', ['🏎️', '💨'], 'savage galaxy ride out'],
    ].map(([f, emojis, label]) => ({ file: A + f, emojis, label })) },
];
// Manifest (audit): every sticker declares pack/tags/rights/safety.
// House art only — original/owner assets, no third-party packs.
export const STICKER_MANIFEST = PACKS.flatMap(p => p.stickers.map((s, i) => ({
  stickerId: `${p.id}-${i + 1}`, packId: p.id,
  // Tags carry label words too, not emoji only — search reads them.
  tags: [...s.emojis, ...String(s.label).toLowerCase()
    .split(/[^a-z0-9]+/).filter(w => w.length > 2)],
  label: s.label, file: s.file, attribution: p.publisher,
  rights: 'house-original', safeForGroups: true, enabled: true,
  language: 'en/yo', tone: p.id === 'savage' ? 'savage' : 'galaxy',
  useCases: ['welcome', 'celebration', 'reaction'] })));
// Event → sticker mapping (audit): group admins opt in per
// category via group setting stickerEvents; default off.
export const STICKER_EVENTS = { welcome: 'peacethefirst-1',
  goodbye: 'peacethefirst-2', celebration: 'orisha-1',
  helpful: 'peacexmd-1', reminder: 'peacexmd-2',
  moderation: 'savage-1' };
export const stickerForEvent = (group, event) =>
  group?.stickerEvents?.[event] ? STICKER_EVENTS[event] || null : null;
// Searchable manifest (audit remainder): the manifest was
// write-only — declared, never read. Bounded, junk-safe,
// deterministic; group reads only safe+enabled entries, so
// safeForGroups is enforced here, not just declared.
export function searchStickers(query, { group = false, limit = 8 } = {}) {
  const q = cleanPackText(query, 80).toLowerCase();
  if (!q) return [];
  const cap = Number.isInteger(limit)
    ? Math.min(30, Math.max(1, limit)) : 8;
  const words = q.split(/\s+/).filter(Boolean).slice(0, 6);
  return STICKER_MANIFEST
    .filter(s => s.enabled && (!group || s.safeForGroups))
    .filter(s => {
      const hay = `${s.label} ${s.packId} ${s.tone} ` +
        `${s.useCases.join(' ')} ${s.tags.join(' ')}`.toLowerCase();
      return words.every(w => hay.includes(w));
    })
    .sort((a, b) => a.stickerId.localeCompare(b.stickerId))
    .slice(0, cap);
}
export const stickerById = id =>
  STICKER_MANIFEST.find(s => s.stickerId === id) || null;
export const packById = id => PACKS.find(p => p.id === String(id || '').toLowerCase())
  || (['peace', 'ptf', 'first'].includes(String(id).toLowerCase()) ? PACKS[0] : null)
  || (['xmd', 'bot'].includes(String(id).toLowerCase()) ? PACKS[1] : null);

export function packCard(p) {
  return `🌌 *${cleanPackText(p.name, 60)}* sticker pack\n👤 Publisher: ${cleanPackText(p.publisher, 60)}\n` +
    (p.description ? `🎙️ ${cleanPackText(p.description, 200)}\n` : '') +
    `🎨 ${p.stickers.length} galaxy stickers · 🎞️ still pack (no fake animation)\n` +
    `Native pack below — tap it to add the whole pack to WhatsApp.`;
}
export function packsCard() {
  return `🌌 *Sticker Packs*\n\n` + PACKS.map(p =>
    `• *${p.name}* — ${p.stickers.length} stickers\n  ${cleanPackText(p.description || '', 120)}\n  \`.stickerpack ${p.id}\``).join('\n') +
    `\n\n🎒 *Your pack:* \`.stickerpack mine\` · \`.stickerpack list\` (numbers) · reply to an image with \`.stickerpack add\` · \`.stickerpack remove <n>\` · \`.exif <pack>|<author>\` names it`;
}

// contents.json per WhatsApp sticker-pack spec (sticker-maker import).
export function contentsJson(pack, files) {
  return { android_play_store_link: '', ios_app_store_link: '',
    sticker_packs: [{ identifier: cleanPackText(pack.id, 64).replace(/[^a-z0-9-]/gi, '-'), name: cleanPackText(pack.name, 60),
      publisher: cleanPackText(pack.publisher, 60), tray_image_file: 'tray.png',
      publisher_email: '', publisher_website: 'https://github.com/Oluwacutyp',
      privacy_policy_website: '', license_agreement_website: '',
      animated_sticker_pack: files.some(f => isAnimatedWebp(f.buffer)),
      stickers: files.slice(0, USER_PACK_CAP).map(f => ({ image_file: f.name, emojis: cleanEmojis(f.emojis).length ? cleanEmojis(f.emojis) : ['🌌'] })) }] };
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
export function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
// Store-only zip (no compression lib needed; webp/png already compressed).
export const ZIP_MAX_ENTRIES = 64, ZIP_MAX_BYTES = 16 * 1024 * 1024;
export function zipStore(entries) {
  if (!Array.isArray(entries) || entries.length > ZIP_MAX_ENTRIES)
    throw new Error('sticker pack zip entry cap exceeded');
  const seen = new Set(); let total = 0;
  for (const e of entries) {
    if (!e || typeof e.name !== 'string'
      || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(e.name)
      || e.name.includes('..') || seen.has(e.name))
      throw new Error('sticker pack zip entry name refused');
    if (!Buffer.isBuffer(e.buffer)) throw new Error('sticker pack zip entry not a buffer');
    seen.add(e.name); total += e.buffer.length;
    if (total > ZIP_MAX_BYTES) throw new Error('sticker pack zip too large');
  }
  const locals = [], centrals = []; let offset = 0;
  for (const { name, buffer } of entries) {
    const nameBuf = Buffer.from(name), crc = crc32(buffer);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4);
    local.writeUInt32LE(crc, 14); local.writeUInt32LE(buffer.length, 18);
    local.writeUInt32LE(buffer.length, 22); local.writeUInt16LE(nameBuf.length, 26);
    locals.push(local, nameBuf, buffer);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6); central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(buffer.length, 20); central.writeUInt32LE(buffer.length, 24);
    central.writeUInt16LE(nameBuf.length, 28); central.writeUInt32LE(offset, 42);
    centrals.push(central, nameBuf);
    offset += 30 + nameBuf.length + buffer.length;
  }
  const centralSize = centrals.reduce((n, b) => n + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, ...centrals, end]);
}
export function buildWastickers(pack, files, trayPng) {
  return zipStore([
    { name: 'contents.json', buffer: Buffer.from(JSON.stringify(contentsJson(pack, files))) },
    { name: 'tray.png', buffer: trayPng },
    ...files.map(f => ({ name: f.name, buffer: f.buffer })),
  ]);
}


// ── Native stickerPackMessage protocol ───────────────────────────
// Premium-sticker own road (Stephanie via Merlin 2027-01-01):
// animation truth comes from the bytes, never a caller flag and
// never a naive byte search (a still sticker whose EXIF/metadata
// contains the letters ANIM is not animated). Proper bounded
// RIFF chunk walk: VP8X canvas/flags, ANIM loop count, ANMF
// frame count + per-frame durations. Truncated/overrunning
// chunks read as unreadable, not as animation. Lottie honesty:
// only WebP rides this protocol, so isLottie:false below is a
// fact about enforced bytes, not a hardcoded hope — lottie/JSON
// input is refused by name in buildNativePackZip.
export const ANIMATED_MAX_FRAMES = 360;
export const ANIMATED_MAX_DURATION_MS = 15000;
export function webpInfo(buf) {
  if (!isWebp(buf)) return null;
  const declared = 8 + buf.readUInt32LE(4);
  if (declared > buf.length) return null; // truncated file: unreadable
  // Streaming writers zero/under-report the RIFF size; the chunk
  // walk itself is the bound, so walk to the real buffer end.
  // (Add door and legacy read must agree on the same bytes.)
  const riffEnd = declared >= 12 ? declared : buf.length;
  let width = 0, height = 0, loop = null, frames = 0, durationMs = 0;
  let vp8xAnim = false, sawAnim = false;
  let off = 12, chunks = 0;
  while (off + 8 <= riffEnd) {
    if (++chunks > 4096) return null; // bounded walk, 256MB-safe
    const type = buf.toString('ascii', off, off + 4);
    const size = buf.readUInt32LE(off + 4);
    const start = off + 8, end = start + size;
    if (end > riffEnd) return null; // truncated chunk: unreadable
    if (type === 'VP8X' && size >= 10) {
      vp8xAnim = !!(buf[start] & 0x02);
      width = buf.readUIntLE(start + 4, 3) + 1;
      height = buf.readUIntLE(start + 7, 3) + 1;
    } else if (type === 'ANIM' && size >= 6) {
      sawAnim = true;
      loop = buf.readUInt16LE(start + 4); // 0 = loop forever
    } else if (type === 'ANMF' && size >= 16) {
      frames++;
      durationMs += buf.readUIntLE(start + 12, 3);
      if (frames > ANIMATED_MAX_FRAMES * 4) break; // count capped
    }
    off = end + (size % 2);
  }
  // Animated only when the structure agrees: ANIM chunk + real
  // frames. A lone VP8X flag or stray ANIM letters never count.
  const animated = sawAnim && frames > 0;
  return { animated, frames: animated ? frames : 0,
    durationMs: animated ? durationMs : 0,
    loop: animated ? loop : null, width, height,
    vp8xAnimFlag: vp8xAnim };
}
export function isAnimatedWebp(buf) {
  return !!webpInfo(buf)?.animated;
}
// House premium bound: an animated sticker past it is refused in
// words before it can bloat a pack or stall a 256MB host.
export function animatedBound(buf) {
  const info = webpInfo(buf);
  if (!info) return { ok: false, why: 'that sticker is unreadable' };
  if (!info.animated) return { ok: true, info };
  if (info.frames > ANIMATED_MAX_FRAMES)
    return { ok: false, info,
      why: `animated sticker too long (${info.frames} frames, cap ${ANIMATED_MAX_FRAMES})` };
  if (info.durationMs > ANIMATED_MAX_DURATION_MS)
    return { ok: false, info,
      why: `animated sticker too long (${Math.round(info.durationMs / 100) / 10}s, cap ${ANIMATED_MAX_DURATION_MS / 1000}s)` };
  return { ok: true, info };
}
export const NATIVE_PACK_MIN = 3; // WhatsApp pack floor; cap = USER_PACK_CAP
export function stickerMeta(pack, files) {
  return files.map((f, i) => ({
    fileName: `sticker-${i + 1}.webp`,
    isAnimated: isAnimatedWebp(f.buffer), // bytes win, never a flag
    emojis: cleanEmojis(f.emojis).length ? cleanEmojis(f.emojis) : ['🌌'],
    accessibilityLabel: cleanPackText(f.label || pack.stickers?.[i]?.label
      || `${cleanPackText(pack.name, 40)} sticker ${i + 1}`, 80),
    isLottie: false, mimetype: 'image/webp',
  }));
}
export function buildNativePackZip(pack, files, trayWebp) {
  if (!Array.isArray(files) || files.length < NATIVE_PACK_MIN)
    throw new Error(`native sticker pack needs at least ${NATIVE_PACK_MIN} stickers`);
  if (files.length > USER_PACK_CAP)
    throw new Error(`native sticker pack cap is ${USER_PACK_CAP} stickers`);
  for (const f of files) {
    if (!isWebp(f?.buffer))
      throw new Error('native sticker pack needs webp stickers (lottie/premium JSON not supported — no fake premium)');
    if (f.buffer.length > 1024 * 1024)
      throw new Error('native sticker too large (1MB bound)');
    const bound = animatedBound(f.buffer);
    if (!bound.ok) throw new Error(bound.why);
  }
  if (trayWebp && (!isWebp(trayWebp) || trayWebp.length > 1024 * 1024))
    throw new Error('native sticker tray webp bound refused');
  const meta = stickerMeta(pack, files);
  return zipStore([
    ...files.map((f, i) => ({ name: meta[i].fileName, buffer: f.buffer })),
    ...(trayWebp ? [{ name: 'tray_icon.webp', buffer: trayWebp }] : []),
  ]);
}
// Baileys media maps lack 'sticker-pack' — register it (idempotent,
// the one mutation the protocol needs; HKDF info + MMS path).
export function ensureStickerPackMediaType(baileys) {
  try {
    if (baileys?.MEDIA_HKDF_KEY_MAPPING)
      baileys.MEDIA_HKDF_KEY_MAPPING['sticker-pack'] ??= 'Sticker Pack';
    if (baileys?.MEDIA_PATH_MAP)
      baileys.MEDIA_PATH_MAP['sticker-pack'] ??= '/mms/sticker-pack';
  } catch { /* frozen maps: encryptedStream errors honestly below */ }
}
export function buildStickerPackMessage({ pack, files, enc, upload,
  zipLength, packId, now = Date.now() } = {}) {
  return { stickerPackMessage: {
    stickerPackId: cleanPackText(packId, 64).replace(/[^a-z0-9-]/gi, '-')
      || `${cleanPackText(pack.id, 40).replace(/[^a-z0-9-]/gi, '-')}-${randomBytes(4).toString('hex')}`,
    name: cleanPackText(pack.name, 60), publisher: cleanPackText(pack.publisher, 60),
    stickers: stickerMeta(pack, files),
    fileLength: enc.fileLength, fileSha256: enc.fileSha256,
    fileEncSha256: enc.fileEncSha256, mediaKey: enc.mediaKey,
    directPath: upload.directPath,
    packDescription: cleanPackText(pack.description
      || `${cleanPackText(pack.name, 40)} — galaxy sticker pack by ${cleanPackText(pack.publisher, 40)}`, 200),
    mediaKeyTimestamp: Math.floor(now / 1000),
    trayIconFileName: 'tray_icon.webp',
    stickerPackSize: zipLength, stickerPackOrigin: 2,
  } };
}
// Full native send: own zip → encrypted 'sticker-pack' upload →
// relay. No bot-number gate: any paired account can send its packs.
export async function sendNativeStickerPack({ sock, chat, pack, files,
  trayWebp, baileys, generate, now = Date.now(), timeoutMs = 30000 } = {}) {
  timeoutMs = Number.isFinite(timeoutMs) ? Math.min(120000, Math.max(1000, timeoutMs)) : 30000;
  if (!sock?.user?.id) throw new Error('sticker pack: bot not connected');
  if (typeof sock.relayMessage !== 'function'
    || typeof sock.waUploadToServer !== 'function')
    throw new Error('sticker pack: relay/upload missing');
  if (typeof baileys?.encryptedStream !== 'function' || !generate)
    throw new Error('sticker pack: baileys media helpers missing');
  const zip = buildNativePackZip(pack, files, trayWebp);
  ensureStickerPackMediaType(baileys);
  const enc = await withTimeout(
    baileys.encryptedStream(zip, 'sticker-pack',
      { logger: sock.logger || console }),
    timeoutMs, { label: 'stickerpack-encrypt' });
  let upload;
  try {
    upload = await withTimeout(sock.waUploadToServer(enc.encFilePath,
      { mediaType: 'sticker-pack',
        fileEncSha256B64: enc.fileEncSha256.toString('base64') }),
      timeoutMs, { label: 'stickerpack-upload' });
  } finally {
    if (enc.encFilePath) await fs.promises.unlink(enc.encFilePath).catch(() => {});
  }
  if (!upload?.directPath)
    throw new Error('sticker pack: upload returned no directPath');
  const content = buildStickerPackMessage({ pack, files, enc, upload,
    zipLength: zip.length, now });
  const msg = generate(chat, content, { userJid: sock.user.id });
  await withTimeout(sock.relayMessage(chat, msg.message,
    { messageId: msg.key.id }), timeoutMs, { label: 'stickerpack-relay' });
  const meta = content.stickerPackMessage.stickers;
  return { ok: true, count: meta.length,
    animated: meta.filter(m => m.isAnimated).length,
    packId: content.stickerPackMessage.stickerPackId,
    msgId: msg.key.id, zipLength: zip.length };
}

// Per-user pack: base64 webp strings on the user record, cap 30 (WA max).
export const USER_PACK_CAP = 30;
// Per-sticker bound: base64 of a WA sticker (<=~512KB webp).
// Unbounded strings turned the user record into db bloat.
export const USER_STICKER_MAX_B64 = 700000;
function packList(u) {
  if (!u || typeof u !== 'object') return null;
  // Legacy .exif wrote the pack NAME into stickerPack (a string),
  // clobbering the sticker array in DM/arena scope. Migrate that
  // name to its own field instead of silently dropping it.
  if (typeof u.stickerPack === 'string' && u.stickerPack.trim()
      && !u.stickerExifPack)
    u.stickerExifPack = cleanPackText(u.stickerPack, 60);
  if (!Array.isArray(u.stickerPack)) u.stickerPack = [];
  return u.stickerPack;
}
// The user pack lives on the ARENA record: the adapter runs actions
// outside the command scope, so add/mine always read arena, while
// remove/list/exif read the scoped ctx.u — in a group those are
// different records and remove always said "no sticker". Every
// pack surface resolves through here so they agree.
export function packUser(db, from) {
  if (!db || typeof db !== 'object') return null;
  if (!db.scopes || typeof db.scopes !== 'object') db.scopes = {};
  if (!db.scopes.arena || typeof db.scopes.arena !== 'object')
    db.scopes.arena = { users: {} };
  if (!db.scopes.arena.users || typeof db.scopes.arena.users !== 'object')
    db.scopes.arena.users = {};
  const users = db.scopes.arena.users;
  // Reserved keys must be own records, never Object.prototype.
  if (!Object.hasOwn(users, from)
      || !users[from] || typeof users[from] !== 'object')
    Object.defineProperty(users, from, { value: {}, enumerable: true,
      writable: true, configurable: true });
  return users[from];
}
// .exif name/author: separate fields, never the sticker array.
export function setStickerExif(u, pack, author) {
  if (!u || typeof u !== 'object') return null;
  packList(u); // migrate legacy string first, keep the stickers
  u.stickerExifPack = cleanPackText(pack, 60);
  u.stickerAuthor = cleanPackText(author, 60);
  return { name: u.stickerExifPack, publisher: u.stickerAuthor };
}
export function stickerExif(u) {
  if (!u || typeof u !== 'object') return { name: '', publisher: '' };
  const legacy = typeof u.stickerPack === 'string' ? u.stickerPack : '';
  return { name: cleanPackText(u.stickerExifPack || legacy, 60),
    publisher: cleanPackText(u.stickerAuthor, 60) };
}
export function userPackListCard(u) {
  const { files, dropped } = userPackFiles(u);
  const ex = stickerExif(u);
  if (!files.length)
    return '🎒 Your pack is empty. Reply to an image/sticker with ' +
      '`.stickerpack add`, or grab `.stickerpack peacethefirst`.';
  const animated = files.filter(f => isAnimatedWebp(f.buffer)).length;
  return `🎒 *Your sticker pack*${ex.name ? ` — ${ex.name}` : ''}` +
    `${ex.publisher ? ` by ${ex.publisher}` : ''} (${files.length}/30)` +
    `${animated ? ` · 🎞️ ${animated} animated` : ' · still pack'}\n` +
    files.map((f, i) => {
      const info = webpInfo(f.buffer);
      return `${i + 1}. sticker ${i + 1}` + (info?.animated
        ? ` 🎞️ animated (${info.frames} frames · ${Math.round(info.durationMs / 100) / 10}s${info.loop === 0 ? ' · loops' : ''})`
        : '');
    }).join('\n') +
    (dropped ? `\n⚠️ ${dropped} unreadable/over-cap skipped` : '') +
    '\n`.stickerpack mine` sends it · `.stickerpack remove <n>` drops one.';
}
const validStickerB64 = b64 => typeof b64 === 'string' && !!b64
  && b64.length % 4 === 0 && b64.length <= USER_STICKER_MAX_B64
  && /^[A-Za-z0-9+/]+={0,2}$/.test(b64)
  && isWebp(Buffer.from(b64, 'base64'));
// Prune on touch: legacy/corrupt packs can hold anything (10k
// entries, garbage, duplicates the add door refuses). Every pack
// surface normalizes first, so list numbers are remove numbers,
// a corrupt-full pack is not "full" forever, counts are honest,
// and the persisted record shrinks instead of rescanning forever.
// Scan is bounded; entries past it are dropped-counted, not decoded.
const PACK_SCAN_CAP = 1000;
function normalizePack(u) {
  const list = packList(u);
  if (!list) return null;
  const kept = [], seen = new Set(); let dropped = 0;
  const scan = Math.min(list.length, PACK_SCAN_CAP);
  for (let i = 0; i < scan; i++) {
    const b64 = list[i];
    if (kept.length >= USER_PACK_CAP || seen.has(b64)
        || !validStickerB64(b64)) { dropped++; continue; }
    seen.add(b64); kept.push(b64);
  }
  dropped += list.length - scan;
  if (dropped) u.stickerPack = kept;
  return { list: u.stickerPack, dropped };
}
export function userPackAdd(u, b64) {
  const norm = normalizePack(u);
  if (!norm || !validStickerB64(b64))
    return { ok: false, why: 'that sticker is too large or unreadable' };
  const bound = animatedBound(Buffer.from(b64, 'base64'));
  if (!bound.ok) return { ok: false, why: bound.why };
  const { list } = norm;
  if (list.includes(b64)) return { ok: false, why: 'already in your pack' };
  if (list.length >= USER_PACK_CAP) return { ok: false, why: `pack full (${USER_PACK_CAP})` };
  list.push(b64);
  return { ok: true, count: list.length };
}
export function userPackRemove(u, n) {
  const norm = normalizePack(u);
  if (!norm || !Number.isInteger(n)
      || !(n >= 1 && n <= norm.list.length))
    return { ok: false, why: 'no sticker at that number' };
  norm.list.splice(n - 1, 1);
  return { ok: true, count: norm.list.length };
}
// Scale-safe read: only bounded valid webp, cap 30, dropped counted
// honestly. The loose fallback loop must never flood a chat with
// a legacy pack.
export function userPackFiles(u) {
  const norm = normalizePack(u);
  if (!norm) return { files: [], dropped: 0 };
  return { dropped: norm.dropped,
    files: norm.list.map((b64, i) => ({ buffer: Buffer.from(b64, 'base64'),
      emojis: ['🌌'], label: `my Peace sticker ${i + 1}` })) };
}
