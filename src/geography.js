// Living-world geography — the map is a system, not flavour.
// Originated design (owner 2027-01-01: "you started taking my words
// as the design"): Nigeria is a node graph. Every node has a real
// position, a force presence (police station strength, EFCC office,
// FBI liaison), a hospital tier, a court, a price index, an airport
// or port or neither. Distance is physics: travel time = km / mode
// speed x Lagos go-slow x road quality, compressed 12:1 so a
// Lagos->Ibadan run is minutes of real life, not hours. Forces are
// SOMEWHERE: intercept odds rise near strong stations and federal
// offices, local police lose jurisdiction across a state line while
// EFCC/FBI do not. Fatigue replaces command timers: clash tired at
// a real power penalty, or regroup (minutes scale with exhaustion
// and losses) at HQ/hospital/safehouse. Arrest opens a court case —
// charge, bail, evidence that decays, a trial — never a lockout.
// Turf is presence that decays; rival turf taxes your travel.
// Regional prices make arbitrage a route you must physically run.
import { recordLedger, treasuryIn, treasuryPay } from './groupfocus.js';
import { identityForms, sameIdentity, waitText, doorReply } from './corepack.js';
const R = (text, extra = {}) => Array.isArray(extra)
  ? { text, buttons: extra } : { text, buttons: [], ...extra };
const fmt = n => '₦' + Math.round(typeof n === 'number' && Number.isFinite(n) ? n : 0).toLocaleString('en-NG');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
// servercap22: finite-number-or-default, no coercion (sibling law
// servercap19-21). A corrupt case/jail row must never mint (negative
// bail paid the poster), NaN a wallet, or hold a permanent jail.
const fin = (v, d = 0) => typeof v === 'number' && Number.isFinite(v) ? v : d;
const money = v => { const n = fin(v); return n > 0 ? Math.min(n, 1e15) : 0; };
const liveUntil = (v, now = Date.now()) => { const n = fin(v, NaN);
  return n > now && n <= now + 31 * 864e5 ? n : null; };
// Bail floors are the openCase/applyBust minima: a corrupt bail
// heals to the floor, never to free and never to Infinity.
const bailOf = v => { const n = fin(v, NaN);
  return n > 0 ? Math.min(Math.round(n), 1e12) : 100_000; };
const jailBailOf = v => { const n = fin(v, NaN);
  return n > 0 ? Math.min(Math.round(n), 1e12) : 250_000; };
export const jailLive = (u, now = Date.now()) => liveUntil(u?.jailUntil, now);
// next90: exact case/watchlist shapes. openCase writes one of
// three charges and a known force name, courtAt = opened+30m;
// applyBust caps strikes at 100. A junk charge (5000 chars +
// forged line) walled .court/.whereami, junk force forged
// agency lines, absurd courtAt blocked trial forever, future
// openedAt froze evidence decay, junk strikes rendered 1e18.
const CHARGES = new Set(['Street robbery',
  'Grand theft / EFCC fraud count', 'Armed vault robbery']);
const FORCES_KNOWN = new Set(['Police', '🚔 Police', 'EFCC',
  '🦅 EFCC', 'FBI', '🕵️ FBI Joint Task Force',
  'police', 'efcc', 'fbi']);
const chargeOf = c => CHARGES.has(c?.charge)
  ? c.charge : 'Street robbery';
const forceOf = (v, fallback) => FORCES_KNOWN.has(v)
  ? v : fallback;
const strikesOf = v => clamp(Math.floor(fin(v, 1)), 1, 100);
// Heal junk case clocks in place: future openedAt decays from
// now; courtAt past a sane window heals to ready (like a
// non-finite courtAt), so trial is never blocked forever.
const cleanCase = (u, now = Date.now()) => {
  const c = u?.case;
  if (!c || typeof c !== 'object') return null;
  const t = fin(now, NaN) > 0 ? now : Date.now();
  const opened = fin(c.openedAt, NaN);
  if (opened > t) c.openedAt = t;
  const courtAt = fin(c.courtAt, NaN);
  if (courtAt > t + 31 * 864e5) c.courtAt = t;
  return c;
};
// One bond truth for court/ally/bailbond: open case and/or live jail.
export const bailBondOf = (u, now = Date.now()) => Math.max(
  cleanCase(u, now) ? bailOf(u.case.bail) : 0,
  jailLive(u, now) ? jailBailOf(u.jailBail) : 0);
const heatOf = u => clamp(fin(u?.heat), 0, 100);
// Pay from finite balances only; a corrupt pocket is left untouched
// and never counts toward affordability.
const payBond = (u, amt) => {
  const w = money(u.wallet), b = money(u.bank);
  if (w + b < amt) return false;
  const fromWallet = Math.min(w, amt);
  if (fromWallet) u.wallet -= fromWallet;
  if (amt - fromWallet) u.bank -= amt - fromWallet;
  return true;
};
// UX36: an ally door reads an existing operative only. peace.user()
// seeds a fresh ₦100,000 account, so .court bail/rescue @bot or
// @stranger minted a wallet for someone who never played. Identity
// forms + linked realm are read, never created. Unit doubles with
// no db pools keep the injected user() seam.
export const existingOperative = (peace, id) => {
  if (!id) return null;
  const db = peace?.db;
  if (!db?.users && !db?.scopes)
    return peace?.user ? peace.user(id) : null;
  const linkedRaw = typeof peace.currentScope === 'function'
    ? db.userLinks?.[peace.currentScope()]?.[id] : null;
  const linked = (typeof linkedRaw === 'string'
    && db.scopes?.[linkedRaw]
    && typeof db.scopes[linkedRaw] === 'object'
    && !Array.isArray(db.scopes[linkedRaw])) ? linkedRaw : null;
  const pools = [linked ? db.scopes?.[linked]?.users : null, db.users];
  for (const pool of pools) {
    if (!pool) continue;
    for (const form of identityForms(db, id))
      if (pool[form]) return pool[form];
  }
  return null;
};
// servercap23: travel/hospital/regroup doors read the same corrupt
// rows the court door healed in servercap22. Works levels cap at
// Lv5 (economy worksOf law), counts are finite-or-0 with a scan
// cap, and every fare/fee/treatment pays from finite balances
// only — a corrupt pocket is untouched and never counts.
const lvl5 = v => clamp(Math.floor(fin(v)), 0, 5);
const countOf = v => { const n = fin(v);
  return n > 0 ? Math.min(Math.floor(n), 1e6) : 0; };
const bagCount = bag => {
  if (!bag || typeof bag !== 'object' || Array.isArray(bag)) return 0;
  let total = 0, seen = 0;
  for (const q of Object.values(bag)) {
    if (++seen > 512) break;
    total += countOf(q);
    if (total >= 1e6) return 1e6;
  }
  return total;
};
const payAmt = (u, amt) => amt > 0 && Number.isFinite(amt)
  ? payBond(u, Math.round(amt)) : amt === 0;

// id, name, state, lat, lon, police(0-3), efcc, fbi, hospital(0-3),
// court, priceIndex, airport, port, road(quality 0.7-1.1)
const RAW = [
  ['yaba','Yaba','Lagos',6.51,3.37,2,0,0,2,1,1.00,0,0,0.9],
  ['lekki','Lekki','Lagos',6.45,3.47,2,0,0,3,0,1.25,0,0,0.95],
  ['ikoyi','Ikoyi','Lagos',6.45,3.43,3,1,0,3,1,1.30,0,0,1.0],
  ['ikeja','Ikeja','Lagos',6.60,3.35,3,1,0,2,1,1.05,1,0,0.9],
  ['ajah','Ajah','Lagos',6.47,3.57,1,0,0,1,0,0.95,0,0,0.8],
  ['badagry','Badagry','Lagos',6.42,2.88,1,0,0,1,0,0.85,0,1,0.75],
  ['abeokuta','Abeokuta','Ogun',7.15,3.35,2,0,0,2,1,0.90,0,0,0.9],
  ['ibadan','Ibadan','Oyo',7.38,3.90,3,1,0,3,1,0.92,1,0,0.95],
  ['akure','Akure','Ondo',7.25,5.19,2,0,0,2,1,0.88,0,0,0.9],
  ['benin','Benin City','Edo',6.34,5.60,2,1,0,2,1,0.90,1,0,0.9],
  ['enugu','Enugu','Enugu',6.44,7.49,2,1,0,3,1,0.95,1,0,0.95],
  ['ph','Port Harcourt','Rivers',5.01,6.99,3,1,0,3,1,1.10,1,1,0.9],
  ['calabar','Calabar','Cross River',4.98,8.34,2,0,0,2,1,0.90,1,1,0.9],
  ['abuja','Abuja','FCT',9.06,7.49,3,1,1,3,1,1.20,1,0,1.1],
  ['jos','Jos','Plateau',9.93,8.89,2,0,0,2,1,0.85,1,0,0.9],
  ['kaduna','Kaduna','Kaduna',10.52,7.44,2,1,0,2,1,0.85,1,0,0.95],
  ['kano','Kano','Kano',12.00,8.52,3,1,0,2,1,0.82,1,0,1.0],
  ['maiduguri','Maiduguri','Borno',11.83,13.15,2,0,0,1,1,0.80,1,0,0.8],
];
export const NODES = RAW.map(([id,name,state,lat,lon,police,efcc,fbi,hospital,court,price,airport,port,road]) =>
  ({ id, name, state, lat, lon, police, efcc: !!efcc, fbi: !!fbi, hospital,
     court: !!court, price, airport: !!airport, port: !!port, road }));
const BY_ID = new Map(NODES.map(n => [n.id, n]));
export const nodeOf = id => BY_ID.get(String(id || '').toLowerCase()) || BY_ID.get('yaba');
export const findNode = q => {
  const k = String(q || '').toLowerCase().replace(/[^a-z]/g, '');
  return NODES.find(n => n.id === k || n.name.toLowerCase().replace(/[^a-z]/g, '') === k) || null;
};
export function distanceKm(a, b) {
  const A = nodeOf(a), B = nodeOf(b), rad = d => d * Math.PI / 180;
  const h = Math.sin(rad(B.lat - A.lat) / 2) ** 2 +
    Math.cos(rad(A.lat)) * Math.cos(rad(B.lat)) * Math.sin(rad(B.lon - A.lon) / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(h)) * 1.25); // road factor
}

// Modes: speed km/h, cost per km, what it demands of you. Convoy is
// slower than a car but troops aboard cut ambush/checkpoint risk;
// flight is fastest but the manifest tells federal forces exactly
// where you land. Boat only between ports, customs-light.
export const MODES = {
  foot:   { label: '🚶 Foot', kmh: 5, perKm: 0 },
  bike:   { label: '🏍️ Bike', kmh: 45, perKm: 30 },
  car:    { label: '🚗 Car', kmh: 80, perKm: 120, needs: 'car' },
  convoy: { label: '🪖 Convoy', kmh: 55, perKm: 200, needs: 'troops' },
  boat:   { label: '⛵ Boat', kmh: 35, perKm: 60, needs: 'ports' },
  flight: { label: '✈️ Flight', kmh: 700, perKm: 350, needs: 'airports', flat: 150_000 },
};
const TIME_COMPRESSION = 12; // 1 real minute = 12 world minutes
const watHour = now => new Date(now + 3600e3).getUTCHours();
export const trafficFactor = (from, to, now = Date.now()) => {
  const lagos = nodeOf(from).state === 'Lagos' || nodeOf(to).state === 'Lagos';
  const h = watHour(now);
  return lagos && ((h >= 7 && h < 10) || (h >= 16 && h < 20)) ? 1.8 : 1;
};
export function roadClosure(db, nodeId, now = Date.now()) {
  const live = db?.roadClosures?.[nodeId];
  if (live && typeof live === 'object' && liveUntil(live.until, now))
    return { node: nodeId,
      reason: typeof live.reason === 'string' && live.reason.trim()
        ? live.reason.replace(/\s+/g, ' ').trim().slice(0, 60)
        : 'road closure',
      delayMin: clamp(Math.floor(fin(live.delayMin)), 0, 60),
      until: live.until };
  const day = Math.floor((now + 3600e3) / 864e5);
  let h = day * 31;
  for (const ch of String(nodeId)) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  if (h % 7 !== 0) return null; // ~1 node in 7 closed on a given day
  return { node: nodeId, reason: ['police operation','flooding','accident cordon','festival barricade'][h % 4],
    delayMin: 3 + (h % 5), until: (day + 1) * 864e5 - 3600e3, daily: true };
}
const troopsOf = u => bagCount(u?.units);
const carsOf = u => bagCount(u?.cars);

export function travelPlan(u, fromId, toId, mode = 'bike', now = Date.now(), opts = {}) {
  const from = nodeOf(fromId), to = findNode(toId) || nodeOf(toId);
  const m = MODES[mode] || MODES.bike;
  if (from.id === to.id) return { ok: false, why: `You are already in ${to.name}.` };
  if (m.needs === 'car' && !carsOf(u)) return { ok: false, why: '🚗 No car in your garage — .cars to buy one, or ride bike.' };
  if (m.needs === 'troops' && troopsOf(u) < 5) return { ok: false, why: `🪖 Convoy needs 5+ troops deployed (you have ${troopsOf(u)}) — .hire all.` };
  if (m.needs === 'airports' && (!from.airport || !to.airport))
    return { ok: false, why: `✈️ No airport in ${!from.airport ? from.name : to.name} — fly from Ikeja/Ibadan/Abuja/Kano…` };
  if (m.needs === 'ports' && (!from.port || !to.port))
    return { ok: false, why: '⛵ Boat runs port to port only (Badagry · PH · Calabar).' };
  const km = distanceKm(from.id, to.id);
  const traffic = mode === 'flight' || mode === 'boat' ? 1 : trafficFactor(from.id, to.id, now);
  const minutes = Math.max(1, Math.round(
    (km / (m.kmh * (mode === 'flight' ? 1 : to.road))) * 60 / TIME_COMPRESSION * traffic)
    + (mode === 'flight' ? 4 : 0)); // check-in
  let cost = Math.round(((m.flat || 0) + km * m.perKm) * to.price);
  // Public works (item 29): road level cuts travel cost, police
  // level raises checkpoint odds — shown in the plan label.
  const worksRaw = opts.db?.cityWorks?.[to.id];
  const works = worksRaw && typeof worksRaw === 'object' ? worksRaw : {};
  const roadLv = lvl5(works.road), policeLv = lvl5(works.police);
  if (roadLv) cost = Math.round(cost * (1 - roadLv * 0.05));
  // Road closures (item 32): deterministic per WAT day + node, or a
  // live police operation closure in db. Shown in label, applied to
  // minutes + cost — never a silent teleport tax.
  const closure = roadClosure(opts.db, to.id, now);
  let turfTax = 0;
  const turf = opts.db ? turfOf(opts.db, to.id, now) : null;
  if (turf?.gang && turf.gang !== opts.gang && turf.presence >= 20) {
    turfTax = Math.round(cost * 0.5 + turf.presence * 1000);
    cost += turfTax;
  }
  // Checkpoint exposure: heat + strong stations on the destination,
  // convoy/boat shed it, flight manifest feeds federal forces.
  const heat = heatOf(u);
  const tail = liveUntil(u?.watchlist?.until, now)
    ? Math.min(3, 1 + (fin(u.watchlist.strikes) > 1 ? 1 : 0)) : 0;
  const checkpoint = clamp(Math.round(
    (heat >= 40 ? 15 : heat >= 20 ? 6 : 0) + to.police * 2 +
    policeLv * 2
    + tail * (mode === 'flight' ? 14 : mode === 'convoy' ? 8 : mode === 'car' ? 6 : 0)
    - (mode === 'convoy' ? 10 : mode === 'boat' ? 8 : 0)), 0, 75);
  const minutesC = closure && mode !== 'flight' ? minutes + closure.delayMin : minutes;
  const costC = closure && mode !== 'flight' ? Math.round(cost * 1.25) : cost;
  return { ok: true, from: from.id, to: to.id, mode, km, minutes: minutesC, cost: costC, turfTax, closure,
    turfGang: turfTax ? turf.gang : null, checkpoint,
    manifest: mode === 'flight',
    label: `${m.label} ${from.name} → ${to.name} · ${km}km · ~${minutes} min · ${fmt(cost)}` +
      (traffic > 1 ? ' · 🚦 go-slow ×1.8' : '') +
      (turfTax ? ` · 🏴 ${turf.gang} turf tax ${fmt(turfTax)}` : '') +
      (checkpoint ? ` · 🚧 checkpoint risk ${checkpoint}%` : '') +
      (closure && mode !== 'flight' ? ` · ⛔ road closure (${closure.reason}) +${closure.delayMin}m, cost ×1.25` : '') +
      (mode === 'flight' ? ' · 📋 manifest: federal forces see you land' : '') +
      (tail ? ` · 👁️ watchlist tail lvl ${tail}${mode === 'boat' || mode === 'foot' ? ' — low profile sheds it' : ''}` : '') };
}

export const geoOf = u => {
  if (!u.geo || typeof u.geo !== 'object' || Array.isArray(u.geo))
    u.geo = { node: 'yaba', since: Date.now() };
  if (typeof u.geo.node !== 'string' || !BY_ID.has(u.geo.node.toLowerCase()))
    u.geo.node = 'yaba';
  else u.geo.node = u.geo.node.toLowerCase();
  return u.geo;
};
export function settleTravel(u, now = Date.now()) {
  const g = geoOf(u);
  const route = g.route;
  if (route !== undefined) {
    // A corrupt route is not a journey: unknown destination or a
    // non-finite/absurd arrival would strand the player en route
    // forever (NaN/Infinity arriveAt never settles).
    const arriveAt = route && typeof route === 'object' ? fin(route.arriveAt, NaN) : NaN;
    const dest = route && typeof route === 'object' && typeof route.to === 'string'
      ? BY_ID.get(route.to.toLowerCase()) : null;
    if (!dest || !Number.isFinite(arriveAt) || arriveAt > now + 7 * 864e5) {
      delete g.route;
      return {};
    }
    if (now >= arriveAt) {
      const arrived = dest.id;
      g.node = arrived; g.since = now; delete g.route;
      // Tail sheds only on COMPLETED low-profile arrival (starting
      // travel shed it free, repeatable — audit P0). A corrupt
      // tail is not live and is left untouched.
      if (liveUntil(u.watchlist?.until, now) &&
          (route.mode === 'boat' || route.mode === 'foot'))
        u.watchlist.until -= (route.mode === 'boat' ? 12 : 6) * 3600e3;
      // Checkpoint resolves on arrival, not display-only. The
      // shown risk is a percent: 6 means 6%, never always-hit.
      let checkpointHit = false;
      const cp = clamp(fin(route.checkpoint), 0, 75);
      if (cp && Math.random() * 100 < cp && heatOf(u) >= 20) {
        checkpointHit = true;
        const pocket = money(u.wallet);
        const fine = Math.min(pocket, Math.round(pocket * 0.02) + 50000);
        if (fine) u.wallet -= fine;
        u.heat = Math.min(100, heatOf(u) + 5);
        u.lastCheckpoint = { node: arrived, fine, at: now };
      }
      if (u.manifestHeat === arrived) delete u.manifestHeat;
      return { arrived, checkpointHit };
    }
  }
  return {};
}
export function locationOf(u, now = Date.now()) {
  settleTravel(u, now);
  const g = geoOf(u);
  return { node: nodeOf(g.node), enRoute: g.route || null, since: g.since };
}
export function startTravel(u, toId, mode = 'bike', now = Date.now(), opts = {}) {
  settleTravel(u, now);
  const g = geoOf(u);
  const plan = travelPlan(u, g.node, toId, mode, now, opts); // reroute from where you ARE
  if (!plan.ok) return plan;
  if (!payAmt(u, plan.cost))
    return { ok: false, why: `Need ${fmt(plan.cost)} for the run — pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)}.` };
  g.route = { from: plan.from, to: plan.to, mode, departAt: now,
    arriveAt: now + plan.minutes * 60000, checkpoint: plan.checkpoint,
    manifest: plan.manifest };
  if (plan.manifest && (heatOf(u) >= 40 || liveUntil(u.watchlist?.until, now))) u.manifestHeat = plan.to;
  return plan; // tail sheds on arrival (settleTravel), never on departure
}

// --- Fatigue / regroup: the anti-spam is bodies, not clocks. ------
export const addFatigue = (u, amt) => (u.fatigue = clamp(fin(u.fatigue) + fin(amt), 0, 100));
export function settleRegroup(u, now = Date.now()) {
  const until = fin(u.regroupUntil, NaN);
  if (u.regroupUntil !== undefined && !Number.isFinite(until)) {
    delete u.regroupUntil; delete u.regroupFatigue;
  } else if (Number.isFinite(until) && now >= until) {
    const rested = clamp(Math.round(fin(u.regroupFatigue)), 0, 100);
    u.fatigue = clamp(clamp(fin(u.fatigue), 0, 100) - rested, 0, 100);
    delete u.regroupUntil; delete u.regroupFatigue;
    return { fatigue: u.fatigue };
  }
  return { fatigue: clamp(fin(u.fatigue), 0, 100) };
}
export const fatiguePenalty = (u, now = Date.now()) => {
  settleRegroup(u, now);
  return clamp(clamp(fin(u?.fatigue), 0, 100) / 220, 0, 0.45);
};
export function startRegroup(u, now = Date.now()) {
  settleRegroup(u, now);
  const f = clamp(fin(u.fatigue), 0, 100);
  if (f <= 0) return { ok: false, why: '💪 Fresh already — no regroup needed. Clash, rob, heist.' };
  // Emergent 4/5/16: light skirmish ~4 min, hard fight ~8, a
  // shattered force ~16+. Hospital/HQ nodes regroup faster.
  const node = locationOf(u, now).node;
  const care = 1 + node.hospital * 0.25;
  const minutes = clamp(Math.round(f / 6 / care), 2, 20);
  u.regroupUntil = now + minutes * 60000;
  u.regroupFatigue = f;
  return { ok: true, minutes, node: node.name, fatigue: f };
}

// --- Pursuit: forces have stations, jurisdiction, response. ------
export function pursuitOdds({ u, heat: heatIn = 0, stakes: stakesIn = 0, node = 'yaba', crimeState = null }) {
  const heat = clamp(fin(heatIn), 0, 100), stakes = money(stakesIn);
  const n = nodeOf(node);
  const federal = heat >= 75 || stakes >= 5_000_000;
  const efccTier = heat >= 40 || stakes >= 1_500_000;
  let intercept = 0.08 + heat / 250
    + (stakes >= 5_000_000 ? 0.15 : stakes >= 1_500_000 ? 0.08 : 0)
    + n.police * 0.03
    + (efccTier && n.efcc ? 0.05 : 0)
    + (federal && n.fbi ? 0.08 : 0)
    - (u?.lawyer && liveUntil(u.lawyerUntil) ? 0.1 : 0)
    + fatiguePenalty(u) * 0.1; // tired crews get caught: fatigue feeds pursuit
  if (crimeState && crimeState !== n.state && !efccTier) intercept *= 0.5;
  if (u?.manifestHeat === n.id) intercept += 0.1;
  // Watchlist tail: surveillance pre-positions the response.
  const tail = liveUntil(u?.watchlist?.until) ? Math.min(3, 1 + (fin(u.watchlist.strikes) > 1 ? 1 : 0)) : 0;
  if (tail) intercept += 0.06 * tail;
  intercept = clamp(intercept, 0.03, 0.85);
  return { intercept: Math.round(intercept * 100) / 100, pct: Math.round(intercept * 100), tail,
    node: n, federal, jurisdictionDrop: !!(crimeState && crimeState !== n.state && !efccTier) };
}

// --- Turf: presence decays, must be fed by showing up. ------------
// next81: exact generated turf shape — gang is a clan name
// (syndicate caps it at 40, whitespace-collapsed), presence
// 0..100 decaying 4/day from a sane stamp. A 5000-char gang
// walled .whereami/map with a forged line; a future/junk
// stamp never decayed, taxing rivals forever.
const gangName = v => typeof v === 'string'
  ? v.replace(/\s+/g, ' ').trim().slice(0, 40) : '';
export function turfOf(db, nodeId, now = Date.now()) {
  const t = db?.turf?.[nodeId];
  if (!t || typeof t !== 'object' || Array.isArray(t)) return null;
  const gang = gangName(t.gang);
  const at = fin(t.at, NaN);
  // Sane stamp only: junk/ancient/absurd-future presence is
  // long decayed, never immortal. Small clock skew is now.
  if (!gang || !(at > 0) || at > now + 864e5)
    return { gang: '', presence: 0 };
  const days = clamp((now - at) / 864e5, 0, 3650);
  return { gang,
    presence: clamp(Math.round(fin(t.presence) - days * 4), 0, 100) };
}
export function claimTurf(db, nodeId, gang, now = Date.now()) {
  if (!db.turf || typeof db.turf !== 'object' || Array.isArray(db.turf)) db.turf = {};
  const name = gangName(gang);
  if (!name || !BY_ID.has(String(nodeId || '').toLowerCase()))
    return { gang: '', presence: 0 };
  const cur = turfOf(db, nodeId, now);
  const presence = cur?.gang === name ? clamp(cur.presence + 25, 0, 100) : 40;
  db.turf[nodeId] = { gang: name, presence, at: now };
  return turfOf(db, nodeId, now);
}

// --- Court: arrest is a case, evidence decays, bail is a door. ----
export function openCase(u, { node = 'yaba', stakes: stakesIn = 0, force = 'Police', now: nowIn = Date.now() } = {}) {
  const stakes = money(stakesIn);
  const now = fin(nowIn, NaN) > 0 ? nowIn : Date.now();
  u.case = { node: nodeOf(node).id,
    force: forceOf(force, 'Police'),
    charge: stakes >= 5_000_000 ? 'Armed vault robbery'
      : stakes >= 1_500_000 ? 'Grand theft / EFCC fraud count' : 'Street robbery',
    bail: Math.min(1e12, Math.max(100_000, Math.round(stakes * 0.2))),
    evidence: clamp(40 + Math.round(stakes / 200_000), 40, 95),
    openedAt: now, courtAt: now + 30 * 60000 };
  return u.case;
}
export const evidenceNow = (u, now = Date.now()) => {
  if (!u?.case || typeof u.case !== 'object') return 0;
  const t = fin(now, NaN) > 0 ? now : Date.now();
  cleanCase(u, t);
  const ev = clamp(fin(u.case.evidence, 40), 5, 95);
  const opened = fin(u.case.openedAt, NaN);
  return Number.isFinite(opened)
    ? clamp(Math.round(ev - Math.max(0, t - opened) / 60000), 5, 95) : ev;
};

// --- Commands ------------------------------------------------------
const gangOf = (peace, from) =>
  Object.values(peace?.db?.gangs || {}).find(g => g.members?.includes(from)) || null;
const C = [];
const cmd = (name, desc, run, aliases = []) =>
  C.push({ name, category: 'economy', desc, run, usage: `.${name}`, aliases,
    ownerOnly: false, groupOnly: false, adminOnly: false });

cmd('whereami', 'Your place on the living map — travel, turf, prices', ({ u, from, args, peace }) => {
  const db = peace?.db || {};
  const sub = (args[0] || '').toLowerCase();
  // servercap23: smuggle/convoy/informant/checkpoint/closure were
  // implemented below but this guard rejected every one of them —
  // the doors the road-intel card advertises were dead.
  if ((sub && !['go', 'travel', 'map', 'claim', 'smuggle', 'convoy',
        'informant', 'checkpoint', 'closure', 'closures'].includes(sub)) ||
      (['map', 'claim', 'informant', 'checkpoint', 'closure', 'closures'].includes(sub) && args.length > 1) ||
      (['smuggle', 'convoy'].includes(sub) && args.length > 2) ||
      (['go', 'travel'].includes(sub) && (args.length > 3 || (args[2] && !MODES[args[2].toLowerCase()]))))
    return R(`⚠️ Unknown “${args.join(' ').slice(0, 40)}” — nothing travelled or claimed. Usage: .whereami · .whereami map · .whereami claim · .whereami go <node> [${Object.keys(MODES).join('|')}] · .whereami smuggle|convoy <node> · .whereami informant`);
  cleanCase(u);
  const loc = locationOf(u);
  if (sub === 'go' || sub === 'travel') {
    const dest = findNode(args[1]);
    if (!dest) return R(`🧭 Go where? Nodes: ${NODES.map(n => n.id).join(' · ')}\n\`\`\`.whereami go ibadan bike\`\`\``,
      [{ label: '🗺️ Map', id: '.whereami map' }, { label: '💰 Wallet', id: '.wallet' }]);
    const gang = gangOf(peace, from);
    const plan = startTravel(u, dest.id, (args[2] || 'bike').toLowerCase(), Date.now(),
      { db, gang: gang?.name });
    if (!plan.ok) return R(`🧭 ${plan.why}`, [{ label: '🗺️ Map', id: '.whereami map' },
      { label: '🚗 Cars', id: '.cars' }, { label: '💰 Wallet', id: '.wallet' }]);
    if (plan.cost > 0) treasuryIn(db, plan.cost,
      { to: `city:${plan.to}`, kind: 'sink', from,
        detail: `travel ${plan.from}->${plan.to}` });
    return R(`🧭 *ON THE ROAD*\n${plan.label}\nArrival in ${plan.minutes}m — light commands still work en route. \`.flee <node>\` reroutes if heat rises.`,
      [{ label: '📍 Where Am I', id: '.whereami' }, { label: '🏃 Flee Route', id: '.flee' },
       { label: '💰 Wallet', id: '.wallet' }]);
  }
  if (['smuggle','convoy','informant','checkpoint','closure','closures'].includes(sub)) {
    const dest = findNode(args[1]) || loc.node;
    if (sub === 'informant' || sub === 'checkpoint' || sub.startsWith('closure')) {
      const fee = sub === 'informant' ? 50000 : 0;
      if (fee) {
        if (money(u.wallet) < fee) return R(`🕵️ Informant wants ${fmt(fee)} cash — wallet ${fmt(u.wallet)}.`,
          [{ label:'💰 Wallet', id:'.wallet' }]);
        u.wallet -= fee;
        treasuryIn(db, fee, { kind:'sink', from, detail:'road informant' });
      }
      const rows = NODES.map(n => {
        const cl = roadClosure(db, n.id);
        const risk = clamp(heatOf(u) >= 40 ? 15 : heatOf(u) >= 20 ? 6 : 0, 0, 75) + n.police * 2;
        return cl || n.id === loc.node.id
          ? `│ ${n.name}: 🚧 checkpoint risk ~${risk}%${cl ? ` · ⛔ CLOSED (${cl.reason}, +${cl.delayMin}m)` : ' · road open'}`
          : null;
      }).filter(Boolean);
      return R(`🕵️ *ROAD INTEL*${fee ? ` — informant paid ${fmt(fee)}` : ''} · your heat ${heatOf(u)}/100${liveUntil(u.depositSanctionUntil)?' · ⛔ deposit sanction travels with you (fleeing sheds pursuit, never the sanction)':''}\n${rows.join('\n')}\nSmuggle: .whereami smuggle <node> · escorted: .whereami convoy <node> (5+ troops)`,
        [{ label:'🗺️ Map', id:'.whereami map' }, { label:'🏃 Flee', id:'.flee' }]);
    }
    // smuggle / convoy run to dest
    if (args[1] && !findNode(args[1]))
      return R(`🧭 Unknown node “${String(args[1]).slice(0, 40)}” — nothing run, no fare charged. Nodes: ${NODES.map(n => n.id).join(' · ')}`,
        [{ label: '🗺️ Map', id: '.whereami map' }]);
    const troops = troopsOf(u);
    if (sub === 'convoy' && troops < 5)
      return R(`🪖 Convoy escort needs 5+ troops deployed (you have ${troops}) — .hire all. Unescorted door: .whereami smuggle ${dest.id}`,
        [{ label:'⚔️ Hire', id:'.hire all' }, { label:'🗺️ Map', id:'.whereami map' }]);
    if (dest.id === loc.node.id)
      return R(`🧭 Already in ${dest.name} — pick a destination node: .whereami ${sub} ibadan`,
        [{ label:'🗺️ Map', id:'.whereami map' }]);
    const gang = gangOf(peace, from);
    const plan = startTravel(u, dest.id, sub === 'convoy' ? 'convoy' : 'bike',
      Date.now(), { db, gang: gang?.name });
    if (!plan.ok) return R(`🧭 ${plan.why}`, [{ label:'🗺️ Map', id:'.whereami map' }]);
    if (plan.cost > 0) treasuryIn(db, plan.cost,
      { to:`city:${plan.to}`, kind:'sink', from, detail:`${sub} run ${plan.from}->${plan.to}` });
    // Checkpoint resolves on the run: heat + sanction + destination
    // police, convoy escort sheds most of it. Seizure is bounded.
    const sanctioned = !!liveUntil(u.depositSanctionUntil);
    const risk = clamp(plan.checkpoint + (sanctioned ? 15 : 0) +
      (sub === 'smuggle' ? 10 : -15), 2, 80);
    const hit = Math.random() * 100 < risk && (heatOf(u) >= 20 || sanctioned || sub === 'smuggle');
    if (hit) {
      const pocket = money(u.wallet);
      const seized = Math.min(pocket, Math.round(pocket * 0.05) + 75000);
      if (seized) u.wallet -= seized;
      u.heat = Math.min(100, heatOf(u) + 8);
      treasuryIn(db, seized, { to:`city:${dest.id}`, kind:'seizure', from,
        detail:`checkpoint seizure ${sub}` });
      return R(`🚧 *CHECKPOINT HIT on the ${dest.name} road* — risk was ${risk}%${sanctioned?' (sanction flag raised it)':''}.\nSeized ${fmt(seized)}, heat +8 (now ${u.heat}/100). ${plan.label}\nConvoy escort (5+ troops) sheds checkpoint risk; boat/foot sheds the tail.`,
        [{ label:'📍 Where Am I', id:'.whereami' }, { label:'⚖️ Court', id:'.court' }]);
    }
    // Clean run: arbitrage margin paid from destination city fund /
    // system treasury — bounded, solvency-honest, never minted.
    const margin = Math.round(Math.min(400000, plan.km * 900) *
      Math.max(0.5, dest.price / Math.max(0.5, loc.node.price)) *
      (sub === 'convoy' ? 1.3 : 1));
    const pay = treasuryPay(db, margin, { kind:'market', to:from,
      detail:`${sub} arbitrage ${plan.from}->${plan.to}` });
    // Margin credits a finite pocket only; a corrupt wallet is
    // left untouched and the margin lands in a finite bank.
    if (pay.paid) {
      if (typeof u.wallet === 'number' && Number.isFinite(u.wallet) && u.wallet >= 0)
        u.wallet += pay.paid;
      else if (typeof u.bank === 'number' && Number.isFinite(u.bank) && u.bank >= 0)
        u.bank += pay.paid;
      else u.wallet = pay.paid;
    }
    if (sub === 'smuggle') u.heat = Math.min(100, heatOf(u) + 3);
    return R(`🧭 *${sub === 'convoy' ? 'CONVOY' : 'SMUGGLING'} RUN CLEAN* — ${plan.label}\nCheckpoint risk was ${risk}% — slipped through. Arbitrage margin ${fmt(pay.paid)}${pay.reduced?` (treasury reduced from ${fmt(margin)})`:''} → wallet ${fmt(u.wallet)}${sub==='smuggle'?` · heat +3 (${u.heat}/100)`:''}${sanctioned?'\n⛔ Deposit sanction still travels with you — geography never sheds it.':''}`,
      [{ label:'📍 Where Am I', id:'.whereami' }, { label:'💰 Wallet', id:'.wallet' }]);
  }
  if (sub === 'map') {
    const rows = NODES.map(n => {
      const t = turfOf(db, n.id);
      return `│ ${n.id === loc.node.id ? '📍' : '·'} *${n.name}* (${n.state}) ${distanceKm(loc.node.id, n.id)}km · 🚔${n.police}${n.efcc ? ' 🦅' : ''}${n.fbi ? ' 🕵️' : ''} 🏥${n.hospital}${n.airport ? ' ✈️' : ''}${n.port ? ' ⛵' : ''} · prices ×${n.price}${t?.presence ? ` · 🏴 ${t.gang} ${t.presence}` : ''}`;
    });
    return R(`┌─ム 🗺️ *LIVING MAP* — you: ${loc.node.name}\n${rows.join('\n')}\n│ \`\`\`.whereami go <node> [bike|car|convoy|boat|flight]\`\`\`\n╰──────────────────╯`,
      [{ label: '📍 Where Am I', id: '.whereami' }, { label: '🏃 Flee', id: '.flee' },
       { label: '⚖️ Court', id: '.court' }, { label: '🏥 Hospital', id: '.hospital' }]);
  }
  if (sub === 'claim') {
    const gang = gangOf(peace, from);
    if (!gang) return R('🏴 Turf is syndicate work — join or found one first: .clan', ['.clan', '.whereami map']);
    const t = claimTurf(db, loc.node.id, gang.name);
    return R(`🏴 *${gang.name}* presence in ${loc.node.name}: ${t.presence}/100. Rival travel through here pays your tax. Presence decays — show up to feed it.`,
      [{ label: '🗺️ Map', id: '.whereami map' }, { label: '👑 Syndicate', id: '.clan' }]);
  }
  const n = loc.node;
  const cheap = [...NODES].sort((a, b) => a.price - b.price)[0];
  const dear = [...NODES].sort((a, b) => b.price - a.price)[0];
  const turf = turfOf(db, n.id);
  return doorReply([
    `┌─ム 📍 *${n.name}, ${n.state}*${loc.enRoute ? ` — en route to ${nodeOf(loc.enRoute.to).name}, ${waitText(loc.enRoute.arriveAt - Date.now())} to arrival` : ''}`,
    `│ 🚔 Police strength ${n.police}/3${n.efcc ? ' · 🦅 EFCC office' : ''}${n.fbi ? ' · 🕵️ FBI liaison' : ''} · 🏥 Hospital tier ${n.hospital}${n.court ? ' · ⚖️ Court' : ''}${n.airport ? ' · ✈️ Airport' : ''}${n.port ? ' · ⛵ Port' : ''}`,
    `│ 💹 Prices ×${n.price} — arbitrage: buy ${cheap.name} ×${cheap.price}, sell ${dear.name} ×${dear.price} (run the route, carry the risk)`,
    `│ 🔥 Heat ${heatOf(u)}/100 · 🥵 Fatigue ${Math.round(clamp(fin(u.fatigue), 0, 100))}/100${fatiguePenalty(u) ? ` (−${Math.round(fatiguePenalty(u) * 100)}% fight power)` : ''}${u.case && typeof u.case === 'object' ? ` · ⚖️ Open case: ${chargeOf(u.case)}, bail ${fmt(bailOf(u.case.bail))}` : ''}`,
    ...(turf?.presence ? [`│ 🏴 Turf: ${turf.gang} presence ${turf.presence}/100`] : []),
    ...(liveUntil(u.watchlist?.until) ? [`│ 👁️ WATCHLIST tail (strike ${strikesOf(u.watchlist.strikes)}) — ${waitText(u.watchlist.until - Date.now())} left, intercept odds raised · \`.court watchlist\``] : []),
    ...(liveUntil(u.depositSanctionUntil) ? [`│ ⛔ Deposit sanction — bank door shut ${waitText(u.depositSanctionUntil - Date.now())}, pocket ${fmt(u.wallet)} exposed to robbers`] : []),
    ...(jailLive(u) ? [`│ 🚔 Jailed ${waitText(u.jailUntil - Date.now())} left · bail ${fmt(jailBailOf(u.jailBail))} \`.court bail\``] : []),
    '│ ```.whereami go <node> [mode]``` · ```.whereami map``` · ```.whereami claim```',
    '╰──────────────────╯',
  ].join('\n'), [
    jailLive(u) && { label: `💸 Post Bail ${fmt(jailBailOf(u.jailBail))}`, id: '.court bail',
      why: 'pay the bond, walk now' },
    liveUntil(u.depositSanctionUntil) && u.wallet > 0 &&
      { label: '🔐 Seal Pocket in Clan Vault', id: '.clan vault deposit all',
        why: 'bank shut — vault seals, heats your syndicate' },
    liveUntil(u.watchlist?.until) && { label: '👁️ Watchlist File', id: '.court watchlist',
      why: 'tail clock, effect, how to shed it' },
    { label: '🗺️ Living Map', id: '.whereami map', why: 'nodes, prices, turf' },
    { label: '🏃 Flee', id: '.flee', why: 'cross a state line, halve pursuit' },
    { label: '🛌 Regroup', id: '.regroup', why: 'rest fatigue down' },
  ].filter(Boolean).slice(0, 3), 'Where you stand — applied at once');
}, ['location']);

cmd('flee', 'Break pursuit — reroute across jurisdiction lines', ({ u, from, args, peace }) => {
  const loc = locationOf(u);
  if (args.length > 2 || (args[1] && !MODES[args[1].toLowerCase()]))
    return R(`⚠️ Unknown “${args.join(' ').slice(0, 40)}” — nothing fled, no fare charged. Usage: .flee [<node> [${Object.keys(MODES).join('|')}]]`);
  const dest = findNode(args[0]);
  if (args[0] && !dest)
    return R(`⚠️ Unknown node “${String(args[0]).slice(0, 40)}” — nothing fled. Usage: .flee [<node> [mode]] · map: .whereami map`);
  if (!dest) {
    // Recommend the nearest node across a state line with weak police.
    const options = NODES.filter(n => n.state !== loc.node.state)
      .sort((a, b) => distanceKm(loc.node.id, a.id) / (1 + (3 - a.police)) -
                      distanceKm(loc.node.id, b.id) / (1 + (3 - b.police))).slice(0, 3);
    return R(`🏃 *FLEE* — heat ${heatOf(u)}/100 in ${loc.node.name} (${loc.node.state}).\nCrossing a state line halves local-police pursuit; EFCC/FBI (heat 40+) follow you anywhere.\n` +
      options.map(n => `• *${n.name}* (${n.state}) ${distanceKm(loc.node.id, n.id)}km · 🚔${n.police} — \`\`\`.flee ${n.id}\`\`\``).join('\n'),
      options.map(n => ({ label: `🏃 Flee to ${n.name}`, id: `.flee ${n.id}` })));
  }
  const gang = gangOf(peace, from);
  const plan = startTravel(u, dest.id, (args[1] || (carsOf(u) ? 'car' : 'bike')).toLowerCase(),
    Date.now(), { db: peace?.db || {}, gang: gang?.name });
  if (!plan.ok) return R(`🏃 ${plan.why}`, [{ label: '📍 Where Am I', id: '.whereami' }]);
  if (plan.cost > 0 && peace?.db) treasuryIn(peace.db, plan.cost,
    { to: `city:${plan.to}`, kind: 'sink', from,
      detail: `flee ${plan.from}->${plan.to}` });
  const drop = dest.state !== loc.node.state && heatOf(u) < 40;
  return R(`🏃 *BREAKING CONTACT*\n${plan.label}\n${drop ? '🛂 State line ahead — local police pursuit halves once you cross.' : heatOf(u) >= 40 ? '🦅 Federal heat: jurisdiction will not save you — reach a safehouse/bunker or let heat cool.' : 'Clean road.'}`,
    [{ label: '📍 Where Am I', id: '.whereami' }, { label: '🗺️ Map', id: '.whereami map' }]);
});

cmd('regroup', 'Rest fatigued troops — bodies, not timers', ({ u, args }) => {
  if (args.length > 1 || (args[0] && args[0].toLowerCase() !== 'cancel'))
    return R(`⚠️ Unknown “${args.join(' ').slice(0, 40)}” — nothing regrouped or cancelled. Usage: .regroup · .regroup cancel`);
  if ((args[0] || '').toLowerCase() === 'cancel' && u.regroupUntil) {
    delete u.regroupUntil; delete u.regroupFatigue;
    return R(`⚔️ Regroup cut short — fatigue ${Math.round(clamp(fin(u.fatigue), 0, 100))}/100 stands. You fight tired at −${Math.round(fatiguePenalty(u) * 100)}% power.`,
      [{ label: '🏰 HQ', id: '.hq' }, { label: '📍 Where Am I', id: '.whereami' }]);
  }
  const r = startRegroup(u);
  if (!r.ok) return R(`🛌 ${r.why}`, [{ label: '🏰 HQ', id: '.hq' }, { label: '⚔️ Clash', id: '.clash' }]);
  return R(`🛌 *REGROUPING in ${r.node}* — fatigue ${Math.round(r.fatigue)}/100, ${r.minutes}m to full strength.\nAttacking before then is allowed — at −${Math.round(fatiguePenalty(u) * 100)}% power and hotter pursuit. \`.regroup cancel\` to move now.`,
    [{ label: '🏰 HQ', id: '.hq' }, { label: '📍 Where Am I', id: '.whereami' },
     { label: '🏥 Hospital', id: '.hospital' }]);
});

cmd('court', 'Your case: charge, bail, evidence, trial, watchlist file', ({ u, args, mentions, peace, from, botJid }) => {
  cleanCase(u);
  const sub0 = (args[0] || '').toLowerCase();
  const courtRest = args.slice(1).filter(a => !/^@/.test(a));
  if ((sub0 && !['watchlist', 'tail', 'surveillance', 'bail', 'rescue', 'trial'].includes(sub0)) ||
      courtRest.length || (!['bail', 'rescue'].includes(sub0) && args.length > 1))
    return R(`⚠️ Unknown “${args.join(' ').slice(0, 40)}” — nothing bailed, tried or shown. Usage: .court · .court watchlist · .court bail [@user] · .court rescue @user · .court trial`);
  if (sub0 === 'watchlist' || sub0 === 'tail' || sub0 === 'surveillance') {
    const w = liveUntil(u.watchlist?.until) ? u.watchlist : null;
    if (!w) return R('👁️ No watchlist file on you. Clean — the tail only comes after an EFCC/FBI bust. Keep it that way, or don\'t: .heist lagos',
      [{ label: '📍 Where Am I', id: '.whereami' }, { label: '💰 Wallet', id: '.wallet' }]);
    return doorReply([
      `┌─ム 👁️ *WATCHLIST FILE — SURVEILLANCE ACTIVE*`,
      `│ Agency: ${forceOf(w.force, 'Federal')} · Strike ${strikesOf(w.strikes)} · Tail ${waitText(w.until - Date.now())} left`,
      `│ Effect: intercept/checkpoint odds raised everywhere (shown = applied), flight manifests report your landing, federal vaults pre-position SWAT.`,
      `│ Not a lock: you may still rob/heist — the response is simply already there. A repeat bust extends the tail and lengthens sanctions.`,
      ...(liveUntil(u.depositSanctionUntil) ? [`│ ⛔ Deposit sanction: bank door shut ${waitText(u.depositSanctionUntil - Date.now())}, pocket ${fmt(u.wallet)} exposed — clan vault seals, but heats your syndicate.`] : []),
      ...(jailLive(u) ? [`│ 🚔 Jailed ${waitText(u.jailUntil - Date.now())} left · bail ${fmt(jailBailOf(u.jailBail))}`] : []),
      `│ Shed it: ⛵ boat / 🚶 foot travel, 🛌 regroup, safehouse time, clean days. A lawyer blunts intercept.`,
      '╰──────────────────╯'].join('\n'), [
      jailLive(u) && { label: `💸 Post Bail ${fmt(jailBailOf(u.jailBail))}`, id: '.court bail',
        why: 'pay the bond, walk now' },
      liveUntil(u.depositSanctionUntil) && u.wallet > 0 &&
        { label: '🔐 Seal Pocket in Clan Vault', id: '.clan vault deposit all',
          why: 'bank shut — vault seals, heats your syndicate' },
      { label: '⚖️ Case File', id: '.court', why: 'charge, bail, trial clock' },
      { label: '📍 Where Am I', id: '.whereami', why: 'node, heat, tails' },
    ].filter(Boolean).slice(0, 3), 'Watchlist — applied at once');
  }
  if (sub0 === 'bail' || sub0 === 'rescue') {
    // Ally doors are for another person. The rescue crew below was
    // implemented but unreachable: the guard above never admitted
    // 'rescue', so every attempt answered Unknown. Peace and self
    // are refused before any lookup, and the lookup itself never
    // seeds an account for a stranger (UX36).
    if (!mentions?.[0] && sub0 === 'rescue')
      return R('⚖️ Rescue who? Usage: .court rescue @user — the crew springs another operative, nothing paid.',
        [{ label: '⚖️ Court', id: '.court' }]);
    if (mentions?.[0]) {
      const target = mentions[0];
      if (botJid && sameIdentity(peace?.db || {}, target, botJid))
        return R('⚖️ Peace itself has no case to bail or rescue — nothing paid. Name a person: .court bail @user',
          [{ label: '⚖️ Court', id: '.court' }]);
      if (sameIdentity(peace?.db || {}, target, from))
        return R('⚖️ Ally doors are for another person — nothing paid for yourself. Your own door is bare .court bail (or .court trial).',
          [{ label: '⚖️ Court', id: '.court' }]);
      const t = existingOperative(peace, target);
      if (sub0 === 'bail') {
        // Ally bail: post another operative's bond from pocket/bank.
        const bond = bailBondOf(t);
        if (!bond)
          return R('⚖️ They have no open case or jail time to bail — nothing paid.', [{ label: '⚖️ Court', id: '.court' }]);
        if (!payBond(u, bond))
          return R(`⚖️ Their bail is ${fmt(bond)} — your pocket ${fmt(money(u.wallet))} + bank ${fmt(money(u.bank))}.`, [{ label: '💰 Wallet', id: '.wallet' }]);
        if (peace?.db) treasuryIn(peace.db, bond,
          { to: `city:${locationOf(t).node.id}`, kind: 'seizure', from,
            detail: 'ally bail bond' });
        t.heat = Math.max(0, heatOf(t) - 20); delete t.case; delete t.jailUntil; delete t.jailBail;
        return R(`⚖️ *ALLY BAIL POSTED* — ${fmt(bond)} freed ${t.name}. Case closed, jail cleared, their heat −20. Debts like this get remembered.`,
          [{ label: '📍 Where Am I', id: '.whereami' }, { label: '💰 Wallet', id: '.wallet' }]);
      }
      if (!bailBondOf(t))
        return R('⚖️ They have no case/jail to rescue them from — nothing paid. .court bail @user is the legal door.',
          [{ label:'⚖️ Court', id:'.court' }]);
      const cost = 300000;
      if (!payBond(u, cost))
        return R(`⚖️ Court rescue crew wants ${fmt(cost)} — pocket ${fmt(money(u.wallet))} + bank ${fmt(money(u.bank))}. Legal door: .court bail @user`,
          [{ label:'💰 Wallet', id:'.wallet' }]);
      u.heat = Math.min(100, heatOf(u) + 15);
      if (peace?.db) treasuryIn(peace.db, cost, { kind:'sink', from, detail:'court rescue crew' });
      const roll = typeof peace?.rng === 'function' ? peace.rng() : Math.random();
      if (fin(roll, 1) < 0.6) { delete t.case; delete t.jailUntil; delete t.jailBail;
        t.heat = Math.min(100, heatOf(t) + 10);
        return R(`⚖️ *COURT RESCUE* — crew sprang ${t.name} mid-transfer. Paid ${fmt(cost)}, your heat +15 (${u.heat}/100), their heat +10. Federal files remember both names.`,
          [{ label:'🏃 Flee', id:'.flee' }, { label:'📍 Where Am I', id:'.whereami' }]); }
      return R(`⚖️ *Court rescue FAILED* — cordon held, ${fmt(cost)} burned, your heat +15 (${u.heat}/100). Bail door still open: .court bail @user`,
        [{ label:'⚖️ Court', id:'.court' }, { label:'🏃 Flee', id:'.flee' }]);
    }
  }
  const sub = (args[0] || '').toLowerCase();
  if (!u.case || typeof u.case !== 'object') {
    // Jail without a case still has a self-bail door (ally/bailbond
    // were the only doors; a corrupt jailUntil is not a live jail).
    if (sub === 'bail' && jailLive(u)) {
      const bond = jailBailOf(u.jailBail);
      if (!payBond(u, bond))
        return R(`⚖️ Jail bail is ${fmt(bond)} — pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)}. An ally can post it: \`.court bail @you\`.`,
          [{ label: '💰 Wallet', id: '.wallet' }]);
      if (peace?.db) treasuryIn(peace.db, bond,
        { to: `city:${locationOf(u).node.id}`, kind: 'seizure', from, detail: 'jail bail bond' });
      u.heat = Math.max(0, heatOf(u) - 20); delete u.jailUntil; delete u.jailBail;
      return R(`⚖️ *BAILED OUT* — ${fmt(bond)} posted, jail cleared, heat −20 (now ${u.heat}/100).`,
        [{ label: '📍 Where Am I', id: '.whereami' }, { label: '💰 Wallet', id: '.wallet' }]);
    }
    if (jailLive(u))
      return doorReply(`🚔 *JAILED* — ${waitText(u.jailUntil - Date.now())} left on the sentence, bail ${fmt(jailBailOf(u.jailBail))} via \`.court bail\` (an ally posts \`.court bail @you\`). Serving it out decays evidence and heat; paying walks now:`,
        [{ label: `💸 Post Bail ${fmt(jailBailOf(u.jailBail))}`, id: '.court bail',
           why: 'pay the bond, walk now' },
         { label: '💰 Wallet', id: '.wallet', why: 'pocket + bank before you pay' },
         { label: '📍 Where Am I', id: '.whereami', why: 'node, heat, tails' }],
        'Jail — applied at once');
    return R('⚖️ No open case. Clean record — keep it that way, or don\'t: .rob · .heist lagos',
      [{ label: '📍 Where Am I', id: '.whereami' }, { label: '💰 Wallet', id: '.wallet' }]);
  }
  const c = u.case, ev = evidenceNow(u), bail = bailBondOf(u);
  if (sub === 'bail') {
    if (!payBond(u, bail))
      return R(`⚖️ Bail is ${fmt(bail)} — pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)}. Evidence decays while you wait (${ev}% now).`,
        [{ label: '⚖️ Case', id: '.court' }, { label: '💰 Wallet', id: '.wallet' }]);
    if (peace?.db) treasuryIn(peace.db, bail,
      { to: `city:${nodeOf(c.node).id}`, kind: 'seizure', from, detail: 'bail bond' });
    u.heat = Math.max(0, heatOf(u) - 20); delete u.case; delete u.jailUntil; delete u.jailBail;
    return R(`⚖️ *BAILED OUT* — ${fmt(bail)} posted, case closed, heat −20 (now ${u.heat}/100). The court keeps the bond; the streets keep you.`,
      [{ label: '📍 Where Am I', id: '.whereami' }, { label: '💰 Wallet', id: '.wallet' }]);
  }
  if (sub === 'trial') {
    const courtAt = fin(c.courtAt, NaN);
    if (Number.isFinite(courtAt) && Date.now() < courtAt)
      return doorReply(`⚖️ Trial in ${waitText(courtAt - Date.now())} at ${nodeOf(c.node).name} court. Evidence ${ev}% and decaying ~1%/min — waiting is a defence, bail closes it now for ${fmt(bail)}:`,
        [{ label: `💸 Post Bail ${fmt(bail)}`, id: '.court bail',
           why: 'closes the case, heat −20' },
         { label: '⚖️ Case File', id: '.court', why: 'charge, evidence, trial clock' },
         { label: '📍 Where Am I', id: '.whereami', why: 'node, heat, tails' }],
        'Trial clock — applied at once');
    const convictOdds = clamp(ev - (u.lawyer && liveUntil(u.lawyerUntil) ? 25 : 0), 5, 95);
    const convicted = Math.random() * 100 < convictOdds;
    delete u.case;
    if (convicted) {
      const fine = Math.min(money(u.wallet), bail * 2);
      if (fine) u.wallet -= fine;
      u.convictions = Math.min(1e6, Math.floor(fin(u.convictions)) > 0 ? Math.floor(fin(u.convictions)) : 0) + 1;
      if (peace?.db && fine > 0) treasuryIn(peace.db, fine,
        { to: `city:${c.node}`, kind: 'seizure', from,
          detail: 'court fine' });
      u.heat = Math.min(100, heatOf(u) + 10);
      return R(`⚖️ *CONVICTED* — ${chargeOf(c)}. Evidence ${ev}%, conviction odds were ${convictOdds}%. Fine ${fmt(fine)}, record ${u.convictions} conviction(s), heat +10. A lawyer (.lawyer) cuts evidence hard next time.`,
        [{ label: '📍 Where Am I', id: '.whereami' }, { label: '💰 Wallet', id: '.wallet' }]);
    }
    u.heat = Math.max(0, heatOf(u) - 30);
    return R(`⚖️ *ACQUITTED* — ${chargeOf(c)} thrown out. Evidence had rotted to ${ev}%. Heat −30 (now ${u.heat}/100). Walk free.`,
      [{ label: '📍 Where Am I', id: '.whereami' }, { label: '💰 Wallet', id: '.wallet' }]);
  }
  const courtAt2 = fin(c.courtAt, NaN);
  return doorReply(`┌─ム ⚖️ *CASE FILE — ${chargeOf(c)}*\n│ Arresting force: ${forceOf(c.force, 'Police')} · Court: ${nodeOf(c.node).name}\n│ Evidence: ${ev}% (decays ~1%/min — time is a defence${u.lawyer && liveUntil(u.lawyerUntil) ? ' · your lawyer cuts 25% at trial' : ''})\n│ Bail: ${fmt(bail)} — closes the case, heat −20\n│ Trial: ${!Number.isFinite(courtAt2) || Date.now() >= courtAt2 ? 'ready — `.court trial`' : `in ${waitText(courtAt2 - Date.now())} at ${nodeOf(c.node).name} court`}\n╰──────────────────╯`,
    [{ label: `💸 Post Bail ${fmt(bail)}`, id: '.court bail',
       why: 'closes the case, heat −20' },
     (!Number.isFinite(courtAt2) || Date.now() >= courtAt2)
       ? { label: '⚖️ Face Trial', id: '.court trial', why: 'evidence decides, odds shown' }
       : { label: '👁️ Watchlist File', id: '.court watchlist', why: 'tail clock and effect' },
     { label: '📍 Where Am I', id: '.whereami', why: 'node, heat, tails' }],
    'Case file — applied at once');
});

cmd('hospital', 'Treat injury/ICU — tier and price by node', ({ u, args, peace, from }) => {
  const n = locationOf(u).node;
  // servercap23: negative injury minted treatment money, corrupt
  // works levels minted more, Infinity wallet paid for free.
  const injury = countOf(u.injury);
  const inIcu = !!liveUntil(u.icuUntil);
  const treatCost = worksLv => Math.max(0, Math.round(
    (injury * 400_000 + (inIcu ? 2_000_000 : 0)) * n.price /
    Math.max(1, n.hospital) * (1 - lvl5(worksLv) * 0.1)));
  if (args.length > 1 || (args[0] && !['treat','raid'].includes(args[0].toLowerCase())))
    return R(`⚠️ Unknown “${args.join(' ').slice(0, 40)}” — nothing treated or charged. Usage: .hospital [treat|raid]`);
  if ((args[0] || '').toLowerCase() === 'raid') {
    // Hospital raid: spring an ally from ICU / steal meds — heat and
    // seizure consequences, never a free heal.
    const cost = 200000;
    if (!payAmt(u, cost))
      return R(`🏥 Hospital raid crew wants ${fmt(cost)} — pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)}.`,
        [{ label:'💰 Wallet', id:'.wallet' }]);
    u.heat = Math.min(100, heatOf(u) + 12);
    if (peace?.db) treasuryIn(peace.db, cost, { to:`city:${n.id}`, kind:'sink', from, detail:'hospital raid crew' });
    if (Math.random() < 0.55) {
      u.injury = 0; delete u.icuUntil;
      return R(`🏥 *HOSPITAL RAID* — meds lifted, injury cleared, ICU door kicked open. Paid ${fmt(cost)}, heat +12 (${u.heat}/100). Cameras got faces; flee or regroup.`,
        [{ label:'🏃 Flee', id:'.flee' }, { label:'🛌 Regroup', id:'.regroup' }]);
    }
    const seized = Math.min(money(u.wallet), 100000);
    if (seized) u.wallet -= seized;
    if (peace?.db && seized) treasuryIn(peace.db, seized, { to:`city:${n.id}`, kind:'seizure', from, detail:'hospital raid seizure' });
    return R(`🏥 *Hospital raid FAILED* — security + police response. ${fmt(cost)} burned, ${fmt(seized)} seized, heat +12 (${u.heat}/100). Legal door: .hospital treat`,
      [{ label:'🏥 Hospital', id:'.hospital' }, { label:'🏃 Flee', id:'.flee' }]);
  }
  if ((args[0] || '').toLowerCase() === 'treat') {
    if (!injury && !inIcu) return R('🏥 Nothing to treat — you are whole. .whereami · .hq',
      [{ label: '📍 Where Am I', id: '.whereami' }, { label: '🏰 HQ', id: '.hq' }]);
    if (!n.hospital) return R(`🏥 No hospital in ${n.name} — travel: .whereami go lekki (tier 3)`,
      [{ label: '🗺️ Map', id: '.whereami map' }]);
    const cost = treatCost(peace?.db?.cityWorks?.[n.id]?.hospital);
    if (!payAmt(u, cost))
      return R(`🏥 Treatment ${fmt(cost)} at ${n.name} (tier ${n.hospital}) — pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)}. Cheaper tiers: Ajah/Badagry ×0.85.`,
        [{ label: '💰 Wallet', id: '.wallet' }, { label: '🗺️ Map', id: '.whereami map' }]);
    if (peace?.db && cost) treasuryIn(peace.db, cost,
      { to: `city:${n.id}`, kind: 'sink', from, detail: 'hospital treatment' });
    u.injury = 0; delete u.icuUntil;
    u.fatigue = clamp(clamp(fin(u.fatigue), 0, 100) - 30, 0, 100);
    return R(`🏥 *DISCHARGED from ${n.name}* — paid ${fmt(cost)}, injury cleared, fatigue −30. Back to the streets.`,
      [{ label: '📍 Where Am I', id: '.whereami' }, { label: '🏰 HQ', id: '.hq' }]);
  }
  return R(`┌─ム 🏥 *${n.name} HOSPITAL* — tier ${n.hospital}/3 · prices ×${n.price}\n│ Injury: ${injury}${inIcu ? ' · 🚨 in ICU' : ''} · Fatigue ${Math.round(clamp(fin(u.fatigue), 0, 100))}/100\n│ Treatment here: ${fmt(treatCost(peace?.db?.cityWorks?.[n.id]?.hospital))}\n│ Higher tier = faster, dearer. \`\`\`.hospital treat\`\`\`\n╰──────────────────╯`,
    [{ label: '🏥 Get Treated', id: '.hospital treat' },
     { label: '🗺️ Map', id: '.whereami map' }, { label: '🛌 Regroup', id: '.regroup' }]);
});

export const GEO_COMMANDS = C;
