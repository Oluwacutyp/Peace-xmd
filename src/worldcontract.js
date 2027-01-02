// World contract (architecture audit 2027-01-02): ONE authoritative
// model for world identity, mode capabilities, power, resources,
// outcomes and owned-asset instances. Pure + zero-dep so every organ
// (engine, jianghu, novelsystems, worldsim, adapter) can share it
// without import cycles. Rules live here; handlers render outcomes.
const plain = v => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v, d = 0) => Number.isFinite(v) ? v : d;
const cap = (v, lo, hi) => Math.max(lo, Math.min(hi, num(v)));

// ── World identity ──────────────────────────────────────────────────
// A scope IS a world: 'arena' (DM + owner-linked groups) or
// 'group:<jid>' (isolated). worldId is the scope, stated explicitly
// on every event/asset so nothing inherits "last chat that ran".
export const worldIdOf = scope =>
  typeof scope === 'string' && scope ? scope : 'arena';

// ── Mode capability profiles ────────────────────────────────────────
// Modes are compositions of capabilities, not command-name lists.
// Every command declares (by category/name) the capability it needs;
// the group profile grants or denies it. Blend = both capability
// sets on ONE character/wallet with shared heat/ledger — that shared
// contract is the balancing rule, stated where players can read it.
// Street crime only. 'raid' is NOT here: .raid is the jianghu boss
// raid (Galaxy content); the crime raid is the .clan raid subcommand.
export const CRIME_CMDS = new Set(['rob', 'clash', 'heist', 'shoot',
  'joint', 'nuke', 'gangwar', 'vaultrob']);
export const CRIME_SUBS = { clan: new Set(['raid']) };
export const WORLD_PROFILES = {
  real: { name: 'Real World', grants: ['economy', 'crime', 'social',
      'group', 'tools', 'games', 'trading'],
    denies: ['cultivation'],
    blurb: 'Everyday economy, gang, crime, trade and group life open; Galaxy cultivation/story locked. Nothing resets.' },
  cultivation: { name: 'Galaxy', grants: ['cultivation', 'economy',
      'social', 'group', 'tools', 'games', 'trading'],
    denies: ['crime'],
    blurb: 'Sects, realms, cultivation, story and Galaxy economy open; street crime/clash locked. Nothing resets.' },
  blend: { name: 'Blend', grants: ['cultivation', 'crime', 'economy',
      'social', 'group', 'tools', 'games', 'trading'], denies: [],
    blurb: 'Both worlds on one character and one wallet: Galaxy rewards and street money share one ledger, one heat, one net worth — no double-dip realms. Nothing resets.' },
};
export const profileOf = mode =>
  WORLD_PROFILES[mode === 'galaxy' ? 'cultivation' : mode] ||
  WORLD_PROFILES.blend;
export function capabilityOf(name = '', category = '', sub = '') {
  // Category wins over name: a jianghu door is cultivation whatever
  // it is called (.raid boss raid), never street crime.
  if (category === 'jianghu') return 'cultivation';
  if (CRIME_CMDS.has(name)) return 'crime';
  if (CRIME_SUBS[name]?.has(String(sub || '').toLowerCase()))
    return 'crime';
  if (category === 'economy' || category === 'trading') return 'economy';
  if (category === 'group') return 'group';
  if (category === 'games' || category === 'arcade') return 'games';
  return 'social';
}
// Returns null when allowed, else the denied capability.
export function modeDenies(mode, name = '', category = '', sub = '') {
  const capName = capabilityOf(name, category, sub);
  return profileOf(mode).denies.includes(capName) ? capName : null;
}
export const modePreview = mode => {
  const p = profileOf(mode);
  return `${p.blurb}\nOpen: ${p.grants.join(', ')}` +
    (p.denies.length ? `\nLocked: ${p.denies.join(', ')}` : '\nLocked: nothing');
};

// ── Canonical power vector ──────────────────────────────────────────
// One source vector from source stats; each surface applies a named
// weighting. No module invents its own "power" arithmetic again.
export function powerVector(u = {}, parts = {}) {
  const j = plain(u.jianghu) ? u.jianghu : {};
  const units = plain(u.units)
    ? Object.values(u.units).reduce((a, n) => a + cap(n, 0, 100000), 0) : 0;
  return {
    physical: Math.round(10 + cap(u.level, 1, 10000) * 2 + units +
      cap(j.stats?.str, 0, 100000)),
    qi: Math.round(cap(j.realm, 0, 100) * 25 + cap(j.stage, 1, 99) * 2 +
      Math.min(50, Math.floor(cap(j.qi, 0, 1e9) / 100))),
    body: Math.round(cap(j.constitution?.bodyRealm, 0, 100) * 25 +
      cap(j.constitution?.bodyStage, 1, 99) * 2),
    equipment: Math.round(cap(parts.atk, 0, 1e9) + cap(parts.def, 0, 1e9)),
    influence: Math.round(cap(u.rep, 0, 1e9) / 10 +
      cap(u.followers, 0, 1e9) / 100),
    system: Math.round(cap(j.sysLevel, 0, 10000) * 3 +
      Math.min(50, Math.floor(cap(j.sysXp, 0, 1e9) / 100))),
    knowledge: Math.round(cap(j.stats?.int, 0, 100000) +
      cap(j.novel?.enlightenment, 0, 100)),
    mobility: Math.round(cap(j.stats?.agi, 0, 100000) +
      cap(parts.mobility, 0, 1e9)),
    resilience: Math.round(10 + cap(j.stats?.vit, 0, 100000) +
      cap(parts.def, 0, 1e9) / 2),
  };
}
export const POWER_PROFILES = {
  combat: { physical: 1, qi: 1, body: 1, equipment: 1, influence: 0, system: 0.5, knowledge: 0, mobility: 0.25, resilience: 0.5 },
  tournament: { physical: 1, qi: 1, body: 0.5, equipment: 0.25, influence: 0, system: 0.25, knowledge: 0, mobility: 0.25, resilience: 0.25 },
  standing: { physical: 0.25, qi: 0.5, body: 0.25, equipment: 0.25, influence: 1, system: 0.25, knowledge: 0.5, mobility: 0, resilience: 0 },
};
// Named modifiers with provenance — no untracked multiplier enters
// a power figure. Base vector vs situational bonus stays separable.
export function powerModifiers(u = {}) {
  const j = plain(u.jianghu) ? u.jianghu : {};
  const c = plain(j.constitution) ? j.constitution : {};
  const out = [];
  if (c.blessed) out.push({ name: 'heaven-blessed',
    source: c.blessedSource || 'innate', effect: 'no stuck gate, breakthrough favour' });
  if (c.favor) out.push({ name: `favor:${c.favor}`,
    source: 'admin grant (Favor Ledger)', effect: 'recorded exception, revocable' });
  if (j.weapon) out.push({ name: `weapon:${j.weapon.name || 'blade'}`,
    source: 'equipment', effect: `+${num(j.weapon.power)} equipment` });
  if (j.armor) out.push({ name: `armour:${j.armor.name || 'armour'}`,
    source: 'equipment', effect: `+${num(j.armor.power)} equipment` });
  if (j.sect) out.push({ name: `sect:${j.sect}`,
    source: 'faction standing', effect: 'sect bonuses per sect rules' });
  if (num(u.heat) > 0) out.push({ name: 'heat',
    source: 'forces attention', effect: 'situational risk, not base power' });
  return out.slice(0, 12);
}
export const scalarPower = (vector, profile = 'combat') => {
  const w = POWER_PROFILES[profile] || POWER_PROFILES.combat;
  return Math.round(Object.entries(w)
    .reduce((a, [k, weight]) => a + num(vector?.[k]) * weight, 0));
};
export const powerLines = vector =>
  Object.entries(vector).map(([k, v]) => `${k} ${v}`).join(' · ');

// ── Resource registry ───────────────────────────────────────────────
// Every counter declares earn/spend/scope/tradeable. `.realm
// resources` renders this; a resource not listed here is a defect.
export const RESOURCES = [
  // [name, earn, spend, scope, tradeable, cap/decay, conversion]
  ['₦ wallet/bank', 'work, daily, trade, loot', 'shop, cars, land, fees', 'character (this world)', 'yes — .give', 'wallet bound; bank interest rules', 'wallet↔bank 1:1 (.deposit/.withdraw)'],
  ['Energy', 'rest, food, time', 'cultivate, bodytrain, work, fights', 'character', 'no', 'cap by constitution; regen over time', 'food/rest only, never bought with qi'],
  ['Qi / banked qi', '.cultivate, quests, dual split share', 'breakthrough gates', 'character', 'no', 'qi caps at gate, overflow banks', 'cores→qi at stated rate (.cores absorb)'],
  ['Body exp', '.bodytrain, dual split share', 'body breakthrough gates', 'character', 'no', 'caps at gate until breakthrough', 'none — trained only'],
  ['Spirit stones', 'Galaxy quests, exchange, loot', 'sect/system shops', 'character', 'yes — Galaxy trade', 'no decay', 'exchange rate shown at .exchange'],
  ['Contribution/merit', 'sect errands, deeds, tribute', 'sect ranks, halls, licenses', 'character in this world', 'no', 'spent, not decayed', 'never converts to qi/body/cash'],
  ['Reputation/chaos/bounty', 'deeds, crime, fights', 'standing, forces heat, prices', 'character in this world', 'no', 'bounty cleared by forces/courts', 'none'],
  ['System XP', 'system quests, story', 'system promotion', 'character', 'no', 'level gates', 'cores add stated system XP'],
  ['Heat', 'crime, nukes, raids', 'decays; forces/courts react', 'character in this world', 'no', 'decays over time / lay low', 'lawyer/insurance reduce at stated cost'],
  ['Insight', 'decision, consolidate, favor grant', 'unsticks breakthrough gates', 'character', 'no', 'grant charges auditable in Favor Ledger', 'none'],
  ['Cores/crystals', 'explore, contracts, breakthroughs', 'absorb, forge, alchemy', 'character', 'Galaxy trade', 'no decay', 'core→15 qi + 8 system XP (.cores absorb)'],
];
export const resourceLines = () => RESOURCES
  .map(([n, earn, spend, scope, trade, capDecay, conv]) =>
    `• *${n}* — earn: ${earn} · spend: ${spend} · scope: ${scope} · tradeable: ${trade} · cap/decay: ${capDecay} · conversion: ${conv}`)
  .join('\n');

// ── Outcome renderer ────────────────────────────────────────────────
// One shape for a committed result: what happened, why, the actual
// deltas, world consequences, next doors. Numbers come from the
// committed event, never invented by the reply.
export function outcomeText({ title, summary = '', changes = [],
    costs = [], consequences = [], next = [] } = {}) {
  // Bounded + junk-safe for real command adoption (audit residue:
  // renderer existed test-only and unbounded). Only strings/numbers
  // render, each line capped, each section capped — a committed
  // receipt can never become an unbounded/internal wall.
  const line = (v, n = 220) => (typeof v === 'string' ||
      (typeof v === 'number' && Number.isFinite(v)))
    ? String(v).replace(/[\r\n]+/g, ' ').slice(0, n).trim() : '';
  const section = (arr, n) => (Array.isArray(arr) ? arr : [])
    .map(v => line(v)).filter(Boolean).slice(0, n);
  const lines = [`*${line(title, 160) || 'Outcome'}*`];
  const sum = line(summary, 320);
  if (sum) lines.push(sum);
  for (const c of section(changes, 6)) lines.push(`• ${c}`);
  for (const c of section(costs, 3)) lines.push(`• Cost: ${c}`);
  for (const c of section(consequences, 3)) lines.push(`🌍 ${c}`);
  const doors = section(next, 4).map(v => line(v, 40)).filter(Boolean);
  if (doors.length) lines.push(`Next: ${doors.join(' · ')}`);
  return lines.join('\n');
}

// ── Owned-asset instances ───────────────────────────────────────────
// Quantity maps stay the compat truth for counts/prices; instances
// give each car/parcel its own identity, condition and visual seed.
// Sync is idempotent: instances are minted/retired to match counts,
// never duplicated on re-read.
export function syncInstances(u, kind, counts) {
  if (!plain(u)) return [];
  const key = kind === 'car' ? 'carInstances' : 'landInstances';
  if (!Array.isArray(u[key])) u[key] = [];
  u[key] = u[key].filter(x => plain(x) && typeof x.catalogId === 'string')
    .slice(0, 500);
  const want = plain(counts) ? counts : {};
  for (const [catalogId, q] of Object.entries(want)) {
    const n = Math.max(0, Math.min(100, Math.floor(num(q))));
    let have = u[key].filter(x => x.catalogId === catalogId);
    while (have.length < n) {
      const inst = { instanceId: `${kind}-${catalogId}-${u[key].length + 1}-${Math.floor(Math.random() * 1e6)}`,
        catalogId, acquiredAt: Date.now(), condition: 100,
        visualSeed: Math.floor(Math.random() * 1e9) };
      u[key].push(inst); have.push(inst);
    }
    while (have.length > n) {
      const drop = have.pop();
      u[key].splice(u[key].indexOf(drop), 1);
    }
  }
  // Retire instances whose catalog count vanished entirely.
  u[key] = u[key].filter(x => num(want[x.catalogId]) > 0);
  return u[key];
}
// Display/inspection lines for owned instances (audit residue:
// instances were minted but never shown). Reading heals legacy
// owners — counts without instances mint here, idempotently via
// syncInstances. Junk fields render bounded: condition clamps to
// 0–100 (non-numeric heals to the minted 100), ids are charset-
// stripped, absurd/future acquisition dates are omitted. Bounded
// rows so a huge garage stays 256MB/WhatsApp-safe.
export function instanceLines(u, kind, counts, nameOf, capN = 12) {
  const list = syncInstances(u, kind, counts);
  const rows = list.slice(0, capN).map(x => {
    const name = (typeof nameOf === 'function' && nameOf(x.catalogId)) ||
      x.catalogId;
    const id = typeof x.instanceId === 'string'
      ? x.instanceId.replace(/[^A-Za-z0-9-]/g, '').slice(0, 40) : '';
    const cond = Number.isFinite(x.condition)
      ? Math.round(cap(x.condition, 0, 100)) : 100;
    const when = Number.isFinite(x.acquiredAt) &&
        x.acquiredAt >= 946684800000 &&
        x.acquiredAt <= Date.now() + 86400000
      ? new Date(x.acquiredAt).toISOString().slice(0, 10) : null;
    return `│   🔑 ${name}${id ? ` · ${id}` : ''} · condition ${cond}%` +
      (when ? ` · since ${when}` : '');
  });
  if (list.length > capN)
    rows.push(`│   … +${list.length - capN} more instance(s)`);
  return rows;
}

// ── Ticket state machine ────────────────────────────────────────────
export const TICKET_STATES = ['open', 'triaged', 'reproducing',
  'patch_drafted', 'tested', 'owner_review', 'approved', 'merged',
  'deployed', 'verified', 'closed', 'needs_info', 'duplicate',
  'declined', 'rolled_back', 'refused'];
const TICKET_FLOW = {
  open: ['triaged', 'needs_info', 'duplicate', 'declined', 'closed', 'refused'],
  triaged: ['reproducing', 'needs_info', 'duplicate', 'declined', 'closed'],
  reproducing: ['patch_drafted', 'needs_info', 'declined', 'closed'],
  patch_drafted: ['tested', 'owner_review', 'declined'],
  tested: ['owner_review', 'patch_drafted'],
  owner_review: ['approved', 'declined', 'patch_drafted'],
  approved: ['merged', 'declined'],
  merged: ['deployed', 'rolled_back'],
  deployed: ['verified', 'rolled_back'],
  verified: ['closed'],
  needs_info: ['open', 'triaged', 'closed', 'declined'],
  duplicate: ['closed'], declined: ['closed'], refused: ['closed'],
  rolled_back: ['reproducing', 'closed'], closed: [],
};
export const ticketCanMove = (from, to) =>
  (TICKET_FLOW[from] || []).includes(to);
export function moveTicket(t, to, note = '') {
  if (!plain(t) || !TICKET_STATES.includes(to)) return null;
  const from = TICKET_STATES.includes(t.status) ? t.status : 'open';
  if (from !== to && !ticketCanMove(from, to)) return null;
  t.status = to;
  if (!Array.isArray(t.history)) t.history = [];
  t.history.push({ from, to, at: Date.now(),
    ...(note ? { note: String(note).slice(0, 200) } : {}) });
  t.history = t.history.slice(-30);
  if (to === 'closed') t.closedAt = Date.now();
  return t;
}
