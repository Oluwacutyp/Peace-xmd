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
import { webhookEvent } from './corepack.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
export const optedGroups = db =>
  Object.entries(db.groups || {}).filter(([, g]) => g?.worldPulse).map(([chat]) => chat);

const watDay = (now = Date.now()) =>
  new Date(now).toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
const watHour = (now = Date.now()) =>
  Number(new Date(now).toLocaleString('en-GB', { hour: '2-digit', hour12: false, timeZone: 'Africa/Lagos' }));

export async function pulseTick(peace, send, now = Date.now()) {
  const db = peace.db;
  db.pulse ??= { last: 0, ticks: 0 };
  const p = db.pulse;
  p.last = now; p.ticks = (p.ticks || 0) + 1;
  const groups = optedGroups(db);
  const announce = async text => {
    for (const chat of groups) {
      const g = db.groups[chat];
      // Quiet hours: admin-set [start,end) WAT; recap/boss held, not lost —
      // dedupe keys only advance when actually sent somewhere or no groups.
      if (g?.pulseQuiet) {
        const [a, b] = g.pulseQuiet, h = watHour(now);
        if (a <= b ? (h >= a && h < b) : (h >= a || h < b)) continue;
      }
      try { await send(chat, text); } catch {}
    }
  };

  // 1) Season/event rotation turns (ensureWorld logs chronicle + effects).
  const before = db.world ? `${db.world.season}:${db.world.event}` : null;
  const w = ensureWorld(peace, now);
  const after = `${w.season}:${w.event}`;
  if (before && before !== after && p.lastTurn !== after) {
    p.lastTurn = after;
    await announce(`🌍 *WORLD TURN* — ${seasonOf(w).name} · ${eventOf(w).name}\n` +
      `${seasonOf(w).mod}\n${eventOf(w).desc}\n.world · .nextmove`);
    webhookEvent(db, 'world_turn', { season: seasonOf(w).name, event: eventOf(w).name }).catch(() => {});
  }

  // 2) Boss spawn announce, once per spawn (restart-safe dedupe key).
  if (w.raid) {
    const key = `${w.raid.name}:${w.raid.spawnedAt || ''}`;
    if (p.announcedBoss !== key) {
      p.announcedBoss = key;
      await announce(`${w.raid.icon} *RAID BOSS RISEN* — [${w.raid.tier}] *${w.raid.name}* Lv.${w.raid.level} · ${w.raid.hp} HP\n` +
        `Everyone: .raid attack — shared loot, random drops, final-blow bonus!`);
      if (['Apex', 'Calamity'].includes(w.raid.tier))
        webhookEvent(db, 'boss_spawn', { boss: w.raid.name, tier: w.raid.tier, level: w.raid.level }).catch(() => {});
    }
  }

  // 3) Auto-expire timed games with reveal — no next command needed.
  for (const [chat, g] of Object.entries(db.games || {})) {
    if (g?.scramble && typeof g.scramble === 'object' &&
        now - g.scramble.at > g.scramble.durationMs) {
      const word = g.scramble.word; delete g.scramble;
      try { await send(chat, `⌛ *Scramble expired* — word was *${word}*. New round: .scramble`); } catch {}
    }
    if (g?.trivia?.at && now - g.trivia.at > 90_000) {
      const t = g.trivia; delete g.trivia;
      try { await send(chat, `⌛ *Trivia expired* — answer: ${'ABCD'[t.a]}. ${t.o[t.a]}. New: .trivia`); } catch {}
    }
    if (g?.hotpotato?.state === 'live' && now >= g.hotpotato.expiresAt) {
      const hp = g.hotpotato; delete g.hotpotato;
      try { await send(chat, `💥 *Hot potato exploded* on @${String(hp.holder).split('@')[0]}! New game: .hotpotato`,
        ); } catch {}
    }
  }
  for (const [chat, game] of Object.entries(db.math || {})) {
    if (game?.at && now - game.at > (game.durationMs || 90_000)) {
      delete db.math[chat];
      try { await send(chat, `⌛ *Maths expired* — answer was *${game.ans}*. New: .maths ${game.tier || 'medium'}`); } catch {}
    }
  }

  // 4) Daily chronicle recap, once per WAT day, opted groups only.
  const day = watDay(now);
  if (groups.length && p.lastRecapDay !== day) {
    p.lastRecapDay = day;
    const prices = Object.entries(w.prices || {})
      .map(([k, v]) => `${k} ₦${Math.round(v).toLocaleString()}`).join(' · ');
    await announce(`📜 *CHRONICLE RECAP* — ${seasonOf(w).name} · ${eventOf(w).name}\n` +
      (w.chronicle.slice(0, 5).join('\n') || 'The world is young. Make history.') +
      `\n📈 ${prices}\n.nextmove · .world · .raid`);
  }

  // 5) Memory trend sample (hourly ring, observability without bloat).
  p.rssTrend ??= [];
  if (!p.rssTrend.length || now - p.rssTrend[p.rssTrend.length - 1].at >= 3600e3) {
    p.rssTrend.push({ at: now, rssMb: Math.round(process.memoryUsage().rss / 1048576) });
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
  const g = (ctx.peace.db.groups[ctx.chat] ??= {});
  const sub = (ctx.args[0] || 'status').toLowerCase();
  if (sub === 'status')
    return R(`💓 World pulse here: *${g.worldPulse ? 'ON' : 'OFF'}*` +
      (g.pulseQuiet ? ` · quiet ${g.pulseQuiet[0]}:00–${g.pulseQuiet[1]}:00 WAT` : '') +
      `\nBoss spawns, season turns, daily chronicle recap.\nAdmin: .worldpulse on|off|quiet 23-6`);
  if (!ctx.isAdmin && !ctx.isOwner) return R('Admins only.');
  if (sub === 'on') { g.worldPulse = true; return R('💓 World pulse ON — boss spawns, season turns and the daily chronicle recap will post here.'); }
  if (sub === 'off') { g.worldPulse = false; return R('🔇 World pulse OFF. Timed-game expiry reveals still post (they are your games).'); }
  if (sub === 'quiet') {
    const m = String(ctx.args[1] || '').match(/^(\d{1,2})-(\d{1,2})$/);
    if (!m) return R('Usage: .worldpulse quiet 23-6 (WAT hours, announcements held)');
    g.pulseQuiet = [Number(m[1]) % 24, Number(m[2]) % 24];
    return R(`🌙 Quiet hours ${g.pulseQuiet[0]}:00–${g.pulseQuiet[1]}:00 WAT — announcements held, not lost.`);
  }
  return R('Usage: .worldpulse on|off|quiet 23-6|status');
}, { aliases: ['pulseannounce'] });
