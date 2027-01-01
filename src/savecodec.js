// Keeps peace.json small: ensureNovel() gives each player thousands of
// default fields. Don't write defaults to disk; put them back on load.
// Defaults come from the generated noveldefaults.json (sync, ~543KB,
// parsed on first save/load) — importing novelsystems for them cost
// ~+45MB RSS at boot on the 256MB host.
import fs from 'node:fs';

let DEFAULTS = null;
const defaults = () => {
  if (!DEFAULTS) {
    const raw = JSON.parse(fs.readFileSync(
      new URL('./noveldefaults.json', import.meta.url), 'utf8'));
    DEFAULTS = new Map(Object.entries(raw)
      .map(([k, v]) => [k, { v, json: JSON.stringify(v) }]));
  }
  return DEFAULTS;
};
export function preloadSavecodec() { /* defaults load sync on first use */ }

function isDefault(v, d) {
  if (v === d.v) return true;                       // primitives and null
  if (v === null || typeof v !== 'object' || d.v === null || typeof d.v !== 'object') return false;
  if (Array.isArray(v)) return v.length === 0 && d.json === '[]';
  if (d.json === '{}') { for (const _ in v) return false; return !Array.isArray(d.v); }
  try { return JSON.stringify(v) === d.json; } catch { return false; }
}

export function compactReplacer(key, value) {
  // only the jianghu.novel object (its parent has a realm)
  if (key !== 'novel' || !value || typeof value !== 'object' || this.realm === undefined) return value;
  const def = defaults(), out = Object.create(null);
  for (const k in value) {
    const d = def.get(k);
    if (!d || !isDefault(value[k], d)) out[k] = value[k];
  }
  return out;
}

const plain = v => v && typeof v === 'object' && !Array.isArray(v);
export function rehydrate(db) {
  // Corrupt peace.json rows must never crash boot (servercap17).
  const users = [];
  for (const scope of Object.values(plain(db?.scopes) ? db.scopes : {}))
    for (const u of Object.values(plain(scope?.users) ? scope.users : {}))
      if (plain(u?.jianghu?.novel)) users.push(u);
  if (!users.length) return; // no novel state: defaults stay unloaded
  const def = defaults();
  for (const u of users) {
    const n = u.jianghu.novel;
    for (const [k, d] of def)
      if (n[k] === undefined) n[k] = structuredClone(d.v);
    // derived default ensureNovel also applies; handlers re-run it anyway
    if (plain(n.citizen) && n.citizen.lifetime === undefined)
      n.citizen.lifetime = n.citizen.pts;
  }
}
