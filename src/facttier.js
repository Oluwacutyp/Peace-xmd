// Tiered fact resolver (architecture audit §6): a question does
// not always need an LLM. Order: bug/suggestion routing first (a
// broken door is a ticket, never a fact answer), then exact
// command/help schema, curated local fact bank, deterministic
// calc/state lookup, and an honest unknown tier that names the
// external door instead of dressing a random fact as an answer.
// Zero-token, bounded, junk-safe: query echo is one line ≤80.
const clean = q => String(q || '')
  .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, ' ')
  .replace(/\s+/g, ' ').trim().slice(0, 80);
const clip = (s, n) => { s = clean(s); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

export function resolveFactTier(query, commands = [], bank = []) {
  const q = clean(query);
  if (!q) return null;
  const low = q.toLowerCase();

  // Tier 5 (routing): bug/suggestion is a ticket, not a fact.
  if (/\b(bug|broken|not working|doesn'?t work|error|crash|suggest|feature request)\b/.test(low))
    return { tier: 'ticket',
      text: `🛟 That sounds like a bug/suggestion, not a fact question — “${clip(q, 60)}” was not answered as a fact. File it as a ticket so it is tracked: .support ${clip(q, 60)}`,
      doors: [{ label: '🛟 Support ticket', id: '.support', why: 'Tracked, with a ticket number' },
        { label: '💡 Random fact', id: '.fact', why: 'Local fact bank' }] };

  // Tier 1: exact command/help schema (name or alias, dot optional).
  const name = low.replace(/^\./, '').split(/\s+/)[0];
  const hit = (Array.isArray(commands) ? commands : []).find(c =>
    c && typeof c.name === 'string' &&
    (c.name === name || (Array.isArray(c.aliases) && c.aliases.includes(name))));
  if (hit && low.replace(/^\./, '') === name)
    return { tier: 'help',
      text: `📖 *.${hit.name}* — ${clip(hit.desc, 120)}\nUsage: ${clip(hit.usage || '.' + hit.name, 80)} · category ${clip(hit.category, 30)} (local help, no AI call)`,
      doors: [{ label: `▶️ .${hit.name}`, id: `.${hit.name}`, why: clip(hit.desc, 40) },
        { label: '📋 Menu', id: '.menu', why: 'Every category' }] };

  // Tier 3: deterministic calculation, same bounded grammar as .calc.
  if (/^[\d+\-*/(). %]+$/.test(q) && /\d\s*[-+*/%]\s*\d/.test(q) && q.length <= 100) {
    try {
      const v = Function(`"use strict";return(${q})`)();
      if (typeof v === 'number' && Number.isFinite(v))
        return { tier: 'calc',
          text: `🧮 ${q} = *${v}* (deterministic calculation, no AI call)`,
          doors: [{ label: '🧮 Calculator', id: '.calc', why: 'Any expression' }] };
    } catch { /* fall through to unknown */ }
  }

  // Tier 2: curated local fact bank, best keyword overlap wins.
  const tokens = [...new Set(low.split(/[^a-z0-9]+/)
    .filter(t => t.length >= 3 && !['the','what','how','why','does','fact','about'].includes(t)))];
  let best = null, bestScore = 0;
  for (const f of (Array.isArray(bank) ? bank : [])) {
    if (typeof f !== 'string') continue;
    const fl = f.toLowerCase();
    const score = tokens.reduce((n, t) =>
      n + (fl.includes(t) || fl.includes(t.replace(/s$/, '')) ? 1 : 0), 0);
    if (score > bestScore) { best = f; bestScore = score; }
  }
  if (best && bestScore >= 1 && tokens.length)
    return { tier: 'bank',
      text: `💡 ${clip(best, 240)}\n(local fact bank match for “${clip(q, 60)}”, no AI call)`,
      doors: [{ label: '💡 Another fact', id: '.fact', why: 'Local fact bank' }] };

  // Tier 4: honest unknown — external/current answers are not
  // invented locally; name the door that can actually answer.
  return { tier: 'unknown',
    text: `🔎 No local answer for “${clip(q, 60)}” — .fact only serves local help, the curated fact bank and deterministic lookups, and will not dress a random fact as an answer. For a current/external answer ask: .ai ${clip(q, 60)}`,
    doors: [{ label: '🤖 Ask AI', id: '.ai', why: 'External/current questions' },
      { label: '💡 Random fact', id: '.fact', why: 'Local fact bank' },
      { label: '📋 Menu', id: '.menu', why: 'Every category' }] };
}
