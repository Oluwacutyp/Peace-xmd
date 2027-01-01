// Bundled card art reader (assets/cards/): lazy, bounded LRU so
// dozens of cards never pin RAM on the 256MB host. Missing asset
// (sparse deploy) leaves the reply exactly as before.
import fs from 'node:fs'; import path from 'node:path';
const _art = new Map();
export function cardArt(file) {
  if (!/^[a-z0-9][a-z0-9/-]*\.jpg$/.test(String(file || '')) || String(file).includes('..'))
    return Buffer.alloc(0);
  if (_art.has(file)) { const buf = _art.get(file); _art.delete(file); _art.set(file, buf); return buf; }
  let buf; try { buf = fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'assets', 'cards', file)); }
  catch { buf = Buffer.alloc(0); }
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
