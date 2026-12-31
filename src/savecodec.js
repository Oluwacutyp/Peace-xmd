// Keeps peace.json small: ensureNovel() gives each player thousands of
// default fields. Don't write defaults to disk; put them back on load.
import { ensureNovel } from './novelsystems.js';

let DEFAULTS = null;
const defaults = () => {
  if (!DEFAULTS) {
    const u = {}; ensureNovel(u);
    DEFAULTS = new Map(Object.entries(u.jianghu.novel)
      .map(([k, v]) => [k, { v, json: JSON.stringify(v) }]));
  }
  return DEFAULTS;
};

function isDefault(v, d) {
  if (v === d.v) return true;                       // primitives and null
  if (v === null || typeof v !== 'object' || d.v === null || typeof d.v !== 'object') return false;
  if (Array.isArray(v)) return v.length === 0 && d.json === '[]';
  if (d.json === '{}') { for (const _ in v) return false; return !Array.isArray(d.v); }
  return JSON.stringify(v) === d.json;
}

export function compactReplacer(key, value) {
  // only the jianghu.novel object (its parent has a realm)
  if (key !== 'novel' || !value || typeof value !== 'object' || this.realm === undefined) return value;
  const def = defaults(), out = {};
  for (const k in value) {
    const d = def.get(k);
    if (!d || !isDefault(value[k], d)) out[k] = value[k];
  }
  return out;
}

export function rehydrate(db) {
  for (const scope of Object.values(db.scopes || {}))
    for (const u of Object.values(scope.users || {}))
      if (u.jianghu?.novel) ensureNovel(u);
}
