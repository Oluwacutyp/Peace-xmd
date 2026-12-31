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

export function registerChoices(db, msgId, { chat, options, owner = null,
  poll = false, ttlMs = 10 * 60e3 } = {}) {
  if (!msgId || !options?.length) return null;
  const opts = options.slice(0, 4).filter(o => /^\.\w/.test(o.cmd || ''));
  if (!opts.length) return null;
  db.choiceSets ??= {};
  // Prune expired + cap size (free-deploy memory stays bounded).
  const now = Date.now();
  for (const [id, s] of Object.entries(db.choiceSets))
    if (s.expires < now) delete db.choiceSets[id];
  while (Object.keys(db.choiceSets).length >= MAX_SETS)
    delete db.choiceSets[Object.keys(db.choiceSets)[0]];
  db.choiceSets[msgId] = { chat, options: opts, owner, poll,
    expires: now + ttlMs, votedBy: [] };
  return db.choiceSets[msgId];
}

function claim(db, msgId, idx, from) {
  const s = db.choiceSets?.[msgId];
  if (!s || s.expires < Date.now()) return null;
  if (s.owner && from !== s.owner) return null;
  if (s.votedBy.includes(from)) return null;
  const opt = s.options[idx];
  if (!opt) return null;
  s.votedBy.push(from);
  return opt.cmd;
}

export function resolveReaction(db, msgId, emoji, from) {
  if (!emoji) return null; // reaction removed
  const idx = REACTION_KEYS.indexOf(emoji.trim());
  return idx < 0 ? null : claim(db, msgId, idx, from);
}

export function resolvePollVote(db, msgId, selectedNames, from) {
  const s = db.choiceSets?.[msgId];
  if (!s?.poll || !selectedNames?.length) return null;
  const idx = s.options.findIndex(o => selectedNames.includes(o.label));
  return idx < 0 ? null : claim(db, msgId, idx, from);
}

// Buttons derived from choices when reply didn't declare its own.
export const choiceButtons = choices =>
  (choices || []).slice(0, 4).map(c => ({ label: c.label, id: c.cmd }));
