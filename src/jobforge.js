// JobForge — two rungs, have-it-all:
// 1. External host preferred WHEN JOBFORGE_URL is set: POST
//    {JOBFORGE_URL}/bridge {text, profile, platform:"whatsapp"}
//    -> {text, buttons:[{label, payload}]} (jobforge BRIDGE.md).
// 2. Embedded rung (src/jobforge-embed.js, JS port of the Python
//    search/digest core) answers when no URL is set — .jobforge
//    works on the 256MB bot-hosting box with no external host —
//    and as fallback when the external host is down/refusing, with
//    the wall named in the reply. JOBFORGE_EMBED=off disables rung
//    2 (honest unavailable card instead). Never fake jobs.
//
// Doors: .jobforge (primary, aliases .jobsearch/.findjobs) takes
// every bridge intent plus plain words as search. .jobs keeps its
// cultivation board bare / station names; .jobs <bridge intent>
// delegates here so bridge button payloads (".jobs draft 3") land.
import { createHash } from 'node:crypto';
import { embeddedJobForge } from './jobforge-embed.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });

export const JOBFORGE_INTENTS = new Set(['help', 'search', 'list',
  'show', 'save', 'dismiss', 'draft', 'drafts', 'digest', 'profile',
  'onboard', 'answer', 'skip', 'top', 'new', 'sources', 'status']);

export const isJobForgeIntent = arg =>
  JOBFORGE_INTENTS.has(String(arg || '').trim().split(/\s+/)[0].toLowerCase());

// '' when unset = embedded rung. No silent localhost default:
// on bot-hosting nothing listens there, that was the host wall.
export function jobforgeUrl(env = process.env) {
  return String(env.JOBFORGE_URL || '').trim().replace(/\/+$/, '');
}
export const embedEnabled = (env = process.env) =>
  String(env.JOBFORGE_EMBED || '').toLowerCase() !== 'off';

// Whose ranking/drafts: owner -> "owner"; JOBFORGE_PROFILE_MAP
// "2348…:partner,123@lid:partner" pins named people; everyone else
// gets a stable hashed profile — their number never leaves Peace.
export function jobforgeProfile(ctx, env = process.env) {
  if (ctx?.isOwner) return 'owner';
  const from = String(ctx?.from || '');
  for (const pair of String(env.JOBFORGE_PROFILE_MAP || '').split(',')) {
    const [id, label] = pair.split(':').map(s => (s || '').trim());
    if (id && label && (from === id || from.split('@')[0] === id))
      return label.toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'default';
  }
  if (!from) return 'default';
  return 'wa-' + createHash('sha256').update(from).digest('hex').slice(0, 10);
}

const unavailable = (ctx, why) => !ctx?.isOwner ? R(
  // Non-owners never see host internals (URL/port/start
  // command/token env) — honest unavailable, doors only.
  '🧭 *JOBFORGE — unavailable right now*\n' +
  'No jobs were searched and nothing was faked.\n' +
  'Try again later, or use the cultivation board: bare .jobs',
  { buttons: [
    { label: '🔁 Try JobForge again', id: '.jobforge help' },
    { label: '🧭 Cultivation jobs board', id: '.jobs' },
    { label: '🥷 Menu', id: '.menu' }] }) : R(
  '🧭 *JOBFORGE — host not running*\n' +
  `│ ${why}\n` +
  '│ No jobs were searched and nothing was faked.\n' +
  '│ Embedded rung is off (JOBFORGE_EMBED=off) and no external\n' +
  '│ host answered. Start JobForge where it lives:\n' +
  '│ `python -m jobforge.jobsearch serve` (API on :8765), set\n' +
  '│ JOBFORGE_URL (+ JOBFORGE_API_TOKEN when the API sets one),\n' +
  '│ or unset JOBFORGE_EMBED to use the embedded rung.\n' +
  '│ Then: .jobforge search accountant · .jobforge onboard\n' +
  '│ Cultivation board is untouched: bare .jobs',
  { buttons: [
    { label: '🔁 Try JobForge again', id: '.jobforge help' },
    { label: '🧭 Cultivation jobs board', id: '.jobs' },
    { label: '🥷 Menu', id: '.menu' }] });

// One bridge call. fetchImpl injectable for tests; ctx.peace.fetch
// is the engine's bounded fetch on the live path.
export async function callJobForge(ctx, text, {
  fetchImpl = null, env = process.env, timeoutMs = 20000 } = {}) {
  const profile = jobforgeProfile(ctx, env);
  if (!jobforgeUrl(env)) {
    if (!embedEnabled(env))
      return unavailable(ctx, 'No JOBFORGE_URL set.');
    return embeddedJobForge(ctx, text, profile, { fetchImpl });
  }
  const fallback = async why => {
    if (!embedEnabled(env)) return unavailable(ctx, why);
    const r = await embeddedJobForge(ctx, text, profile, { fetchImpl });
    return R(ctx?.isOwner
      ? `🧭 External JobForge unreachable (${why}) — embedded rung answered.\n\n${r.text}`
      : r.text, { buttons: r.buttons });
  };
  const doFetch = fetchImpl || ctx?.peace?.fetch || globalThis.fetch;
  const headers = { 'Content-Type': 'application/json' };
  if (env.JOBFORGE_API_TOKEN)
    headers.Authorization = `Bearer ${env.JOBFORGE_API_TOKEN}`;
  let res;
  try {
    res = await doFetch(`${jobforgeUrl(env)}/bridge`, {
      method: 'POST', headers,
      body: JSON.stringify({ text, profile,
        platform: 'whatsapp' }),
      signal: AbortSignal.timeout(timeoutMs) });
  } catch (e) {
    return fallback(
      `could not reach ${jobforgeUrl(env)}/bridge (${e?.cause?.code || e?.name || 'network error'})`);
  }
  if (res.status === 401 || res.status === 403)
    return fallback(
      'external host refused the token — set JOBFORGE_API_TOKEN on Peace to match the API');
  if (!res.ok)
    return fallback(`external host answered HTTP ${res.status}`);
  let j;
  try { j = await res.json(); } catch {
    return fallback('external host answered non-JSON — wrong service on that port?');
  }
  if (!j || typeof j.text !== 'string')
    return fallback('external reply had no text — bridge shape mismatch');
  const buttons = (Array.isArray(j.buttons) ? j.buttons : [])
    .filter(b => b && typeof b.label === 'string' && typeof b.payload === 'string'
      && b.label.trim() && /^\.jobs\b/.test(b.payload.trim()))
    .slice(0, 4)
    .map(b => ({ label: b.label.trim().slice(0, 40), id: b.payload.trim() }));
  return R(j.text.slice(0, 6000), { buttons });
}

// .jobforge <intent…> / plain words = search. .jobs <intent…>
// delegates with the same text so payloads round-trip.
export const JOBFORGE_HELP = () => R(
  '🧭 *JOBFORGE — real jobs, ranked for you*\n' +
  '• .jobforge search <words> — find jobs\n' +
  '• .jobforge list — your ranked matches\n' +
  '• .jobforge onboard — set your profile\n' +
  '• .jobs draft <id> — draft an application\n' +
  '• .jobs digest — fresh matches\n' +
  'Bare .jobs stays the cultivation board.',
  { exactButtons: true, buttons: [
    { label: '🔎 Search jobs', id: '.jobforge search' },
    { label: '📋 My matches', id: '.jobforge list' },
    { label: '🧭 Cultivation board', id: '.jobs' }] });

// Help is LOCAL: .jobs help used to delegate to the bridge and
// answer with a host-down error instead of help.
export async function jobforgeReply(ctx, arg) {
  const a = String(arg || '').trim();
  if (!a || /^help\b/i.test(a)) return JOBFORGE_HELP();
  return callJobForge(ctx, `.jobs ${a}`);
}

export const JOBFORGE_COMMANDS = [
  { name: 'jobforge', category: 'tools',
    aliases: ['jobsearch', 'findjobs'],
    desc: 'JobForge — real job search (embedded, no host needed), ranked matches, draft applications you send yourself',
    usage: '.jobforge search <words> · .jobforge list · .jobforge onboard · .jobs draft <id>',
    ownerOnly: false, groupOnly: false, adminOnly: false,
    run: async ctx => jobforgeReply(ctx, ctx.arg) },
];
