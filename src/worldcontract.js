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
export const RULES_VERSION = 1;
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
    blurb: 'Both worlds on one character and one wallet: Galaxy rewards and street money share one ledger, one heat, one net worth — no double-dip realms. Both roads run at 85% reward (Blend coefficient) because one character eats from both tables. Nothing resets.' },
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
export function modeDenies(mode, name = '', category = '', sub = '',
    declared = '') {
  const capName = ['cultivation','crime','economy','social','group',
    'tools','games','trading','moderation'].includes(declared)
    ? declared : capabilityOf(name, category, sub);
  return profileOf(mode).denies.includes(capName) ? capName : null;
}
// Reward coefficients (full audit 6): Blend is a balancing
// ruleset, not both feature sets left open. One character eating
// from both tables earns cultivation and crime rewards at 85%;
// shared economy/social/tools stay 100% in every mode. Pure modes
// earn their own road at 100% (the other road is locked, coeff 0
// is never reached because modeDenies fires first). Applied at
// the faucets: .cultivate qi (jianghu) and clash loot (engine),
// named in both receipts — never a silent tax.
export const MODE_COEFFICIENTS = {
  real: { crime: 1, cultivation: 0, economy: 1, social: 1 },
  cultivation: { crime: 0, cultivation: 1, economy: 1, social: 1 },
  blend: { crime: 0.85, cultivation: 0.85, economy: 1, social: 1 },
};
export const coefficientFor = (mode, capability) => {
  const table = MODE_COEFFICIENTS[mode === 'galaxy' ? 'cultivation' : mode]
    || MODE_COEFFICIENTS.blend;
  const v = table[capability];
  return Number.isFinite(v) ? v : 1;
};
export const applyCoefficient = (amount, mode, capability) =>
  Math.round(num(amount) * coefficientFor(mode, capability));
export const modePreview = mode => {
  const p = profileOf(mode);
  const key = mode === 'galaxy' ? 'cultivation' : mode;
  const c = MODE_COEFFICIENTS[key] || MODE_COEFFICIENTS.blend;
  return `${p.blurb}\nOpen: ${p.grants.join(', ')}` +
    (p.denies.length ? `\nLocked: ${p.denies.join(', ')}` : '\nLocked: nothing') +
    `\nReward coefficients: cultivation ×${c.cultivation} · crime ×${c.crime} · economy ×${c.economy}`;
};

// ── Canonical power vector ──────────────────────────────────────────
// One source vector from source stats; each surface applies a named
// weighting. No module invents its own "power" arithmetic again.
// Galaxy sources (body/skills/aura/system/servants/gear) live in
// jianghu's tables, so jianghu registers its exact parts here
// (registerValuers pattern) instead of worldcontract duplicating
// formulas that would drift. Before this, the vector counted none
// of them: tournament seeding disagreed with the Power jPower shows
// on every Galaxy card, and transform/sect multipliers were
// untracked. Situational multipliers are named modifiers with
// provenance, never folded silently into a dimension.
let powerPartsFn = null;
export const registerPowerParts = fn => {
  if (typeof fn === 'function') powerPartsFn = fn;
};
const registeredParts = u => {
  if (!powerPartsFn) return {};
  const p = powerPartsFn(u);
  return plain(p) ? p : {};
};
export function powerModifiers(u = {}, parts = {}) {
  const mods = Array.isArray(parts.modifiers) ? parts.modifiers
    : registeredParts(u).modifiers;
  const named = (Array.isArray(mods) ? mods : [])
    .filter(m => plain(m) && typeof m.name === 'string' && m.name &&
      Number.isFinite(m.mult) && m.mult > 0 && m.mult <= 10)
    .slice(0, 8)
    .map(m => ({ name: m.name.slice(0, 40), mult: m.mult,
      source: typeof m.source === 'string' ? m.source.slice(0, 40) : 'situational',
      effect: typeof m.effect === 'string' ? m.effect.slice(0, 80) : `×${m.mult}` }));
  // Provenance-only modifiers (mult 1): observable, never folded.
  const j = plain(u.jianghu) ? u.jianghu : {};
  const c = plain(j.constitution) ? j.constitution : {};
  if (c.blessed) named.push({ name: 'heaven-blessed', mult: 1,
    source: c.blessedSource || 'innate',
    effect: 'no stuck gate, breakthrough favour' });
  if (c.favor) named.push({ name: `favor:${c.favor}`, mult: 1,
    source: 'admin grant (Favor Ledger)',
    effect: 'recorded exception, revocable' });
  if (num(u.heat) > 0) named.push({ name: 'heat', mult: 1,
    source: 'forces attention', effect: 'situational risk, not base power' });
  return named.slice(0, 12);
}
export function powerVector(u = {}, parts = {}) {
  const j = plain(u.jianghu) ? u.jianghu : {};
  const reg = registeredParts(u);
  const pick = k => cap(parts[k] ?? reg[k], 0, 1e9);
  const units = plain(u.units)
    ? Object.values(u.units).reduce((a, n) => a + cap(n, 0, 100000), 0) : 0;
  return {
    physical: Math.round(10 + cap(u.level, 1, 10000) * 2 + units +
      cap(j.stats?.str, 0, 100000)),
    qi: Math.round(cap(j.realm, 0, 100) * 25 + cap(j.stage, 1, 99) * 2 +
      Math.min(50, Math.floor(cap(j.qi, 0, 1e9) / 100))),
    body: Math.round(cap(j.constitution?.bodyRealm, 0, 100) * 25 +
      cap(j.constitution?.bodyStage, 1, 99) * 2),
    // Galaxy body (realm/stage/skills/aura/system/evolution/cells/
    // abilities/shadow/tempering) as jianghu itself computes it.
    galaxy: Math.round(pick('galaxy')),
    retinue: Math.round(pick('retinue')),
    equipment: Math.round(cap(parts.atk, 0, 1e9) + cap(parts.def, 0, 1e9) +
      pick('gear')),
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
  // qi/body stay in combat as the street-facing approximation;
  // galaxy is the exact Galaxy body, so tournament/galaxy weight
  // it instead of double-counting realm through qi+body+galaxy.
  combat: { physical: 1, qi: 1, body: 1, galaxy: 1, retinue: 1, equipment: 1, influence: 0, system: 0.5, knowledge: 0, mobility: 0.25, resilience: 0.5 },
  tournament: { physical: 1, qi: 0, body: 0, galaxy: 1, retinue: 1, equipment: 0.25, influence: 0, resilience: 0.25 },
  standing: { physical: 0.25, qi: 0.5, body: 0.25, galaxy: 0.25, retinue: 0, equipment: 0.25, influence: 1, system: 0.25, knowledge: 0.5, mobility: 0, resilience: 0 },
  // The Galaxy card's own weighting: exactly the old jPower sum.
  galaxy: { physical: 0, qi: 0, body: 0, galaxy: 1, retinue: 1, equipment: 1, influence: 0, resilience: 0 },
};
export const scalarPower = (vector, profile = 'combat') => {
  const w = POWER_PROFILES[profile] || POWER_PROFILES.combat;
  return Math.round(Object.entries(w)
    .reduce((a, [k, weight]) => a + num(vector?.[k]) * weight, 0));
};
export const powerLines = vector =>
  Object.entries(vector).map(([k, v]) => `${k} ${v}`).join(' · ');

// Pet + regalia power (audit residue): both were real power on
// novel surfaces (heirDuelPower counted regalia, pet fought beside
// you) yet absent from the one vector, so tournament/standing
// disagreed with the duel card. Constants live HERE; novelsystems
// delegates regaliaPower to this so the tables cannot drift.
export const REGALIA_POWER = { crown: 60, robe: 40, seal: 40, scepter: 80 };
export const REGALIA_SET_BONUSES = { 2: 20, 3: 50, 4: 120 };
export function regaliaPowerOf(novel) {
  const n = plain(novel) ? novel : {};
  const pieces = (Array.isArray(n.regalia) ? n.regalia : [])
    .filter(id => Object.hasOwn(REGALIA_POWER, id));
  const provenance = (Array.isArray(n.provenanceVerified)
    ? n.provenanceVerified : []).filter(id => pieces.includes(id)).length * 10;
  return pieces.reduce((sum, id) => sum + REGALIA_POWER[id], 0) +
    (REGALIA_SET_BONUSES[pieces.length] || 0) + provenance;
}
// Pet power not already riding in retinue: adopt pushes the pet
// into servants on one path only, so count the novel pet exactly
// when no pet servant carries it — never twice, never zero.
export function petPowerOf(j) {
  const jj = plain(j) ? j : {};
  const pet = plain(jj.novel) ? jj.novel.pet : null;
  if (!plain(pet) || !Number.isFinite(pet.power)) return 0;
  const carried = (Array.isArray(jj.servants) ? jj.servants : [])
    .some(s => plain(s) && s.pet);
  return carried ? 0 : cap(pet.power, 0, 1e9);
}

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
    costs = [], consequences = [], next = [], ok = true, why = '',
    mode = 'full' } = {}) {
  // Bounded + junk-safe for real command adoption (audit residue:
  // renderer existed test-only and unbounded). Only strings/numbers
  // render, each line capped, each section capped — a committed
  // receipt can never become an unbounded/internal wall.
  // Structured audit Outcome shape also rides here (one renderer,
  // no parallel module): changes {label,before,after} render the
  // delta from committed numbers, costs {resource,amount},
  // consequences {system,description}; junk/non-finite dropped,
  // never invented. Failure outcomes name why + recovery door.
  // Modes compact/full/technical share the same facts.
  const line = (v, n = 220) => (typeof v === 'string' ||
      (typeof v === 'number' && Number.isFinite(v)))
    ? String(v).replace(/[\r\n]+/g, ' ').slice(0, n).trim() : '';
  const fin = v => typeof v === 'number' && Number.isFinite(v) ? v : null;
  const num = n => Math.round(n).toLocaleString('en-NG');
  const changeLine = c => {
    if (c && typeof c === 'object') {
      const label = line(c.label, 60), before = fin(c.before), after = fin(c.after);
      if (!label || after === null) return '';
      if (mode === 'technical')
        return `${label}: ${before ?? '—'} -> ${after}` +
          (before === null ? '' : ` (delta ${after - before})`);
      if (before === null) return `${label} ${num(after)}`;
      const d = after - before;
      return `${label} ${num(before)} → ${num(after)} (${d > 0 ? '+' : d < 0 ? '−' : ''}${num(Math.abs(d))})`;
    }
    return line(c);
  };
  const costLine = c => {
    if (c && typeof c === 'object') {
      const resource = line(c.resource, 40), amount = fin(c.amount);
      return resource && amount !== null ? `${resource} ${num(amount)}` : '';
    }
    return line(c);
  };
  const consLine = c => c && typeof c === 'object'
    ? line(c.description) : line(c);
  const section = (arr, n, f = line) => (Array.isArray(arr) ? arr : [])
    .map(v => f(v)).filter(Boolean).slice(0, n);
  const lines = [`*${line(title, 160) || 'Outcome'}*`];
  const sum = line(summary, 320);
  if (sum && mode !== 'compact') lines.push(sum);
  if (ok === false && line(why)) lines.push(line(why, 320));
  for (const c of section(changes, 6, changeLine)) lines.push(`• ${c}`);
  if (mode !== 'compact')
    for (const c of section(costs, 3, costLine)) lines.push(`• Cost: ${c}`);
  if (mode === 'full')
    for (const c of section(consequences, 3, consLine)) lines.push(`🌍 ${c}`);
  const doors = [...new Set(section(next, 8).map(v => line(v, 40))
    .filter(Boolean))].slice(0, 4);
  if (doors.length) lines.push(`Next: ${doors.join(' · ')}`);
  return lines.join('\n');
}

// ── Owned-asset instances ───────────────────────────────────────────
// Quantity maps stay the compat truth for counts/prices; instances
// give each car/parcel its own identity, condition and visual seed.
// Sync is idempotent: instances are minted/retired to match counts,
// never duplicated on re-read.
const mintId = (kind, catalogId, taken) => {
  let id;
  do { id = `${kind}-${catalogId}-${Math.floor(Math.random() * 1e9)}`; }
  while (taken.has(id));
  taken.add(id); return id;
};
// Heal one stored instance in place: identity unique, condition a
// bounded number (state.condition, when a handler keeps working
// state on the instance, is canonical), dates/seeds bounded,
// state/upgrades plain bounded records. Junk never persists.
function healInstance(x, kind, taken) {
  const id = typeof x.instanceId === 'string'
    ? x.instanceId.replace(/[^A-Za-z0-9-]/g, '').slice(0, 40) : '';
  x.instanceId = id && !taken.has(id) ? (taken.add(id), id)
    : mintId(kind, x.catalogId, taken);
  if (!plain(x.state)) x.state = {};
  if (!plain(x.upgrades)) x.upgrades = {};
  for (const k of Object.keys(x.state).slice(24)) delete x.state[k];
  for (const k of Object.keys(x.upgrades).slice(24)) delete x.upgrades[k];
  const cond = Number.isFinite(x.state.condition) ? x.state.condition
    : x.condition;
  x.condition = Number.isFinite(cond)
    ? Math.round(cap(cond, 0, 100)) : 100;
  if (Number.isFinite(x.state.condition))
    x.state.condition = x.condition;
  x.acquiredAt = Number.isFinite(x.acquiredAt) &&
      x.acquiredAt >= 946684800000 &&
      x.acquiredAt <= Date.now() + 86400000
    ? Math.floor(x.acquiredAt) : Date.now();
  x.owner = typeof x.owner === 'string' ? x.owner.slice(0,80) : '';
  x.location = typeof x.location === 'string' ? x.location.slice(0,80) : '';
  if (!Array.isArray(x.history)) x.history = [];
  x.history = x.history.filter(h=>plain(h)).slice(-20);
  // Condition decay from age: 1pt/week since acquisition, floor 20
  // unless serviced (state.servicedAt resets the clock).
  const ageBase = Number.isFinite(x.state?.servicedAt) ? x.state.servicedAt : x.acquiredAt;
  if (Number.isFinite(ageBase)) { const weeks = Math.floor((Date.now()-ageBase)/6048e5);
    if (weeks > 0) x.condition = Math.max(20, x.condition - Math.min(30, weeks)); }
  x.visualSeed = Number.isFinite(x.visualSeed)
    ? Math.abs(Math.floor(x.visualSeed)) % 1000000000
    : Math.floor(Math.random() * 1e9);
  return x;
}
export function syncInstances(u, kind, counts) {
  if (!plain(u)) return [];
  const key = kind === 'car' ? 'carInstances' : kind === 'building' ? 'buildingInstances' : 'landInstances';
  if (!Array.isArray(u[key])) u[key] = [];
  u[key] = u[key].filter(x => plain(x) && typeof x.catalogId === 'string')
    .slice(0, 500);
  const taken = new Set();
  for (const x of u[key]) healInstance(x, kind, taken);
  const want = plain(counts) ? counts : {};
  for (const [catalogId, q] of Object.entries(want)) {
    const n = Math.max(0, Math.min(100, Math.floor(num(q))));
    let have = u[key].filter(x => x.catalogId === catalogId);
    while (have.length < n) {
      const inst = healInstance({ catalogId, acquiredAt: Date.now(),
        condition: 100, state: {}, upgrades: {} }, kind, taken);
      u[key].push(inst); have.push(inst);
    }
    while (have.length > n) {
      // Retire worst-condition first: the kept fleet is the best
      // of what was owned, never an arbitrary last row.
      have.sort((a, b) => a.condition - b.condition);
      const drop = have.shift();
      u[key].splice(u[key].indexOf(drop), 1);
    }
  }
  // Retire instances whose catalog count vanished entirely.
  u[key] = u[key].filter(x => num(want[x.catalogId]) > 0);
  return u[key];
}
// The instance a handler's working state binds to (first owned of
// the catalog after sync). Its `state` record is canonical: two
// identical purchases carry independent state from here on.
export function instanceFor(u, kind, counts, catalogId) {
  return syncInstances(u, kind, counts)
    .find(x => x.catalogId === catalogId) || null;
}
// Persist instances for every character before a save (audit):
// instances minted only on garage/land reads meant a restart
// could lose condition/identity for owners who never looked.
// Bounded scan; only characters holding counts/instances sync.
export function syncAllInstances(db, capUsers = 5000) {
  let users = 0, synced = 0;
  const scopes = plain(db?.scopes) ? Object.values(db.scopes) : [];
  for (const scope of scopes) {
    const map = plain(scope?.users) ? scope.users : {};
    for (const u of Object.values(map)) {
      if (++users > capUsers) return { users, synced };
      if (!plain(u)) continue;
      let touched = false;
      if (plain(u.cars) && Object.keys(u.cars).length) {
        syncInstances(u, 'car', u.cars); touched = true; }
      if (plain(u.land) && Object.keys(u.land).length) {
        syncInstances(u, 'land', u.land); touched = true; }
      if (plain(u.buildings) && Object.keys(u.buildings).length) {
        syncInstances(u, 'building', u.buildings); touched = true; }
      if (touched) synced++;
    }
  }
  return { users, synced };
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

// Declared cross-track synergies (audit 4.2): every injection of one
// track into another is named here with its rate — no silent feeds.
export const SYNERGIES=[
 ['sect errand','contribution + qi','errand pays contribution, stones and +15 qi (declared)'],
 ['cores absorb','qi + system XP','1 core = 15 qi + 8 system XP'],
 ['donate/tribute','contribution','donation buys sect standing only, never qi/body/cash'],
 ['dual session','qi + body','one budget split 65/35, no backfill'],
 ['decision/consolidate','insight','insight unsticks gates, never converts to power']];
export const synergyLines=()=>SYNERGIES.map(([a,b,c])=>`• ${a} → ${b}: ${c}`).join('\n');
