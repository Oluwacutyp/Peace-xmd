// Sticker packs — peacethefirst + Peace-xmd galaxy art, .wastickers
// export (contents.json + tray.png + 512 webp), per-user packs.
// WhatsApp has no bot API to install a pack directly: we send every
// sticker (tap → add to favourites) AND the .wastickers file for
// sticker-maker apps that import packs whole. Honest, both paths.
const A = 'assets/';
export const PACKS = [
  { id: 'peacethefirst', name: 'peacethefirst 🌌', publisher: 'peacethefirst',
    tray: A + 'house/peacethefirst-avatar-1024.png',
    stickers: [
      ['house/peacethefirst-avatar-1024.png', ['🥷🏼', '🌌']],
      ['menu/galaxy-portrait.jpg', ['🌌', '✨']],
      ['menu/galaxy-planet.jpg', ['🪐', '🌌']],
      ['menu/galaxy-ridge.jpg', ['🌌', '🏔️']],
      ['cards/breakthrough-lotus.jpg', ['🪷', '☯️']],
      ['house/peace-xmd-square-1080.png', ['🥷🏼', '💜']],
      ['cards/land-market.jpg', ['🏙️', '🌅']],
      ['cards/cars-dealership.jpg', ['🏎️', '🌌']],
    ].map(([f, emojis]) => ({ file: A + f, emojis })) },
  { id: 'peacexmd', name: 'Peace-xmd 🥷🏼', publisher: 'peacethefirst',
    tray: A + 'house/peace-xmd-square-1080.png',
    stickers: [
      ['house/peace-xmd-square-1080.png', ['🥷🏼', '🌌']],
      ['house/peace-xmd-menu-1080x1350.png', ['📋', '🌌']],
      ['house/peace-xmd-banner-1500x500.png', ['🌌', '✨']],
      ['cards/breakthrough-lotus.jpg', ['🪷', '⚡']],
      ['cards/weapon.jpg', ['⚔️', '🔫']],
      ['cards/cars-dealership.jpg', ['🏎️', '💜']],
      ['cards/land-market.jpg', ['🏦', '🏙️']],
      ['menu/galaxy-portrait.jpg', ['🌌', '🥷🏼']],
    ].map(([f, emojis]) => ({ file: A + f, emojis })) },
];
export const packById = id => PACKS.find(p => p.id === String(id || '').toLowerCase())
  || (['peace', 'ptf', 'first'].includes(String(id).toLowerCase()) ? PACKS[0] : null)
  || (['xmd', 'bot'].includes(String(id).toLowerCase()) ? PACKS[1] : null);

export function packCard(p) {
  return `🌌 *${p.name}* sticker pack\n👤 Publisher: ${p.publisher}\n` +
    `🎨 ${p.stickers.length} galaxy stickers\n` +
    `Tap each sticker → ⭐ add to favourites, or import the .wastickers file in a sticker-maker app to install the whole pack.`;
}
export function packsCard() {
  return `🌌 *Sticker Packs*\n\n` + PACKS.map(p =>
    `• *${p.name}* — ${p.stickers.length} stickers\n  \`.stickerpack ${p.id}\``).join('\n') +
    `\n\n🎒 *Your pack:* \`.stickerpack mine\` · reply to an image with \`.stickerpack add\` · \`.stickerpack remove <n>\``;
}

// contents.json per WhatsApp sticker-pack spec (sticker-maker import).
export function contentsJson(pack, files) {
  return { android_play_store_link: '', ios_app_store_link: '',
    sticker_packs: [{ identifier: pack.id, name: pack.name,
      publisher: pack.publisher, tray_image_file: 'tray.png',
      publisher_email: '', publisher_website: 'https://github.com/Oluwacutyp',
      privacy_policy_website: '', license_agreement_website: '',
      stickers: files.map(f => ({ image_file: f.name, emojis: f.emojis || ['🌌'] })) }] };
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
export function zipStore(entries) {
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

// Per-user pack: base64 webp strings on the user record, cap 30 (WA max).
export const USER_PACK_CAP = 30;
export function userPackAdd(u, b64) {
  u.stickerPack ??= [];
  if (u.stickerPack.includes(b64)) return { ok: false, why: 'already in your pack' };
  if (u.stickerPack.length >= USER_PACK_CAP) return { ok: false, why: `pack full (${USER_PACK_CAP})` };
  u.stickerPack.push(b64);
  return { ok: true, count: u.stickerPack.length };
}
export function userPackRemove(u, n) {
  u.stickerPack ??= [];
  if (!(n >= 1 && n <= u.stickerPack.length)) return { ok: false, why: 'no sticker at that number' };
  u.stickerPack.splice(n - 1, 1);
  return { ok: true, count: u.stickerPack.length };
}
