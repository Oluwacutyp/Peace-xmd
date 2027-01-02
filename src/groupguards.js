// One control surface per guard mechanism. Anti-link used to be three
// booleans (antilink / deletelinks / antilinkkick) stacking by check
// order; it is now one setting with a mode. Legacy booleans stay synced
// so stored groups and old reads keep working, and old commands map
// onto modes with their exact old semantics.
export const ANTILINK_MODES = ['off', 'warn', 'delete', 'kick'];
export const ANTILINK_MODE_DESC = {
  off: 'links allowed',
  warn: 'link deleted + warning shown',
  delete: 'link deleted silently',
  kick: 'link deleted + warning counted, kicked at the warn limit',
};

// Derive (and persist) the mode from legacy booleans: the old engine
// checked kick first, then silent-delete, then warn — same precedence.
export function antilinkMode(g) {
  if (!g) return 'off';
  if (ANTILINK_MODES.includes(g.antilinkMode)) return g.antilinkMode;
  // Strict: legacy junk ('off' string) is truthy and derived
  // KICK in a group that never enabled anti-link.
  g.antilinkMode = g.antilinkkick === true ? 'kick'
    : g.deletelinks === true ? 'delete'
    : g.antilink === true ? 'warn' : 'off';
  return g.antilinkMode;
}

export function setAntilinkMode(g, mode) {
  g.antilinkMode = mode;
  g.antilink = mode !== 'off';
  g.deletelinks = mode === 'delete';
  g.antilinkkick = mode === 'kick';
  return mode;
}
