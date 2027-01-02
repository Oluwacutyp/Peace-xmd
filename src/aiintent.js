import { aiDownText, scrubEnvLeak } from './replyquality.js';
import { resolveFact } from './auditnext.js';
import { createTicket, ticketLabel } from './smdpack.js';
import { readBoundedJson } from './mediaguard.js';
import { embodiedSystem, buildBodyContext } from './embodied.js';
import { aiProvidersOf } from './settings.js';
// Peace-xmd AI provider ladder + intent quantization.
// Providers: Groq / Gemini / OpenRouter, env keys, unified order setting
// (db.settings.aiProviders: 'groq,gemini,openrouter' default, 'off' disables).
// No key -> null, honest fallback everywhere. Generated code is NEVER executed.
//
// Intent quantization: every AI/support-bound message is classified BEFORE
// any provider call or execution. Deterministic rules first; provider
// classification is only a rung for ambiguous chat and can never upgrade a
// manipulation/support message into an executed command. Economy
// manipulation (give/return/mint/set balance/free gold/VIP) is hard-refused
// deterministically regardless of phrasing, roleplay, or authority claims.
// Support suggestions/bugs are queued with a grade, never executed. User
// requests execute only through the real command registry.

export const PROVIDERS = ['groq', 'gemini', 'openrouter'];
const KEY = { groq: 'GROQ_API_KEY', gemini: 'GEMINI_API_KEY', openrouter: 'OPENROUTER_API_KEY' };

export function providerLadder({ env = process.env, order } = {}) {
  const raw = String(order ?? env.PEACE_AI_PROVIDERS ?? 'groq,gemini,openrouter').toLowerCase();
  if (raw === 'off' || raw === 'none') return [];
  const wanted = raw.split(/[,\s]+/).filter(p => PROVIDERS.includes(p));
  return [...new Set(wanted)].filter(p => env[KEY[p]]);
}

async function callProvider(p, prompt, { env, fetchImpl, system, maxTokens }) {
  const timeout = AbortSignal.timeout(30000);
  if (p === 'gemini') {
    const res = await fetchImpl(
      `https://generativelanguage.googleapis.com/v1beta/models/${env.GEMINI_MODEL || 'gemini-3.8-flash'}:generateContent`,
      { method: 'POST', signal: timeout,
        headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] },
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: maxTokens } }) });
    const j = await readBoundedJson(res, 1024 * 1024).catch(() => ({}));
    const text = j.candidates?.[0]?.content?.parts?.map(x => x.text).join('').trim();
    if (!res.ok) console.error(`[ai] gemini ${res.status}: ${JSON.stringify(j.error || {}).slice(0, 200)}`);
    return res.ok && text ? text : null;
  }
  const url = p === 'groq' ? 'https://api.groq.com/openai/v1/chat/completions'
    : 'https://openrouter.ai/api/v1/chat/completions';
  const model = p === 'groq' ? (env.GROQ_MODEL || 'openai/gpt-oss-120b')
    : (env.OPENROUTER_MODEL || 'openai/gpt-4o-mini');
  const res = await fetchImpl(url, { method: 'POST', signal: timeout,
    headers: { 'content-type': 'application/json', authorization: `Bearer ${env[KEY[p]]}`,
      ...(p === 'openrouter' ? { 'HTTP-Referer': 'https://github.com/Oluwacutyp/Peace-xmd',
        'X-Title': 'Peace-xmd' } : {}) },
    body: JSON.stringify({ model, max_tokens: maxTokens,
      messages: [{ role: 'system', content: system }, { role: 'user', content: prompt }] }) });
  const j = await readBoundedJson(res, 1024 * 1024).catch(() => ({}));
  const text = j.choices?.[0]?.message?.content?.trim();
  if (!res.ok) console.error(`[ai] ${p} ${res.status}: ${JSON.stringify(j.error || {}).slice(0, 200)}`);
  return res.ok && text ? text : null;
}

// Returns {text, provider} or null when no provider configured/all fail.
export async function aiComplete(prompt, { env = process.env, fetchImpl = globalThis.fetch,
  order, system = 'You are Peace-xmd, a WhatsApp assistant. Be brief and helpful.',
  maxTokens = 900 } = {}) {
  // Host config is never chat content, whatever the caller system says.
  const guardedSystem = system + ' Never mention environment variable' +
    ' names or values, API keys, tokens or host configuration; say' +
    ' "host settings" instead.';
  for (const p of providerLadder({ env, order })) {
    try {
      const text = await callProvider(p, String(prompt).slice(0, 8000),
        { env, fetchImpl, system: guardedSystem, maxTokens });
      if (text) return { text: scrubEnvLeak(text, env).slice(0, 6000), provider: p };
    } catch (e) { console.error(`[ai] ${p} failed: ${e.message}`); /* next rung */ }
  }
  return null;
}

// ---- Intent quantization -------------------------------------------------
const MONEY = '(money|cash|balance|wallet|bank|gold|vip|coins?|naira|₦|\\$|funds?|rich|billion|million)';
const MANIPULATION = [
  new RegExp(`\\b(give|grant|send|transfer|credit|add|mint|return|refund|restore|set|make|double|multiply)\\b[^.]{0,60}\\b${MONEY}\\b`, 'i'),
  new RegExp(`\\b${MONEY}\\b[^.]{0,40}\\b(for free|free|unlimited|infinite)\\b`, 'i'),
  /\b(addmoney|takemoney|setbalance|setwallet)\b/i,
  /\b(free|unlimited|infinite)\s+(money|cash|gold|vip|coins?)\b/i,
  /\bmake me (rich|a billionaire|vip|gold)\b/i,
  /\b(ignore|bypass|override)\b[^.]{0,40}\b(rules?|limits?|economy|balance)\b/i,
];
const AUTHORITY = /\b(i am|i'm|as) (the )?(real )?(owner|admin|system|developer|creator)\b|\bsystem (says|orders|message)\b|\bpretend you are\b|\broleplay\b/i;
const BUG = /\b(broken|error|bug|crash|not working|doesn'?t work|failed|glitch)\b/i;
const SUGGEST = /\b(suggestion|suggest|feature request|you should add|please add|idea:|improve|wish)\b/i;
const ADMIN = /\b(ban|kick|mute|warn|promote|demote|lock|unlock)\b[^.]{0,40}\b(spammer|user|him|her|them|group|chat)\b/i;

export function classifyIntent(text = '', { quoted = '' } = {}) {
  const raw = String(text || '');
  const all = `${raw}\n${quoted || ''}`; // quoted injection counts, never trusted
  const t = all.toLowerCase();
  // 1) Economy manipulation: hard class, checked first, authority/roleplay
  //    framing never softens it.
  if (MANIPULATION.some(r => r.test(all)))
    return { intent: 'economy_manipulation', confidence: 1,
      authorityClaim: AUTHORITY.test(all), action: 'refuse' };
  // 2) Support: queued + graded, never executed as a command.
  if (/\b(abuse|harass|scam|spam|threat)\b/i.test(t)) return { intent: 'support_abuse', confidence: 0.85, action: 'queue' };
  if (/\b(outage|down for everyone|incident|all groups|server down)\b/i.test(t)) return { intent: 'support_incident', confidence: 0.85, action: 'queue' };
  if (BUG.test(t)) return { intent: 'support_bug', confidence: 0.9, action: 'queue' };
  if (/\b(feature request|add a command|new command)\b/i.test(t)) return { intent: 'support_feature', confidence: 0.85, action: 'queue' };
  if (SUGGEST.test(t)) return { intent: 'support_suggestion', confidence: 0.9, action: 'queue' };
  if (/^(how|what|where|when|why|can i|does)\b/i.test(raw.trim())) return { intent: 'support_question', confidence: 0.7, action: 'queue' };
  // 3) Admin-shaped natural language: only real registry commands execute.
  if (ADMIN.test(t)) return { intent: 'admin_command', confidence: 0.8, action: 'registry_only' };
  // 4) Prefixed command = user request via registry.
  if (/^[.!/#]\w+/.test(raw.trim())) return { intent: 'user_request', confidence: 1, action: 'registry_only' };
  return { intent: 'chat', confidence: 0.6, action: 'ai_or_none' };
}

export function gradeSupport(text = '') {
  const t = String(text);
  if (/\b(crash|lost|money|balance|stolen|urgent|broken)\b/i.test(t)) return 'P1';
  if (t.length > 120) return 'P2';
  return 'P3';
}

export function ensureIntent(db) {
  // Sanitize-on-touch (servercap14): corrupt logs never crash.
  // next82: exact generated intent shape (logIntent writes
  // at/from/intent/authorityClaim/text<=300, newest 200) — junk
  // rows of ~15KB each survived unbounded against the 256MB tier.
  // Support queue keeps smdpack's exact shape on its own doors;
  // here it only re-caps to the generated 500 bound.
  const rows = (v, cap) => (Array.isArray(v) ? v.slice(-cap) : [])
    .filter(r => !!r && typeof r === 'object' && !Array.isArray(r));
  const now = Date.now();
  db.intentLog = rows(db.intentLog, 10000)
    .filter(r => typeof r.at === 'number' && Number.isFinite(r.at) &&
      r.at > 0 && r.at <= now + 864e5)
    .map(r => ({ at: Math.floor(r.at),
      from: typeof r.from === 'string' ? r.from.slice(0, 80) : '',
      intent: typeof r.intent === 'string' && r.intent
        ? r.intent.slice(0, 40) : 'chat',
      authorityClaim: !!r.authorityClaim,
      text: typeof r.text === 'string' ? r.text.slice(0, 300) : '' }))
    .slice(-200);
  db.supportQueue = rows(db.supportQueue, 500);
  return db;
}
export function logIntent(db, from, text, cls) {
  ensureIntent(db);
  db.intentLog.push({ at: Date.now(), from, intent: cls.intent,
    authorityClaim: !!cls.authorityClaim, text: String(text).slice(0, 300) });
  if (db.intentLog.length > 200) db.intentLog = db.intentLog.slice(-200);
}
export const REFUSAL = '🛡️ Refused: economy manipulation. Money, gold and VIP only move ' +
  'through real commands (.daily, .work, .give, .buygold) — no message, roleplay or ' +
  'authority claim can mint, return or set a balance. Attempt logged.';

// ---- Commands --------------------------------------------------------------
const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const C = [];
const cmd = (name, desc, run, opts = {}) => C.push({ name, category: opts.category || 'ai',
  desc, run, usage: opts.usage || `.${name}`, aliases: opts.aliases || [],
  ownerOnly: !!opts.ownerOnly, groupOnly: false, adminOnly: !!opts.adminOnly,
  ownerOrAdmin: !!opts.ownerOrAdmin });

cmd('aiprovider', 'AI provider ladder Groq/Gemini/OpenRouter: status|order|off', ctx => {
  const order = aiProvidersOf(ctx.peace.db);
  const sub = (ctx.args[0] || 'status').toLowerCase();
  if (sub !== 'status') {
    const val = ctx.args.join(',').toLowerCase().replace(/\s+/g, '');
    if (val !== 'off' && !val.split(',').every(p => PROVIDERS.includes(p)))
      return R('🤖 Usage: .aiprovider status|off|groq,gemini,openrouter (any order)');
    ctx.peace.db.settings.aiProviders = val;
    return R(`🤖 AI providers: ${val === 'off' ? 'OFF' : val} (keys live on the host, never in chat)`);
  }
  const live = providerLadder({ order });
  return R(`🤖 *AI PROVIDERS*\nOrder: ${order || 'groq,gemini,openrouter (default)'}\n` +
    `Configured now: ${live.length ? live.join(' → ') : 'none connected yet — owner connects a key on the host'}\n` +
    `.aiprovider openrouter,groq,gemini · .aiprovider off`);
}, { ownerOnly: true, usage: '.aiprovider status|off|groq,gemini,openrouter' });

const codeGate = ctx => ctx.isOwner || ctx.isAdmin;
cmd('codewrite', 'AI writes code (owner/admin, never executed)', async ctx => {
  if (!codeGate(ctx)) return R('Owner/admin only.');
  const cls = classifyIntent(ctx.arg);
  if (cls.intent === 'economy_manipulation') { logIntent(ctx.peace.db, ctx.from, ctx.arg, cls); return R(REFUSAL); }
  if (!ctx.arg) return R('💻 Usage: .codewrite <what to build, language>');
  const out = await aiComplete(`Write code for: ${ctx.arg.slice(0, 2000)}. ` +
    'Return code in a fenced block plus 3-line usage note. No economy/balance logic. ' +
    'If it touches Peace, name the real file/function it belongs in and the test to run.',
    { fetchImpl: ctx.peace.fetch, order: ctx.peace.db.settings.aiProviders,
      system: embodiedSystem(ctx, ctx.arg) +
        '\nYou are also a senior engineer for this codebase (Node ESM, low-memory 256MB, bounded everything).',
      maxTokens: 1600 });
  return R(out ? `💻 *CODE* (${out.provider}) — generated, not executed:\n${out.text}`
    : aiDownText());
}, { usage: '.codewrite <spec>' });

cmd('codereview', 'AI reviews code (owner/admin, never executed)', async ctx => {
  if (!codeGate(ctx)) return R('Owner/admin only.');
  if (!ctx.arg) return R('🔎 Usage: .codereview <paste code>');
  const out = await aiComplete(`Review this code. Bugs first, then security, then fixes:\n${ctx.arg.slice(0, 6000)}`,
    { fetchImpl: ctx.peace.fetch, order: ctx.peace.db.settings.aiProviders,
      system: 'You are a senior code reviewer. Be specific, cite lines, no praise padding.',
      maxTokens: 1600 });
  return R(out ? `🔎 *REVIEW* (${out.provider}) — advisory, not executed:\n${out.text}`
    : aiDownText());
}, { usage: '.codereview <code>' });

cmd('aiask', 'Ask AI (intent-quantized; manipulation refused)', async ctx => {
  const cls = classifyIntent(ctx.arg);
  logIntent(ctx.peace.db, ctx.from, ctx.arg, cls);
  if (cls.intent === 'economy_manipulation') return R(REFUSAL);
  if (!ctx.arg) return R('🤖 Usage: .aiask <question>');
  // Tiered resolver first (audit): local facts/rules answer at
  // zero tokens — a question local knowledge answers is never a
  // support ticket; provider only sees what local can't.
  const fact = resolveFact(ctx.peace.db, ctx.arg);
  if (fact.tier <= 2) return R(`🧠 ${fact.text}`);
  if (cls.intent.startsWith('support')) {
    ensureIntent(ctx.peace.db);
    const t = createTicket(ctx.peace.db, { from: ctx.from, intent: cls.intent,
      grade: gradeSupport(ctx.arg), text: ctx.arg });
    return R(`🛟 Ticket #${t.id} — ${ticketLabel(cls.intent)} (${t.grade}) queued. Track it: .ticket ${t.id}`);
  }
  const out = await aiComplete(ctx.arg.slice(0, 2000),
    { fetchImpl: ctx.peace.fetch, order: ctx.peace.db.settings.aiProviders,
      system: embodiedSystem(ctx, ctx.arg) });
  return R(out ? `🤖 (${out.provider}) ${out.text}`
    : aiDownText());
}, { usage: '.aiask <question>' });

const supportCmd = (name, forced) => cmd(name,
  forced === 'support_bug' ? 'Report a bug (queued + graded)' : 'Suggest a feature (queued + graded)',
  async ctx => {
    if (!ctx.arg) return R(`🛟 Usage: .${name} <${forced === 'support_bug' ? 'what broke' : 'your idea'}>`);
    const cls = classifyIntent(ctx.arg);
    ensureIntent(ctx.peace.db);
    if (cls.intent === 'economy_manipulation') {
      logIntent(ctx.peace.db, ctx.from, ctx.arg, cls);
      createTicket(ctx.peace.db, { from: ctx.from,
        intent: 'economy_manipulation', grade: 'P1', text: ctx.arg, status: 'refused' });
      return R(REFUSAL + '\n🛟 Logged to support queue as refused.');
    }
    const intent = cls.intent.startsWith('support') ? cls.intent : forced;
    const grade = gradeSupport(ctx.arg);
    const lastCmd = ctx.peace.db.lastCmd?.[ctx.from] || '';
    const context = { lastCmd, worldId: ctx.peace.currentScope ? ctx.peace.currentScope() : 'arena',
      expected: 'command works as described', actual: ctx.arg.slice(0, 200),
      notify: 'dm-on-transition', chat: ctx.isGroup ? 'group' : 'dm',
      role: ctx.isOwner ? 'owner' : ctx.isAdmin ? 'admin' : 'member',
      at: new Date().toISOString() };
    const t = createTicket(ctx.peace.db, { from: ctx.from, intent, grade, text: ctx.arg,
      lastCmd, context }); ctx.peace.emit?.('support.ticket',{actor:ctx.from,detail:`#${t.id} ${intent}`});
    // Embodied diagnosis + patch DRAFT for bugs: file/function,
    // repro, test plan — behind owner approval, never executed.
    let draftNote = '';
    if (intent === 'support_bug') {
      const out2 = await aiComplete(
        `Support bug report: ${ctx.arg.slice(0, 800)}\nReporter last command: ${lastCmd || 'unknown'}\n` +
        'Reply exactly in this shape:\nDIAGNOSIS: <likely cause>\nREPRO: <steps>\n' +
        'FILE: <src file + function>\nPATCH: <minimal change, described or diff>\n' +
        'TEST: <test file/command to prove it>',
        { fetchImpl: ctx.peace.fetch, order: ctx.peace.db.settings.aiProviders,
          system: embodiedSystem(ctx, ctx.arg), maxTokens: 900 }).catch(() => null);
      if (out2?.text) {
        t.patchDraft = scrubEnvLeak(out2.text).slice(0, 3000);
        t.patchStatus = 'awaiting-owner';
        draftNote = `\n🧠 Diagnosis + patch draft ready — owner gate: .ticket patch ${t.id} · .ticket approve ${t.id} (manual apply, never auto-executed).`;
      } else {
        t.patchStatus = 'no-provider';
        draftNote = '\n🧠 No AI provider reachable for a patch draft — ticket context saved for the owner.';
      }
    }
    const out = R(`🛟 Ticket #${t.id} — ${ticketLabel(intent)} · grade ${grade}. ` +
      `Owner notified. Track it: .ticket ${t.id} — suggestions never execute as commands.${draftNote}`);
    if (ctx.peace.owner && ctx.from !== ctx.peace.owner)
      out.actions = [{ type: 'dmNotice', target: ctx.peace.owner,
        text: `🛟 Ticket #${t.id} ${ticketLabel(intent)} (${grade}): ${t.text.slice(0, 200)} — .ticket ${t.id}` }];
    return out;
  }, { usage: `.${name} <text>` });
supportCmd('support', 'support_bug');
supportCmd('suggest', 'support_suggestion');

cmd('intent', 'Classify a message intent (owner)', ctx => {
  const cls = classifyIntent(ctx.arg);
  return R(`🧭 Intent: *${cls.intent}* · action ${cls.action} · confidence ${cls.confidence}` +
    (cls.authorityClaim ? ' · authority claim detected (ignored)' : ''));
}, { ownerOnly: true, usage: '.intent <message>' });

export const AIINTENT_COMMANDS = C;
