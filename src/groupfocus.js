// Group emphasis profiles + zero-token command finder + issuance ledger.
// One bot, one profile, one economy — emphasis only reorders doors,
// home, pulse weight and button density. Nothing is ever locked.
// Finder: deterministic local index, lazy-built, bounded, unloadable
// under RSS pressure; explicit .find / unknown-command only, never
// ambient chat scanning, never AI tokens by default.
import { lowMem, rssMbSafe } from './lowmem.js';
import { recordEvent } from './smdpack.js';
import { waitText, doorReply } from './corepack.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const fmt = n => '₦' + Math.round(Number(n) || 0).toLocaleString('en-NG');

export const PROFILES = {
  galaxy:   { icon: '🌌', label: 'Galaxy',   cats: ['jianghu','economy','group','tools','yoruba','games'],
    doors: [['🌌 Galaxy','.galaxy'],['🧘 Cultivate','.cultivate'],['💰 Wallet','.wallet'],['🧭 Next move','.nextmove']],
    home: 'Cultivation, sects, story and the living world lead.', pulse: 1, footer: true },
  military: { icon: '🎖️', label: 'Military', cats: ['economy','group','jianghu','tools','games'],
    doors: [['🏰 HQ','.hq'],['🏴‍☠️ Syndicate','.clan'],['🪖 Hire all','.hire all'],['💰 Wallet','.wallet']],
    home: 'Peace Military Command: HQ, syndicate, war and defence lead.', pulse: 1, footer: true },
  yoruba:   { icon: '🪘', label: 'Yoruba',   cats: ['yoruba','jianghu','economy','islamic','fun','group'],
    doors: [['🪘 Orisha','.orisha'],['📿 Oriki','.oriki'],['✨ Ase','.ase'],['🔮 Ifa','.ifa']],
    home: 'Orisha, oriki, ofo, Ifa and ancestors lead — tradition first.', pulse: 0.7, footer: true },
  business: { icon: '💼', label: 'Business', cats: ['economy','trading','tools','search','group','ai'],
    doors: [['💰 Wallet','.wallet'],['📈 Trading desk','.desk'],['💼 Portfolio','.portfolio'],['💱 FX','.forex']],
    home: 'Wallet, bank, market, careers and trade lead.', pulse: 0.5, footer: true },
  gaming:   { icon: '🎮', label: 'Gaming',   cats: ['games','arcade','fun','anime','reactions','economy'],
    doors: [['🏆 Top games','.topgames'],['🎲 Dice','.dice'],['❓ Trivia','.trivia'],['💰 Wallet','.wallet']],
    home: 'Games, arcade and fun lead; economy stays one tap away.', pulse: 0.7, footer: true },
  quiet:    { icon: '🔇', label: 'Quiet',    cats: ['group','tools','economy'],
    doors: [['🛠️ Admin panel','.adminpanel'],['🥷 Menu','.menu']],
    home: 'Utility and admin only up front. Minimal buttons, minimal pulse.', pulse: 0, footer: false },
};
// hasOwn, not PROFILES[x]: 'constructor'/'toString' resolve
// through the prototype and read as a profile with no icon,
// doors or home -- .focus showed undefined and crashed.
const isProfile = v => typeof v === 'string'
  && Object.hasOwn(PROFILES, v);
export const emphasisOf = (db, chat, from) => {
  const personal = db?.personalFocus?.[from] || db?.users?.[from]?.emphasis;
  if (isProfile(personal)) return personal;
  const group = db?.groups?.[chat]?.emphasis;
  return isProfile(group) ? group : 'galaxy';
};
export const profileOf = (db, chat, from) => PROFILES[emphasisOf(db, chat, from)];
export function orderCats(cats, emphasis) {
  const lead = isProfile(emphasis) ? PROFILES[emphasis].cats : [];
  return [...lead.filter(c => cats.includes(c)), ...cats.filter(c => !lead.includes(c))];
}
// Post-decorator density: quiet caps buttons at 2 and drops footer;
// other profiles surface their doors first (deduped, cap 3 —
// Batch 1 button discipline; designed exact sets pass through
// the decorator, emphasis never inflates past 3).
export function applyEmphasis(reply, emphasis) {
  if (!reply || typeof reply !== 'object' || !reply.text) return reply;
  // exactButtons is a contract (state doors, native cards, confirm
  // pairs): profile doors must not pad it. Quiet is the one
  // exception (Batch 2 item 19, quiet-2 law): truly minimal means
  // designed sets slice to 2 too — confirm pairs are 2 and survive.
  const p = isProfile(emphasis) ? PROFILES[emphasis] : PROFILES.galaxy;
  if (emphasis === 'quiet') {
    reply.buttons = (reply.buttons || []).slice(0, 2);
    reply.choices = (reply.choices || []).slice(0, 2);
    reply.text = String(reply.text).replace(/\n*>? ?「? ?✦ Think Creativity[^\n]*$/,'').trimEnd();
    return reply;
  }
  // Designed exact sets (help doors, toggle pages, story
  // choices) are final — emphasis neither truncates nor inflates
  // them with profile doors.
  if (reply.exactButtons) return reply;
  // Placeholder/Sending bubbles (tapfix3): noButtons + action
  // replies carry only their explicit fallback — profile doors
  // here were the unrelated buttons on Sending bubbles.
  if (reply.noButtons || reply.action || (reply.actions || []).length) {
    if (reply.noButtons) { reply.buttons = []; reply.choices = []; }
    return reply;
  }
  // Listings keep pagination+doors (decorator cap 6).
  const cap = /page \d+\/\d+/i.test(reply.text) &&
    reply.text.includes('│') ? 6 : 3;
  const doors = p.doors.map(([label, id]) => ({ label, id }));
  const seen = new Set(); const out = [];
  for (const b of [...(reply.buttons || []), ...doors]) {
    const id = typeof b === 'string' ? b : b.id;
    if (!id || seen.has(id.toLowerCase())) continue;
    seen.add(id.toLowerCase()); out.push(b);
    if (out.length >= cap) break;
  }
  // Cap-3 order law: the command's own next actions first,
  // profile doors only fill remaining slots — doors leading
  // buried explicit buttons (.myaccounts bring, .stickerpack
  // mine) once the cap dropped from 6 to 3.
  reply.buttons = out;
  reply.choices = reply.buttons.slice(0, 4).map(b =>
    typeof b === 'string' ? { label: b, cmd: b } : { label: b.label, cmd: b.id });
  return reply;
}

// ---- Zero-token finder ---------------------------------------------------
let SOURCE = null;           // set by registry.js once ALL_COMMANDS exists
let INDEX = null;            // lazy compact index, unloadable
const CACHE = new Map();     // bounded LRU of query -> hits
const CACHE_MAX = 64;
export const setFinderSource = list => { SOURCE = list; INDEX = null; CACHE.clear(); };
export const unloadFinder = () => { INDEX = null; CACHE.clear(); };
export const finderStats = () => ({ loaded: !!INDEX, entries: INDEX?.length || 0,
  cache: CACHE.size, rssMb: rssMbSafe(), lowMem: lowMem() });

const SYN = { money:['wallet','bank','balance'], cash:['wallet','bank'], rich:['leaderboard','forbes'],
  remove:['kick','ban'], spammer:['kick','ban','warn'], kickout:['kick'], silence:['mute','warn'],
  play:['games','dice','trivia'], song:['play','music'], picture:['imagine','logo'],
  pray:['orisha','ase','ayat'], ancestor:['egun'], thunder:['orisha'], iron:['orisha'],
  war:['clash','hq','clan'], army:['hire','hq'], shopbuy:['shop','buy'], job:['work','careers','jobforge'], jobs:['jobforge','jobs'], jobsearch:['jobforge'], vacancy:['jobforge'], vacancies:['jobforge'], hiring:['jobforge'], employment:['jobforge'], cv:['jobforge','careers'],
  steal:['rob'], bankaccount:['bank'], save:['deposit'], groupsettings:['gcsettings'],
  settings:['gcsettings','focus'], print:['mint'], president:['mint','clan'], borrow:['loan'],
  debt:['loan'], credit:['loan'], protect:['protection'],
  shield:['protection','clan'], business:['biz','careers'],
  company:['biz'], tax:['tax'], worth:['networth','forbes'],
  appeal:['sanction'], ledger:['moneyledger'], treasury:['moneyledger'],
  crypto:['crypto','desk','portfolio'], bitcoin:['crypto','desk'], btc:['crypto'],
  coin:['crypto','desk'], coins:['crypto'], trading:['desk','portfolio','forex'],
  desk:['desk'], portfolio:['portfolio','desk'], holdings:['portfolio'],
  forex:['forex','desk'], fx:['forex','currency'], dollar:['forex','crypto'],
  naira:['forex'], gold:['goldprice','desk'], xauusd:['goldprice'],
  stocks:['desk','portfolio'], market:['desk','market'], markets:['desk'],
  price:['crypto','goldprice'], watchlist:['desk'] };
const STOP = new Set('show my me the a an to for in of is i want please how do can'.split(' '));
const tokens = s => String(s || '').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(t => t && !STOP.has(t));

// Word-boundary clip: never cut mid-word (tap defect: desc ended
// "...ledgered, never" with the rest silently gone).
export const clipWords = (s, cap) => {
  const t = String(s || '').trim();
  if (t.length <= cap) return t;
  const cut = t.slice(0, cap);
  const at = cut.lastIndexOf(' ');
  return (at > cap * 0.5 ? cut.slice(0, at) : cut).trimEnd() + ' …';
};
// Safe-run law: a finder/assistant tap may only RUN a command that
// is public, needs no target/amount argument, and is not
// destructive/economy-moving. Everything else gets a help door —
// bare .kick/.ban/.rob buttons were the defect.
const SAFE_RUN = new Set(['wallet','bank','balance','menu','home','ping',
  'daily','profile','leaderboard','forbes','galaxy','shop','inventory',
  'orisha','ase','ifa','nextmove','house','alive','runtime','quests',
  'clan','hq','whereami','networth','protection','mint']);
const UNSAFE_RUN = /^(kick|ban|unban|mute|warn|rob|steal|give|pay|deposit|withdraw|buy|sell|mint|addmoney|promote|demote|nuke|clash|shoot|heist|delete|remove|reset|set)/;
export function safeRunDoor(hit) {
  if (!hit || !hit.usable) return null;
  if (UNSAFE_RUN.test(hit.name) && hit.name !== 'mint') return null;
  if (SAFE_RUN.has(hit.name)) return `.${hit.name}`;
  const ex = String(hit.example || '');
  // Concrete example with no placeholder = runnable as shown.
  if (/^\.[a-z0-9]+( [a-z0-9]+)*$/i.test(ex) &&
      hit.permission === 'public') return ex;
  return null;
}
function buildIndex() {
  if (!SOURCE) return null;
  // Compact: name + category + first 8 desc tokens only. ~3.7k rows,
  // a few hundred KB worst case, built on first .find, dropped on
  // RSS pressure / .find mode off.
  INDEX = SOURCE.map(c => ({ name: c.name, cat: c.category,
    desc: clipWords(c.desc, 90),
    permission: c.permission || (c.trueOwnerOnly ? 'true-owner'
      : c.ownerOnly ? 'owner' : c.ownerOrAdmin ? 'owner-or-admin'
      : c.adminOnly ? 'admin' : 'public'),
    example: clipWords(c.usage || `.${c.name}`, 60),
    keys: new Set([c.name, ...(c.aliases || []),
      ...tokens(c.desc).slice(0, 8)]) }));
  return INDEX;
}
const edit1 = (a, b) => { // bounded fuzzy: prefix or 1-edit on short names
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
};
export function findCommands(query, limit = 5, who = {}) {
  const rss = rssMbSafe();
  if (rss != null && rss > 220) unloadFinder(); // OOM guard: shed index first
  const q = tokens(query).join(' ');
  if (!q) return [];
  const whoKey = `${q}|${who.isOwner ? 'o' : who.isAdmin ? 'a' : 'm'}`;
  if (CACHE.has(whoKey)) { const v = CACHE.get(whoKey);
    CACHE.delete(whoKey); CACHE.set(whoKey, v); return v; }
  const idx = INDEX || buildIndex();
  if (!idx) return [];
  const qt = tokens(query);
  const want = new Set(qt);
  for (const t of qt) for (const s of SYN[t] || []) want.add(s);
  const scored = [];
  for (const e of idx) {
    let score = 0;
    if (want.has(e.name)) score += 50;
    for (const t of qt) {
      if (e.name === t) score += 40;
      else if (e.name.startsWith(t) && t.length >= 3) score += 18;
      else if (t.length >= 4 && edit1(t, e.name)) score += 22;
      if (e.keys.has(t)) score += 8;
    }
    for (const s of want) if (e.name === s) score += 25;
    if (score > 0) scored.push({ name: e.name, cat: e.cat,
      desc: e.desc, score, permission: e.permission,
      example: e.example,
      usable: e.permission === 'public' || !!who.isOwner ||
        (e.permission !== 'owner' && e.permission !== 'true-owner' &&
         !!who.isAdmin) });
  }
  const hits = scored.sort((a, b) => b.score - a.score || a.name.length - b.name.length)
    .slice(0, limit);
  CACHE.set(whoKey, hits);
  if (CACHE.size > CACHE_MAX) CACHE.delete(CACHE.keys().next().value);
  return hits;
}
export const finderModeOf = (db, chat) =>
  ['off','admins','everyone'].includes(db?.groups?.[chat]?.finder)
    ? db.groups[chat].finder : 'admins';

// ---- Double-entry issuance ledger ---------------------------------------
// Every mint/burn/transfer writes debit+credit legs. Printing money
// is allowed for president/clan-boss/owner — recorded as issuance
// against a treasury liability, raising supply + inflation pressure.
// Wallet bound: no money field ever exceeds 1e15 (next79 city
// funds); junk 1e18 treasury/supply rendered quadrillion reserves
// and 1e20% inflation (next80).
const moneyOf = v => (typeof v === 'number' && Number.isFinite(v) && v > 0)
  ? Math.min(1e15, Math.floor(v)) : 0;
const plainRow = v => !!v && typeof v === 'object' && !Array.isArray(v);
const legOf = l => plainRow(l) ? {
  account: typeof l.account === 'string' ? l.account.slice(0, 80) : '',
  amount: moneyOf(l.amount) } : { account: '', amount: 0 };
export function ensureLedger(db) {
  if (!Array.isArray(db.ledger)) db.ledger = [];
  // Exact generated row shape: a null row internal'd
  // .moneyledger, object kind rendered [object Object] beside a
  // 200-char id, 5000-char detail walled the reply (next80).
  db.ledger = db.ledger.filter(plainRow).slice(-500).map(e => ({
    id: Number.isFinite(e.id) && e.id > 0
      ? Math.min(1e12, Math.floor(e.id)) : 0,
    at: Number.isFinite(e.at) && e.at > 0
      && e.at <= Date.now() + 864e5 ? Math.floor(e.at) : 0,
    kind: typeof e.kind === 'string' && e.kind.trim()
      ? e.kind.slice(0, 24) : 'movement',
    amount: moneyOf(e.amount),
    detail: typeof e.detail === 'string' ? e.detail.slice(0, 120) : '',
    debit: legOf(e.debit), credit: legOf(e.credit),
    ...(Array.isArray(e.legs) && e.legs.length ? { legs: e.legs
      .filter(plainRow).slice(0, 20).map(l => ({
        account: typeof l.account === 'string'
          ? l.account.slice(0, 80) : '',
        delta: Number.isFinite(l.delta)
          ? Math.max(-1e15, Math.min(1e15, Math.round(l.delta))) : 0 }))
      .filter(l => l.delta !== 0) } : {}),
    ...(e.unbalanced === true ? { unbalanced: true } : {}),
    ...(Number.isFinite(e.tax) ? { tax: moneyOf(e.tax) } : {}),
    ...(Number.isFinite(e.net) ? { net: moneyOf(e.net) } : {}),
  }));
  if (!db.supply || typeof db.supply !== 'object'
      || Array.isArray(db.supply)) db.supply = {};
  // Corrupt persisted supply (junk string, NaN, negative) rendered
  // NaN% inflation / ₦-5 burned. Money fields are counts: finite
  // non-negative integers or 0, never rendered raw.
  for (const k of ['issued', 'burned', 'godIssued', 'liability', 'genesis'])
    db.supply[k] = moneyOf(db.supply[k]);
  db.supply.seq = Number.isFinite(db.supply.seq) && db.supply.seq > 0
    ? Math.min(1e12, Math.floor(db.supply.seq)) : 0;
  return db.supply;
}
export const LEDGER_CAP = 500;
export function recordLedger(db, { kind, from = '', to = '', amount = 0,
    detail = '', legs = null }) {
  const s = ensureLedger(db);
  const amt = Math.round(Math.abs(Number(amount) || 0));
  // Multi-leg entries (fee/tax/tithe splits): legs are signed deltas
  // that MUST sum to zero. A caller bug never silently mints — the
  // imbalance is parked on treasury:unbalanced and flagged for audit.
  let normLegs = null, unbalanced = false;
  if (Array.isArray(legs) && legs.length) {
    normLegs = legs.filter(l => l && Math.round(Number(l.delta) || 0) !== 0)
      .map(l => ({ account: String(l.account || '').slice(0, 80),
        delta: Math.round(Number(l.delta) || 0) }));
    const sum = normLegs.reduce((a, l) => a + l.delta, 0);
    if (sum !== 0) { unbalanced = true;
      normLegs.push({ account: 'treasury:unbalanced', delta: -sum }); }
  }
  const entry = { id: ++s.seq, at: Date.now(), kind, amount: amt,
    detail: String(detail).slice(0, 120),
    debit: { account: kind === 'mint' ? 'treasury:issuance' : from, amount: amt },
    credit: { account: kind === 'burn' ? 'treasury:burn' : to, amount: amt },
    ...(normLegs ? { legs: normLegs } : {}),
    ...(unbalanced ? { unbalanced: true } : {}) };
  db.ledger.push(entry);
  if (db.ledger.length > LEDGER_CAP) db.ledger = db.ledger.slice(-LEDGER_CAP);
  if (kind === 'mint') { s.issued += amt; s.liability += amt; }
  if (kind === 'burn') { s.burned += amt; s.liability = Math.max(0, s.liability - amt); }
  return entry;
}
// Invariant audit: every retained entry balances (debit=credit and
// legs sum zero), per-kind totals, supply reconciliation. Corrupt
// persisted rows are named, never rendered as truth.
export function ledgerAudit(db) {
  ensureLedger(db);
  const rows = (Array.isArray(db.ledger) ? db.ledger : [])
    .filter(e => e && typeof e === 'object');
  const unbalanced = [], byKind = {};
  for (const e of rows) {
    const d = Number(e.debit?.amount), c = Number(e.credit?.amount);
    const legSum = Array.isArray(e.legs)
      ? e.legs.reduce((a, l) => a + (Number(l?.delta) || 0), 0) : 0;
    if (!Number.isFinite(d) || !Number.isFinite(c) || d !== c ||
        legSum !== 0 || e.unbalanced)
      unbalanced.push({ id: e.id || 0, kind: String(e.kind || '?').slice(0, 24) });
    const k = String(e.kind || 'movement').slice(0, 24);
    byKind[k] = (byKind[k] || 0) + moneyOf(e.amount);
  }
  const s = supplyOf(db);
  return { entries: rows.length, cap: LEDGER_CAP, byKind, unbalanced,
    balanced: unbalanced.length === 0,
    issued: s.issued, burned: s.burned, liability: s.liability,
    circulating: s.circulating,
    supplyReconciles: s.liability ===
      Math.max(0, (s.genesis || 0) + s.issued - s.burned) };
}
// ---- Treasury solvency (item 24) -----------------------------------
// Rewards/wages/loans pay FROM a reserve or honestly reduced — never
// phantom. Genesis reserve is recorded issuance liability (like the
// Evidence Locker seed), refilled by sinks/fees/taxes. Solvency is
// physics, not a player lock: the door stays open, the amount is
// what the treasury actually holds.
export const GENESIS_RESERVE = 500_000_000;
export function ensureTreasury(db) {
  ensureLedger(db);
  if (typeof db.systemTreasury === 'number'
      && Number.isFinite(db.systemTreasury) && db.systemTreasury > 1e15)
    db.systemTreasury = 1e15;
  else if (typeof db.systemTreasury === 'number'
      && Number.isFinite(db.systemTreasury) && db.systemTreasury >= 0)
    db.systemTreasury = Math.floor(db.systemTreasury);
  if (typeof db.systemTreasury !== 'number' ||
      !Number.isFinite(db.systemTreasury) || db.systemTreasury < 0) {
    db.systemTreasury = GENESIS_RESERVE;
    db.supply.genesis += GENESIS_RESERVE;
    db.supply.liability += GENESIS_RESERVE;
    recordLedger(db, { kind: 'genesis', from: 'treasury:genesis',
      to: 'treasury:system', amount: GENESIS_RESERVE,
      detail: 'genesis reserve (recorded liability, not circulating)' });
  }
  if (!db.cityFunds || typeof db.cityFunds !== 'object' ||
      Array.isArray(db.cityFunds)) db.cityFunds = {};
  for (const k of Object.keys(db.cityFunds))
    db.cityFunds[k] = moneyOf(db.cityFunds[k]);
  return db.systemTreasury;
}
export function treasuryPay(db, amount, { from = 'system', kind = 'reward',
    to = '', detail = '' } = {}) {
  ensureTreasury(db);
  const want = moneyOf(amount);
  let paid = want;
  if (from === 'system') {
    paid = Math.min(want, db.systemTreasury);
    db.systemTreasury -= paid;
  } else if (from.startsWith('city:')) {
    const node = from.slice(5);
    paid = Math.min(want, moneyOf(db.cityFunds[node]));
    db.cityFunds[node] = moneyOf(db.cityFunds[node]) - paid;
  }
  if (paid > 0 || want > 0)
    recordLedger(db, { kind, from: `treasury:${from}`, to,
      amount: paid, detail: `${detail}${paid < want
        ? ` reduced ${want}->${paid} (treasury solvency)` : ''}`.trim() });
  return { paid, want, reduced: paid < want };
}
export function treasuryIn(db, amount, { to = 'system', kind = 'sink',
    from = '', detail = '' } = {}) {
  ensureTreasury(db);
  const amt = moneyOf(amount);
  if (!amt) return 0;
  if (to === 'system') db.systemTreasury += amt;
  else if (to.startsWith('city:')) {
    const node = to.slice(5);
    db.cityFunds[node] = moneyOf(db.cityFunds[node]) + amt;
  }
  recordLedger(db, { kind, from, to: `treasury:${to}`, amount: amt, detail });
  return amt;
}
export function treasuryView(db) {
  ensureTreasury(db);
  const clans = Object.values(db.gangs || {})
    .map(g => ({ name: String(g?.name || 'clan').slice(0, 40),
      treasury: moneyOf(g?.treasury),
      personalVaults: Object.values(g?.personalVaults || {})
        .reduce((a, n) => a + moneyOf(n), 0) }))
    .sort((a, b) => b.treasury - a.treasury).slice(0, 5);
  const factions = Object.entries(db.world?.factions || {})
    .map(([id, f]) => ({ id, treasury: moneyOf(f?.treasury) }));
  const cities = Object.entries(db.cityFunds || {})
    .map(([id, n]) => ({ id, fund: moneyOf(n) }))
    .sort((a, b) => b.fund - a.fund);
  const s = supplyOf(db);
  return { system: db.systemTreasury, liability: s.liability,
    issued: s.issued, burned: s.burned, locker: moneyOf(db.seasonLocker),
    clans, factions, cities };
}
// ---- Anti-alt / sanction graph (item 22) ---------------------------
// Circular transfers and sanction funnels are allowed (freedom) but
// priced: fee to the system treasury + heat, both shown. False-
// positive guard: no history, tiny amounts, or established accounts
// moving differing amounts score down; appeal re-checks the guard.
export function transferRisk(db, from, to, amount, opts = {}) {
  const amt = moneyOf(amount), now = opts.now || Date.now();
  const reasons = []; let score = 0;
  if (!amt || from === to) return { score: 0, reasons, feePct: 0, heat: 0 };
  const rows = (Array.isArray(db.ledger) ? db.ledger : [])
    .filter(e => e?.kind === 'transfer' && now - (e.at || 0) < 864e5)
    .slice(-200);
  const near = (a, b) => Math.abs(a - b) <= Math.max(1000, b * 0.2);
  const back = rows.find(e => e.debit?.account === to &&
    e.credit?.account === from && near(e.amount, amt));
  if (back) { score += 40; reasons.push('circular transfer (money came back)'); }
  const hop1 = rows.filter(e => e.debit?.account === to);
  for (const h of hop1) {
    const mid = h.credit?.account;
    if (!mid || mid === from || mid === to) continue;
    if (rows.some(e => e.debit?.account === mid &&
        e.credit?.account === from && near(e.amount, amt))) {
      score += 35; reasons.push('3-cycle circular route'); break;
    }
  }
  if (opts.sanctioned) { score += 30;
    reasons.push('sanction funnel (deposit sanction active)'); }
  if (opts.receiverSanctioned) { score += 15;
    reasons.push('receiver under deposit sanction'); }
  const rapid = rows.filter(e => e.debit?.account === from &&
    now - (e.at || 0) < 3600e3).length;
  if (rapid >= 5) { score += 10; reasons.push('rapid transfer burst'); }
  // False-positive guard: established pair, differing amounts, no
  // sanction — ordinary commerce, not a funnel.
  if (opts.established && !opts.sanctioned && back &&
      !near(back.amount, amt)) score = Math.max(0, score - 25);
  if (amt < 10000) score = Math.min(score, 10);
  const feePct = score >= 40 ? 0.05 : score >= 25 ? 0.03
    : score >= 15 ? 0.01 : 0;
  return { score, reasons, feePct,
    heat: score >= 40 ? 8 : score >= 25 ? 5 : score >= 15 ? 2 : 0 };
}
export function recordSanctionFlag(db, flag) {
  db.sanctionFlags ??= [];
  const entry = { id: (db.sanctionSeq = (db.sanctionSeq || 0) + 1),
    at: Date.now(), status: 'open', ...flag };
  db.sanctionFlags.push(entry);
  if (db.sanctionFlags.length > 100)
    db.sanctionFlags = db.sanctionFlags.slice(-100);
  return entry;
}
// ---- Economic seasons (item 30) ------------------------------------
// Six bounded phases rotating weekly (deterministic, zero-token).
// Modifiers scale prices/wages/market spreads ±25% max — a season
// never mints: wages/rewards still debit the treasury (item 24).
export const ECON_SEASONS = [
  { id: 'inflation', name: 'Inflation Wave', price: 1.15, work: 1.1,
    marketSell: 1.05, marketBuy: 1.1, rent: 1.1,
    note: 'prices +15%, wages +10% — cash melts, assets hold' },
  { id: 'scarcity', name: 'Scarcity Season', price: 1.2, work: 0.95,
    marketSell: 1.15, marketBuy: 1.2, rent: 1,
    note: 'goods scarce: market sells +15%, shop +20%' },
  { id: 'festival', name: 'Festival Season', price: 0.9, work: 1.15,
    marketSell: 1.05, marketBuy: 0.95, rent: 1.05,
    note: 'celebration demand: wages +15%, shop −10%' },
  { id: 'fuel', name: 'Fuel Shock', price: 1.12, work: 0.9,
    marketSell: 1, marketBuy: 1.08, rent: 0.95,
    note: 'transport dear: prices +12%, wages −10%' },
  { id: 'harvest', name: 'Harvest Season', price: 0.85, work: 1.05,
    marketSell: 0.9, marketBuy: 0.9, rent: 1.1,
    note: 'plenty: shop −15%, rent +10%, market soft' },
  { id: 'boom', name: 'Boom Season', price: 1.08, work: 1.25,
    marketSell: 1.1, marketBuy: 1.05, rent: 1.15,
    note: 'everything moves: wages +25%, rent +15%' },
];
export function econSeasonOf(db, now = Date.now()) {
  if (db?.settings?.econseason === false)
    return { id: 'off', name: 'Stable Season', price: 1, work: 1,
      marketSell: 1, marketBuy: 1, rent: 1, note: 'season modifiers off',
      index: -1, endsAt: 0 };
  const week = Math.floor(now / (7 * 864e5));
  const s = ECON_SEASONS[((week % 6) + 6) % 6];
  return { ...s, index: week, endsAt: (week + 1) * 7 * 864e5 };
}
// Wash-trade guard (item 23): round-tripping the same good inside
// 10 minutes pays an escalating guard fee on top of slippage+spread.
export function washFeePct(u, good, side, now = Date.now()) {
  // Junk records internal'd every quote and future-stamped
  // trades wash-fee'd forever (next67): only real trades
  // inside the window count.
  const rows = (Array.isArray(u?.marketTrades) ? u.marketTrades : [])
    .filter(t => !!t && typeof t === 'object' && t.good === good
      && t.side !== side && Number.isFinite(t.at)
      && now - t.at >= 0 && now - t.at < 600e3);
  return rows.length >= 2 ? 0.1 : rows.length === 1 ? 0.05 : 0;
}
export function recordMarketTrade(u, good, side, qty, now = Date.now()) {
  if (!Array.isArray(u.marketTrades)) u.marketTrades = [];
  u.marketTrades.push({ good, side, qty, at: now });
  if (u.marketTrades.length > 20) u.marketTrades = u.marketTrades.slice(-20);
}
export function supplyOf(db) {
  const s = ensureLedger(db);
  const circulating = Object.values(db.users || {})
    .reduce((a, u) => a + moneyOf(u?.wallet) + moneyOf(u?.bank), 0);
  // Pre-ledger money (starter wallets, rewards before the ledger
  // existed) is real circulating money with no issuance record —
  // naming it is what makes the books reconcile instead of
  // "genesis ₦0 but circulating ₦121,027" (live tap defect).
  // Identity: genesis + printed + legacy − burned − treasury-held
  // = circulating.
  const treasuryHeld = moneyOf(db.systemTreasury);
  const legacy = Math.max(0,
    circulating + s.burned + treasuryHeld - (s.genesis || 0) - s.issued);
  const base = Math.max(1, circulating - s.issued);
  return { ...s, circulating, legacy, treasuryHeld,
    reconciles: (s.genesis || 0) + s.issued + legacy - s.burned -
      treasuryHeld === circulating,
    inflationPct: Math.min(1e6, Math.round(s.issued / base * 1000) / 10),
    pricePressure: Math.min(3, 1 + s.issued / base) };
}
export const MINT_CAPS = { boss: 50_000_000, coboss: 10_000_000, president: 50_000_000 };
export function mintRole(db, from, isOwner) {
  if (isOwner) return 'owner';
  for (const g of Object.values(db.gangs || {})) {
    if (g.leader === from) return 'boss';
    if (g.ranks?.[from] === 'coboss') return 'coboss';
  }
  if (db.president === from) return 'president';
  return null;
}
export const MINT_DAILY_ALLOWANCE = { boss: 100_000_000,
  coboss: 20_000_000, president: 100_000_000 };
export function mintMoney(db, user, { from, amount, role, detail = '' }) {
  const amt = moneyOf(amount);
  // Inflation-runaway counter (item 22/24): printing past the daily
  // allowance still works (freedom) but 15% is burned as issuance
  // tax and heat rises — runaway printing prices itself out.
  const day = Math.floor((Date.now() + 3600e3) / 864e5);
  if (user.mintDay !== day) { user.mintDay = day; user.mintedToday = 0; }
  const allowance = MINT_DAILY_ALLOWANCE[role] ?? Infinity;
  const over = Math.max(0, (user.mintedToday || 0) + amt - allowance);
  const tax = role === 'owner' ? 0 : Math.round(Math.min(amt, over) * 0.15);
  user.mintedToday = (user.mintedToday || 0) + amt;
  user.wallet = moneyOf(user.wallet) + amt - tax;
  if (role === 'owner') ensureLedger(db).godIssued += amt;
  const entry = recordLedger(db, { kind: 'mint', from, to: from, amount: amt,
    detail: `${role}-issuance ${detail}`.trim(),
    legs: tax ? [{ account: 'treasury:issuance', delta: -amt },
      { account: from, delta: amt - tax },
      { account: 'treasury:burn', delta: tax }] : null });
  if (tax) recordLedger(db, { kind: 'burn', from, to: 'treasury:burn',
    amount: tax, detail: 'issuance tax over daily allowance' });
  entry.tax = tax; entry.net = amt - tax;
  recordEvent(db, { type: 'mint.issuance', from, amount: amt - tax, detail: role });
  return entry;
}

// ---- Commands -------------------------------------------------------------
const C = [];
const cmd = (name, category, desc, run, opts = {}) => C.push({ name, category, desc, run,
  usage: opts.usage || `.${name}`, aliases: opts.aliases || [],
  ownerOnly: !!opts.ownerOnly, groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly });
const profileButtons = () => Object.entries(PROFILES)
  .map(([k, p]) => ({ label: `${p.icon} ${p.label}`, id: `.focus ${k}` }));

cmd('focus', 'group', 'Group emphasis: galaxy|military|yoruba|business|gaming|quiet (admin; .focus me <profile> personal)', ctx => {
  const db = ctx.peace.db, args = ctx.args.map(a => a.toLowerCase());
  const cur = emphasisOf(db, ctx.chat, ctx.from);
  if (!args.length) {
    const p = PROFILES[cur];
    return R(`${p.icon} *Group focus: ${p.label}*\n${p.home}\n` +
      `Same bot, same wallet, same Galaxy — focus only reorders the doors, home card, pulse and buttons. Nothing is locked.\n` +
      `Admin: .focus galaxy|military|yoruba|business|gaming|quiet\nPersonal: .focus me <profile> · .focus me off`,
      { buttons: profileButtons(), exactButtons: true });
  }
  if (args.length > (args[0] === 'me' ? 2 : 1))
    return R(`🎛️ Extra “${args.slice(args[0] === 'me' ? 2 : 1).join(' ').slice(0, 40)}” — nothing changed. Usage: .focus [profile] · .focus me <profile|off>`,
      { buttons: profileButtons() });
  if (args[0] === 'me') {
    if (args[1] === 'off') { delete ctx.u.emphasis; if (db.personalFocus) delete db.personalFocus[ctx.from];
      return R('🎛️ Personal focus cleared — you follow the group focus again.', { buttons: [{ label: '🎛️ Focus', id: '.focus' }] }); }
    if (!isProfile(args[1])) return R('🎛️ Personal focus: .focus me galaxy|military|yoruba|business|gaming|quiet',
      { buttons: profileButtons() });
    ctx.u.emphasis = args[1]; (db.personalFocus ??= {})[ctx.from] = args[1];
    return R(`${PROFILES[args[1]].icon} Your personal focus: *${PROFILES[args[1]].label}* — your menu/home lead with it in every group. Commands unchanged.`,
      { buttons: [{ label: '🥷 Menu', id: '.menu' }, { label: '🎛️ Focus', id: '.focus' }] });
  }
  if (!isProfile(args[0])) return R(`🎛️ Unknown focus “${args[0].slice(0, 40)}” — nothing changed. Focus profiles: galaxy · military · yoruba · business · gaming · quiet\nExample: .focus yoruba`,
    { buttons: profileButtons() });
  if (ctx.isGroup && !ctx.isAdmin && !ctx.isOwner)
    return R('🎛️ Group focus is admin-only. Your own: .focus me ' + args[0],
      { buttons: [{ label: `${PROFILES[args[0]].icon} My ${PROFILES[args[0]].label}`, id: `.focus me ${args[0]}` }] });
  (db.groups[ctx.chat] ??= {}).emphasis = args[0];
  const p = PROFILES[args[0]];
  return R(`${p.icon} *Group focus set: ${p.label.toUpperCase()}*\n${p.home}\nMenu/home/pulse/buttons now lead this way. Every command still works.`,
    { buttons: p.doors.map(([label, id]) => ({ label, id })) });
}, { usage: '.focus [galaxy|military|yoruba|business|gaming|quiet] · .focus me <profile>', aliases: ['emphasis', 'groupfocus'] });

const findCooldown = new Map();
cmd('find', 'tools', 'Find a command in plain words — local, zero AI tokens (.find mode off|admins|everyone)', ctx => {
  const db = ctx.peace.db;
  const mode = finderModeOf(db, ctx.chat);
  if ((ctx.args[0] || '').toLowerCase() === 'mode') {
    const want = (ctx.args[1] || '').toLowerCase();
    if (ctx.args.length > 2)
      return R(`🔎 Extra “${ctx.args.slice(2).join(' ').slice(0, 40)}” — nothing changed. Usage: .find mode off|admins|everyone`);
    if (!['off','admins','everyone'].includes(want))
      return R(`${ctx.args[1] === undefined ? '' : `🔎 Unknown finder mode “${String(ctx.args[1]).slice(0, 40)}” — nothing changed. `}Finder mode: *${mode}* (default admins — zero AI tokens, local index only)\nAdmin: .find mode off|admins|everyone`,
        { buttons: [{ label: '🔇 Finder off', id: '.find mode off' },
          { label: '🛡️ Admins only', id: '.find mode admins' },
          { label: '🌍 Everyone', id: '.find mode everyone' }] });
    if (ctx.isGroup && !ctx.isAdmin && !ctx.isOwner) return R('🔎 Finder mode is admin-only.');
    (db.groups[ctx.chat] ??= {}).finder = want;
    if (want === 'off') unloadFinder();
    return R(`🔎 Finder mode: *${want}*. Local synonym/fuzzy index — no AI tokens, no ambient chat scanning.`,
      { buttons: [{ label: '🔎 Find wallet', id: '.find show my money' }] });
  }
  if (mode === 'off') return R('🔎 Finder is off in this group. Admin: .find mode admins|everyone',
    { buttons: [{ label: '🥷 Menu', id: '.menu' }] });
  if (mode === 'admins' && ctx.isGroup && !ctx.isAdmin && !ctx.isOwner)
    return R('🔎 Finder is admins-only in this group (zero-token local index). Admin can open it: .find mode everyone',
      { buttons: [{ label: '🥷 Menu', id: '.menu' }] });
  const now = Date.now(), last = findCooldown.get(ctx.from) || 0;
  if (now - last < 3000) return doorReply(`🔎 *Finder catching its breath* — ` +
    `${waitText(3000 - (now - last))} left on the 3s anti-spam clock, so the local ` +
    `index is never hammered. The menu answers meanwhile:`,
    [{ label: '🥷 Menu', id: '.menu', why: 'Every door, listed' },
     { label: '💰 Wallet', id: '.wallet', why: 'Your money now' }],
    '🔎 Finder doors');
  findCooldown.set(ctx.from, now);
  if (findCooldown.size > 500) findCooldown.clear();
  if (!ctx.arg) return R('🔎 *Find a command in plain words* — local index, zero AI tokens.\nExamples: .find show my money · .find remove spammer · .find thunder god',
    { buttons: [{ label: '💰 Show my money', id: '.find show my money' },
      { label: '🛡️ Remove spammer', id: '.find remove spammer' }] });
  const hits = findCommands(ctx.arg, 5,
    { isAdmin: ctx.isAdmin, isOwner: ctx.isOwner });
  if (!hits.length) return R(`🔎 No command matched “${ctx.arg.slice(0, 60)}”. Try fewer words: .find money · .find game`,
    { buttons: [{ label: '📋 All commands', id: '.menu all' }] });
  const note = h => h.usable ? ''
    : h.permission === 'admin' || h.permission === 'owner-or-admin'
      ? ' 🛡️ admin-only — ask a group admin to run it'
      : ' 🥷 owner-only';
  return R(['🔎 *Closest commands* (local, zero tokens)',
    ...hits.map(h => `• *.${h.name}* — ${h.desc || h.cat}${note(h)}\n` +
      `  Example: ${h.example}`)].join('\n'),
    { buttons: hits.slice(0, 3).map(h => {
        const run = safeRunDoor(h);
        return run ? { label: `▶ Run ${h.name}`, id: run }
          : { label: `❓ How ${h.name} works`, id: `.help ${h.name}` };
      }), exactButtons: true });
}, { usage: '.find <plain words> · .find mode off|admins|everyone', aliases: ['finder'] });

cmd('mint', 'economy', 'Print money as president/clan boss/owner — recorded issuance, supply + inflation (.mint <amount> · .mint supply)', ctx => {
  const db = ctx.peace.db;
  if (ctx.args.length > 1)
    return R(`🏦 Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing printed or shown. Usage: .mint <amount> · .mint supply`,
      { buttons: [{ label: '🏦 Supply', id: '.mint supply' }] });
  if ((ctx.args[0] || '').toLowerCase() === 'supply' || !ctx.args.length) {
    const s = supplyOf(db);
    return R(`🏦 *Money supply — what the numbers mean*\n` +
      `🌱 Genesis reserve ${fmt(s.genesis || 0)} — the starting money the world began with.\n` +
      (s.legacy ? `🕰️ Pre-ledger money ${fmt(s.legacy)} — starter wallets/rewards from before the ledger existed; counted so the books balance.\n` : '') +
      `🖨️ Printed since: ${fmt(s.issued)} by presidents/bosses · ${fmt(s.godIssued)} god-issued by the owner · 🔥 burned ${fmt(s.burned)} destroyed forever.\n` +
      `💸 Circulating ${fmt(s.circulating)} — money in people's wallets+bank right now ` +
      `(genesis + pre-ledger + printed − burned − treasury-held ${fmt(s.treasuryHeld)}; books ${s.reconciles ? 'balance ✓' : 'DO NOT balance — audit: .moneyledger'}).\n` +
      `🏦 Treasury liability ${fmt(s.liability)} — what the treasury owes back against everything issued; it must equal genesis + printed − burned.\n` +
      `📈 Inflation ${s.inflationPct}% — printing past genesis pushes prices up (×${s.pricePressure.toFixed(2)}) and each naira buys less.\n` +
      `President/clan Boss may print: .mint <amount> (cap ${fmt(MINT_CAPS.boss)}/print). Every print is ledger-recorded.`,
      { buttons: [{ label: '💰 Wallet', id: '.wallet' }, { label: '📒 Ledger', id: '.moneyledger' }] });
  }
  const role = mintRole(db, ctx.from, ctx.isOwner);
  if (!role) return R('🏦 Printing money is for the president, clan Boss/Co-Boss or owner. Earn instead: .work · .daily · .heist',
    { buttons: [{ label: '💼 Work', id: '.work' }, { label: '🏦 Supply', id: '.mint supply' }] });
  // Canonical amount only: 1e6 / 100.9 / ₦,100 used to print a
  // different number than typed.
  if (!/^[1-9]\d{0,14}$/.test(ctx.args[0] || ''))
    return R(`🏦 “${String(ctx.args[0]).slice(0, 40)}” is not an amount — nothing printed. Usage: .mint <amount> — e.g. .mint 5000000 · .mint supply`);
  const amt = parseInt(ctx.args[0]);
  const cap = role === 'owner' ? Infinity : (db.settings?.mintCap || MINT_CAPS[role] || MINT_CAPS.boss);
  if (amt > cap) return R(`🏦 Print limit for ${role}: ${fmt(cap)} per issuance. Nothing printed. Split it — every print heats trust and prices.`,
    { buttons: [{ label: '🏦 Supply', id: '.mint supply' }] });
  const printed = mintMoney(db, ctx.u, { from: ctx.from, amount: amt, role });
  const s = supplyOf(db);
  // Consequences: trust/heat for non-owner issuance, price pressure global.
  if (role !== 'owner') ctx.u.heat = Math.min(100, (ctx.u.heat || 0) + Math.min(15, Math.ceil(amt / 5_000_000)));
  return R(`🖨️ *${role === 'owner' ? 'GOD-ISSUANCE (owner)' : 'ISSUANCE PRINTED'}* ${fmt(amt)} → your wallet ${fmt(ctx.u.wallet)}\n` +
    `Recorded double-entry: treasury liability +${fmt(amt)} · supply issued ${fmt(s.issued)} · inflation ${s.inflationPct}% · prices ×${s.pricePressure.toFixed(2)}` +
    (printed.tax ? `\n🔥 Issuance tax ${fmt(printed.tax)} burned — you printed past today's ${fmt(MINT_DAILY_ALLOWANCE[role] || 0)} allowance. Net credited ${fmt(printed.net)}.` : '') +
    (role !== 'owner' ? `\n👁️ The market noticed: heat ${ctx.u.heat || 0}/100. Printing is power — and evidence.` : ''),
    { buttons: [{ label: '🏦 Supply', id: '.mint supply' }, { label: '📒 Ledger', id: '.moneyledger' },
      { label: '💰 Wallet', id: '.wallet' }] });
}, { usage: '.mint <amount>|supply', aliases: ['printmoney', 'issuance'] });

export const GROUPFOCUS_COMMANDS = C;
