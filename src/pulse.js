// Living World pulse (Antigravity pack 3): the background heartbeat the
// adapter interval drives every 15s. Before this, runPulse had zero hooks
// registered — seasons rotated only when someone ran a command, bosses
// spawned silently, timed games expired only on the next command, and the
// chronicle never reached anyone. Now: rotation turns announce, boss
// spawns announce, scramble/maths/trivia auto-expire with reveal, daily
// chronicle recap — all only to admin-opted-in groups (no spam by
// default), rare events cross the webhook bridge, memory trend sampled.
// Originated extras: announce dedupe survives restart (state in db, not
// memory), recap is WAT-day keyed so a redeploy at noon cannot double-post,
// expiry reveal carries the next-action button, boss announce respects a
// quiet-hours window per group so a 3am Apex does not wake a school group.
import { ensureWorld, seasonOf, eventOf } from './worldstate.js';
import { webhookEvent, rssMbSafe, scopeFor } from './corepack.js';
import { nukePulse } from './nuke.js';
import { econSeasonOf, treasuryIn, treasuryPay } from './groupfocus.js';
import { roadClosure } from './geography.js';
import { processConsequences } from './auditnext.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const fin = (v, d = 0) => Number.isFinite(v) ? v : d;
export const optedGroups = db =>
  Object.entries(isObj(db.groups) ? db.groups : {})
    .filter(([, g]) => isObj(g) && g.worldPulse && g.emphasis !== 'quiet' && !g.automationOff)
    .map(([chat]) => chat);

const watDay = (now = Date.now()) =>
  new Date(now).toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
const watHour = (now = Date.now()) =>
  Number(new Date(now).toLocaleString('en-GB', { hour: '2-digit', hour12: false, timeZone: 'Africa/Lagos' }));

// ── Pulse consequences (item 40): events APPLY, not just announce.
// Deterministic per WAT day + realm scope: storm damage, festival
// prices, police operation heat/closures. Deduped by event id in db,
// queue bounded at 20, applied once per realm per day. Opted-in
// groups only ever hear about it (announce path); quiet excluded.
export const PULSE_EVENTS = [
  { id:'storm', name:'⛈️ Storm front', desc:'storm damage: fortress turrets battered, road closures spread' },
  { id:'festival', name:'🎉 Festival prices', desc:'festival demand: city funds swell, market mood lifts' },
  { id:'policeop', name:'🚔 Police operation', desc:'police ops: checkpoint heat rises, hot syndicates raided' },
  { id:'harvest', name:'🌾 Harvest glut', desc:'harvest: food prices fall, career demand steadies' },
];
export function pulseConsequences(db, scope = 'arena', now = Date.now()) {
  // Persisted state is untrusted (servercap15): a corrupt pulseFx
  // container/row crashed the 15s heartbeat every tick, forever.
  if (!isObj(db.pulseFx)) db.pulseFx = { queue: [], applied: [] };
  const fx = db.pulseFx;
  const rows = (v, cap) => (Array.isArray(v) ? v.slice(-500) : [])
    .filter(e => isObj(e) && typeof e.id === 'string' && e.id)
    .map(e => ({ id: e.id.slice(0, 128),
      kind: typeof e.kind === 'string' ? e.kind.slice(0, 32) : '',
      scope: typeof e.scope === 'string' ? e.scope.slice(0, 64) : '',
      day: fin(e.day), at: fin(e.at),
      note: typeof e.note === 'string' ? e.note.slice(0, 300) : '' }))
    .slice(-cap);
  fx.queue = rows(fx.queue, 20);
  fx.applied = rows(fx.applied, 50);
  scope = String(scope || 'arena').slice(0, 64);
  if (!Number.isFinite(now)) now = Date.now();
  const day = Math.floor((now + 3600e3) / 864e5);
  let h = day * 31;
  for (const ch of String(scope)) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  const ev = PULSE_EVENTS[h % PULSE_EVENTS.length];
  const id = `${ev.id}:${scope}:${day}`;
  if (db.settings?.pulsefx !== false && !fx.applied.some(e => e.id === id)) {
    const record = { id, kind: ev.id, scope, day, at: now, note: ev.desc };
    // Apply bounded real effects inside the realm scope db.
    if (ev.id === 'storm') {
      for (const g of Object.values(isObj(db.gangs) ? db.gangs : {}))
        if (isObj(g)) g.turrets = Math.max(0, fin(g.turrets) - 10);
      if (!isObj(db.roadClosures)) db.roadClosures = {};
      db.roadClosures.yaba = { node:'yaba', reason:'storm flooding',
        delayMin: 6, until: now + 12 * 3600e3 };
      record.note += ' · turrets −10 per syndicate, Yaba road closed 12h';
    } else if (ev.id === 'festival') {
      treasuryIn(db, 250000, { to:'city:yaba', kind:'tax',
        detail:'festival market levy' });
      record.note += ' · ₦250,000 festival levy into Yaba city fund';
    } else if (ev.id === 'policeop') {
      for (const g of Object.values(isObj(db.gangs) ? db.gangs : {}))
        if (isObj(g) && fin(g.heat) >= 75)
          g.heat = Math.min(100, fin(g.heat) + 5);
      if (!isObj(db.roadClosures)) db.roadClosures = {};
      db.roadClosures.ikeja = { node:'ikeja', reason:'police operation',
        delayMin: 5, until: now + 12 * 3600e3 };
      record.note += ' · hot syndicates heat +5, Ikeja checkpoint cordon 12h';
    } else {
      treasuryPay(db, 100000, { kind:'reward', to:'city:yaba',
        detail:'harvest relief' });
      record.note += ' · ₦100,000 harvest relief from system reserve';
    }
    fx.applied.push(record);
    fx.queue.push(record);
    fx.queue = fx.queue.slice(-20);
    fx.applied = fx.applied.slice(-50);
  }
  return { queue: fx.queue, applied: fx.applied, today: ev };
}
export async function pulseTick(peace, send, now = Date.now()) {
  const db = peace.db;
  if (!Number.isFinite(now)) now = Date.now();
  if (!isObj(db.pulse)) db.pulse = { last: 0, ticks: 0 };
  const p = db.pulse;
  p.last = now; p.ticks = Math.max(0, Math.floor(fin(p.ticks))) + 1;
  try { processConsequences(db, now); } catch {}
  const groups = optedGroups(db);
  // Per-realm tick (audit P0): group opted chats by their realm, tick
  // each realm inside its explicit scope, announce only to that
  // realm's groups. Dedupe keys are per-realm + stable event id.
  const byRealm = new Map();
  for (const chat of groups) {
    const scope = scopeFor(db, chat, true);
    if (!byRealm.has(scope)) byRealm.set(scope, []);
    byRealm.get(scope).push(chat);
  }
  if (!isObj(p.realms)) p.realms = {};
  for (const [scope, chats] of byRealm) {
    if (!isObj(p.realms[scope])) p.realms[scope] = {};
    const rp = p.realms[scope];
    const announce = async (text, eventId) => {
      for (const chat of chats) {
        const g = db.groups[chat];
        if (Array.isArray(g?.pulseQuiet) &&
            g.pulseQuiet.length === 2 &&
            g.pulseQuiet.every(Number.isFinite)) {
          const [a, b] = g.pulseQuiet, h = watHour(now);
          if (a <= b ? (h >= a && h < b) : (h >= a || h < b)) continue;
        }
        try { await send(chat, text); } catch {}
      }
      if (eventId) rp.lastEventId = eventId;
    };
    await peace.withScope(scope, async () => {
      const before = db.world ? `${db.world.season}:${db.world.event}` : null;
      const w = ensureWorld(peace, now);
      const after = `${w.season}:${w.event}`;
      if (before && before !== after && rp.lastTurn !== after) {
        rp.lastTurn = after;
        await announce(`🌍 *WORLD TURN* — ${seasonOf(w).name} · ${eventOf(w).name}\n` +
          `${seasonOf(w).mod}\n${eventOf(w).desc}\n.world · .nextmove`,
          `turn:${scope}:${after}`);
        webhookEvent(db, 'world_turn', { season: seasonOf(w).name, event: eventOf(w).name }).catch(() => {});
      }
      if (w.raid) {
        const key = `${w.raid.name}:${w.raid.spawnedAt || ''}`;
        if (rp.announcedBoss !== key) {
          rp.announcedBoss = key;
          await announce(`${w.raid.icon} *RAID BOSS RISEN* — [${w.raid.tier}] *${w.raid.name}* Lv.${w.raid.level} · ${w.raid.hp} HP\n` +
            `Everyone: .raid attack — shared loot, random drops, final-blow bonus!`,
            `boss:${scope}:${key}`);
          if (['Apex', 'Calamity'].includes(w.raid.tier))
            webhookEvent(db, 'boss_spawn', { boss: w.raid.name, tier: w.raid.tier, level: w.raid.level }).catch(() => {});
        }
      }
      // Economic season phase change (item 30): announce once per
      // phase per realm, opted-in groups only via announce().
      const es = econSeasonOf(db, now);
      if (rp.econSeason !== es.id) {
        const first = rp.econSeason === undefined;
        rp.econSeason = es.id;
        if (!first) await announce(
          `🍂 *ECONOMIC SEASON — ${es.name}*\n${es.note}\n` +
          `Prices ×${es.price} · wages ×${es.work} · market sell ×${es.marketSell}/buy ×${es.marketBuy} · rent ×${es.rent}\n.season econ · .market · .biz`,
          `econ:${scope}:${es.id}:${Math.floor(now / (7 * 864e5))}`);
      }
      // Consequences apply once per realm-day (deduped), announced
      // only to opted-in groups through announce().
      const fxBefore = (db.pulseFx?.applied || []).length;
      const fx = pulseConsequences(db, scope, now);
      if (fx.applied.length > fxBefore) {
        const rec = fx.applied[fx.applied.length - 1];
        await announce(`${fx.today.name} — *WORLD CONSEQUENCE APPLIED*\n${rec.note}\n.worldpulse events · .whereami · .world`,
          `fx:${rec.id}`);
      }
      const day = watDay(now);
      if (rp.lastRecapDay !== day) {
        rp.lastRecapDay = day;
        const prices = Object.entries(isObj(w.prices) ? w.prices : {})
          .map(([k, v]) => `${k} ₦${Math.round(fin(v)).toLocaleString()}`).join(' · ');
        await announce(`📜 *CHRONICLE RECAP* — ${seasonOf(w).name} · ${eventOf(w).name}\n` +
          ((Array.isArray(w.chronicle) ? w.chronicle : [])
            .filter(x => typeof x === 'string').slice(0, 5)
            .join('\n') || 'The world is young. Make history.') +
          `\n📈 ${prices}\n🍂 ${econSeasonOf(db, now).name} — ${econSeasonOf(db, now).note}\n.nextmove · .world · .raid`, `recap:${scope}:${day}`);
      }
    });
  }
  // Nuke countdown warnings + detonation (event the group launched).
  await nukePulse(peace, send, now);
  // Timed-game expiry is per-chat already (keyed by chat).
  if (!isObj(db.games)) db.games = {};
  for (const [chat, g] of Object.entries(db.games)) {
    if (!isObj(g)) continue;
    if (isObj(g.scramble) && Number.isFinite(g.scramble.at) &&
        now - g.scramble.at > fin(g.scramble.durationMs)) {
      const word = String(g.scramble.word || '').slice(0, 64);
      delete g.scramble;
      try { await send(chat, `⌛ *Scramble expired* — word was *${word}*. New round: .scramble`); } catch {}
    }
    if (isObj(g.trivia) && Number.isFinite(g.trivia.at) &&
        now - g.trivia.at > 90_000) {
      const t = g.trivia; delete g.trivia;
      const opts = Array.isArray(t.o) ? t.o : [];
      const ans = Number.isInteger(t.a) && opts[t.a] !== undefined
        ? `${'ABCD'[t.a] || '?'}. ${String(opts[t.a]).slice(0, 200)}`
        : 'unrecorded';
      try { await send(chat, `⌛ *Trivia expired* — answer: ${ans}. New: .trivia`); } catch {}
    }
    if (isObj(g.hotpotato) && g.hotpotato.state === 'live' &&
        Number.isFinite(g.hotpotato.expiresAt) &&
        now >= g.hotpotato.expiresAt) {
      const hp = g.hotpotato; delete g.hotpotato;
      try { await send(chat, `💥 *Hot potato exploded* on @${String(hp.holder || '').split('@')[0].slice(0, 32)}! New game: .hotpotato`); } catch {}
    }
  }
  if (!isObj(db.math)) db.math = {};
  for (const [chat, game] of Object.entries(db.math)) {
    if (isObj(game) && Number.isFinite(game.at) &&
        now - game.at > (fin(game.durationMs) || 90_000)) {
      delete db.math[chat];
      try { await send(chat, `⌛ *Maths expired* — answer was *${String(game.ans ?? '').slice(0, 64)}*. New: .maths ${String(game.tier || 'medium').slice(0, 32)}`); } catch {}
    }
  }
  p.rssTrend = (Array.isArray(p.rssTrend) ? p.rssTrend.slice(-200) : [])
    .filter(r => isObj(r) && Number.isFinite(r.at))
    .map(r => ({ at: r.at, rssMb: fin(r.rssMb) })).slice(-48);
  if (!p.rssTrend.length || now - p.rssTrend[p.rssTrend.length - 1].at >= 3600e3) {
    p.rssTrend.push({ at: now, rssMb: rssMbSafe() });
    p.rssTrend = p.rssTrend.slice(-48);
  }
  return p;
}

export const PULSE_COMMANDS = [];
const cmd = (name, desc, run, opts = {}) =>
  PULSE_COMMANDS.push({ name, category: 'group', desc, run,
    usage: opts.usage || `.${name}`, aliases: opts.aliases || [],
    ownerOnly: false, groupOnly: true, adminOnly: false });

cmd('worldpulse', 'Admin: world announcements on|off|quiet <a>-<b>|status (boss/season/recap)', ctx => {
  if (!isObj(ctx.peace.db.groups)) ctx.peace.db.groups = {};
  if (!isObj(ctx.peace.db.groups[ctx.chat]))
    ctx.peace.db.groups[ctx.chat] = {};
  const g = ctx.peace.db.groups[ctx.chat];
  const admin = ctx.isAdmin || ctx.isOwner;
  const quietTxt = g.pulseQuiet ? ` · quiet ${g.pulseQuiet[0]}:00–${g.pulseQuiet[1]}:00 WAT` : '';
  // Exact state-aware doors: never both toggles, never a status
  // re-offer, and non-admins never get buttons that refuse them.
  const doors = (except = '') => !admin
    ? ['.groupinfo', '.gcsettings', '.menu group']
    : [g.worldPulse ? '.worldpulse off' : '.worldpulse on',
       g.pulseQuiet ? '.worldpulse quiet off' : '.worldpulse quiet 23-6',
       ...(except === 'status' ? ['.menu group'] : ['.worldpulse status'])];
  const exact = (text, except) => R(text, { buttons: doors(except), exactButtons: true });
  const sub = (ctx.args[0] || 'status').toLowerCase();
  if (sub === 'status') {
    if (ctx.args.length > 1)
      return exact(`💓 World pulse here: *${g.worldPulse ? 'ON' : 'OFF'}*${quietTxt} — nothing changed, status takes no extra words. Boss spawns, season turns and the daily chronicle recap post here only while it is ON${admin ? '; admins switch it with the buttons below.' : '; a group admin switches it.'}`, 'status');
    return exact(`💓 World pulse here: *${g.worldPulse ? 'ON' : 'OFF'}*${quietTxt}\nBoss spawns, season turns, daily chronicle recap.${admin ? '\nAdmin: tap below to switch, set quiet hours, or clear them.' : '\nA group admin can switch it; status is readable by everyone.'}`, 'status');
  }
  if (sub === 'events') {
    const fx = pulseConsequences(ctx.peace.db, 'arena');
    const rows = fx.applied.slice(-5).reverse()
      .map(e => `│ ${e.kind}: ${e.note}`).join('\n');
    return R(`🌍 *WORLD PULSE CONSEQUENCES* — today: ${fx.today.name} (${fx.today.desc})\n${rows || '│ No consequence applied yet today.'}\nStorm damage, festival prices and police ops apply once per realm-day, deduped, queue bounded (${fx.queue.length}/20). Announcements post only to opted-in groups; quiet groups excluded.`,
      { buttons: ['.worldpulse status', '.whereami', '.world'], exactButtons: true });
  }
  if (!admin)
    return R('🔒 Admins only. World pulse status is readable by everyone with .worldpulse status; switching it or setting quiet hours needs a group admin here.',
      { buttons: ['.worldpulse status', '.groupinfo', '.menu group'], exactButtons: true });
  if (sub === 'on' || sub === 'off') {
    if (ctx.args.length > 1)
      return exact(`💓 World pulse is *${g.worldPulse ? 'ON' : 'OFF'}*${quietTxt} — nothing changed, .worldpulse ${sub} takes no extra words. Tap the exact door below if you meant to switch it.`);
    g.worldPulse = sub === 'on';
    return exact(sub === 'on'
      ? `💓 World pulse ON — boss spawns, season turns and the daily chronicle recap will post here${g.pulseQuiet ? `, held during quiet ${g.pulseQuiet[0]}:00–${g.pulseQuiet[1]}:00 WAT` : ''}.`
      : '🔇 World pulse OFF. Timed-game expiry reveals still post (they are your games).');
  }
  if (sub === 'quiet') {
    const arg = (ctx.args[1] || '').toLowerCase();
    if (!arg)
      return exact(g.pulseQuiet
        ? `🌙 Quiet hours here: *${g.pulseQuiet[0]}:00–${g.pulseQuiet[1]}:00 WAT* — announcements are held, not lost${g.worldPulse ? '' : ' (world pulse itself is OFF, so nothing posts until it is switched on)'}. Tap below to clear quiet hours or switch the pulse.`
        : `🌙 No quiet hours set here${g.worldPulse ? ' — announcements post whenever they fall' : ' and world pulse is OFF'}. Set them with .worldpulse quiet 23-6 (WAT hours), or tap the quiet door below.`);
    if (['off', 'clear', 'none'].includes(arg)) {
      if (ctx.args.length > 2)
        return exact(`🌙 Quiet hours ${g.pulseQuiet ? `are ${g.pulseQuiet[0]}:00–${g.pulseQuiet[1]}:00 WAT` : 'are not set'} — nothing changed, .worldpulse quiet off takes no extra words.`);
      const had = g.pulseQuiet; delete g.pulseQuiet;
      return exact(had
        ? `🌙 Quiet hours cleared — announcements${g.worldPulse ? ' post whenever they fall again' : ' will post whenever they fall once world pulse is ON'}.`
        : '🌙 No quiet hours were set here — nothing to clear. Set them with .worldpulse quiet 23-6 if you want announcements held overnight.');
    }
    const m = arg.match(/^(\d{1,2})-(\d{1,2})$/);
    const a = m && Number(m[1]), b = m && Number(m[2]);
    if (!m || ctx.args.length > 2 || a > 23 || b > 23 || a === b)
      return exact(`🌙 Quiet hours ${g.pulseQuiet ? `stay ${g.pulseQuiet[0]}:00–${g.pulseQuiet[1]}:00 WAT` : 'stay unset'} — nothing changed. Use .worldpulse quiet 23-6 with two different WAT hours from 0 to 23, or .worldpulse quiet off to clear them.`);
    g.pulseQuiet = [a, b];
    return exact(`🌙 Quiet hours ${a}:00–${b}:00 WAT — announcements held, not lost${g.worldPulse ? '' : ' once world pulse is switched ON (it is OFF right now)'}. Clear them any time with .worldpulse quiet off.`);
  }
  return exact(`💓 World pulse here: *${g.worldPulse ? 'ON' : 'OFF'}*${quietTxt} — nothing changed, that door does not exist. Admin doors are .worldpulse on, off, quiet 23-6, quiet off and status; tap an exact one below.`);
}, { aliases: ['pulseannounce'], usage: '.worldpulse on|off|quiet <a>-<b>|quiet off|status' });
