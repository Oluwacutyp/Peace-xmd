// Reply quality (owner live verdict 2026-12-31: designs fine, reply TEXT
// lacked vs Septorch — bare "Usage:", little information, unintelligent).
// Central enrichment, not 2,700 hand edits: a usage/thin-refusal reply
// becomes what-it-does (registry desc) + the user's live state where it
// matters + the usage line (never alone) + concrete examples, tappable
// when they really work. Successful replies pass through untouched.
import { boldSans } from './unicode.js';
import { outcomeText } from './worldcontract.js';

const fmt = n => '₦' + Math.round(n || 0).toLocaleString('en-NG');
const GATE = /^(group only|admins only|owner only|true owner only|make peace-xmd an admin)/i;
// Thin refusals / empty states / cooldowns that dead-end the user.
const THIN = /^(unknown|no |you need|not enough|nothing|⏳|⚠️|need |⌛)/i;
const THIN_ANY = /(^|\n)No (items|land|accounts|revert|live|pending|players)/i;
const STATE_CATS = new Set(['economy', 'arcade', 'games', 'fun', 'jianghu']);

// Real, working example inputs — tapping one must actually run.
const SAMPLE_CMD = {
  anime: 'Naruto', manga: 'One Piece', character: 'Naruto Uzumaki',
  weather: 'Lagos', lyrics: 'Asake - Lonely At The Top',
  play: 'Asake Lonely At The Top', song: 'Asake Lonely At The Top',
  ai: 'Explain photosynthesis simply', aiask: 'Explain photosynthesis simply',
  '8ball': 'Will today be great?', poll: 'Best food? | Jollof | Suya',
  remind: '10m Drink water', translate: 'yo hello', define: 'serendipity',
  wiki: 'Lagos', news: 'Nigeria', joke: '', logo: 'PEACE', fancy: 'Peace',
  qr: 'https://t.me/mjhmtgrg', stickertext: 'Peace', attp: 'Peace', ttp: 'Peace',
  meme: 'Peace wins', quotemaker: 'Think Creativity Think Peace',
  calculate: '250*4', calc: '250*4', math2: '250*4', convert: '100 usd ngn',
  currency: '100 usd ngn', shorten: 'https://t.me/mjhmtgrg',
  // Usage lines that name a DIFFERENT command (.gemini2 says
  // "Usage: .gemini", .ttp2 says ".ttp") derive no example from the
  // usage text — the sample is the only coherent Try line.
  gemini2: 'Explain photosynthesis simply',
  blackbox: 'Write a debounce function in JavaScript',
  deepseek: 'Explain photosynthesis simply', ttp2: 'Peace',
  aimusic: 'afrobeats Lagos', codewrite: 'a todo app in JavaScript',
  gitclone: 'Oluwacutyp/Peace-xmd', whois: 'example.com',
  age: '2000-01-01', morse: 'Peace', unit: '5 km mi',
  gfilter: '234', exif: 'Peace|Galaxy', readmore: 'Peace|hidden part',
  support: 'the wallet button did nothing', suggest: 'a daily quiz',
  statusreact: '🔥 Galaxy rising', enccomment: 'Galaxy thread | first comment',
  groupstatus: 'Galaxy rising purple', delschedule: '1', getcmd: 'wallet',
};
const SAMPLE_PH = [
  // Specific shapes first: "country code" must not fall into the
  // code->console.log(1) fill (.gfilter console.log(1) tapped to
  // "No members with +1"), "language" in a build request is not yo.
  [/base64/, 'UGVhY2U='], [/colou?r/, 'purple'],
  [/country code/, '234'], [/domain|host/, 'example.com'],
  [/owner\/repo|repo/, 'Oluwacutyp/Peace-xmd'],
  [/visible|hidden|pack|author/, 'Peace'],
  [/style/, 'afrobeats'], [/what to build|build/, 'a todo app in JavaScript'],
  [/what broke/, 'the wallet button did nothing'],
  [/your idea/, 'a daily quiz'], [/paste code/, 'console.log(1)'],
  [/city|town|place|location/, 'Lagos'], [/title|anime|show/, 'Naruto'],
  [/song|music|track/, 'Asake Lonely At The Top'],
  [/question|ask|prompt/, 'Will today be great?'],
  [/text|word|message|quote/, 'Peace'], [/name|user(?!name)/, 'Peace'],
  [/^lang/, 'yo'], [/symbol|prefix/, '!'], [/key/, 'rules'],
  [/query|search/, 'Nigeria tech'], [/package/, 'express'],
  [/topic|subject/, 'Lagos'], [/javascript|js|code|expr/, 'console.log(1)'],
  [/command/, 'echo peace'], [/username/, 'Oluwacutyp'],
  [/number|num|count|qty|page/, '2'],
];
// Placeholder alternatives that are meta-words, not literal values:
// <domain|ip> tapped as ".whois domain" is incoherent.
// Date-shaped samples derive from WAT today, never a hard-coded
// year/season/day: the frozen 2026/winter/monday set had the bot
// suggesting ".seasonal 2026 winter" in 2027 (next39 probe).
export function dateSamples(now = new Date()) {
  const wat = new Date(now.getTime() + 3600e3); // Africa/Lagos = UTC+1
  const month = wat.getUTCMonth();
  return { year: String(wat.getUTCFullYear()),
    season: ['winter', 'winter', 'winter', 'spring', 'spring', 'spring',
      'summer', 'summer', 'summer', 'fall', 'fall', 'fall'][month],
    day: ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday',
      'friday', 'saturday'][wat.getUTCDay()] };
}
const altSample = () => {
  const d = dateSamples();
  // "[monday|tuesday|...]" / "[winter|spring|...]" meta lists: the
  // example is today / this season, not the list's first entry.
  const meta = {};
  for (const w of ['monday', 'tuesday', 'wednesday', 'thursday',
    'friday', 'saturday', 'sunday']) meta[w] = d.day;
  for (const w of ['winter', 'spring', 'summer', 'fall', 'autumn'])
    meta[w] = d.season;
  return { domain: 'example.com', ip: '8.8.8.8', ...d, ...meta,
    filter: 'airing', code: '234', link: '<link>', url: '<link>' };
};
const amt = (state, cap = 100000) =>
  String(Math.max(1000, Math.min(cap, Math.floor((state?.wallet || 0) / 5) || cap)));
// Withdraw examples must fit the BANK, not the wallet: a ₦20,000 Try
// against a ₦0/₦5,000 bank bounced "more than your free bank — try
// .withdraw all" (itself dead at ₦0). Next40 census probe.
const amtFor = (cmd, state, cap = 100000) => cmd === 'withdraw' && state
  ? String(Math.max(1, Math.min(cap, state.bank || 0)))
  : amt(state, cap);

// Derive concrete examples from a usage string. Returns [{cmd,button}]
// — button:false when a mention/link is required (never fake a tap).
function examplesFor(cmd, usage, state, retry = false, isGroup = false) {
  const out = [], seen = new Set();
  const push = (c, button = true) => {
    c = c.trim(); if (!c || seen.has(c) || out.length >= 3) return;
    seen.add(c); out.push({ cmd: c, button: button && !/[<>\[\]@]/.test(c) && (['poll','exif','readmore','enccomment'].includes(cmd) || !c.includes('|')) });
  };
  // Fetch failed: tap to retry — with the working sample when the
  // command needs an argument (.weather alone just re-asks usage).
  // ⚠️ also heads usage/invalid refusals (.wyrvote/.unb64/.addmoney):
  // a bare retry there is a button that loops to the same usage.
  // Only a real sample earns the retry slot (next40 census: 12 loop
  // Try buttons across 161 usage replies).
  if (retry && SAMPLE_CMD[cmd]) push(`.${cmd} ${SAMPLE_CMD[cmd]}`);
  // DM groupstatus needs a group JID no sample can invent: text-only
  // DM form, never a tap that bounces to usage. In-group it taps.
  if (cmd === 'groupstatus' && !isGroup) {
    push('.groupstatus <groupJid> Galaxy rising purple', false);
    return out;
  }
  // Empty-balance doors: withdraw Try against ₦0 bank (and deposit
  // against ₦0 wallet) can only bounce; offer the earning/funding
  // door that actually moves.
  if (cmd === 'withdraw' && state && !(state.bank > 0)) {
    push(`.deposit ${amt(state)}`); push('.wallet'); return out;
  }
  if (cmd === 'deposit' && state && !(state.wallet > 0)) {
    push('.daily'); push('.work'); return out;
  }
  if (cmd === 'buy' && state?.affordable?.length) {
    for (const i of state.affordable.slice(0, 3)) push(`.buy ${i.id}`);
    return out;
  }
  if (cmd === 'ans') { push('.math'); push('.math hard'); return out; }
  const SPECIAL = { inventory: ['.shop weapons', '.buy pickaxe', '.daily'],
    land: ['.shop land', '.rent', '.wallet'], rent: ['.shop land', '.daily'] };
  if (SPECIAL[cmd]) { SPECIAL[cmd].forEach(c => push(c)); return out; }
  if (SAMPLE_CMD[cmd] !== undefined && SAMPLE_CMD[cmd])
    push(`.${cmd} ${SAMPLE_CMD[cmd]}`);
  // "e.g. .translate yo hello" — the handler's own example, tappable.
  const eg = String(usage).match(/e\.g\.\s*(\.[a-z0-9_]+[^\n·]*)/i);
  if (eg) push(eg[1].trim());
  // "Usage: .morse <text> or .morse <.- code>" is two forms, not one
  // tappable string; split the or-join before deriving.
  for (const form of String(usage).split(/[·\n]|\s+or\s+(?=\.)/i)) {
    const m = form.match(new RegExp(`\\.${cmd}\\b([^]*)`, 'i'));
    if (!m) continue;
    // Trailing refusal prose is not part of the command:
    // ".hash <text> — nothing hashed." / ".deposit <amount|all> —
    // '' is not an amount." tapped with the prose glued on.
    // State/reply parentheticals are not arguments either:
    // ".autosticker on|off (this group: off)" and ".stickeralt
    // circle|full (reply to image/video)" tapped as literal Try.
    let rest = m[1].replace(/\s*e\.g\..*$/i, '')
      // "(or DD/MM/YYYY)" names an alternative FORMAT, not words to
      // tap: ".agecalculator 2000-01-01 (or DD/MM/YYYY)" bounced.
      .replace(/\s*\(or\s+[^)]*\)/gi, '')
      .replace(/\s*\((?:now:|this group:|DMs:|reply to)[^)]*\)/gi, '')
      .replace(/\s+[—–]\s+.*$/, '').trim();
    // Bare date shape ".age YYYY-MM-DD" is a placeholder, not a tap.
    rest = rest.replace(/\bYYYY-MM-DD\b/g, '2000-01-01');
    if (!rest) { push(`.${cmd}`); continue; }
    // Alternatives: "rock|paper|scissors" or "<on|off>" or "<amount|all>"
    const alt = rest.match(/^<?([a-z0-9_-]+(?:\|[a-z0-9_-]+)+)>?$/i);
    if (alt) {
      for (const a of alt[1].split('|').slice(0, 3))
        push(`.${cmd} ${/amount|bet/.test(a) ? amtFor(cmd, state) : (altSample()[a.toLowerCase()] || a)}`,
          !altSample()[a.toLowerCase()]?.includes('<'));
      continue;
    }
    // Fill placeholders one by one; unfillable (link/@user) = text-only.
    let button = true, filled = rest;
    filled = filled.replace(/@user/g, () => { button = false; return '@user'; });
    filled = filled.replace(/<([^>]+)>/g, (_, ph) => {
      const p = ph.toLowerCase();
      if (p.includes('|')) { // <amount|all> handled above only when alone
        const opts = p.split('|');
        if (opts.includes('all')) return 'all';
        const s = altSample()[opts[0].trim()];
        if (s) { if (s.includes('<')) button = false; return s; }
        return opts[0];
      }
      if (/amount|bet|price|money/.test(p)) return amtFor(cmd, state);
      if (/link|url/.test(p)) { button = false; return '<link>'; }
      const s = SAMPLE_PH.find(([re]) => re.test(p));
      if (s) return s[1];
      button = false; return `<${ph}>`;
    });
    filled = filled.replace(/\[([^\]]+)\]/g, (_, ph) => {
      const p = ph.toLowerCase();
      if (/bet|amount/.test(p)) return amtFor(cmd, state, 10000);
      // "[mines 1-20]" is a count range, not literal words:
      // ".mines 20000 mines 1-20" tapped back into Usage.
      const range = p.match(/(\d+)\s*-\s*(\d+)/);
      if (range) return String(Math.min(+range[2], Math.max(+range[1], 3)));
      if (/qty|number|count/.test(p)) return '2';
      // "[colour]" tapped literally as ".groupstatus Peace colour"
      // — colour is not a status colour; purple is.
      if (/^colou?r$/.test(p)) return 'purple';
      // "[year winter|spring|…]" / "[monday|…]" meta alternatives.
      const first = ph.split('|')[0].trim();
      return first.split(/\s+/).map(w => altSample()[w.toLowerCase()] || w).join(' ');
    });
    if (filled && !/^(<|\[)/.test(filled)) push(`.${cmd} ${filled}`, button);
    // Second variant for amount|all shapes: the numeric twin.
    if (/<amount\|all>|<all\|amount>/i.test(rest)) push(`.${cmd} ${amtFor(cmd, state)}`);
  }
  return out;
}

function stateLine(category, state) {
  if (!state || !STATE_CATS.has(category)) return '';
  let s = `💰 Wallet ${fmt(state.wallet)} · Bank ${fmt(state.bank)} · Lv ${state.level || 1}`;
  if (category === 'jianghu')
    s += state.jianghu
      ? ` · 🌌 Realm ${state.jianghu.realm} stage ${state.jianghu.stage} · rep ${state.jianghu.rep ?? 0}`
      : ' · 🌌 No Galaxy character yet — .galaxy starts one';
  return s;
}

// Cooldown "in 2d 4h 30m 30s" -> exact ready clock (WAT) +
// meanwhile doors. The old parse read only h/m: day clocks matched
// nothing, seconds were dropped, and the ready time hid behind "~".
function readyClock(text) {
  const m = text.match(/in\s+(?:(\d+)d\s*)?(?:(\d+)h\s*)?(?:(\d+)m\s*)?(?:(\d+)s\b)?/i);
  if (!m || !(m[1] || m[2] || m[3] || m[4])) return '';
  const left = (((+m[1] || 0) * 24 + (+m[2] || 0)) * 60 +
    (+m[3] || 0)) * 60000 + (+m[4] || 0) * 1000;
  const at = new Date(Date.now() + left);
  const t = at.toLocaleTimeString('en-US',
    { hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: true, timeZone: 'Africa/Lagos' });
  return `⏰ Ready ${t} WAT. Meanwhile:`;
}

// Error text law: raw e.message never reaches chat (census: 40 bare
// commands leaked "fetch failed" / "source returned 503" / stack-ish
// TypeErrors through guarded wrappers). Technical failures map to
// what actually happened in plain words; short human messages a
// handler threw on purpose ("no downloadable media found") survive.
export function friendlyError(e) {
  const m = String(e?.message || e || '').trim();
  // Named handler verdicts survive whole (live .play Asake
  // 2027-01-01: the ladder's "no full track found… mp3.pm 403 ·
  // YouTube LOGIN_REQUIRED" final is >120 chars and contains
  // HTTP/timeout words, so the generic mappings below ate it and
  // chat got "Something broke on my side"). These phrases are
  // ours, thrown on purpose — scrub + cap, never genericise.
  if (/no full track|no track or preview found|preview\/short result rejected|duration unverified|already fetching a song|music queue is full|provisioning failed|memory limit|private or requires login|DRM-protected|region-restricted|blocked automated access|not supported for direct download|no downloadable media found/i.test(m)
      && !/undefined|null|function|stack|node:|at \w+\./i.test(m)) {
    const clean = scrubEnvLeak(m)
      .replace(/https?:\/\/\S+/g, '[link]')
      .replace(/\b\d{12,}\b/g, '[id]').slice(0, 500);
    return `⚠️ ${clean.replace(/^⚠️\s*/, '')}`;
  }
  if (/abort|timed? ?out|timeout/i.test(m))
    return '⏳ That source took too long to answer — try again in a bit.';
  if (/source returned \d+|HTTP \d{3}|status code \d{3}/i.test(m))
    return '⚠️ That source refused the request just now — try again in a bit.';
  if (/fetch failed|ENOTFOUND|ECONN|EAI_AGAIN|socket|network|getaddrinfo/i.test(m))
    return "⚠️ I couldn't reach that source — check back in a bit.";
  if (/unexpected token|not valid json|json.*pars|pars.*json/i.test(m))
    return '⚠️ That source sent back something unreadable — try again in a bit.';
  if (/too-large|too large/i.test(m))
    return '⚠️ That file is too large for WhatsApp.';
  if (/not found|no results?|no .* returned|no .* found|no scored match|no image|no stream|no couple|no comments|unavailable|no python|not a .* target|invalid|needs? (a|at least|one)|must be/i.test(m)
      && m.length <= 120 && !/undefined|null|function|stack|node:|at \w+\./i.test(m))
    return `⚠️ ${scrubEnvLeak(m).replace(/\.$/, '')}. Try again in a bit.`;
  return '⚠️ Something broke on my side handling that — try again, or .menu for another route.';
}

const lev = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1,
      d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};

export function enrichReply(reply, { cmd = '', meta = null, metaMap = new Map(),
  state = null, siblings = [], isGroup = false } = {}) {
  if (!reply || typeof reply !== 'object' || !reply.text) return reply;
  if (reply.media || reply.action || reply.actions?.length) return reply;
  const text = String(reply.text).trim();
  if (GATE.test(text)) {
    if (!meta || text.length > 120) return reply;
    const where = /^group only/i.test(text) ? 'Run it inside a group where Peace-xmd is present (admin commands also need Peace-xmd as admin).'
      : /^admins only/i.test(text) ? 'A group admin can run it here — ask one, or check .gcsettings for what is on.'
      : /make peace-xmd an admin/i.test(text) ? 'Promote Peace-xmd to group admin, then tap the command again.'
      : 'Only the owner can run this one.';
    reply.text = [`┌─ム ${boldSans(cmd.toUpperCase())} · ${meta.category}`,
      ...(meta.desc ? [`│ ${meta.desc}`] : []),
      `│ ${text}`, `│ ▶ ${where}`, '╰──────────────────╯'].join('\n');
    reply.buttons = ['.menu', '.house'];
    return reply;
  }
  if (/^(🤖|🛟)/.test(text) && !/usage:/i.test(text)) return reply; // AI/support answers pass, usage enriches
  if ((text.includes('┌─')||text.includes('╭─')) && text.length > 200) return reply; // already framed
  // Handler already shipped a designed reply (own exact buttons +
  // multi-line guidance, e.g. .weather usage/errors): enriching it
  // again double-frames and duplicates the Try line.
  if (reply.exactButtons && (reply.buttons || []).length && text.length > 120)
    return reply;

  // Did-you-mean, upgraded: top-3 with what each one does.
  const unk = text.match(/^🤔 Unknown command \.(\w+)/);
  if (unk) {
    const scored = [...metaMap.entries()]
      .map(([n, m]) => [n, m, n.startsWith(unk[1]) || unk[1].startsWith(n) ? 1 : lev(unk[1], n)])
      .filter(([, , s]) => s <= 2).sort((a, b) => a[2] - b[2]).slice(0, 3);
    if (!scored.length) return reply;
    const lines = [`┌─ム 🤔 Unknown command *.${unk[1]}* — did you mean:`];
    for (const [n, m] of scored) lines.push(`│ ᪣ *.${n}* — ${m.desc || ''}`);
    lines.push('│ Tap one, or .menu for every command.', '╰──────────────────╯');
    reply.text = lines.join('\n');
    reply.buttons = [...scored.map(([n]) => `.${n}`), '.menu'];
    reply.exactButtons = true; // suggestions only — no filler doors
    return reply;
  }

  // Status-receipt net (scenedelta5): group/admin/utility status
  // queries used to pass untouched as a database print ending
  // "nothing changed" — a query changed nothing by definition.
  // Colon-status shape only: invalid-input refusals ("is off —
  // nothing changed. Use ...") keep their honest nothing-changed.
  // Hand-patched scene handlers (multi-line, ▶/While markers) and
  // list replies pass; this net catches the long tail.
  if (meta && ['group', 'owner', 'tools'].includes(meta.category)
      && text.length < 120 && !text.includes('\n') && !reply.list
      && /:\s*\*?(on|off)\*?\b/i.test(text)
      && !/usage:/i.test(text)) {
    const isOn = /:\s*\*?on\*?\b/i.test(text);
    const head = text.replace(/\s*—\s*nothing changed\.?/i, '')
      .replace(/\s+here\.?$/i, '').trim();
    const desc = String(meta.desc || '').replace(/\s*on\/off.*$/i, '')
      .replace(/\s*\.\w+.*$/, '').trim();
    const door = meta.category === 'group' ? '.gcsettings' : '.settings';
    reply.text = [head + (head.endsWith('.') ? '' : '.'),
      ...(desc ? [`${isOn ? 'While it stands' : 'Turn it on and'}: ` +
        `${desc.charAt(0).toLowerCase()}${desc.slice(1)}.`] : []),
      `▶ Next: tap .${cmd} ${isOn ? 'off' : 'on'} to flip it, ` +
        `or ${door} for every switch.`].join('\n');
    const flip = `.${cmd} ${isOn ? 'off' : 'on'}`;
    reply.buttons = [...new Set([flip, ...(reply.buttons || [])
      .filter(b => b !== `.${cmd} status`), door])].slice(0, 3);
    reply.exactButtons = true;
    return reply;
  }

  // Thin success (daily/work/cultivate): Septorch standard is
  // result + live state + next step, never a one-line dead end.
  if (meta && text.length < 90 && !/^(⏳|⚠️|🤖|🛟)/.test(text) && !/usage:/i.test(text)
      && ['economy', 'jianghu', 'arcade'].includes(meta.category) && state) {
    const NEXT = { economy: ['Shop', 'Wallet', 'Daily'], jianghu: ['Best next move', 'Today', 'Living world'],
      arcade: ['Wallet', 'Daily', 'Richest'] };
    // Thin success rides the one outcome renderer (auditcounter3
    // buycar/sellcar/rent shape), same facts, no parallel format.
    reply.text = outcomeText({ title: text,
      summary: /Bank/.test(text) ? '' : stateLine(meta.category, state),
      next: NEXT[meta.category] });
    return reply;
  }
  const isUsage = /usage:/i.test(text) && text.length < 400;
  const isThin = text.length < 140 && (THIN.test(text) || THIN_ANY.test(text));
  if (!isUsage && !isThin) return reply;
  if (!meta) return reply;

  const usageSrc = isUsage ? text : (meta.usage || `.${cmd}`);
  const retry = text.startsWith('⚠️');
  // Never suggest the command just ran on cooldown/refusal (owner live:
  // .daily cooldown card ended "▶ Try: .daily"). Usage replies keep
  // their examples — there the command hasn't run yet.
  const clock0 = text.startsWith('⏳') ? readyClock(text) : '';
  const meanwhile = ['.work', '.shop', '.galaxy', '.nextmove']
    .filter(d => d !== '.' + cmd);
  let examples = examplesFor(cmd, usageSrc, state, retry, isGroup);
  if (!isUsage && !retry)
    examples = examples.filter(e => e.cmd !== '.' + cmd);
  if (clock0) examples = meanwhile.map(c => ({ cmd: c, button: true }));
  const lines = [`┌─ム ${boldSans(cmd.toUpperCase())} · ${meta.category}`];
  if (meta.desc) lines.push(`│ ${meta.desc}`);
  const sl = stateLine(meta.category, state);
  if (sl) lines.push(`│ ${sl}`);
  // Original reply preserved verbatim (usage line / refusal reason),
  // never alone any more.
  for (const l of text.split('\n').slice(0, 3)) lines.push(`│ ${l}`);
  const clock = text.startsWith('⏳') ? readyClock(text) : '';
  if (clock) lines.push(`│ ${clock}`);
  if (examples.length)
    lines.push(`│ ▶ Try: ${examples.map(e => e.cmd).join('  ·  ')}`);
  else if (/<[^>]*(link|url)|invite link/i.test(usageSrc))
    lines.push('│ ▶ Paste the link right after the command — nothing else needed.');
  if (/@user/.test(usageSrc))
    lines.push('│ ▶ Mention the person: type @ and pick them from the list.');
  lines.push('╰──────────────────╯');
  reply.text = lines.join('\n');

  let btns = examples.filter(e => e.button && !(isThin && e.cmd === '.' + cmd && !retry) && !['support','suggest'].includes(cmd)).map(e => e.cmd);
  // Empty-state earn-first doors (cap-3: sibling-hash doors like
  // sellall/quicktrade crowded out shop/daily/work on .inventory).
  if (/\bNo (items|land|accounts)\b|empty/i.test(text) &&
      meta.category === 'economy')
    btns = ['.shop', '.daily', '.work'];
  // Related doors from the same category when examples run thin.
  if (!btns.length && !(reply.buttons || []).length && siblings.length) { // doors only when nothing real
    const h = [...cmd].reduce((a, c) => a + c.charCodeAt(0), 0);
    for (let i = 0; i < siblings.length && btns.length < 3; i++) {
      const s = siblings[(h + i) % siblings.length];
      if (s.name !== cmd && !btns.includes('.' + s.name)) btns.push('.' + s.name);
    }
  }
  reply.buttons = [...btns, ...(reply.buttons || [])
    .filter(b => isUsage || retry || b !== '.' + cmd)];
  if (btns.length || (reply.buttons || []).length) reply.exactButtons = true; // real next steps, no door filler
  return reply;
}

// AI brain unreachable/unconfigured: graceful, no env names, working
// alternatives that need no AI. Owner hint in plain words only.
export function aiDownReply(what = 'answer questions, write, explain and code') {
  return { text: '🤖 *AI is resting on this host right now* — no brain connected, so it cannot ' +
      'answer yet.\nIt normally can ' + what + '.\n' +
      'Working right now without AI: .calc 250*4 · .weather Lagos · .news · .define serendipity' +
      '\n(owner: connect an AI key on the host to wake it)',
    buttons: ['.calc 250*4', '.weather Lagos', '.news', '.define serendipity'], exactButtons: true };
}
export const aiDownText = () => aiDownReply().text;

// Env-leak scrub (owner law: replies never expose env var names or
// values). Model output and provider/error text are untrusted: a model
// asked "how do I configure you" happily recites the host's variable
// names, and an error string can carry a key. Deterministic last line
// on every AI reply path (aiComplete ladder, direct .ai/.gemini,
// vision/transcribe, guarded AI errors):
//  - actual secret-ish values present in this process's env
//  - any variable NAME actually set on this host
//  - known provider/host variable names even when unset here
//  - secret-shaped tokens (provider key prefixes, NAME=value pairs)
// Ordinary SCREAMING_SNAKE in code answers (MAX_RETRIES) survives —
// only names that are real host config or known providers redact.
const KNOWN_ENV_NAME = /\b(?:GROQ|GEMINI|OPENROUTER|OPENAI|ANTHROPIC|PEACE|TELEGRAM|WHATSAPP|REMOVEBG|OCR|FFMPEG|YTDLP)_[A-Z0-9_]+\b|\b[A-Z][A-Z0-9_]*_(?:API_KEY|APIKEY|ACCESS_TOKEN|AUTH_TOKEN|BOT_TOKEN|SECRET|PASSWORD|PRIVATE_KEY)\b/g;
const SECRET_TOKEN = /\b(?:gsk|sk|xai|AIza|ghp|github_pat|glpat|xox[baprs])[-_][A-Za-z0-9_\-]{8,}\b/g;
const SECRET_NAME = /(KEY|TOKEN|SECRET|PASSWORD|PASSWD|AUTH|CREDENTIAL|SESSION|COOKIE|PRIVATE)/i;
export function scrubEnvLeak(text, env = process.env) {
  let out = String(text ?? '');
  if (!out) return out;
  for (const [name, value] of Object.entries(env || {})) {
    const v = String(value ?? '');
    // Values first (a value may itself contain the name), secret-ish
    // keys only and long enough not to mangle ordinary words/numbers.
    if (v.length >= 6 && SECRET_NAME.test(name)) out = out.split(v).join('[hidden]');
    if (/^[A-Z][A-Z0-9_]*$/.test(name) && name.includes('_'))
      out = out.replace(new RegExp(`\\b${name}\\b`, 'g'), '[host setting]');
  }
  return out
    .replace(SECRET_TOKEN, '[hidden]')
    .replace(KNOWN_ENV_NAME, '[host setting]')
    // NAME=value for any remaining secret-shaped assignment.
    .replace(/\b([A-Z][A-Z0-9_]*_(?:KEY|TOKEN|SECRET|PASSWORD))\s*=\s*\S+/g,
      '[host setting]=[hidden]');
}
