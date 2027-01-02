// Embodied AI: the brain possesses the body. Every provider call
// from .ai/.assistant/support/codewrite carries a bounded, live
// inventory of Peace itself — identity, command census/categories,
// organs, group/user/economy state, settings, recent tickets —
// plus only the commands relevant to the question (retrieval via
// the finder index, never a 3,691-command dump into the prompt).
// Tools: the model may request ONE safe read-only command; code
// validates against the safe list and re-dispatches through the
// full engine. Generated code/patches are drafts behind an owner
// gate — never executed, never auto-applied.
import { findCommands, safeRunDoor } from './groupfocus.js';

let SOURCE = null, CATS = null, CAT_COUNTS = null;
export function setBodySource(commands, categories) {
  SOURCE = commands; CATS = categories;
  CAT_COUNTS = null; // recompute lazily once, then cache
}
const census = () => {
  if (!SOURCE) return { total: 0, cats: '' };
  if (!CAT_COUNTS) {
    const m = new Map();
    for (const c of SOURCE) m.set(c.category, (m.get(c.category) || 0) + 1);
    CAT_COUNTS = [...m.entries()].sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `${k === 'jianghu' ? 'galaxy' : k} (${v})`).join(', ');
  }
  return { total: SOURCE.length, cats: CAT_COUNTS };
};

const clean = (v, cap) => String(v ?? '')
  .replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ')
  .trim().slice(0, cap);
const num = v => Number.isFinite(Number(v)) ? Math.round(Number(v)) : 0;

// Safe tools the brain may invoke: public, read-only, no target,
// no economy movement. Same law as finder safe-run, narrower.
export const SAFE_TOOLS = ['wallet', 'bank', 'balance', 'profile',
  'home', 'menu', 'ping', 'runtime', 'leaderboard', 'forbes',
  'nextmove', 'protection', 'networth', 'orisha', 'house', 'clan',
  'hq', 'whereami', 'quests', 'inventory', 'shop', 'galaxy'];
const SAFE_SET = new Set(SAFE_TOOLS);
export function parseToolRequest(text) {
  const m = String(text || '').match(/\[\[tool:\.([a-z0-9]+)\]\]/i);
  if (!m) return null;
  const name = m[1].toLowerCase();
  return SAFE_SET.has(name) ? `.${name}` : null;
}

export function buildBodyContext(ctx, query = '') {
  const db = ctx.peace?.db || {};
  const { total, cats } = census();
  const g = (ctx.isGroup && db.groups?.[ctx.chat]) || {};
  const u = db.users?.[ctx.from] || {};
  const open = (db.supportQueue || []).filter(t => t?.status === 'open');
  const recent = open.slice(-3)
    .map(t => `#${t.id} ${clean(t.intent, 24)} ${clean(t.grade, 4)}: ${clean(t.text, 60)}`)
    .join(' · ');
  const hits = query
    ? findCommands(query, 6, { isAdmin: ctx.isAdmin, isOwner: ctx.isOwner })
    : [];
  const rel = hits.map(h =>
    `.${h.name} [${h.cat}] ${clean(h.desc, 70)}${safeRunDoor(h) ? ' (safe to run)' : ''}`)
    .join('\n');
  const upMin = ctx.peace?.startedAt
    ? Math.floor((Date.now() - ctx.peace.startedAt) / 60000) : 0;
  const rss = Math.round(process.memoryUsage().rss / 1048576);
  const j = u.jianghu || {}, con = j.constitution || {};
  const cult = j.realm !== undefined || con.cultType
    ? `THIS USER CULTIVATION: type ${clean(con.cultType || 'qi', 12)} · ` +
      `qi realm ${num(j.realm)} stage ${num(j.stage || 1)} (qi ${num(j.qi)}) · ` +
      `body realm ${num(con.bodyRealm)} stage ${num(con.bodyStage || 1)} ` +
      `(body exp ${num(con.bodyExp)})${j.stones !== undefined ? ` · stones ${num(j.stones)}` : ''}. ` +
      'Mechanics: minor stage breakthroughs need NO quest; promotion quest only at major realm (stage 9 -> next realm). ' +
      'Dual cultivation feeds BOTH qi and body from .cultivate/.bodytrain and syncs the lagging track, ' +
      'but each track still breakthroughs separately, so stages can differ until each breakthrough is taken.'
    : '';
  const lines = [
    `BODY: You are Peace-xmd, peacethefirst's WhatsApp bot/OS — not a generic chatbot. ` +
    `${total} commands live. Categories: ${cats}.`,
    'ORGANS: Galaxy cultivation world (realms/qi/sects/story), Peace Military Command ' +
    '(clans/gangs/war/nuke/bunker/forces), economy (wallet/bank/ledger/mint/market/loan/biz/tax), ' +
    'Yoruba/Orisha system, media (music full-track engine, outfit, fakecall, stickers, mediavault), ' +
    'group admin/moderation, games/arcade, support tickets with patch drafts, ship-proof loop.',
    `STATE: mode ${clean(db.settings?.mode || 'public', 20)} · up ${upMin}m · RSS ${rss}MB (256MB host) · ` +
    `users ${Object.keys(db.users || {}).length} · groups ${Object.keys(db.groups || {}).length} · ` +
    `open tickets ${open.length}${recent ? ` (${recent})` : ''}.`,
    ctx.isGroup
      ? `THIS GROUP: focus ${clean(g.focus || 'galaxy', 20)} · finder ${clean(g.finder || 'admins', 12)} · ` +
        `AI tokens ${clean(g.aiTokens || 'admins', 12)} · memory consent ${g.assistantMemory ? 'on' : 'off'}.`
      : 'THIS CHAT: DM.',
    `THIS USER: ${clean(ctx.name || 'member', 40)} · role ${ctx.isOwner ? 'owner' : ctx.isAdmin ? 'admin' : 'member'} · ` +
    `wallet ₦${num(u.wallet).toLocaleString('en-NG')} · bank ₦${num(u.bank).toLocaleString('en-NG')}` +
    `${u.level ? ` · level ${num(u.level)}` : ''}${u.title ? ` · title ${clean(u.title, 40)}` : ''}.`,
    cult,
    rel ? `RELEVANT COMMANDS (retrieved, real):\n${rel}` : '',
    `TOOLS: you may request ONE safe read-only command by replying exactly [[tool:.name]] ` +
    `where name is one of: ${SAFE_TOOLS.join(', ')}. Code validates and runs it through the ` +
    'real engine, then shows you the result. Never claim you ran anything else. ' +
    'Destructive/economy/admin actions are never yours to fire — explain the real command instead.',
    'LAWS: answer as Peace, knowing your own systems/state above; never invent commands, ' +
    'balances or results; economy manipulation is refused; support bugs become tickets ' +
    'with patch drafts behind owner approval, generated code is never executed.',
  ];
  return lines.filter(Boolean).join('\n').slice(0, 3400);
}

export const embodiedSystem = (ctx, query) =>
  buildBodyContext(ctx, query) +
  '\nBe brief, warm, concrete. Name real commands with the dot prefix.';

// Run one validated tool through the full engine; bounded result.
export async function runSafeTool(ctx, toolCmd) {
  if (!toolCmd || !ctx.peace?.handle) return null;
  const ran = await Promise.resolve().then(() => ctx.peace.handle({
    from: ctx.from, chat: ctx.chat, text: toolCmd, name: ctx.name,
    isGroup: ctx.isGroup, isAdmin: ctx.isAdmin, botAdmin: ctx.botAdmin,
    botJid: ctx.botJid, mentions: [], quotedFrom: ctx.quotedFrom || '',
  })).catch(() => null);
  if (!ran?.text) return null;
  return { ...ran, text: clean(ran.text, 1200) };
}
