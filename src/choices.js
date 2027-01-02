// Choice routing — one declaration, three surfaces: native inline
// buttons, 1️⃣-4️⃣ reactions, native polls. Reply declares
// choices:[{label,cmd}]; adapter registers them against the sent
// message id; a tap/react/vote resolves back to the command string
// and re-enters peace.handle like typed text.
// Guards (scenarios): double-tap/reaction-spam = once per user;
// story choices owner-locked (per-user state, groupmate can't steer
// your chapter); expired sets die; reaction removal (empty) ignored;
// poll vote-change after first vote ignored; only dot-commands route.
export const REACTION_KEYS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣'];
const MAX_SETS = 200;

const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (s, cap) => { const t = String(s ?? '').replace(BAD, '').replace(/\s+/g, ' ').trim();
  return [...t].slice(0, cap).join(''); };

const CMD_OK = /^\.[\w-]+( [\w@.:\/-]+)*$/;
const cleanOpt = o => {
  if (!o || typeof o !== 'object') return null;
  const cmd = typeof o.cmd === 'string' ? o.cmd.trim() : '';
  if (cmd.length > 256 || !CMD_OK.test(cmd)) return null;
  return { ...o, label: clean(o.label, 40), cmd };
};

export function registerChoices(db, msgId, { chat, options, owner = null,
  poll = false, ttlMs = 10 * 60e3 } = {}) {
  if (typeof msgId !== 'string' || !msgId || msgId.length > 256 ||
      ['__proto__', 'constructor', 'prototype'].includes(msgId) ||
      !Array.isArray(options) || !options.length) return null;
  let opts;
  if (poll) {
    // Poll labels route by exact name: a cleaned/truncated label
    // would never match the vote WhatsApp reports back. Polls
    // carry up to 12 options, not the 4 reaction keys.
    if (options.length < 2 || options.length > 12) return null;
    opts = options.map(o => {
      const base = cleanOpt(o);
      const label = typeof o?.label === 'string' ? o.label : '';
      if (!base || !label.trim() || [...label].length > 100 ||
          label !== clean(label, 100)) return null;
      return { ...base, label };
    });
    if (opts.some(o => !o) ||
        new Set(opts.map(o => o.label)).size !== opts.length) return null;
  } else {
    opts = options.map(cleanOpt).filter(Boolean).slice(0, 4);
    if (!opts.length) return null;
  }
  if (!db.choiceSets || typeof db.choiceSets !== 'object'
      || Array.isArray(db.choiceSets)) db.choiceSets = {};
  // Prune expired/junk + cap size (free-deploy memory bounded).
  const now = Date.now();
  for (const [id, s] of Object.entries(db.choiceSets))
    if (!s || typeof s !== 'object' || !Number.isFinite(s.expires)
        || s.expires < now || s.expires > now + 3600e3
        || !Array.isArray(s.options) || !Array.isArray(s.votedBy))
      delete db.choiceSets[id];
  // Re-registering a live set must not reset who already voted.
  if (db.choiceSets[msgId]) return null;
  while (Object.keys(db.choiceSets).length >= MAX_SETS)
    delete db.choiceSets[Object.keys(db.choiceSets)[0]];
  db.choiceSets[msgId] = { chat, options: opts, owner, poll,
    expires: now + (Number.isFinite(ttlMs) ? Math.max(1000, Math.min(ttlMs, 3600e3)) : 600e3), votedBy: [] };
  return db.choiceSets[msgId];
}

const phoneForm = j => /@s\.whatsapp\.net$/.test(String(j || '')) ? String(j) : null;
function claim(db, msgId, idx, from, altFrom = null) {
  const s = db.choiceSets?.[msgId];
  if (!s || typeof s !== 'object' || !Number.isFinite(s.expires)
      || s.expires < Date.now() || s.expires > Date.now() + 3600e3
      || !Array.isArray(s.options) || !Array.isArray(s.votedBy))
    return null;
  // Phone/LID forms of one person are one voter (and one owner).
  const ids = [from, altFrom].filter(Boolean).map(String);
  if (s.owner && !ids.includes(s.owner)) return null;
  if (ids.some(id => s.votedBy.includes(id))) return null;
  const opt = s.options[idx];
  if (!opt) return null;
  if (s.votedBy.length >= 10000) return null;
  s.votedBy.push(phoneForm(from) || phoneForm(altFrom) || String(from));
  return opt.cmd;
}

export function resolveReaction(db, msgId, emoji, from, altFrom = null) {
  if (!emoji) return null; // reaction removed
  const idx = REACTION_KEYS.indexOf(emoji.trim());
  return idx < 0 ? null : claim(db, msgId, idx, from, altFrom);
}

export function resolvePollVote(db, msgId, selectedNames, from, altFrom = null) {
  const s = db.choiceSets?.[msgId];
  if (!s?.poll || !Array.isArray(s.options)
      || !selectedNames?.length) return null;
  const idx = s.options.findIndex(o => selectedNames.includes(o.label));
  return idx < 0 ? null : claim(db, msgId, idx, from, altFrom);
}

// Buttons derived from choices when reply didn't declare its own.
export const choiceButtons = choices =>
  (Array.isArray(choices) ? choices : []).map(cleanOpt).filter(Boolean)
    .slice(0, 4).map(c => ({ label: c.label, id: c.cmd }));
