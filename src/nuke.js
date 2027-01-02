// Tactical nuke event (owner-shared Septorch benchmark 2027-01-01,
// built beyond): a warhead launch opens a real 120-second survival
// window in the group. Every survival route is a live system, not
// flavour text — own bunker item + run-to-shelter, allied-bunker
// guests behind syndicate blast doors (bunker lane shape:
// gang.bunker.guests/blast), Galaxy anti-nuke dome, vault insurance,
// deposit-all banking, syndicate fortress shield. Exposed players
// lose 50% of wallet (bank is safe — banking during the countdown
// is a real move) and wake in ICU, where work/rob/clash/heist are
// blocked until discharge. 25% of burned cash seeds a fallout
// salvage pool; the rest is destroyed (no money printer). Pulse
// tick drives T-60/T-30 warnings + detonation announce; lazy
// resolution on .nuke status covers restarts.
import { recordEvent } from './smdpack.js';
import { recordLedger } from './groupfocus.js';
import { waitText, doorReply } from './corepack.js';

const R = (text, extra = {}) => Array.isArray(extra)
  ? { text, buttons: extra }
  : { text, buttons: [], ...extra };
const C = [];
const cmd = (name, cat, desc, run, opts = {}) => C.push({ name, category: cat, desc, run,
  usage: opts.usage || `.${name}`, aliases: opts.aliases || [],
  ownerOnly: !!opts.ownerOnly, groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly });

export const NUKE_COUNTDOWN_MS = 120_000;
export const NUKESHIELD_PRICE = 75_000_000;
export const NUKESHIELD_MS = 7 * 864e5;
export const BUNKER_PRICE = 287_500_000; // mirrors engine SHOP defence bunker
export const INSURANCE_PRICE = 500_000;   // mirrors engine SHOP defence insurance
export const ICU_DISCHARGE = 5_000_000;
const GROUP_COOLDOWN_MS = 6 * 3600e3;
const LAUNCHER_COOLDOWN_MS = 24 * 3600e3;
// servercap24: live-tail law — corrupt dome/guest/clan-shield/
// fallout/icu rows grant no immunity, salvage, or discharge bill.
const finN = (v, d = 0) => typeof v === 'number' && Number.isFinite(v) ? v : d;
const liveUntil = (v, now = Date.now()) => { const n = finN(v, NaN);
  return n > now && n <= now + 31 * 864e5 ? n : null; };
const poolOf = v => { const n = finN(v, NaN);
  return n > 0 ? Math.min(n, 1e15) : 0; };
const fmt = n => '₦' + Math.round(n || 0).toLocaleString('en-NG');
const tag = jid => '@' + String(jid).split('@')[0];
const secsLeft = n => Math.max(0, Math.ceil((n.detonateAt - Date.now()) / 1000));

// Door junk (next63): a bare-string nukes store threw on
// launch; a strike stamped years out stayed inbound forever.
// Only a plain store and an inbound strike inside its window
// (120s countdown + grace) are live.
const plainObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
export const nukesOf = db => {
  if (!plainObj(db.nukes)) db.nukes = {};
  return db.nukes;
};
export const liveNuke = (db, chat, now = Date.now()) => {
  const n = nukesOf(db)[chat];
  if (!plainObj(n) || n.state !== 'inbound'
      || typeof n.launcher !== 'string'
      || !Number.isFinite(n.detonateAt) || n.detonateAt <= 0
      || n.detonateAt > now + NUKE_COUNTDOWN_MS + 60000)
    return null;
  if (!plainObj(n.sheltered)) n.sheltered = {};
  return n;
};

// Protection census for one player at detonation time. Reads every
// live shape: dome timestamp, allied-bunker guest list, own bunker
// item + sheltered flag, syndicate membership + fortress shield.
const PROT_LABEL = { dome: 'Galaxy Anti-Nuke Dome (100%)', guest: 'allied bunker guest (blast doors)',
  clanshield: 'syndicate fortress shield', bunker: 'own bunker (100%)',
  fortress: 'syndicate fortress blast doors', insured: 'vault insurance (partial)',
  exposed: 'exposed — 50% wallet + ICU' };
export function protectionOf(db, jid, u, nuke, now = Date.now()) {
  const out = prot => ({ ...prot, label: PROT_LABEL[prot.kind] || prot.kind });
  if (!u) return out({ kind: 'exposed' });
  if (liveUntil(u.nukeshieldUntil, now)) return out({ kind: 'dome' });
  for (const g of Object.values(db.gangs || {})) {
    const guest = (g.bunker?.guests || []).find(x => x?.jid === jid && liveUntil(x.until, now));
    if (guest) return out({ kind: 'guest', gang: g });
  }
  const gang = Object.values(db.gangs || {}).find(g => g.members?.includes(jid));
  if (liveUntil(gang?.shieldUntil, now)) return out({ kind: 'clanshield', gang });
  if (nuke?.sheltered?.[jid]) {
    if ((u.items?.bunker || 0) > 0) return out({ kind: 'bunker' });
    if (gang) return out({ kind: 'fortress', gang });
  }
  if (u.insured) return out({ kind: 'insured' });
  return out({ kind: 'exposed' });
}

function launchText(ctx, n) {
  const warhead = n.warhead === 'tsar' ? 'Tsar Bomba' : 'Tactical Nuclear Warhead';
  return [
    `🚨☢️ *TACTICAL NUCLEAR STRIKE INCOMING!* ☢️🚨`,
    ``,
    `${tag(n.launcher)} has authorized and launched a **${warhead}** over this group!`,
    ``,
    `⏱️ *DETONATION COUNTDOWN: 2 MINUTES (120 SECONDS)!*`,
    ``,
    `🏃‍♂️ *SURVIVAL PROTOCOL:*`,
    `• Own a Bunker? RUN TO SAFETY: \`.nuke shelter\` — blast doors, 100% immunity 🚪`,
    `• Allied bunker guest or syndicate fortress shield? Already covered 🛡️`,
    `• Galaxy Anti-Nuke Dome (\`.nukeshield\`, ${fmt(NUKESHIELD_PRICE)}/7 days)? 100% Blast Immunity 🛡️`,
    `• No bunker? Rush the shop: \`.buy bunker\` (*${fmt(BUNKER_PRICE)}*) before impact!`,
    `• Vault Insurance (\`.buy insurance\`, ${fmt(INSURANCE_PRICE)})? 80% payout protection + free ICU triage 📑`,
    `• Bank it: \`.deposit all\` — the blast burns pocket cash, the vault survives 🏦`,
    `• Anyone caught outside without a Bunker, Dome, or insurance loses **50% OF WALLET** & gets sent to ICU!`,
    ``,
    `⚠️ _Sirens blaring... 120 seconds until total annihilation!_`,
  ].join('\n');
}
const survivalButtons = () => [
  { label: '🚪 Run to bunker', id: '.nuke shelter' },
  { label: '🏦 Deposit all', id: '.deposit all' },
  { label: '📑 Buy insurance', id: '.buy insurance' },
  { label: '🛡️ Anti-nuke dome', id: '.nukeshield' },
  { label: '☢️ Strike status', id: '.nuke status' },
];

// Resolve a due detonation. Caller must be inside the chat's realm
// scope (command handler already is; pulse wraps withChatScope).
export function resolveNuke(peace, chat, now = Date.now()) {
  const db = peace.db;
  const n = liveNuke(db, chat);
  if (!n || now < n.detonateAt) return null;
  n.state = 'detonated'; n.detonatedAt = now;
  const users = db.users || {};
  const roster = new Set([
    ...Object.keys(db.groups?.[chat]?.activity && typeof db.groups[chat].activity === 'object' && !Array.isArray(db.groups[chat].activity) ? db.groups[chat].activity : {}),
    ...Object.keys(n.sheltered || {}), n.launcher,
  ]);
  const tsar = n.warhead === 'tsar';
  const icuMs = (tsar ? 4 : 2) * 3600e3;
  const lines = [], casualties = [], mentions = [];
  let burned = 0, immune = 0;
  const blastSpent = new Set();
  for (const jid of roster) {
    const u = users[jid];
    if (!u) continue;
    if (jid === n.launcher) { immune++; continue; }
    const prot = protectionOf(db, jid, u, n, now);
    const name = u.name || tag(jid);
    if (['dome', 'bunker', 'clanshield'].includes(prot.kind)) { immune++; continue; }
    if (prot.kind === 'guest' || prot.kind === 'fortress') {
      const g = prot.gang;
      if (g && !blastSpent.has(g.id || g.name)) {
        blastSpent.add(g.id || g.name);
        if (g.bunker && g.bunker.blast > 0) g.bunker.blast--;
      }
      if (prot.kind === 'guest' || (g?.bunker?.blast ?? 1) >= 0 && prot.kind === 'fortress' && g?.bunker) {
        // fortress members shelter behind doors; a spent charge was
        // already deducted above, doors alone still hold vs one blast
        immune++; continue;
      }
      immune++; continue;
    }
    if (prot.kind === 'insured') {
      const pct = tsar ? 0.25 : 0.10; // Tsar pierces half the cover
      const loss = Math.floor(u.wallet * pct);
      u.wallet -= loss; burned += loss; u.insured = false;
      lines.push(`📑 ${name} — insurance paid out: lost only ${fmt(loss)} (${Math.round(pct * 100)}%), free ICU triage, walked out.`);
      recordEvent(db, { type: 'nuke.insured', from: jid, amount: -loss, detail: chat });
      continue;
    }
    const loss = Math.floor(u.wallet * 0.5);
    u.wallet -= loss; burned += loss;
    u.icuUntil = now + icuMs; u.injured = 'nuke';
    casualties.push(jid); mentions.push(jid);
    lines.push(`☢️ ${tag(jid)} caught outside — lost ${fmt(loss)} (50% of wallet), ICU until discharge (\`.icu\`).`);
    recordEvent(db, { type: 'nuke.casualty', from: jid, amount: -loss, detail: chat });
  }
  n.falloutPool = Math.round(burned * 0.25);
  if (burned > 0) recordLedger(db, { kind: 'burn', from: 'nuke:blast',
    to: 'treasury:burn', amount: burned - n.falloutPool,
    detail: `nuke burn ${chat}`,
    legs: [{ account: 'nuke:blast', delta: -burned },
      { account: 'treasury:burn', delta: burned - n.falloutPool },
      { account: 'fallout:pool', delta: n.falloutPool }] });
  n.falloutUntil = now + 24 * 3600e3;
  n.casualties = casualties.length;
  // Launcher consequences: heat + bounty, never loot (no printer).
  const lu = users[n.launcher];
  if (lu?.jianghu) { lu.jianghu.bounty = (lu.jianghu.bounty || 0) + 2;
    lu.jianghu.chaos = (lu.jianghu.chaos || 0) + 1; }
  const lgang = Object.values(db.gangs || {}).find(g => g.members?.includes(n.launcher));
  if (lgang) lgang.heat = Math.min(100, (lgang.heat || 0) + 25);
  recordEvent(db, { type: 'nuke.detonated', from: n.launcher, amount: -burned, detail: chat });
  peace.save();
  const text = [
    `💥☢️ *DETONATION!* ☢️💥`,
    `${tag(n.launcher)}'s ${tsar ? 'Tsar Bomba' : 'tactical warhead'} just erased the skyline.`,
    `🛡️ Immune behind doors/dome/shield: *${immune}* · ☢️ Casualties: *${casualties.length}*`,
    ...lines.slice(0, 15),
    ...(lines.length > 15 ? [`…and ${lines.length - 15} more in the fallout.`] : []),
    `🔥 Burned: ${fmt(burned)} · ☢️ Fallout salvage pool: *${fmt(n.falloutPool)}* for 24h — \`.nuke salvage\``,
    `🏥 Casualties: \`.icu\` for discharge. Launcher heat +25, bounty +2.`,
  ].join('\n');
  return { text, mentions: mentions.slice(0, 10), buttons: [
    { label: '☢️ Salvage fallout', id: '.nuke salvage' },
    { label: '🏥 ICU', id: '.icu' },
    { label: '💰 Wallet', id: '.wallet' },
  ] };
}

// Pulse hook: countdown warnings + detonation announce for every
// inbound strike, opted-in or not (the group launched it).
export async function nukePulse(peace, send, now = Date.now()) {
  for (const [chat, n] of Object.entries(nukesOf(peace.db))) {
    if (!n || n.state !== 'inbound') continue;
    const left = Math.ceil((n.detonateAt - now) / 1000);
    if (left > 0 && left <= 60 && !n.warned60) {
      n.warned60 = true;
      try { await send(chat, `🚨☢️ *60 SECONDS TO DETONATION!* ☢️🚨\n` +
        `Run: \`.nuke shelter\` · \`.deposit all\` · \`.buy insurance\` · \`.nukeshield\` — outside = 50% wallet + ICU!`); } catch {}
    } else if (left > 0 && left <= 30 && !n.warned30) {
      n.warned30 = true;
      try { await send(chat, `🚨☢️ *30 SECONDS!* Last move: \`.nuke shelter\` or \`.deposit all\` NOW.`); } catch {}
    }
    if (now >= n.detonateAt) {
      const out = peace.withChatScope(chat, true, () => resolveNuke(peace, chat, now));
      if (out) { try { await send(chat, out.text); } catch {} }
    }
  }
}

function statusText(ctx, n) {
  if (!n) {
    const last = nukesOf(ctx.peace.db)[ctx.chat];
    if (last?.state === 'detonated')
      return R(`☢️ *Fallout zone* — last detonation by ${tag(last.launcher)}, ` +
        `${last.casualties || 0} casualties. Salvage pool ${fmt(poolOf(last.falloutPool))} ` +
        `${liveUntil(last.falloutUntil) ? 'open' : 'expired'}.\n` +
        `Arm up: Sarmat/Tsar in \`.shop weapons\`, then \`.nuke\`.`,
        [{ label: '☢️ Salvage fallout', id: '.nuke salvage' },
         { label: '🔫 Weapons shop', id: '.shop weapons' },
         { label: '🛡️ Anti-nuke dome', id: '.nukeshield' }]);
    return R(`☢️ *No strike inbound.* Launch needs a warhead — Sarmat ☢️ or Tsar Bomba 💥 from \`.shop weapons\` — then \`.nuke\` opens a 120-second survival window over this group.\n` +
      `Defence first: \`.buy bunker\` · \`.nukeshield\` · \`.buy insurance\`.`,
      [{ label: '🔫 Weapons shop', id: '.shop weapons' },
       { label: '🛡️ Anti-nuke dome', id: '.nukeshield' },
       { label: '🛒 Defence shop', id: '.shop defence' }]);
  }
  const prot = protectionOf(ctx.peace.db, ctx.from, ctx.u, n);
  const mine = prot.kind === 'exposed'
    ? '⚠️ *You are EXPOSED* — 50% wallet + ICU at impact.'
    : `✅ You are covered — ${prot.label}.`;
  return R(`🚨☢️ *STRIKE INBOUND* — ${secsLeft(n)} SECONDS to detonation!\n` +
    `Launcher ${tag(n.launcher)} · warhead ${n.warhead} · sheltered ${Object.keys(n.sheltered || {}).length}\n${mine}\n` +
    `Moves: \`.nuke shelter\` · \`.deposit all\` · \`.buy insurance\` · \`.nukeshield\``,
    survivalButtons());
}

cmd('nuke', 'economy',
  'Tactical nuke event: launch (warhead) / shelter / status / abort / salvage — 120s survival window',
  ctx => {
    const db = ctx.peace.db, sub = (ctx.args[0] || '').toLowerCase();
    // Lazy resolution: a restart during countdown still detonates.
    const due = resolveNuke(ctx.peace, ctx.chat);
    if (due && sub !== 'salvage') return R(due.text, { buttons: due.buttons, mentions: due.mentions });
    const n = liveNuke(db, ctx.chat);
    if (sub === 'status' || sub === 'info') return statusText(ctx, n);
    if (sub === 'shelter' || sub === 'hide' || sub === 'run') {
      if (!n) return R('🚪 No strike inbound — nothing to shelter from. Defence check: `.nukeshield` · `.shop defence`',
        [{ label: '🛡️ Anti-nuke dome', id: '.nukeshield' }, { label: '🛒 Defence shop', id: '.shop defence' }]);
      const prot = protectionOf(db, ctx.from, ctx.u, n);
      if (['dome', 'guest', 'clanshield'].includes(prot.kind))
        return R(`🛡️ Already covered — ${prot.label} — ${secsLeft(n)}s to impact, stay put.`, survivalButtons());
      const gang = Object.values(db.gangs || {}).find(g => g.members?.includes(ctx.from));
      if ((ctx.u.items?.bunker || 0) > 0 || gang) {
        (n.sheltered ??= {})[ctx.from] = true; ctx.peace.save();
        return R((ctx.u.items?.bunker || 0) > 0
          ? `🛡️🚪 *BLAST DOORS SEALED!* ${ctx.name} is inside their Bunker — 100% immunity. ${secsLeft(n)}s to impact.`
          : `🛡️🚪 *SYNDICATE FORTRESS SHELTER!* ${ctx.name} pulled behind ${gang.name} blast doors. ${secsLeft(n)}s to impact.`,
          survivalButtons());
      }
      return R(`⚠️ *No bunker to run to, ${ctx.name}!* ${secsLeft(n)} seconds left — pick a move NOW:\n` +
        `• \`.buy bunker\` (${fmt(BUNKER_PRICE)}) then \`.nuke shelter\`\n` +
        `• \`.buy insurance\` (${fmt(INSURANCE_PRICE)}) — 80% protection + free triage\n` +
        `• \`.deposit all\` — bank survives, pocket burns\n` +
        `• 🔐 \`.clan vault deposit all\` — clan personal vault is nuke-immune (only clan war/raid can breach)\n` +
        `• \`.nukeshield\` dome (${fmt(NUKESHIELD_PRICE)}) — 100% immunity`,
        survivalButtons());
    }
    if (sub === 'abort' || sub === 'standdown') {
      if (!n) return R('☢️ No strike inbound to abort.', survivalButtons());
      if (ctx.from !== n.launcher && !ctx.isAdmin && !ctx.isOwner)
        return R(`🚫 Only the launcher, an admin, or the owner can abort — ${secsLeft(n)}s left. Shelter instead.`,
          survivalButtons());
      if (secsLeft(n) <= 10 && !ctx.isOwner)
        return R('🚨 Too late — warhead is terminal, under 10 seconds. SHELTER NOW.', survivalButtons());
      delete nukesOf(db)[ctx.chat]; ctx.peace.save();
      return R(`🕊️ *STRIKE ABORTED* — ${tag(ctx.from)} stood the warhead down with ${secsLeft(n)}s to spare. The warhead is spent; nobody burns.`,
        [{ label: '💰 Wallet', id: '.wallet' }, { label: '🛡️ Anti-nuke dome', id: '.nukeshield' }]);
    }
    if (sub === 'salvage') {
      const last = nukesOf(db)[ctx.chat];
      if (!last || last.state !== 'detonated' || !poolOf(last.falloutPool) || !liveUntil(last.falloutUntil))
        return R('☢️ No fallout pool open here. Salvage opens for 24h after a detonation.',
          [{ label: '☢️ Strike status', id: '.nuke status' }, { label: '💼 Work', id: '.work' }]);
      if (liveUntil(ctx.u.icuUntil))
        return R('🏥 You are in ICU — discharge first (`.icu`), then salvage.', 
          [{ label: '🏥 ICU', id: '.icu' }]);
      const left = (ctx.u.last?.salvage || 0) + 3600e3 - Date.now();
      if (left > 0) { const pool = poolOf(last.falloutPool);
        return doorReply(`⏳ *Salvage crew resting* — ${waitText(left)} left on the 1h ` +
          `crew clock. The fallout pool still holds ${fmt(pool)} and your next run ` +
          `takes ${fmt(Math.min(pool, Math.max(1000, Math.floor(pool * 0.10))))} of it ` +
          `when the clock clears. Earn meanwhile:`,
          [{ label: '💼 Work', id: '.work', why: 'Wages while the crew rests' },
           { label: '💰 Wallet', id: '.wallet', why: 'What you already hold' }],
          '☢️ Salvage doors'); }
      const pool = poolOf(last.falloutPool);
      const take = Math.max(1000, Math.floor(pool * 0.10));
      const paid = Math.min(take, pool);
      last.falloutPool -= paid; ctx.u.wallet += paid;
      recordLedger(db, { kind: 'loot', from: 'fallout:pool',
        to: ctx.from, amount: paid, detail: 'fallout salvage' });
      (ctx.u.last ??= {}).salvage = Date.now();
      const rad = ctx.peace.rng() < 0.2;
      if (rad) ctx.u.icuUntil = Date.now() + 30 * 60000;
      ctx.peace.save();
      return R(`☢️ *Fallout salvage:* +${fmt(paid)} from the pool (${fmt(last.falloutPool)} left).` +
        (rad ? `\n🤢 Radiation sickness — ICU 30m. \`.icu\` to discharge.` : ''),
        [{ label: '💰 Wallet', id: '.wallet' }, { label: '🏥 ICU', id: '.icu' }]);
    }
    if (sub && sub !== 'launch') return statusText(ctx, n);
    // Launch.
    if (n) return R(`🚨☢️ A strike is already inbound — *${secsLeft(n)} SECONDS* to detonation! Shelter, bank, or insure NOW.`,
      survivalButtons());
    if (liveUntil(ctx.u.icuUntil))
      return R('🏥 You are in ICU — no launching from a hospital bed. `.icu` to discharge.',
        [{ label: '🏥 ICU', id: '.icu' }]);
    const last = nukesOf(db)[ctx.chat];
    if (!ctx.isOwner && last?.detonatedAt && Date.now() - last.detonatedAt < GROUP_COOLDOWN_MS) {
      const salvageCooling = (ctx.u.last?.salvage || 0) + 3600e3 > Date.now();
      return doorReply(`☢️ *Fallout still hot* — this group was struck recently and the ` +
        `6h group clock has ${waitText(last.detonatedAt + GROUP_COOLDOWN_MS - Date.now())} ` +
        `left, so no second warhead lands on the same ashes. ` +
        (poolOf(last.falloutPool) ? `The pool still holds ${fmt(last.falloutPool)}. ` : '') +
        `Meanwhile:`,
        [salvageCooling ? null
          : { label: '☢️ Salvage fallout', id: '.nuke salvage', why: 'Take from the pool now' },
         { label: '💼 Work', id: '.work', why: 'Wages while fallout cools' },
         { label: '🛡️ Anti-nuke dome', id: '.nukeshield', why: 'Be ready next time' }],
        '☢️ Fallout doors'); }
    if (!ctx.isOwner && (ctx.u.last?.nuke || 0) + LAUNCHER_COOLDOWN_MS > Date.now())
      return doorReply(`⏳ *Launch authority cooling* — ` +
        `${waitText((ctx.u.last.nuke + LAUNCHER_COOLDOWN_MS) - Date.now())} left on your ` +
        `24h launcher clock; one hand does not end the world twice a day. Meanwhile:`,
        [{ label: '☢️ Strike status', id: '.nuke status', why: 'What hangs over this group' },
         { label: '💼 Work', id: '.work', why: 'Wages while authority cools' },
         { label: '🛡️ Anti-nuke dome', id: '.nukeshield', why: 'Defence before offence' }],
        '☢️ Launcher doors');
    let warhead = null;
    if ((ctx.u.items?.sarmat || 0) > 0) warhead = 'sarmat';
    else if ((ctx.u.items?.tsar || 0) > 0) warhead = 'tsar';
    else if (ctx.isOwner) warhead = 'sarmat';
    if (!warhead)
      return R(`☢️ *No warhead, no launch.* You need a Sarmat ☢️ (₦750,000,000) or Tsar Bomba 💥 (₦3,000,000,000) from \`.shop weapons\` — launching consumes it and opens a 120-second survival window over this group.\n` +
        `Tsar pierces half of insurance cover and puts casualties in ICU 4h.`,
        [{ label: '🔫 Weapons shop', id: '.shop weapons' },
         { label: '🛡️ Anti-nuke dome', id: '.nukeshield' }]);
    if (ctx.u.items?.[warhead] > 0) ctx.u.items[warhead]--;
    const strike = { state: 'inbound', launcher: ctx.from, warhead,
      launchedAt: Date.now(), detonateAt: Date.now() + NUKE_COUNTDOWN_MS,
      sheltered: {}, warned60: false, warned30: false };
    nukesOf(db)[ctx.chat] = strike;
    (ctx.u.last ??= {}).nuke = Date.now();
    recordEvent(db, { type: 'nuke.launched', from: ctx.from, detail: warhead });
    ctx.peace.save();
    return R(launchText(ctx, strike),
      { buttons: survivalButtons(), mentions: [ctx.from] });
  }, { groupOnly: true, usage: '.nuke [shelter|status|abort|salvage]' });

cmd('nukeshield', 'economy',
  'Galaxy Anti-Nuke Dome: 100% blast immunity, 7 days',
  ctx => {
    const sub = (ctx.args[0] || '').toLowerCase();
    if (ctx.args.length > 1 || (sub && !['buy', 'status'].includes(sub)))
      return R(`⚠️ Unknown “${ctx.args.join(' ').slice(0, 40)}” — nothing bought. Usage: .nukeshield [buy|status]`);
    const until = liveUntil(ctx.u.nukeshieldUntil) || 0;
    if (sub === 'status' || (sub !== 'buy' && until > Date.now())) {
      const days = Math.max(0, (until - Date.now()) / 864e5);
      return R(until > Date.now()
        ? `🛡️ *Galaxy Anti-Nuke Dome ACTIVE* — 100% blast immunity, ${days.toFixed(1)} days left.\nRenew any time: \`.nukeshield buy\` extends 7 days (${fmt(NUKESHIELD_PRICE)}).`
        : `🛡️ *No dome.* The Galaxy Anti-Nuke Dome gives 100% blast immunity for 7 days — ${fmt(NUKESHIELD_PRICE)}.\nBuy: \`.nukeshield buy\` or \`.buy nukeshield\`. Cheaper cover: \`.buy insurance\` (${fmt(INSURANCE_PRICE)}).`,
        [{ label: '🛡️ Buy dome', id: '.nukeshield buy' },
         { label: '📑 Buy insurance', id: '.buy insurance' },
         { label: '☢️ Strike status', id: '.nuke status' }]);
    }
    // Dome stacking cap (next85): renewing past 28d would cross
    // the 31d live-tail window and cancel the paid dome.
    if (until - Date.now() > 21 * 864e5)
      return R(`🛡️ *Dome at cap* — ${((until - Date.now()) / 864e5).toFixed(1)} days of immunity already banked (28-day cap). Nothing charged; renew when 21 or fewer days remain: \`.nukeshield status\``,
        [{ label: '🛡️ Dome status', id: '.nukeshield status' },
         { label: '💰 Wallet', id: '.wallet' }]);
    if (ctx.u.wallet + ctx.u.bank < NUKESHIELD_PRICE)
      return R(`🛡️ Dome costs ${fmt(NUKESHIELD_PRICE)} — pocket ${fmt(ctx.u.wallet)} + bank ${fmt(ctx.u.bank)}. Insurance is the budget cover: \`.buy insurance\` (${fmt(INSURANCE_PRICE)}).`,
        [{ label: '📑 Buy insurance', id: '.buy insurance' }, { label: '💰 Wallet', id: '.wallet' }]);
    const pull = Math.max(0, NUKESHIELD_PRICE - ctx.u.wallet);
    if (pull > 0) { ctx.u.bank -= pull; ctx.u.wallet += pull; }
    ctx.u.wallet -= NUKESHIELD_PRICE;
    ctx.u.nukeshieldUntil = Math.max(Date.now(), until) + NUKESHIELD_MS; // until is live-or-0
    ctx.peace.save();
    return R(`🛡️ *Galaxy Anti-Nuke Dome raised!* 100% blast immunity for 7 days${pull ? ` (pulled ${fmt(pull)} from bank)` : ''}. Wallet: ${fmt(ctx.u.wallet)}`,
      [{ label: '☢️ Strike status', id: '.nuke status' }, { label: '💰 Wallet', id: '.wallet' }]);
  }, { usage: '.nukeshield [buy|status]' });

cmd('icu', 'economy',
  'ICU: status, pay discharge, or visit @ally to pay their bill',
  ctx => {
    const sub = (ctx.args[0] || '').toLowerCase();
    const inIcu = u => !!liveUntil(u?.icuUntil);
    const leftMin = u => Math.ceil((u.icuUntil - Date.now()) / 60000);
    if (sub === 'visit' || ctx.mentions[0]) {
      const targetJid = ctx.mentions[0];
      const t = targetJid ? ctx.peace.db.users[targetJid] : null;
      if (!t) return R('🏥 Visit who? `.icu visit @ally` pays their discharge bill.',
        [{ label: '🏥 My ICU status', id: '.icu' }]);
      if (!inIcu(t)) return R(`🏥 ${t.name} is not in ICU — no bill to pay.`,
        [{ label: '🏥 My ICU status', id: '.icu' }]);
      if (ctx.u.wallet + ctx.u.bank < ICU_DISCHARGE)
        return R(`🏥 Discharge bill is ${fmt(ICU_DISCHARGE)} — you hold ${fmt(ctx.u.wallet + ctx.u.bank)}.`,
          [{ label: '💰 Wallet', id: '.wallet' }]);
      const pull = Math.max(0, ICU_DISCHARGE - ctx.u.wallet);
      if (pull > 0) { ctx.u.bank -= pull; ctx.u.wallet += pull; }
      ctx.u.wallet -= ICU_DISCHARGE;
      t.icuUntil = 0; delete t.injured; ctx.peace.save();
      return R(`🏥💚 ${ctx.name} paid ${t.name}'s ICU bill (${fmt(ICU_DISCHARGE)}) — discharged and back on their feet!`,
        { buttons: [{ label: '💰 Wallet', id: '.wallet' }, { label: '💼 Work', id: '.work' }],
          mentions: [targetJid] });
    }
    if (!inIcu(ctx.u))
      return R(`🏥 *Not in ICU, ${ctx.name}.* Blast casualties land here: work/rob/clash/heist blocked until discharge (${fmt(ICU_DISCHARGE)}) or the stay ends.\nCover up: \`.nukeshield\` · \`.buy insurance\` · \`.buy bunker\`.`,
        [{ label: '🛡️ Anti-nuke dome', id: '.nukeshield' },
         { label: '📑 Buy insurance', id: '.buy insurance' }]);
    if (sub === 'discharge' || sub === 'pay' || sub === 'leave') {
      if (ctx.u.wallet + ctx.u.bank < ICU_DISCHARGE)
        return R(`🏥 Discharge bill ${fmt(ICU_DISCHARGE)} — you hold ${fmt(ctx.u.wallet + ctx.u.bank)}. Stay ends in ${leftMin(ctx.u)}m, or an ally pays: \`.icu visit @you\`.`,
          [{ label: '💰 Wallet', id: '.wallet' }]);
      const pull = Math.max(0, ICU_DISCHARGE - ctx.u.wallet);
      if (pull > 0) { ctx.u.bank -= pull; ctx.u.wallet += pull; }
      ctx.u.wallet -= ICU_DISCHARGE;
      ctx.u.icuUntil = 0; delete ctx.u.injured; ctx.peace.save();
      return R(`🏥✅ Discharged — bill ${fmt(ICU_DISCHARGE)} paid. Wallet: ${fmt(ctx.u.wallet)}. Back to work.`,
        [{ label: '💼 Work', id: '.work' }, { label: '💰 Wallet', id: '.wallet' }]);
    }
    return R(`🏥 *ICU — ${ctx.name}* · ${leftMin(ctx.u)}m left of the stay.\n` +
      `Work/rob/clash/heist are blocked from a hospital bed.\n` +
      `Discharge now: \`.icu discharge\` (${fmt(ICU_DISCHARGE)}) · or an ally visits: \`.icu visit @you\`.`,
      [{ label: '🏥 Pay discharge', id: '.icu discharge' },
       { label: '💰 Wallet', id: '.wallet' }]);
  }, { usage: '.icu [discharge|visit @ally]' });

export const NUKE_COMMANDS = C;
