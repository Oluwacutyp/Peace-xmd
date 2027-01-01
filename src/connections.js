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

const fin = n => (Number.isFinite(Number(n)) ? Number(n) : 0);
export const clanVaultOf = (db, id) => {
  const g = Object.values(db?.gangs || {}).find(x => x?.members?.includes(id));
  return { gang: g || null, amount: fin(g?.personalVaults?.[id]) };
};

// ONE net worth: pocket + bank + safe + clan personal vault +
// land + items + cars + units. Wallet/leaderboard/Forbes/profile/
// titles all read this — a player is worth the same everywhere.
export function netWorthOf(db, id, u, v = valuers) {
  // Legacy/partial records (missing fields, string/NaN amounts, even a
  // null user) must value as 0 for the broken field — never NaN worth
  // poisoning the whole leaderboard, never a crash.
  u = u && typeof u === 'object' ? u : {};
  const findItem = v?.findItem, findCar = v?.findCar, units = v?.units || {};
  const sum = (bag, price) => Object.entries(
      bag && typeof bag === 'object' ? bag : {})
    .reduce((a, [k, q]) => a + fin(price(k)) * fin(q), 0);
  const land = sum(u.land, k => findItem?.(k)?.price);
  const items = sum(u.items, k => findItem?.(k)?.price);
  const cars = sum(u.cars, k => findCar?.(k)?.price);
  const unitVal = sum(u.units, k => units[k]?.price);
  const { gang, amount: clanVault } = clanVaultOf(db, id);
  const galaxy = galaxyAssetValue(u); // stones/cores/mats at market base
  const assets = land + items + cars + unitVal + galaxy;
  const total = fin(u.wallet) + fin(u.bank) + fin(u.safe) + clanVault + assets;
  return { total, assets, land, items, cars, units: unitVal, galaxy, clanVault, gang };
}

// ONE heat: crime heat and Galaxy bounty/chaos are views of the
// same wantedness. heatOf reconciles; addHeat writes both views.
export function heatOf(u) {
  const j = u.jianghu || {};
  const derived = (j.bounty || 0) * 12 + (j.chaos || 0) * 4;
  u.heat = Math.min(100, Math.max(u.heat || 0, derived));
  return u.heat;
}
export function addHeat(u, n) {
  u.heat = Math.min(100, Math.max(0, heatOf(u) + n));
  if (u.jianghu) { // rewrite Galaxy views from the one heat
    u.jianghu.bounty = Math.floor(u.heat / 25);
    u.jianghu.chaos = Math.floor((u.heat - u.jianghu.bounty * 12) / 4);
  }
  return u.heat;
}

// ONE payment door: pocket first, bank fallback, shown in receipt,
// never overdraws, never silent. Buy/hire/train/armoury/gold/pass
// all pay through here.
export function payFrom(u, amount) {
  amount = Math.round(amount);
  if (amount <= 0) return { ok: true, pull: 0 };
  if ((u.wallet || 0) + (u.bank || 0) < amount) return { ok: false, pull: 0 };
  const pull = Math.max(0, amount - (u.wallet || 0));
  u.bank -= pull; u.wallet += pull - amount;
  return { ok: true, pull };
}
export const pullNote = (pay, fmt) => pay?.pull
  ? ` 🏦 Auto Bank Vault Fallback pulled ${fmt(pay.pull)} from bank.` : '';

// ONE loot shield: insurance + allied-bunker blast doors absorb
// rob/clash/shoot/joint loot identically. Returns reduced net.
export function lootShield(db, targetId, t, net) {
  const notes = [];
  let insured = false;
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
  const node = locationOf(u).node;
  const fatigue = Math.min(100, u.fatigue || 0);
  const careerTier = u.career?.id ? (u.career.level || 1) : 0;
  const mult = node.price * (1 - fatigue / 250) * (1 + Math.min(0.3, careerTier * 0.02));
  return { mult, node, fatigue,
    text: `📍 ${node.name} price ×${node.price.toFixed(2)}${fatigue ? ` · fatigue −${Math.round(fatigue / 2.5)}%` : ''}${careerTier ? ` · career +${Math.min(30, careerTier * 2)}%` : ''}` };
}
