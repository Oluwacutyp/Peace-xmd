// One command contract (Batch 1 item 1): every registered command
// is validated at boot — handler shape, permission, cooldown, cost,
// buttons, fallback declared or defaulted. A malformed registration
// is QUARANTINED with a named report; the bot still boots and every
// healthy command still runs. One bad pack can never brick Peace.
//
// Counter-design: quarantine, don't crash. Duplicate primaries and
// alias collisions quarantine the LATER registration (first wins —
// a pack cannot hijack an existing command name). Validation never
// throws on garbage entries (null, strings, arrays).

export const CONTRACT_DEFAULTS = {
  cooldownMs: 0,          // handlers own real cooldowns; 0 = none declared
  cost: 'free',           // 'free' | 'coins' | 'heavy' (rate-limited lane)
  buttons: 'decorator',   // next-actions decorator owns buttons
  fallback: 'error-reply',// named error + retry (src/errors.js)
};

const NAME_RE = /^[a-z0-9][a-z0-9_-]*$/;
const PERM_FLAGS = ['ownerOnly', 'trueOwnerOnly', 'adminOnly',
  'groupOnly', 'ownerOrAdmin'];

export function permissionOf(c) {
  if (c.trueOwnerOnly) return 'true-owner';
  if (c.ownerOnly) return 'owner';
  if (c.ownerOrAdmin) return 'owner-or-admin';
  if (c.adminOnly) return 'admin';
  return 'public';
}

// Validate + normalize a command list. Returns { ok, quarantined,
// census }. `ok` entries are the same objects, contract fields
// filled in place (no second 3.6k-object copy on a 96MB heap).
export function validateCommands(list) {
  const ok = [], quarantined = [];
  const primaries = new Set(), names = new Set();
  const byPermission = {}, byCategory = {};
  for (const entry of Array.isArray(list) ? list : []) {
    const problems = [];
    const c = entry && typeof entry === 'object' && !Array.isArray(entry)
      ? entry : null;
    const label = c && typeof c.name === 'string' && c.name
      ? c.name : '(unnamed)';
    if (!c) { quarantined.push({ name: label, problems: ['not an object'] }); continue; }
    // Registration seam: handler: packs normalize to run: (orisha/
    // mediavault live snag) before shape is judged.
    if (typeof c.run !== 'function' && typeof c.handler === 'function')
      c.run = c.handler;
    if (typeof c.name !== 'string' || !NAME_RE.test(c.name))
      problems.push('invalid name');
    else if (primaries.has(c.name)) problems.push('duplicate primary');
    if (typeof c.run !== 'function') problems.push('no run handler');
    if (!c.category || typeof c.category !== 'string')
      problems.push('no category');
    if (!c.desc || typeof c.desc !== 'string') problems.push('no desc');
    if (c.aliases !== undefined && !Array.isArray(c.aliases))
      problems.push('aliases not a list');
    const aliases = Array.isArray(c.aliases) ? c.aliases : [];
    for (const a of aliases) {
      if (typeof a !== 'string' || !NAME_RE.test(a))
        problems.push(`invalid alias ${JSON.stringify(a)}`);
      else if (a === c.name || primaries.has(a) || names.has(a))
        problems.push(`alias collision .${a}`);
    }
    if (c.usage !== undefined && typeof c.usage !== 'string')
      problems.push('usage not text');
    for (const f of PERM_FLAGS)
      if (c[f] !== undefined && typeof c[f] !== 'boolean')
        problems.push(`${f} not boolean`);
    if (c.cooldownMs !== undefined &&
        (!Number.isFinite(c.cooldownMs) || c.cooldownMs < 0))
      problems.push('invalid cooldownMs');
    if (c.cost !== undefined &&
        !['free', 'coins', 'heavy'].includes(c.cost))
      problems.push('invalid cost');
    // Declared capability (audit): a command may state the world
    // capability it needs; inference is only the default.
    if (c.capability !== undefined &&
        !['cultivation','crime','economy','social','group','tools',
          'games','trading','moderation'].includes(c.capability))
      problems.push('invalid capability');
    if (problems.length) {
      quarantined.push({ name: label, problems });
      continue;
    }
    // Declared or defaulted — the contract every dispatcher,
    // census and help surface can rely on.
    c.aliases = [...new Set(aliases)];
    c.usage = c.usage || `.${c.name}`;
    for (const f of PERM_FLAGS) c[f] = !!c[f];
    c.permission = permissionOf(c);
    c.cooldownMs = c.cooldownMs ?? CONTRACT_DEFAULTS.cooldownMs;
    c.cost = c.cost ?? CONTRACT_DEFAULTS.cost;
    c.buttons = c.buttons ?? CONTRACT_DEFAULTS.buttons;
    c.fallback = c.fallback ?? CONTRACT_DEFAULTS.fallback;
    primaries.add(c.name); names.add(c.name);
    for (const a of c.aliases) names.add(a);
    byPermission[c.permission] = (byPermission[c.permission] || 0) + 1;
    byCategory[c.category] = (byCategory[c.category] || 0) + 1;
    ok.push(c);
  }
  return { ok, quarantined, census: {
    total: ok.length + quarantined.length, ok: ok.length,
    quarantined: quarantined.length, byPermission, byCategory } };
}

// Named boot report (bounded): quarantine is loud, never silent.
export function contractReport(quarantined, census) {
  if (!quarantined.length)
    return `command contract: ${census.ok} ok, 0 quarantined`;
  const lines = quarantined.slice(0, 20)
    .map(q => `  quarantined .${q.name}: ${q.problems.join(', ')}`);
  if (quarantined.length > 20)
    lines.push(`  …and ${quarantined.length - 20} more`);
  return `command contract: ${census.ok} ok, ` +
    `${quarantined.length} quarantined (bot boots without them)\n` +
    lines.join('\n');
}
