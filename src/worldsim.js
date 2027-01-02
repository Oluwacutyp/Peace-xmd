// Batch 4 living-world doors (items 34/35/38/39): property management
// over owned land, vehicles as working assets, async arena challenges,
// cross-group tournaments. One escrow law everywhere: wager/entry money
// leaves the wallet at challenge time, settles exactly once (state
// flips before payout), expiry refunds in full, fees sink to treasury.
// Nothing here mints: prizes are escrow pots + bounded treasury top-up.
import { recordLedger, treasuryIn, treasuryPay, econSeasonOf }
  from './groupfocus.js';
import { locationOf, existingOperative } from './geography.js';
import { syncTreasury } from './coherence.js';
import { sameIdentity, waitText, doorReply } from './corepack.js';
import { powerVector, scalarPower, instanceFor } from './worldcontract.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const fmt = n => '₦' + (typeof n === 'number' && Number.isFinite(n) && n > 0
  ? Math.floor(n) : 0).toLocaleString('en-NG');
const intOf = (v, lo = 0, hi = Number.MAX_SAFE_INTEGER) =>
  (typeof v === 'number' && Number.isFinite(v))
    ? Math.max(lo, Math.min(hi, Math.floor(v))) : lo;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// servercap25: live-tail law (servercap24 sibling) — finite, future,
// <=31d, no coercion; corrupt tails grant no benefit.
const liveUntil=(v,now=Date.now())=>typeof v==='number'&&Number.isFinite(v)&&v>now&&v<=now+31*864e5?v:null;
const amt = s => {
  if (!s) return NaN;
  const m = String(s).match(/^([1-9]\d{0,14}|[1-9]\d*(?:\.\d{1,3})?[km])$/i);
  if (!m) return NaN;
  const suf = /[km]$/i.test(s) ? s.slice(-1).toLowerCase() : null;
  return Math.floor(parseFloat(s) * (suf === 'm' ? 1e6 : suf ? 1e3 : 1));
};
const payWallet = (u, n) => {
  if (intOf(u.wallet) + intOf(u.bank) < n) return false;
  const fromBank = Math.max(0, n - intOf(u.wallet));
  u.wallet = intOf(u.wallet) - (n - fromBank);
  u.bank = intOf(u.bank) - fromBank;
  return true;
};
// Bounded store: settled records pruned, never an unbounded queue.
const bounded = (db, key, cap = 50) => {
  if (!db[key] || typeof db[key] !== 'object' || Array.isArray(db[key]))
    db[key] = {};
  // next77: escrow cash envelope (tourney sibling) — a legacy
  // 1e12 race/arena wager refunded/paid a trillion pot on
  // expiry/accept; junk spectators crashed spectate. Wager
  // clamps to the ₦10M envelope, spectators are JID strings.
  for (const r of Object.values(db[key])) {
    if (!r || typeof r !== 'object' || Array.isArray(r)) continue;
    r.wager = intOf(r.wager, 0, 10000000);
    if (r.spectators !== undefined)
      r.spectators = (Array.isArray(r.spectators) ? r.spectators : [])
        .filter(x => typeof x === 'string' && x).slice(0, 20);
  }
  const keys = Object.keys(db[key]);
  if (keys.length > cap)
    for (const k of keys.slice(0, keys.length - cap))
      if (db[key][k]?.state !== 'open') delete db[key][k];
  return db[key];
};
// UX35 escrow coherence: Peace is never a race/arena rival, and an
// open escrow is only live with a finite wager and an expiry inside
// its own window (race 1h, arena 24h). Corrupt/legacy rows expire
// and refund the sanitized wager to a person — never mint, never
// lock money forever, never seed/pay Peace.
const isPeace = (ctx, jid) => !!(jid && ctx.botJid &&
  sameIdentity(ctx.peace.db, jid, ctx.botJid));
// servercap30: a legacy escrow row naming a non-player is not live.
// Settling/refunding it seeded a fresh 100k wallet and paid it.
const escrowLive = (ctx, r, windowMs, now = Date.now()) =>
  r?.state === 'open' && intOf(r.wager) > 0 && r.from && r.to &&
  !isPeace(ctx, r.from) && !isPeace(ctx, r.to) &&
  !!existingOperative(ctx.peace, r.from) &&
  !!existingOperative(ctx.peace, r.to) &&
  !sameIdentity(ctx.peace.db, r.from, r.to) &&
  typeof r.expiresAt === 'number' && Number.isFinite(r.expiresAt) &&
  r.expiresAt > now && r.expiresAt <= now + windowMs + 60e3;
const expireEscrows = (ctx, store, windowMs, kind) => {
  let refunded = 0;
  for (const r of Object.values(store))
    if (r?.state === 'open' && !escrowLive(ctx, r, windowMs)) {
      r.state = 'expired';
      const wager = intOf(r.wager);
      if (wager > 0 && r.from && !isPeace(ctx, r.from)) {
        const from = existingOperative(ctx.peace, r.from);
        if (from) from.wallet = intOf(from.wallet) + wager;
        recordLedger(ctx.peace.db, { kind: 'transfer',
          from: `escrow:${kind}`, to: r.from, amount: wager,
          detail: `${kind} escrow expiry refund` });
      }
      refunded++;
    }
  return refunded;
};
// Canonical power (audit): one PowerVector, tournament weighting.
const powerOf = u => scalarPower(powerVector(u || {}), 'tournament');

const C = [];
const cmd = (name, cat, desc, run, opts = {}) => C.push({
  name, category: cat, desc, run, usage: opts.usage || `.${name}`,
  aliases: opts.aliases || [], ownerOnly: false, groupOnly: false,
  adminOnly: false });

// ── 34 Property: zoning/tenants/rent/eviction/renovation/disputes ──
// Land plots stay the engine's SHOP.land; this is the management layer
// over plots you already own. Tenant rent is its own till with its own
// 20h clock — it never duplicates .rent (different door, shown gross).
const PLOTS = {
  yaba: { name: 'Yaba Plot', price: 450000, rent: 9000, node: 'yaba' },
  ikeja: { name: 'Ikeja Plot', price: 900000, rent: 19000, node: 'ikeja' },
  vi: { name: 'Victoria Island Plot', price: 4000000, rent: 95000, node: 'ikoyi' },
  banana: { name: 'Banana Island Plot', price: 25000000, rent: 650000, node: 'lekki' },
};
const ZONES = { residential: 1, commercial: 1.35, industrial: 1.2,
  mixed: 1.15 };
const plainRec = v => !!v && typeof v === 'object' && !Array.isArray(v);
const stampOf = v => (typeof v === 'number' && Number.isFinite(v)
  && v > 0 && v <= Date.now() + 60e3) ? v : 0;
const propOf = (u, id) => {
  // next77: junk property container/record internal'd .property
  // forever; a future rent stamp blocked rent for aeons.
  // Per-instance: working state lives on the parcel instance;
  // a legacy per-type record is adopted into it once, then
  // u.property[id] is only a mirror of the parcel's state.
  if (!plainRec(u.property)) u.property = {};
  const parcel = instanceFor(u, 'land', u.land || {}, id);
  let p;
  if (parcel) {
    if (!plainRec(parcel.state) || parcel.state.zone === undefined) {
      const legacy = plainRec(u.property[id]) ? u.property[id] : null;
      parcel.state = { ...(plainRec(parcel.state) ? parcel.state : {}),
        ...(legacy || { zone: 'residential', tenants: 2,
          condition: 70, hood: 50, lastRentAt: 0, evictAt: 0,
          noticeAt: 0 }) };
    }
    p = parcel.state;
    u.property[id] = p;
  } else {
    if (!plainRec(u.property[id]))
      u.property[id] = { zone: 'residential', tenants: 2,
        condition: 70, hood: 50, lastRentAt: 0, evictAt: 0, noticeAt: 0 };
    p = u.property[id];
  }
  p.tenants = intOf(p.tenants, 0, 20);
  p.condition = intOf(p.condition, 0, 100);
  p.hood = intOf(p.hood, 0, 100);
  if (!ZONES[p.zone]) p.zone = 'residential';
  p.lastRentAt = stampOf(p.lastRentAt);
  p.evictAt = stampOf(p.evictAt);
  p.noticeAt = stampOf(p.noticeAt);
  if (parcel) parcel.condition = p.condition;
  return p;
};
cmd('property', 'economy',
  'Property: zoning, tenants, rent, eviction, renovation, disputes (.property zone|tenants|rent|evict|renovate|dispute <plot>)',
  ctx => {
    const u = ctx.u, db = ctx.peace.db;
    const [sub0, plot0, arg0] = ctx.args;
    const sub = (sub0 || '').toLowerCase();
    const owned = Object.keys(PLOTS).filter(id => intOf(u.land?.[id]) > 0);
    if (!sub) {
      if (!owned.length) return R('🏠 No plots yet — buy land first: .land · .shop land. Then .property manages zoning, tenants and rent.',
        { buttons: ['.land', '.wallet'] });
      const rows = owned.map(id => {
        const p = propOf(u, id), plot = PLOTS[id];
        const due = Date.now() - (p.lastRentAt || 0) >= 20 * 3600e3;
        return `│ *${plot.name}* ×${intOf(u.land[id])} · zoning ${p.zone} · tenants ${p.tenants} · condition ${p.condition}/100 · neighbourhood ${p.hood}/100 · tenant rent ${due ? 'DUE' : 'collected'} (.property rent ${id})`;
      });
      return R(`🏠 *PROPERTY* — ${owned.length} plot type(s)${intOf(u.taxArrears) ? ` · ⚠️ tax arrears ${fmt(u.taxArrears)} (lien takes 25% of rent)` : ''}\n${rows.join('\n')}\n▶ .property zone <plot> commercial · tenants · rent · evict · renovate · dispute`,
        { buttons: [`.property rent ${owned[0]}`, '.land', '.tax'] });
    }
    if (!['zone', 'tenants', 'rent', 'evict', 'renovate', 'dispute']
      .includes(sub))
      return R(`🏠 Unknown property door “${String(sub0).slice(0, 40)}” — nothing changed. Doors: zone · tenants · rent · evict · renovate · dispute`,
        { buttons: ['.property', '.land'] });
    const id = (plot0 || owned[0] || '').toLowerCase();
    if (!PLOTS[id] || !owned.includes(id))
      return R(`🏠 You own no ${plot0 ? `“${String(plot0).slice(0, 40)}”` : 'plot'} — plots: ${Object.keys(PLOTS).join(' · ')} (.land). Nothing changed.`,
        { buttons: ['.land', '.property'] });
    const plot = PLOTS[id], p = propOf(u, id), qty = intOf(u.land[id]);
    if (sub === 'zone') {
      const zone = (arg0 || '').toLowerCase();
      if (!ZONES[zone]) return R(`🏙️ Zoning for ${plot.name}: *${p.zone}* (rent ×${ZONES[p.zone]}). Change: .property zone ${id} ${Object.keys(ZONES).join('|')} — commercial pays most, industrial wears condition faster.`,
        { buttons: [`.property zone ${id} commercial`, '.property'] });
      const fee = Math.round(plot.price * 0.02);
      if (!payWallet(u, fee)) return R(`🏙️ Rezoning permit ${fmt(fee)} — pocket+bank short. Nothing changed.`,
        { buttons: ['.wallet', '.property'] });
      treasuryIn(db, fee, { to: `city:${plot.node}`, kind: 'tax',
        from: ctx.from, detail: `rezoning ${id} ${zone}` });
      p.zone = zone;
      return R(`🏙️ *${plot.name} rezoned ${zone}* — tenant rent ×${ZONES[zone]}, permit ${fmt(fee)} to ${plot.node} city fund. Tenants ${p.tenants} · neighbourhood ${p.hood}/100.`,
        { buttons: [`.property rent ${id}`, '.property'] });
    }
    if (sub === 'tenants') {
      const want = arg0 === undefined ? null : intOf(Number(arg0), -1, 20);
      if (want !== null && want >= 0 && want !== p.tenants) {
        // Recruiting tenants costs agency fee; shedding is free but
        // empty units earn nothing. No tenant printer.
        const added = Math.max(0, want - p.tenants);
        const fee = added * Math.round(plot.rent * 0.5);
        if (fee && !payWallet(u, fee))
          return R(`👥 Agency fee ${fmt(fee)} for ${added} new tenant(s) — short. Tenants stay ${p.tenants}.`,
            { buttons: ['.wallet', '.property'] });
        if (fee) treasuryIn(db, fee, { to: `city:${plot.node}`,
          kind: 'sink', from: ctx.from, detail: `tenant agency ${id}` });
        p.tenants = want;
      }
      const occ = Math.min(1, p.tenants / (2 * qty));
      return R(`👥 *${plot.name} tenants: ${p.tenants}* (occupancy ${Math.round(occ * 100)}% of ${2 * qty} units) · zoning ${p.zone} · neighbourhood ${p.hood}/100.\nSet: .property tenants ${id} <0-${2 * qty}> (agency fee per new tenant) · rent due every 20h: .property rent ${id}`,
        { buttons: [`.property rent ${id}`, '.property'] });
    }
    if (sub === 'rent') {
      const left = 20 * 3600e3 - (Date.now() - (p.lastRentAt || 0));
      if (p.lastRentAt && left > 0) {
        const occ = Math.min(1, p.tenants / (2 * qty));
        const gross = Math.round(plot.rent * qty * ZONES[p.zone] * occ *
          (0.6 + p.condition / 250) * (0.8 + p.hood / 250) *
          econSeasonOf(db).rent);
        return doorReply(`🏠 *Tenant rent already collected* — ${plot.name}'s ` +
          `${p.tenants} tenants paid this cycle and the 20h till clock has ` +
          `${waitText(left)} left. About ${fmt(gross)} gross is already counted ` +
          `behind it (${p.zone} ×${ZONES[p.zone]}); nothing duplicates. ` +
          `(.rent is the separate land door.) Meanwhile:`,
          [{ label: '💼 Work', id: '.work', why: 'Wages while rent accrues' },
           { label: '🏠 Property', id: '.property', why: 'Your plots at a glance' },
           { label: '💰 Wallet', id: '.wallet', why: 'What you already hold' }],
          '🏠 Rent doors'); }
      if (!p.tenants)
        return R(`🏠 No tenants in ${plot.name} — no rent to collect. Recruit: .property tenants ${id} ${2 * qty}`,
          { buttons: [`.property tenants ${id} ${2 * qty}`, '.property'] });
      const season = econSeasonOf(db);
      const occ = Math.min(1, p.tenants / (2 * qty));
      const gross = Math.round(plot.rent * qty * ZONES[p.zone] * occ *
        (0.6 + p.condition / 250) * (0.8 + p.hood / 250) * season.rent);
      p.lastRentAt = Date.now();
      if (p.zone === 'industrial') p.condition = Math.max(0, p.condition - 3);
      const pay = treasuryPay(db, gross, { kind: 'rent', to: ctx.from,
        detail: `tenant rent ${id} ${p.zone}` });
      const tax = Math.round(pay.paid * 0.1);
      let lien = 0;
      if (intOf(u.taxArrears) > 0) {
        lien = Math.min(intOf(u.taxArrears),
          Math.round((pay.paid - tax) * 0.25));
        u.taxArrears -= lien;
      }
      u.wallet = intOf(u.wallet) + pay.paid - tax - lien;
      if (tax + lien > 0) treasuryIn(db, tax + lien,
        { to: `city:${plot.node}`, kind: 'tax', from: ctx.from,
          detail: `tenant rent tax${lien ? ' + arrears lien' : ''} ${id}` });
      return R(`🏠 *Tenant rent — ${plot.name}* (${p.tenants} tenants, ${p.zone} ×${ZONES[p.zone]}, 🍂 ${season.name} ×${season.rent})\nGross ${fmt(pay.paid)}${pay.reduced ? ` (treasury reduced from ${fmt(gross)})` : ''} − tax ${fmt(tax)}${lien ? ` − tax lien ${fmt(lien)} (arrears left ${fmt(u.taxArrears)})` : ''} = *${fmt(pay.paid - tax - lien)}* → wallet ${fmt(u.wallet)}`,
        { buttons: ['.property', '.wallet', '.tax'] });
    }
    if (sub === 'evict') {
      // Eviction grief guard: notice first, court fee, 7d cooldown,
      // neighbourhood + reputation consequence. Never instant, never free.
      if (!p.tenants) return R(`🏠 No tenants to evict from ${plot.name}.`,
        { buttons: ['.property'] });
      if (Date.now() - (p.evictAt || 0) < 7 * 864e5 && p.evictAt) {
        const rentCooling = p.lastRentAt &&
          20 * 3600e3 - (Date.now() - p.lastRentAt) > 0;
        return doorReply(`⚖️ *Eviction cooldown* — the courts remember your last ` +
          `eviction at ${plot.name} and the 7d clock has ` +
          `${waitText(p.evictAt + 7 * 864e5 - Date.now())} left. Your ${p.tenants} ` +
          `tenants stay, and the next court fee will be ${fmt(Math.round(plot.rent * 2))} ` +
          `when the door reopens. Meanwhile:`,
          [rentCooling ? null
            : { label: '🏠 Collect rent', id: `.property rent ${id}`,
                why: 'Tenants pay while they stay' },
           { label: '🏠 Property', id: '.property', why: 'Your plots at a glance' },
           { label: '💼 Work', id: '.work', why: 'Wages while courts cool' }],
          '⚖️ Eviction doors'); }
      if (!p.noticeAt || Date.now() - p.noticeAt > 48 * 3600e3) {
        p.noticeAt = Date.now();
        return R(`📜 *Eviction notice served* on ${plot.name} tenants (${p.tenants}). Confirm within 48h with .property evict ${id} again — court fee ${fmt(Math.round(plot.rent * 2))}, neighbourhood and rep will feel it. Tenants may pay arrears and stay if you collect rent instead.`,
          { buttons: [`.property rent ${id}`, '.property'] });
      }
      const fee = Math.round(plot.rent * 2);
      if (!payWallet(u, fee)) return R(`⚖️ Court eviction fee ${fmt(fee)} — short. Notice stands, tenants stay.`,
        { buttons: ['.wallet', '.property'] });
      treasuryIn(db, fee, { to: `city:${plot.node}`, kind: 'seizure',
        from: ctx.from, detail: `eviction court fee ${id}` });
      const gone = p.tenants;
      p.tenants = 0; p.noticeAt = 0; p.evictAt = Date.now();
      p.hood = Math.max(0, p.hood - 15);
      if (u.jianghu) u.jianghu.rep = intOf(u.jianghu.rep) - 2;
      return R(`⚖️ *Evicted ${gone} tenant(s) from ${plot.name}* — court fee ${fmt(fee)}, neighbourhood −15 (now ${p.hood}/100), rep −2. Empty units earn nothing until you recruit: .property tenants ${id} ${2 * qty}`,
        { buttons: [`.property tenants ${id} ${2 * qty}`, '.property'] });
    }
    if (sub === 'renovate') {
      if (p.condition >= 100) return R(`🔨 ${plot.name} condition already 100/100 — nothing to renovate.`,
        { buttons: ['.property'] });
      const cost = Math.round(plot.price * 0.08 * qty);
      if (!payWallet(u, cost)) return R(`🔨 Renovation ${fmt(cost)} — pocket+bank short. Condition stays ${p.condition}/100.`,
        { buttons: ['.wallet', '.property'] });
      treasuryIn(db, cost, { to: `city:${plot.node}`, kind: 'sink',
        from: ctx.from, detail: `renovation ${id}` });
      p.condition = Math.min(100, p.condition + 35);
      p.hood = Math.min(100, p.hood + 8);
      return R(`🔨 *${plot.name} renovated* — paid ${fmt(cost)}, condition ${p.condition}/100, neighbourhood ${p.hood}/100. Better condition = fuller tenant rent.`,
        { buttons: [`.property rent ${id}`, '.property'] });
    }
    // dispute: boundary/survey fight, paid, rng, consequences both ways
    const cost = Math.round(plot.price * 0.03);
    if (!payWallet(u, cost)) return R(`🗺️ Survey + court filing ${fmt(cost)} — short. Dispute unresolved.`,
      { buttons: ['.wallet', '.property'] });
    treasuryIn(db, cost, { to: `city:${plot.node}`, kind: 'sink',
      from: ctx.from, detail: `land dispute survey ${id}` });
    const win = ctx.peace.rng() < 0.45 + p.hood / 500;
    if (win) {
      p.hood = Math.min(100, p.hood + 6);
      const comp = treasuryPay(db, Math.round(plot.rent * 3),
        { from: `city:${plot.node}`, kind: 'reward', to: ctx.from,
          detail: `land dispute compensation ${id}` });
      u.wallet = intOf(u.wallet) + comp.paid;
      return R(`🗺️ *Boundary dispute WON — ${plot.name}.* Survey proved your line; compensation ${fmt(comp.paid)}${comp.reduced ? ' (city fund reduced it — honest)' : ''}, neighbourhood ${p.hood}/100. Filing cost ${fmt(cost)}.`,
        { buttons: ['.property', '.wallet'] });
    }
    p.hood = Math.max(0, p.hood - 10);
    return R(`🗺️ *Boundary dispute LOST — ${plot.name}.* The neighbour's survey held; filing ${fmt(cost)} gone, neighbourhood −10 (now ${p.hood}/100). Renovate or rezone to recover standing.`,
      { buttons: [`.property renovate ${id}`, '.property'] });
  }, { aliases: ['estate'],
    usage: '.property [zone|tenants|rent|evict|renovate|dispute <plot>]' });

// ── 35 Vehicles: races/fuel/repairs/insurance/chase/convoy/business ─
const CAR_CLOUT = { camry: 10, benz: 60, range: 150, g63: 320,
  rolls: 900, bugatti: 3000 };
const CAR_PRICE = { camry: 350000, benz: 2500000, range: 9000000,
  g63: 25000000, rolls: 90000000, bugatti: 450000000 };
const bestCar = u => Object.keys(CAR_CLOUT)
  .filter(id => intOf(u.cars?.[id]) > 0)
  .sort((a, b) => CAR_CLOUT[b] - CAR_CLOUT[a])[0] || null;
const vehOf = u => {
  // next77: junk vehicle container internal'd .vehicle forever;
  // a future business stamp blocked the run for aeons.
  // Per-instance: fuel/condition/insurance live on the best car's
  // instance state; a legacy shared record is adopted once, then
  // u.vehicle mirrors that instance. The twin car stays untouched.
  const car = bestCar(u);
  const inst = car ? instanceFor(u, 'car', u.cars || {}, car) : null;
  let v;
  if (inst) {
    if (!plainRec(inst.state) || inst.state.fuel === undefined) {
      const legacy = plainRec(u.vehicle) ? u.vehicle : null;
      inst.state = { ...(plainRec(inst.state) ? inst.state : {}),
        ...(legacy || { fuel: 60, condition: inst.condition,
          insuredUntil: 0, lastBusinessAt: 0 }) };
    }
    v = inst.state;
    u.vehicle = v;
  } else {
    if (!plainRec(u.vehicle))
      u.vehicle = { fuel: 60, condition: 80, insuredUntil: 0,
        lastBusinessAt: 0 };
    v = u.vehicle;
  }
  v.fuel = intOf(v.fuel, 0, 100); v.condition = intOf(v.condition, 0, 100);
  v.insuredUntil = liveUntil(v.insuredUntil) || 0;
  v.lastBusinessAt = stampOf(v.lastBusinessAt);
  if (inst) inst.condition = v.condition;
  return v;
};
cmd('vehicle', 'economy',
  'Vehicles: race escrow, fuel, repairs, insurance, convoy/business (.vehicle race @user <wager>|accept|fuel|repair|insurance|business)',
  ctx => {
    const u = ctx.u, db = ctx.peace.db, v = vehOf(u);
    const car = bestCar(u);
    const sub = (ctx.args[0] || '').toLowerCase();
    const races = bounded(db, 'vehicleRaces');
    const expire = () => expireEscrows(ctx, races, 3600e3, 'race');
    if (!sub) {
      expire();
      if (!car) return R('🚗 No car yet — .cars to buy one. Then .vehicle races, fuel, insurance and business runs make it earn.',
        { buttons: ['.cars', '.wallet'] });
      const open = Object.values(races).find(r => r.state === 'open' &&
        (r.from === ctx.from || r.to === ctx.from));
      return doorReply(`🚗 *VEHICLE — ${car}* · clout ${CAR_CLOUT[car]}\n⛽ Fuel ${v.fuel}/100 · 🔧 condition ${v.condition}/100 · 🛡️ insurance ${liveUntil(v.insuredUntil) ? 'ACTIVE — ' + waitText(v.insuredUntil - Date.now()) + ' left' : 'none (.vehicle insurance)'}\n${open ? `🏁 Open race escrow ${fmt(open.wager)} — ${open.to === ctx.from ? 'rival waiting on you: accept matches the wager' : 'waiting on rival'}, expires in ${waitText(open.expiresAt - Date.now())} with full refund\n` : ''}▶ .vehicle race @user <wager> · fuel · repair · insurance · business (convoy hire)`,
        [open && open.to === ctx.from &&
           { label: `🏁 Accept Race ${fmt(open.wager)}`, id: '.vehicle accept',
             why: 'matches escrow, fuel/condition count' },
         { label: '⛽ Fuel', id: '.vehicle fuel', why: 'top the tank before a run' },
         { label: '🚚 Business Run', id: '.vehicle business', why: 'convoy hire earns' },
         { label: '🚗 Cars', id: '.cars', why: 'garage and upgrades' }
        ].filter(Boolean).slice(0, 3), 'Vehicle — applied at once');
    }
    if (!car && sub !== 'accept')
      return R('🚗 No car in your garage — .cars first. Nothing charged.',
        { buttons: ['.cars', '.wallet'] });
    if (sub === 'fuel' || sub === 'repair') {
      const full = sub === 'fuel' ? v.fuel >= 100 : v.condition >= 100;
      if (full) return R(`🚗 ${sub === 'fuel' ? 'Tank full (100/100)' : 'Condition perfect (100/100)'} — nothing to buy.`,
        { buttons: ['.vehicle'] });
      const season = econSeasonOf(db);
      const cost = Math.round((sub === 'fuel'
        ? (100 - v.fuel) * 900 * season.price
        : (100 - v.condition) * CAR_PRICE[car] / 2000));
      if (!payWallet(u, cost)) return R(`🚗 ${sub} costs ${fmt(cost)} — pocket+bank short.`,
        { buttons: ['.wallet', '.vehicle'] });
      treasuryIn(db, cost, { to: `city:${locationOf(u).node.id}`,
        kind: 'sink', from: ctx.from, detail: `vehicle ${sub} ${car}` });
      if (sub === 'fuel') v.fuel = 100; else v.condition = 100;
      return R(`🚗 *${sub === 'fuel' ? 'Fuelled' : 'Repaired'} ${car}* — paid ${fmt(cost)}${sub === 'fuel' ? ` (🍂 ${season.name} fuel ×${season.price})` : ''}. ⛽ ${v.fuel}/100 · 🔧 ${v.condition}/100.`,
        { buttons: ['.vehicle', '.vehicle business'] });
    }
    if (sub === 'insurance') {
      if (liveUntil(v.insuredUntil))
        return doorReply(`🛡️ Vehicle insurance ACTIVE — ${waitText(v.insuredUntil - Date.now())} left ` +
          `on the ${car}. Chase/race damage fines are cut 80% while it ` +
          `stands; when it falls, the road bills full price. Meanwhile:`,
          [{ label: '🚚 Business run', id: '.vehicle business', why: 'Make the car earn' },
           { label: '🚗 Vehicle', id: '.vehicle', why: 'Fuel, condition, cover' }],
          '🛡️ Insurance doors');
      const cost = Math.round(CAR_PRICE[car] * 0.02);
      if (!payWallet(u, cost)) return R(`🛡️ Insurance ${fmt(cost)} (7d) — short.`,
        { buttons: ['.wallet', '.vehicle'] });
      treasuryIn(db, cost, { kind: 'sink', from: ctx.from,
        detail: `vehicle insurance ${car}` });
      v.insuredUntil = Date.now() + 7 * 864e5;
      return R(`🛡️ *${car} insurance active 7 days* — paid ${fmt(cost)}. Police-chase and race-damage fines cut 80% while active.`,
        { buttons: ['.vehicle', '.vehicle business'] });
    }
    if (sub === 'business' || sub === 'convoy') {
      const left = 20 * 3600e3 - (Date.now() - (v.lastBusinessAt || 0));
      if (v.lastBusinessAt && left > 0) {
        const troops = Object.values(u.units || {})
          .reduce((a, n) => a + intOf(n), 0);
        const gross = Math.round((CAR_PRICE[car] * 0.01 + CAR_CLOUT[car] * 800) *
          (troops >= 5 ? 1.6 : 1) * econSeasonOf(db).marketSell);
        return doorReply(`🚚 *Business run already done* — the ${car} rests and the ` +
          `20h run clock has ${waitText(left)} left, fuel saved at ${v.fuel}/100. ` +
          `About ${fmt(gross)} gross waits behind the next run. Meanwhile:`,
          [{ label: '💼 Work', id: '.work', why: 'Wages while the car rests' },
           { label: '🚗 Vehicle', id: '.vehicle', why: 'Fuel, condition, cover' },
           { label: '💰 Wallet', id: '.wallet', why: 'What you already hold' }],
          '🚚 Business doors'); }
      if (v.fuel < 20) return R(`⛽ Fuel ${v.fuel}/100 — business run needs 20+. .vehicle fuel`,
        { buttons: ['.vehicle fuel', '.vehicle'] });
      const troops = Object.values(u.units || {})
        .reduce((a, n) => a + intOf(n), 0);
      const convoy = troops >= 5;
      const gross = Math.round((CAR_PRICE[car] * 0.01 + CAR_CLOUT[car] * 800) *
        (convoy ? 1.6 : 1) * econSeasonOf(db).marketSell);
      v.fuel -= 20; v.condition = Math.max(0, v.condition - 4);
      v.lastBusinessAt = Date.now();
      const pay = treasuryPay(db, gross, { kind: 'biz', to: ctx.from,
        detail: `vehicle ${convoy ? 'convoy escort' : 'business'} ${car}` });
      u.wallet = intOf(u.wallet) + pay.paid;
      return R(`🚚 *${convoy ? 'Convoy escort' : 'Business run'} — ${car}*${convoy ? ` (${troops} troops aboard, +60%)` : ' (5+ troops = convoy bonus)'}\nEarned ${fmt(pay.paid)}${pay.reduced ? ` (treasury reduced from ${fmt(gross)})` : ''} → wallet ${fmt(u.wallet)} · ⛽ ${v.fuel}/100 · 🔧 ${v.condition}/100`,
        { buttons: ['.vehicle fuel', '.vehicle', '.wallet'] });
    }
    if (sub === 'race') {
      expire();
      const target = ctx.mentions[0];
      const wager = amt(ctx.args.find(a => /^[\d.]+[km]?$/i.test(a) &&
        !a.startsWith('@')));
      if (!target || target === ctx.from || !(wager > 0))
        return R('🏁 Usage: `.vehicle race @user <wager>` — wager escrows now, rival accepts with .vehicle accept (1h expiry, full refund).',
          { buttons: ['.vehicle', '.cars'] });
      if (isPeace(ctx, target))
        return R('🏁 Peace cannot race you — nothing escrowed, no challenge opened. Challenge a person: .vehicle race @user <wager>',
          { buttons: ['.vehicle', '.cars'] });
      // UX40: a rival with no account can never accept — escrowing
      // against them only locks the wager and blocks the open slot.
      if (!existingOperative(ctx.peace, target))
        return R('🏁 That rival has no account yet — they have not played, so nothing escrowed. Their own first command creates their account. Challenge a player: .vehicle race @user <wager>',
          { buttons: ['.vehicle', '.cars'] });
      if (Object.values(races).some(r => r.state === 'open' &&
        (r.from === ctx.from || r.to === ctx.from)))
        return R('🏁 You already have an open race escrow — settle or let it expire first. Nothing escrowed twice.',
          { buttons: ['.vehicle'] });
      if (v.fuel < 10) return R(`⛽ Fuel ${v.fuel}/100 — race needs 10+. .vehicle fuel`,
        { buttons: ['.vehicle fuel', '.vehicle'] });
      if (!payWallet(u, wager)) return R(`🏁 Wager ${fmt(wager)} — pocket+bank short. Nothing escrowed.`,
        { buttons: ['.wallet', '.vehicle'] });
      const id = 'r' + Math.random().toString(36).slice(2, 9);
      races[id] = { id, from: ctx.from, to: target, wager,
        state: 'open', at: Date.now(), expiresAt: Date.now() + 3600e3 };
      recordLedger(db, { kind: 'transfer', from: ctx.from,
        to: 'escrow:race', amount: wager, detail: 'race wager escrow' });
      return R(`🏁 *RACE CHALLENGE* — ${car} vs rival, wager ${fmt(wager)} in escrow.\nRival: .vehicle accept within 1h (matches wager) or it expires with full refund. Fuel/condition count — shown = applied.`,
        { buttons: ['.vehicle accept', '.vehicle'], mentions: [target] });
    }
    if (sub === 'accept') {
      expire();
      const r = Object.values(races).find(x => x.state === 'open' &&
        x.to === ctx.from);
      if (!r) {
        const expired = Object.values(races).some(x => x.state === 'expired' &&
          x.to === ctx.from);
        expire();
        return R(expired
          ? '🏁 That race expired — escrow refunded in full to the challenger. Challenge again: .vehicle race @user <wager>'
          : '🏁 No open race challenge for you — nothing settled. Challenge: .vehicle race @user <wager>',
          { buttons: ['.vehicle'] });
      }
      if (r.expiresAt < Date.now()) { expire();
        return R('🏁 Race expired before accept — escrow refunded in full to the challenger.',
          { buttons: ['.vehicle'] }); }
      if (!car) return R('🚗 You need a car to accept — .cars. Escrow stays open until expiry.',
        { buttons: ['.cars', '.vehicle'] });
      if (!payWallet(u, r.wager))
        return R(`🏁 Matching wager ${fmt(r.wager)} — pocket+bank short. Escrow stays open.`,
          { buttons: ['.wallet', '.vehicle'] });
      r.state = 'settled'; // flip before payout: settle exactly once
      const challenger = existingOperative(ctx.peace, r.from);
      const cv = vehOf(challenger), cCar = bestCar(challenger) || 'camry';
      const score = (clout, vv) => clout * (0.5 + vv.fuel / 200) *
        (0.6 + vv.condition / 250) * (0.75 + ctx.peace.rng() * 0.5);
      const sa = score(CAR_CLOUT[cCar], cv), sb = score(CAR_CLOUT[car], v);
      const winner = sa >= sb ? challenger : u;
      const pot = r.wager * 2, fee = Math.round(pot * 0.05);
      winner.wallet = intOf(winner.wallet) + pot - fee;
      treasuryIn(db, fee, { kind: 'fee', from: 'escrow:race',
        detail: 'race escrow fee 5%' });
      recordLedger(db, { kind: 'transfer', from: 'escrow:race',
        to: winner === u ? ctx.from : r.from, amount: pot - fee,
        detail: 'race escrow payout' });
      cv.fuel = Math.max(0, cv.fuel - 10); v.fuel = Math.max(0, v.fuel - 10);
      cv.condition = Math.max(0, cv.condition - 3);
      v.condition = Math.max(0, v.condition - 3);
      let chase = '';
      const heat = intOf(u.heat);
      if (heat >= 40 && ctx.peace.rng() < 0.4) {
        let fine = Math.min(intOf(u.wallet), 100000 + heat * 2000);
        if (liveUntil(v.insuredUntil)) fine = Math.round(fine * 0.2);
        u.wallet = intOf(u.wallet) - fine;
        treasuryIn(db, fine, { kind: 'seizure', from: ctx.from,
          detail: 'police chase fine after race' });
        chase = `\n🚔 *Police chase!* Heat ${heat} drew a patrol — fine ${fmt(fine)}${liveUntil(v.insuredUntil) ? ' (insurance cut 80%)' : ''}.`;
      }
      return R(`🏁 *RACE SETTLED* — ${cCar} (${Math.round(sa)}) vs ${car} (${Math.round(sb)})\n🏆 *${winner.name || 'Winner'} wins* ${fmt(pot - fee)} from escrow (5% fee ${fmt(fee)} to treasury). Fuel/condition worn on both cars.${chase}`,
        { buttons: ['.vehicle', '.vehicle fuel', '.wallet'],
          mentions: [r.from] });
    }
    return R(`🚗 Unknown vehicle door “${String(ctx.args[0]).slice(0, 40)}” — nothing changed. Doors: race · accept · fuel · repair · insurance · business`,
      { buttons: ['.vehicle', '.cars'] });
  }, { aliases: ['vehicles'],
    usage: '.vehicle [race @user <wager>|accept|fuel|repair|insurance|business]' });

// ── 38 Async arena: challenge now, answer later, escrow once ────────
cmd('arena', 'jianghu',
  'Async arena: challenge @user <wager>, accept later, spectate, rankings, replay card',
  ctx => {
    const u = ctx.u, db = ctx.peace.db;
    const sub = (ctx.args[0] || '').toLowerCase();
    const store = bounded(db, 'arenaChallenges');
    // Door guard (next64): junk arena rendered rating undefined.
    if (!u.arena || typeof u.arena !== 'object'
        || Array.isArray(u.arena)) delete u.arena;
    u.arena ??= { rating: 1000, wins: 0, losses: 0 };
    // Record envelopes (next87): junk rating/counts never
    // top rankings; same caps as sanitizeUserState.
    u.arena.rating = Number.isFinite(u.arena.rating)
      && u.arena.rating >= 100
      ? Math.min(10000, Math.floor(u.arena.rating)) : 1000;
    u.arena.wins = intOf(u.arena.wins, 0, 100000);
    u.arena.losses = intOf(u.arena.losses, 0, 100000);
    const expire = () => expireEscrows(ctx, store, 24 * 3600e3, 'arena');
    if (sub === 'challenge') {
      expire();
      const target = ctx.mentions[0];
      const wager = amt(ctx.args.find(a => /^[\d.]+[km]?$/i.test(a) &&
        !a.startsWith('@')));
      if (!target || target === ctx.from || !(wager > 0))
        return R('⚔️ Usage: `.arena challenge @user <wager>` — escrow now, they answer later (.arena accept, 24h expiry, full refund). Async: nobody must be online together.',
          { buttons: ['.arena rank', '.duel'] });
      if (isPeace(ctx, target))
        return R('⚔️ Peace cannot answer an arena challenge — nothing escrowed, no challenge opened. Challenge a person: .arena challenge @user <wager>',
          { buttons: ['.arena rank', '.duel'] });
      if (!existingOperative(ctx.peace, target))
        return R('⚔️ That rival has no account yet — they have not played, so nothing escrowed. Their own first command creates their account. Challenge a player: .arena challenge @user <wager>',
          { buttons: ['.arena rank', '.duel'] });
      if (Object.values(store).some(ch => ch.state === 'open' &&
        ch.from === ctx.from))
        return R('⚔️ You already have an open arena challenge in escrow — one at a time, no escrow stacking.',
          { buttons: ['.arena'] });
      if (!payWallet(u, wager))
        return R(`⚔️ Wager ${fmt(wager)} — pocket+bank short. Nothing escrowed.`,
          { buttons: ['.wallet', '.arena'] });
      const id = 'a' + Math.random().toString(36).slice(2, 9);
      store[id] = { id, from: ctx.from, to: target, wager, state: 'open',
        at: Date.now(), expiresAt: Date.now() + 24 * 3600e3, spectators: [] };
      recordLedger(db, { kind: 'transfer', from: ctx.from,
        to: 'escrow:arena', amount: wager, detail: 'arena wager escrow' });
      return R(`⚔️ *ARENA CHALLENGE* — ${fmt(wager)} in escrow, expires in 24h.\nRival answers when ready: .arena accept · others .arena spectate · rating ${u.arena.rating}`,
        { buttons: ['.arena accept', '.arena spectate', '.arena rank'],
          mentions: [target] });
    }
    if (sub === 'accept') {
      expire();
      const ch = Object.values(store).find(x => x.state === 'open' &&
        x.to === ctx.from);
      if (!ch) {
        const wasExpired = Object.values(store).some(x =>
          x.state === 'expired' && x.to === ctx.from);
        expire();
        return R(wasExpired
          ? '⚔️ That challenge expired — escrow refunded in full to the challenger. Fresh challenge: .arena challenge @user <wager>'
          : '⚔️ No open arena challenge for you — nothing settled, no escrow moved.',
          { buttons: ['.arena rank', '.arena'] });
      }
      if (ch.expiresAt < Date.now()) { expire();
        return R('⚔️ Challenge expired before accept — escrow refunded in full to the challenger.',
          { buttons: ['.arena'] }); }
      if (!payWallet(u, ch.wager))
        return R(`⚔️ Matching wager ${fmt(ch.wager)} — pocket+bank short. Challenge stays open until expiry.`,
          { buttons: ['.wallet', '.arena'] });
      ch.state = 'settled'; // settle exactly once
      const challenger = existingOperative(ctx.peace, ch.from);
      if (!challenger.arena || typeof challenger.arena !== 'object'
          || Array.isArray(challenger.arena)) delete challenger.arena;
      challenger.arena ??= { rating: 1000, wins: 0, losses: 0 };
      const pa = powerOf(challenger) * (0.75 + ctx.peace.rng() * 0.5);
      const pb = powerOf(u) * (0.75 + ctx.peace.rng() * 0.5);
      const winner = pa >= pb ? challenger : u;
      const loser = winner === u ? challenger : u;
      const pot = ch.wager * 2, fee = Math.round(pot * 0.05);
      winner.wallet = intOf(winner.wallet) + pot - fee;
      treasuryIn(db, fee, { kind: 'fee', from: 'escrow:arena',
        detail: 'arena escrow fee 5%' });
      recordLedger(db, { kind: 'transfer', from: 'escrow:arena',
        to: winner === u ? ctx.from : ch.from, amount: pot - fee,
        detail: 'arena escrow payout' });
      winner.arena.wins = Math.min(100000,
        intOf(winner.arena.wins, 0, 100000) + 1);
      loser.arena.losses = Math.min(100000,
        intOf(loser.arena.losses, 0, 100000) + 1);
      const swing = clamp(Math.round(24 * (1 -
        1 / (1 + Math.pow(10, ((loser.arena.rating || 1000) -
          (winner.arena.rating || 1000)) / 400)))), 4, 40);
      winner.arena.rating = Math.min(10000,
        intOf(winner.arena.rating, 1000, 10000) + swing);
      loser.arena.rating = Math.max(100,
        intOf(loser.arena.rating, 1000, 10000) - swing);
      ch.replay = `${challenger.name || 'Challenger'} ${Math.round(pa)} vs ${u.name || 'Defender'} ${Math.round(pb)}`;
      return R(`⚔️ *ARENA SETTLED* — replay card: ${ch.replay}\n🏆 *${winner.name || 'Winner'} wins* ${fmt(pot - fee)} from escrow (fee ${fmt(fee)}). Ratings: winner ${winner.arena.rating} (+${swing}) · loser ${loser.arena.rating} (−${swing}) · spectators ${(ch.spectators || []).length}`,
        { buttons: ['.arena rank', '.arena', '.wallet'],
          mentions: [ch.from] });
    }
    if (sub === 'spectate') {
      expire();
      const open = Object.values(store).filter(x => x.state === 'open');
      if (!open.length)
        return R('👁️ No open arena challenge to spectate. Start one: .arena challenge @user <wager>',
          { buttons: ['.arena rank', '.arena'] });
      const ch = open[open.length - 1];
      ch.spectators = [...new Set([...(ch.spectators || []), ctx.from])]
        .slice(0, 20);
      return doorReply(`👁️ *Spectating arena challenge* — escrow ${fmt(ch.wager)} waiting, ${ch.spectators.length} spectator(s), expires in ${waitText(ch.expiresAt - Date.now())} with full refund. The replay card lands on accept.`,
        [ch.to === ctx.from &&
           { label: `⚔️ Accept Arena ${fmt(ch.wager)}`, id: '.arena accept',
             why: 'matches escrow, replay card lands' },
         { label: '🏆 Arena Rank', id: '.arena rank', why: 'ratings and records' },
         { label: '⚔️ Arena', id: '.arena', why: 'open challenges and doors' }
        ].filter(Boolean).slice(0, 3), 'Arena — applied at once');
    }
    if (sub === 'rank' || sub === 'rankings') {
      const rows = Object.entries(db.users || {})
        .filter(([, x]) => x?.arena)
        .map(([jid, x]) => ({ jid, name: x.name || 'Fighter',
          rating: intOf(x.arena.rating, 1000, 10000),
          wins: intOf(x.arena.wins, 0, 100000) }))
        .sort((a, b) => b.rating - a.rating).slice(0, 5);
      return R(`🏆 *ARENA RANKINGS*\n${rows.length ? rows.map((r, i) =>
        `│ ${i + 1}. ${r.name} — rating ${r.rating} · ${r.wins} wins`).join('\n') : '│ No rated fighters yet.'}\nYou: rating ${u.arena.rating} · ${u.arena.wins}W/${u.arena.losses}L · .arena challenge @user <wager>`,
        { buttons: ['.arena', '.duel'] });
    }
    if (sub && sub !== 'status')
      return R(`⚔️ Unknown arena door “${String(ctx.args[0]).slice(0, 40)}” — nothing changed. Doors: challenge · accept · spectate · rank`,
        { buttons: ['.arena rank', '.arena'] });
    expire();
    const open = Object.values(store).filter(x => x.state === 'open');
    return R(`⚔️ *ASYNC ARENA* — rating ${u.arena.rating} · ${u.arena.wins}W/${u.arena.losses}L\nOpen challenges: ${open.length} (escrowed, 24h expiry, full refund)\n▶ .arena challenge @user <wager> · accept · spectate · rank`,
      { buttons: ['.arena rank', '.arena spectate', '.duel'] });
  }, { usage: '.arena [challenge @user <wager>|accept|spectate|rank]' });

// ── 39 Tournaments: cross-group bracket, escrow entries, once ──────
// servercap27: tourney escrow-live law (UX35 sibling) — an open
// bracket is only live with a finite entry, people-only unique
// entrants, a person host among them, and an opening inside 7d.
// Corrupt/stale/legacy rows expire and refund the sanitized entry
// to each person once — never lock escrow, never crown/pay Peace,
// never overwrite a bracket blind.
const normalizeTourney = (ctx, db) => {
  let t = db.tourney;
  if (!t) return null;
  if (typeof t !== 'object' || Array.isArray(t)) {
    db.tourney = { state: 'expired', entry: 0, host: null,
      entrants: [], at: Date.now(), champion: null };
    return db.tourney;
  }
  // next74: escrow cash envelope (mission/lot sibling) — a legacy
  // 1e12 entry refunds/pays at most ₦10M a head, never a trillion pot.
  const entry = intOf(t.entry, 0, 10000000);
  const people = [], dups = [];
  for (const e of (Array.isArray(t.entrants) ? t.entrants : [])) {
    if (!e || typeof e.jid !== 'string' || !e.jid || isPeace(ctx, e.jid) || !existingOperative(ctx.peace, e.jid)) continue;
    if (people.some(x => sameIdentity(db, x.jid, e.jid))) { dups.push(e.jid); continue; }
    people.push({ jid: e.jid,
      name: typeof e.name === 'string' && e.name ? e.name.slice(0, 40) : 'Fighter',
      power: intOf(e.power, 0, 1000000) });
    if (people.length >= 16) break;
  }
  const refund = jid => {
    if (!(entry > 0)) return;
    const u = existingOperative(ctx.peace, jid);
    if (u) u.wallet = intOf(u.wallet) + entry;
    recordLedger(db, { kind: 'transfer', from: 'escrow:tourney',
      to: jid, amount: entry, detail: 'tourney escrow expiry refund' });
  };
  if (t.state === 'expired') { // terminal: refunded once, never again
    t.entry = entry; t.entrants = people; t.champion = null;
    return t;
  }
  if (t.state === 'settled') {
    t.entry = entry; t.entrants = people;
    t.champion = typeof t.champion === 'string' ? t.champion.slice(0, 40) : null;
    return t;
  }
  const now = Date.now();
  const live = t.state === 'open' && entry > 0 && people.length > 0 &&
    t.host && !isPeace(ctx, t.host) &&
    people.some(x => sameIdentity(db, x.jid, t.host)) &&
    typeof t.at === 'number' && Number.isFinite(t.at) &&
    t.at <= now + 60e3 && t.at >= now - 7 * 864e5;
  if (!live) {
    for (const e of people) refund(e.jid);
    t.state = 'expired'; t.entry = entry; t.entrants = people;
    t.champion = null;
    return t;
  }
  for (const jid of dups) refund(jid);
  t.entry = entry; t.entrants = people;
  return t;
};
cmd('tourney', 'jianghu',
  'Tournament: open <entry>, enter, bracket, start — escrow prize, anti-alt guard, settles once',
  ctx => {
    const u = ctx.u, db = ctx.peace.db;
    const sub = (ctx.args[0] || '').toLowerCase();
    const t = normalizeTourney(ctx, db);
    const view = () => {
      if (!t) return R('🏆 No tournament running. Open one: .tourney open <entryFee> — cross-group bracket, escrow prize.',
        { buttons: ['.arena rank', '.tourney open 100000'] });
      const pot = t.entry * t.entrants.length;
      return R(`🏆 *TOURNAMENT* — ${t.state} · entry ${fmt(t.entry)} · entrants ${t.entrants.length}/16 · prize pot ${fmt(pot)} (+treasury top-up)\nBracket seeds by power: ${t.entrants.map((e, i) => `${i + 1}. ${e.name}`).join(' · ') || 'none yet'}\n${t.state === 'open' ? 'Enter: .tourney enter · host starts at 4+: .tourney start' : t.state === 'settled' ? `Champion: ${t.champion} — settled once, prize paid.` : ''}`,
        { buttons: t.state === 'open'
          ? ['.tourney enter', '.tourney start'] : ['.arena rank'] });
    };
    if (!sub || sub === 'bracket' || sub === 'status') return view();
    if (sub === 'open') {
      if (t && t.state === 'open')
        return R('🏆 A tournament is already open — enter it (.tourney enter) or let it settle. Nothing overwritten.',
          { buttons: ['.tourney enter', '.tourney'] });
      const entry = amt(ctx.args[1]);
      if (!(entry > 0)) return R('🏆 Usage: `.tourney open <entryFee>` — your entry escrows immediately, prize = pot + bounded treasury top-up.',
        { buttons: ['.tourney open 100000', '.arena rank'] });
      if (!payWallet(u, entry)) return R(`🏆 Entry ${fmt(entry)} — pocket+bank short.`,
        { buttons: ['.wallet', '.tourney'] });
      db.tourney = { state: 'open', entry, host: ctx.from,
        entrants: [{ jid: ctx.from, name: u.name || 'Host',
          power: powerOf(u) }], at: Date.now(), champion: null };
      recordLedger(db, { kind: 'transfer', from: ctx.from,
        to: 'escrow:tourney', amount: entry, detail: 'tourney entry escrow' });
      return R(`🏆 *TOURNAMENT OPEN* — entry ${fmt(entry)} escrowed, you are seed 1.\nCross-group: anyone enters with .tourney enter (one entry per fighter, alt guard on). Host starts the bracket at 4+ entrants: .tourney start`,
        { buttons: ['.tourney', '.arena rank'] });
    }
    if (sub === 'enter') {
      if (!t || t.state !== 'open') return view();
      if (t.entrants.some(e => e.jid === ctx.from))
        return R('🏆 Already entered — one entry per fighter. Alt entries are refused by the guard; your escrow stands once.',
          { buttons: ['.tourney'] });
      // Anti-alt: brand-new accounts entering a big pot pay a guard
      // deposit that sinks if they win (rigging costs), shown upfront.
      const young = Date.now() - intOf(u.created) < 864e5;
      const guard = young ? t.entry : 0;
      if (t.entrants.length >= 16)
        return R('🏆 Bracket full 16/16 — next tournament after this settles.',
          { buttons: ['.tourney'] });
      if (!payWallet(u, t.entry + guard))
        return R(`🏆 Entry ${fmt(t.entry)}${guard ? ` + alt-guard deposit ${fmt(guard)} (account <1d old)` : ''} — pocket+bank short.`,
          { buttons: ['.wallet', '.tourney'] });
      if (guard) treasuryIn(db, guard, { kind: 'fee', from: ctx.from,
        detail: 'tourney alt-guard deposit' });
      t.entrants.push({ jid: ctx.from, name: u.name || 'Fighter',
        power: powerOf(u) });
      recordLedger(db, { kind: 'transfer', from: ctx.from,
        to: 'escrow:tourney', amount: t.entry,
        detail: 'tourney entry escrow' });
      return R(`🏆 *Entered tournament* — seed ${t.entrants.length}/16, entry ${fmt(t.entry)} escrowed${guard ? `, alt-guard ${fmt(guard)} sunk` : ''}. Bracket: .tourney`,
        { buttons: ['.tourney', '.arena rank'] });
    }
    if (sub === 'start') {
      if (!t) return view();
      if (t.state === 'settled')
        return R(`🏆 Tournament already settled — champion ${t.champion}, prize paid once. Open a new one: .tourney open <entry>`,
          { buttons: ['.tourney open 100000', '.tourney'] });
      if (t.host !== ctx.from)
        return R('🏆 Only the tournament host starts the bracket.',
          { buttons: ['.tourney'] });
      if (t.entrants.length < 4)
        return R(`🏆 Bracket needs 4+ entrants (have ${t.entrants.length}) — entries stay escrowed, invite fighters: .tourney enter`,
          { buttons: ['.tourney', '.arena rank'] });
      t.state = 'settled'; // settle exactly once, before any payout
      let round = [...t.entrants].sort((a, b) => b.power - a.power);
      const lines = [];
      while (round.length > 1) {
        const next = [];
        for (let i = 0; i < Math.floor(round.length / 2); i++) {
          const a = round[i], b = round[round.length - 1 - i];
          const winner = a.power * (0.75 + ctx.peace.rng() * 0.5) >=
            b.power * (0.75 + ctx.peace.rng() * 0.5) ? a : b;
          lines.push(`${a.name} vs ${b.name} → ${winner.name}`);
          next.push(winner);
        }
        if (round.length % 2) next.push(round[Math.floor(round.length / 2)]);
        round = next;
      }
      const champ = round[0];
      t.champion = champ.name;
      const pot = t.entry * t.entrants.length;
      const fee = Math.round(pot * 0.1);
      const topUp = treasuryPay(db, Math.min(1000000, Math.round(pot * 0.25)),
        { kind: 'reward', to: champ.jid, detail: 'tourney treasury top-up' });
      const prize = pot - fee + topUp.paid;
      const champU = existingOperative(ctx.peace, champ.jid);
      champU.wallet = intOf(champU.wallet) + prize;
      champU.arena ??= { rating: 1000, wins: 0, losses: 0 };
      champU.arena.wins = intOf(champU.arena.wins) + 1;
      champU.arena.rating = intOf(champU.arena.rating, 1000) + 30;
      treasuryIn(db, fee, { kind: 'fee', from: 'escrow:tourney',
        detail: 'tourney prize fee 10%' });
      recordLedger(db, { kind: 'transfer', from: 'escrow:tourney',
        to: champ.jid, amount: pot - fee, detail: 'tourney prize payout' });
      return R(`🏆 *TOURNAMENT BRACKET*\n${lines.join('\n')}\n👑 *Champion: ${champ.name}* — prize ${fmt(prize)} (pot ${fmt(pot)} − fee ${fmt(fee)} + treasury top-up ${fmt(topUp.paid)}${topUp.reduced ? ', reduced honestly' : ''}). Settled once.`,
        { buttons: ['.tourney', '.arena rank', '.wallet'],
          mentions: [champ.jid] });
    }
    return R(`🏆 Unknown tourney door “${String(ctx.args[0]).slice(0, 40)}” — nothing changed. Doors: open · enter · start · bracket`,
      { buttons: ['.tourney', '.arena rank'] });
  }, { usage: '.tourney [open <entry>|enter|start|bracket]' });

export const WORLDSIM_COMMANDS = C;
export { powerOf as worldsimPower };
