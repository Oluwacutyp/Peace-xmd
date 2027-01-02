// Connections core (owner whole-system audit 2027-01-01): the ONE
// place shared truths are computed, so no surface invents its own.
// Before: net worth differed wallet vs leaderboard vs profile vs
// titles (clan vault/cars/units counted in some, invisible in
// others); crime heat (u.heat) and Galaxy bounty/chaos were two
// heats; clash/shoot/joint skipped forces/insurance/bunker/tithe
// that rob had; hire/train/armoury/gold refused bank money that
// buy accepted; sellall kept ammo for sold weapons; work/mine
// ignored geography/career/fatigue. Every system below declares
// what it connects to — census test fails if a system is orphaned.
import { consumeBunkerBlast } from './syndicate.js';
import { locationOf } from './geography.js';
import { galaxyAssetValue } from './coherence.js';

export const SYSTEMS = {
  economy: ['shop','land','cars','careers','galaxy','syndicate','forces','geography','games','season','nuke','ledger'],
  forces: ['economy','geography','syndicate','season','galaxy','court','hospital','watchlist'],
  geography: ['forces','economy','syndicate','careers','season','travel','turf','hospital','court'],
  syndicate: ['economy','forces','geography','nuke','bunker','season','titles','pulse'],
  galaxy: ['economy','forces','careers','syndicate','season','titles','worldstate','pulse'],
  careers: ['economy','geography','galaxy','titles','ledger'],
  shop: ['economy','forces','syndicate','nuke','geography','ledger'],
  land: ['economy','geography','syndicate','ledger'],
  cars: ['economy','geography','titles','ledger'],
  games: ['economy','galaxy','titles','ledger','pulse'],
  season: ['economy','forces','geography','syndicate','galaxy','ledger'],
  nuke: ['economy','syndicate','bunker','forces','hospital','pulse'],
  admin: ['realms','federation','economy','ai','media','settings'],
  ai: ['admin','economy','support','commands','settings'],
  media: ['admin','economy','settings','realms'],
  realms: ['economy','galaxy','syndicate','admin','pulse','settings'],
  pulse: ['worldstate','nuke','games','syndicate','realms','geography'],
  ledger: ['economy','shop','careers','season','games','forces'],
  titles: ['economy','galaxy','syndicate','cars','games'],
  court: ['forces','geography','economy','syndicate'],
  hospital: ['forces','geography','economy','nuke'],
  bunker: ['syndicate','nuke','forces','economy'],
  worldstate: ['galaxy','pulse','economy','syndicate'],
  settings: ['admin','ai','media','realms','economy'],
  support: ['ai','admin','ledger'],
  federation: ['admin','realms','syndicate'],
  watchlist: ['forces','geography','economy','syndicate'],
  travel: ['geography','forces','economy','syndicate'],
  turf: ['geography','syndicate','economy'],
};

let valuers = null;
export const registerValuers = v => { valuers = v; };

// Corrupt-record law (servercap19): money is a finite number or it
// is 0 — string/bool/array amounts never coerce, NaN/Infinity never
// poison a balance, every total caps at the wallet-card 1e15, and
// corrupt huge collections are scan-capped instead of walked whole
// on every net-worth/leaderboard call.
const CAP = 1e15, SCAN = 1000;
const num = n => (typeof n === 'number' && Number.isFinite(n) ? n : 0);
const fin = n => Math.max(-CAP, Math.min(CAP, num(n)));
const pos = n => Math.max(0, fin(n));
const addCap = (a, b) => fin(a + b);
export const clanVaultOf = (db, id) => {
  const gangs = db?.gangs && typeof db.gangs === 'object'
    ? Object.values(db.gangs).slice(0, SCAN) : [];
  // members must be an array: a corrupt string must not
  // substring-match a stranger into someone else's vault.
  const g = gangs.find(x => Array.isArray(x?.members) &&
    x.members.includes(id));
  const vaults = g?.personalVaults;
  return { gang: g || null,
    amount: vaults && typeof vaults === 'object' &&
      Object.hasOwn(vaults, id) ? pos(vaults[id]) : 0 };
};

// ONE net worth oracle (item 25): pocket + bank + safe + clan
// personal vault + depreciated assets + business + Galaxy at live
// market price − debts − tax arrears. Wallet/leaderboard/Forbes/
// profile/titles/.networth all read this — worth is the same
// everywhere, and nothing is double-counted: clan treasury and its
// derived diamonds belong to the clan, not the member; pension sits
// in safe (counted once); pending paycheck is a receivable until
// collected (then it is wallet, pending cleared).
export const DEPRECIATION = { cars: 0.6, items: 0.6, units: 0.5,
  stock: 0.8 }; // cars/items = actual resale doors (.sellcar/.sellall)
const LAND_CITY_MULT = { yaba: 1, ikeja: 1.05, vi: 1.3, banana: 1.25 };
export function businessValue(u, now = Date.now()) {
  const list = Array.isArray(u?.biz) ? u.biz.slice(0, 100) : [];
  const at = num(now) || Date.now();
  return list.reduce((a, b) => {
    if (!b || typeof b !== 'object') return a;
    const since = num(b.equipAt) || num(b.openedAt) || at;
    const ageDays = Math.max(0, (at - since) / 864e5);
    const equip = pos(b.equip) * Math.max(0.3, 1 - ageDays / 720);
    return addCap(a, addCap(pos(b.till),
      addCap(fin(pos(b.stock) * pos(b.stockCost)) *
        DEPRECIATION.stock, equip)));
  }, 0);
}
export function debtsOf(u) {
  const list = Array.isArray(u?.debts) ? u.debts.slice(0, 100) : [];
  return addCap(list.reduce((a, d) => addCap(a, pos(d?.owed)), 0),
    pos(u?.taxArrears));
}
export function netWorthOf(db, id, u, v = valuers) {
  // Legacy/partial records (missing fields, string/NaN amounts, even a
  // null user) must value as 0 for the broken field — never NaN worth
  // poisoning the whole leaderboard, never a crash.
  u = u && typeof u === 'object' ? u : {};
  const findItem = v?.findItem, findCar = v?.findCar, units = v?.units || {};
  const qty = q => (typeof q === 'number' && Number.isFinite(q) && q > 0)
    ? Math.min(1e9, Math.floor(q)) : 0;
  const sum = (bag, price) => Object.entries(
      bag && typeof bag === 'object' && !Array.isArray(bag) ? bag : {})
    .slice(0, SCAN)
    .reduce((a, [k, q]) => addCap(a, fin(pos(price(k)) * qty(q))), 0);
  const land = sum(u.land, k => pos(findItem?.(k)?.price) *
    (Object.hasOwn(LAND_CITY_MULT, k) ? LAND_CITY_MULT[k] : 1));
  const items = fin(sum(u.items, k => findItem?.(k)?.price) *
    DEPRECIATION.items);
  const cars = fin(sum(u.cars, k => findCar?.(k)?.price) *
    DEPRECIATION.cars);
  const unitVal = fin(sum(u.units, k =>
    units && typeof units === 'object' && Object.hasOwn(units, k)
      ? units[k]?.price : 0) * DEPRECIATION.units);
  const { gang, amount: clanVault } = clanVaultOf(db, id);
  // Galaxy at live market price when the world exists, base otherwise.
  const prices = db?.world?.prices;
  const galaxy = prices && typeof prices === 'object'
    ? (() => { const j = u.jianghu && typeof u.jianghu === 'object'
          ? u.jianghu : {};
        const term = (held, price, base) =>
          fin(pos(held) * (pos(price) || base));
        return [term(j.stones, prices.stones, 60000),
          term(j.cores, prices.cores, 45000),
          term(j.mats?.ore, prices.ore, 18000),
          term(j.mats?.herbs, prices.herbs, 12000)]
          .reduce(addCap, 0); })()
    : fin(galaxyAssetValue(u));
  const business = businessValue(u);
  const receivable = pos(u.career?.pendingPay) * 0.97;
  const debts = debtsOf(u);
  const assets = [land, items, cars, unitVal, galaxy, business,
    receivable].reduce(addCap, 0);
  const liquid = [fin(u.wallet), fin(u.bank), fin(u.safe), clanVault]
    .reduce(addCap, 0);
  const total = Math.round(fin(liquid + assets - debts));
  return { total, assets: Math.round(assets), land: Math.round(land),
    items: Math.round(items), cars: Math.round(cars),
    units: Math.round(unitVal), galaxy: Math.round(galaxy),
    business: Math.round(business), receivable: Math.round(receivable),
    debts: Math.round(debts), liquid: Math.round(liquid),
    clanVault, gang };
}

// ONE heat: crime heat and Galaxy bounty/chaos are views of the
// same wantedness. heatOf reconciles; addHeat writes both views.
export function heatOf(u) {
  if (!u || typeof u !== 'object') return 0;
  const j = u.jianghu && typeof u.jianghu === 'object' ? u.jianghu : {};
  const derived = pos(j.bounty) * 12 + pos(j.chaos) * 4;
  u.heat = Math.min(100, Math.max(0, num(u.heat), derived));
  return u.heat;
}
export function addHeat(u, n) {
  if (!u || typeof u !== 'object') return 0;
  // A corrupt delta is no delta: NaN heat must never persist.
  u.heat = Math.min(100, Math.max(0,
    heatOf(u) + Math.max(-100, Math.min(100, num(n)))));
  if (u.jianghu && typeof u.jianghu === 'object') {
    // rewrite Galaxy views from the one heat
    u.jianghu.bounty = Math.floor(u.heat / 25);
    u.jianghu.chaos = Math.floor((u.heat - u.jianghu.bounty * 12) / 4);
  }
  return u.heat;
}

// ONE payment door: pocket first, bank fallback, shown in receipt,
// never overdraws, never silent. Buy/hire/train/armoury/gold/pass
// all pay through here.
export function payFrom(u, amount) {
  if (!u || typeof u !== 'object') return { ok: false, pull: 0 };
  // Hostile amount (NaN/string/Infinity/over-cap) refuses by name:
  // it must never reach the balances (NaN paid ok:true and turned
  // wallet+bank NaN; a string wallet concatenated "100-100").
  if (typeof amount !== 'number' || !Number.isFinite(amount) ||
      amount > CAP) return { ok: false, pull: 0 };
  amount = Math.round(amount);
  if (amount <= 0) return { ok: true, pull: 0 };
  const wallet = fin(u.wallet), bank = fin(u.bank);
  // Loan collateral locked in bank is not spendable (item 27).
  // A corrupt lock fails closed instead of unlocking collateral.
  const locked = u.bankLocked === undefined || u.bankLocked === null
    ? 0 : (typeof u.bankLocked === 'number' &&
        Number.isFinite(u.bankLocked) ? pos(u.bankLocked) : bank);
  const freeBank = Math.max(0, bank - locked);
  if (wallet + freeBank < amount) return { ok: false, pull: 0 };
  const pull = Math.max(0, amount - wallet);
  u.bank = bank - pull; u.wallet = wallet + pull - amount;
  return { ok: true, pull };
}
export const pullNote = (pay, fmt) => pay?.pull
  ? ` 🏦 Auto Bank Vault Fallback pulled ${fmt(pay.pull)} from bank.` : '';

// ONE loot shield: insurance + allied-bunker blast doors absorb
// rob/clash/shoot/joint loot identically. Returns reduced net.
export function lootShield(db, targetId, t, net) {
  const notes = [];
  let insured = false;
  net = Math.round(pos(net));
  t = t && typeof t === 'object' ? t : {};
  if (t.insured && net > 0) { net = Math.round(net * 0.2); t.insured = false; insured = true;
    notes.push('🛡️ Insurance absorbed 80% of the loot.'); }
  const blast = targetId ? consumeBunkerBlast(db, targetId) : null;
  if (blast && net > 0) { net = Math.round(net * (blast.charged ? 0.25 : 0.75));
    notes.push(`🚪 Allied bunker blast doors (${blast.host.name} ${blast.left}/${blast.max} Blast Defenses) absorbed ${blast.charged ? 75 : 25}% of the loot.`); }
  return { net, insured, blast, notes };
}

// Geography prices work: same hustle pays node price index,
// fatigue cuts it, career tier lifts it. Shown = applied.
export function labourMult(u) {
  const node = locationOf(u && typeof u === 'object' ? u : {}).node;
  // Negative corrupt fatigue must not mint a >1 work multiplier.
  const fatigue = Math.max(0, Math.min(100, num(u?.fatigue)));
  const careerTier = u?.career?.id
    ? Math.max(0, Math.min(15, num(u.career.level) || 1)) : 0;
  const price = pos(node.price) || 1;
  const mult = price * (1 - fatigue / 250) * (1 + Math.min(0.3, careerTier * 0.02));
  return { mult, node, fatigue,
    text: `📍 ${node.name} price ×${price.toFixed(2)}${fatigue ? ` · fatigue −${Math.round(fatigue / 2.5)}%` : ''}${careerTier ? ` · career +${Math.min(30, careerTier * 2)}%` : ''}` };
}

// Runtime dispatcher (audit 6.4): SYSTEMS is not just documentation —
// an event in one system notifies its declared neighbours through
// bounded handlers; failures are logged, never swallowed silently.
const systemHandlers=new Map();
export function onSystem(system,fn){ if(!SYSTEMS[system])throw new Error(`unknown system ${system}`);
  if(!systemHandlers.has(system))systemHandlers.set(system,[]);
  systemHandlers.get(system).push(fn); return ()=>{}; }
export function dispatchSystem(db,system,ev={}){ const out=[];
  for(const next of SYSTEMS[system]||[]) for(const fn of systemHandlers.get(next)||[]){
    try{ const r=fn(ev,db); if(r)out.push(`${next}: ${r}`); }
    catch(e){ if(!Array.isArray(db.subscriberFailures))db.subscriberFailures=[];
      db.subscriberFailures.push({type:`system:${system}->${next}`,error:String(e.message||e).slice(0,160),at:Date.now()});
      if(db.subscriberFailures.length>100)db.subscriberFailures=db.subscriberFailures.slice(-100); } }
  return out; }
