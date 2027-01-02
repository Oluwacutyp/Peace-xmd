// Coherence core (Anu lane, owner whole-system law): the ONE place
// cross-system truths that used to drift per-surface are computed.
// Before: card fallback ate receipts, season "snapshot" rewrote
// itself on every leaderboard view, rank delta compared against
// the previous VIEW, treasury diamonds drifted from treasury on
// shield/lowkey/tithe/gangwar doors and floor-per-deposit rounding,
// Galaxy stones/cores/mats were invisible to net worth, ties broke
// by insertion order, .fedadmin was advertised but did not exist.
// Every helper here is wired into the surface it governs — census
// in test/anucoherence.test.js, not decoration.

// Deterministic total order for every ranking surface: score desc,
// then level desc, then name, then id. Same state => same order on
// wallet/leaderboard/Forbes/topgames/boss-MVP, restart or not.
const fin = n => (Number.isFinite(Number(n)) ? Number(n) : 0);
export function rankCompare(a, b) {
  return fin(b.worth ?? b.score) - fin(a.worth ?? a.score)
    || fin(b.level) - fin(a.level)
    || String(a.name || '').localeCompare(String(b.name || ''))
    || String(a.id || '').localeCompare(String(b.id || ''));
}
export const sortRanked = rows => [...rows].sort(rankCompare);

// Season snapshot: the FIRST leaderboard/Forbes view of a month
// freezes the top-10 receipt; later views never rewrite it, and
// rank delta is measured against the frozen receipt — not against
// whoever happened to look last. Returns {month, rows, fresh}.
// Realm-scoped (galaxy lane): users are per-realm, so the receipt
// must be too — a global store leaked Arena names/worth into an
// isolated group's snapshot and stole its freeze. Arena keeps the
// legacy db.rankSeasons shape; other realms store on their scope.
const plainStore = v => !!v && typeof v === 'object'
  && !Array.isArray(v);
const seasonStore = (db, scope) => {
  if (scope && scope !== 'arena') {
    if (!plainStore(db.scopes)) db.scopes = {};
    if (!plainStore(db.scopes[scope]))
      db.scopes[scope] = { users: {} };
    if (!plainStore(db.scopes[scope].rankSeasons))
      db.scopes[scope].rankSeasons = {};
    return db.scopes[scope].rankSeasons;
  }
  if (!plainStore(db.rankSeasons)) db.rankSeasons = {};
  return db.rankSeasons;
};
const validRows = rows => Array.isArray(rows) && rows.length > 0
  && rows.length <= 10 && rows.every(r => plainStore(r)
    && typeof r.name === 'string' && r.name
    && Number.isFinite(r.worth) && r.worth >= 0);
export function freezeSeasonSnapshot(db, ranked, nowMs = Date.now(), scope = 'arena') {
  const month = new Date(nowMs).toISOString().slice(0, 7);
  const store = seasonStore(db, scope);
  const curRows = Array.isArray(store[month]) ? store[month]
    : plainStore(store[month]) ? store[month].rows : null;
  if (!validRows(curRows)) {
    store[month] = { month, frozenAt: nowMs,
      rows: ranked.slice(0, 10).map((x, i) => ({ rank: fin(x.rank) || i + 1, id: x.id,
        name: String(x.name || '').trim() || 'Player', worth: fin(x.worth) })) };
    return { ...store[month], fresh: true };
  }
  const cur = store[month];
  return Array.isArray(cur) ? { month, rows: cur, fresh: false } : { ...cur, fresh: false };
}
export function snapshotText(db, month, fmt, scope = 'arena') {
  const snap = seasonStore(db, scope)[month];
  const rows = Array.isArray(snap) ? snap
    : plainStore(snap) ? snap.rows : null;
  if (!validRows(rows))
    return `📸 *Season snapshot ${month}* — none frozen yet. First .leaderboard view of the month freezes the receipt.`;
  return [`📸 *SEASON SNAPSHOT ${month}* — frozen receipt, never rewrites`,
    ...rows.map((x, i) => `${fin(x?.rank) || i + 1}. ${String(x?.name || '').trim() || 'Player'} — ${fmt(fin(x?.worth))}`),
    `Live standings move; this receipt does not. .leaderboard · .forbes`].join('\n');
}
// First Crown, realm-scoped for the same reason: an isolated-group
// whale must not claim Arena's first-Forbes crown (or vice versa).
// Arena keeps legacy db.firstForbes; other realms store on scope.
export const firstForbesOf = (db, scope = 'arena') =>
  scope && scope !== 'arena' ? db.scopes?.[scope]?.firstForbes : db.firstForbes;
export function claimFirstForbes(db, scope, id) {
  if (firstForbesOf(db, scope)) return false;
  if (scope && scope !== 'arena')
    ((db.scopes ??= {})[scope] ??= { users: {} }).firstForbes = id;
  else db.firstForbes = id;
  return true;
}

// Card text-fallback receipt: when the image/card path fails, the
// receipt text (reply text, else media caption) is the message —
// the failure note appends, it never replaces what the player paid
// for / earned. Adapter uses this on mediaguard + SVG-render doors.
export function cardTextFallback(reply, note) {
  const receipt = (reply.text || '').trim() || (reply.media?.caption || '').trim();
  reply.media = null; reply.nativeCard = false;
  reply.text = receipt ? `${receipt}\n\n${note}` : note;
  return reply;
}

// Treasury diamonds are DERIVED, never stored-truth: ₦1,000 = 1💎
// of whatever the treasury holds right now. Every door that moves
// treasury (deposit/withdraw/share/upgrade/shield/lowkey/raid/
// gangwar/tithe/bunker-repair) reads the same derived number.
// next74: clan treasury envelope — upgrade costs top at ₦50M, so a
// legacy 1e12 treasury is junk, never a withdrawable mint.
const moneyOf = v => (typeof v === 'number' && Number.isFinite(v) && v > 0)
  ? Math.min(100000000, Math.floor(v)) : 0;
export const treasuryDiamonds = g => Math.floor(moneyOf(g?.treasury) / 1000);
export function syncTreasury(g) {
  if (!g) return 0;
  // Corrupt treasury ('junk'/NaN) used to NaN the whole war chest.
  g.treasury = moneyOf(g.treasury);
  g.vaultDiamonds = treasuryDiamonds(g);
  return g.vaultDiamonds;
}

// Galaxy asset valuation at market base prices (worldstate GOODS):
// stones/cores/ore/herbs are sellable wealth, so net worth counts
// them on wallet/leaderboard/Forbes/profile/titles alike.
export const GALAXY_BASE = { stones: 60000, cores: 45000, ore: 18000, herbs: 12000 };
export function galaxyAssetValue(u) {
  const j = u?.jianghu && typeof u.jianghu === 'object' ? u.jianghu : {};
  return fin(j.stones) * GALAXY_BASE.stones + fin(j.cores) * GALAXY_BASE.cores
    + fin(j.mats?.ore) * GALAXY_BASE.ore + fin(j.mats?.herbs) * GALAXY_BASE.herbs;
}

// Starter quest (deploy onboarding): steps are read from LIVE group
// state, never a stored checklist that can lie — adminpanel viewed,
// welcome set, protection toggled, federation linked, community
// checked. Progress survives redeploy because state does.
export const STARTER_STEPS = [
  ['panel', 'Open the admin dashboard', '.adminpanel'],
  ['welcome', 'Set a welcome message', '.setwelcome <text>'],
  ['protection', 'Turn on a protection toggle', '.gcsettings'],
  ['federation', 'Link a federation for shared bans', '.federation create <name>'],
  ['community', 'Check your WhatsApp Community', '.community'],
];
const plainObj = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v : null;
export function starterQuest(db, chat) {
  const g = plainObj(db?.groups?.[chat]) || {};
  const fedRaw = (typeof g.fedId === 'string' && db?.federations &&
    typeof db.federations === 'object' && Object.hasOwn(db.federations, g.fedId))
    ? db.federations[g.fedId] : null;
  const fed = plainObj(fedRaw);
  const done = {
    panel: g.questPanel === true, welcome: g.welcome === true,
    protection: ['antibadword', 'antitag', 'antidelete', 'antiedit', 'welcome', 'goodbye']
      .some(k => g[k] === true) || g.antilink === true
      || ['warn', 'delete', 'kick'].includes(g.antilinkMode),
    federation: !!fed, community: g.questCommunity === true,
  };
  const rows = STARTER_STEPS.map(([id, label, how]) =>
    `${done[id] ? '✅' : '⬜'} ${label} — ${how}`);
  const n = Object.values(done).filter(Boolean).length;
  return { done, n, total: STARTER_STEPS.length,
    text: [`🧭 *DEPLOY STARTER QUEST* — ${n}/${STARTER_STEPS.length} (read from live group state)`,
      ...rows,
      n === STARTER_STEPS.length
        ? '🏆 Quest complete — this group is fully wired. .adminpanel · .permissions'
        : 'Next step is the first ⬜ above. Settings travel: .deploy export · .deploy import <code>'].join('\n') };
}

// Deploy identity/settings bundle: group settings + welcome/rules +
// federation name travel as one code; creds NEVER travel (pair
// fresh per bot). Import validates shape and applies group-scope
// settings only — users/economy are never imported by a settings code.
const SETTING_KEYS = ['welcome', 'welcomeText', 'goodbye', 'goodbyeText', 'rules', 'antilink', 'antilinkMode', 'antibadword',
  'antitag', 'antidelete', 'antiedit', 'antiviewonce', 'warnLimit', 'worldPulse',
  'worldMode', 'menuStyle'];
const BOOL_KEYS = new Set(['welcome', 'goodbye', 'antilink', 'antibadword', 'antitag',
  'antidelete', 'antiedit', 'antiviewonce', 'worldPulse']);
// One validator for both directions: a bundle is operator input from
// another deploy, never truth — junk types/values are skipped and
// named, never applied raw into live group state.
function validSetting(k, v) {
  if (BOOL_KEYS.has(k)) return typeof v === 'boolean' ? v : undefined;
  if (k === 'welcomeText' || k === 'goodbyeText')
    return (typeof v === 'string' && v.length <= 500) ? v : undefined;
  if (k === 'rules') return (typeof v === 'string' && v.length <= 2000) ? v : undefined;
  if (k === 'warnLimit') return (Number.isInteger(v) && v >= 1 && v <= 10) ? v : undefined;
  if (k === 'menuStyle') return [1, 2, 3].includes(v) ? v : undefined;
  if (k === 'worldMode')
    return ['real', 'galaxy', 'blend', 'cultivation'].includes(v) ? v : undefined;
  if (k === 'antilinkMode')
    return ['off', 'warn', 'delete', 'kick'].includes(v) ? v : undefined;
  return undefined;
}
const validFedName = n => (typeof n === 'string' && n.trim().length >= 2
  && n.trim().length <= 40 && !n.includes('@')) ? n.trim() : null;
export function exportSettings(db, chat) {
  const g = plainObj(db?.groups?.[chat]) || {};
  const settings = {};
  for (const k of SETTING_KEYS) {
    const v = validSetting(k, g[k]);
    if (v !== undefined) settings[k] = v;
  }
  const fedRaw = (typeof g.fedId === 'string' && db?.federations &&
    typeof db.federations === 'object' && Object.hasOwn(db.federations, g.fedId))
    ? db.federations[g.fedId] : null;
  const fed = plainObj(fedRaw);
  const name = fed ? validFedName(fed.name) : null;
  const bundle = { v: 1, kind: 'peace-settings', settings,
    federation: name ? { name } : null };
  return 'PEACESET1.' + Buffer.from(JSON.stringify(bundle)).toString('base64url');
}
export function importSettings(db, chat, code) {
  const raw = String(code || '').trim();
  if (raw.length > 8192) return { ok: false, error: 'code too long' };
  const m = raw.match(/^PEACESET1\.([A-Za-z0-9_-]+)$/);
  if (!m) return { ok: false, error: 'invalid code shape' };
  let bundle;
  try { bundle = JSON.parse(Buffer.from(m[1], 'base64url').toString()); }
  catch { return { ok: false, error: 'could not decode bundle' }; }
  if (bundle?.v !== 1 || bundle.kind !== 'peace-settings' || !plainObj(bundle.settings))
    return { ok: false, error: 'invalid bundle' };
  if (!plainObj(db.groups)) db.groups = {};
  if (!plainObj(db.groups[chat])) db.groups[chat] = {};
  const g = db.groups[chat];
  const applied = [], skipped = [];
  for (const k of SETTING_KEYS) {
    if (bundle.settings[k] === undefined) continue;
    const v = validSetting(k, bundle.settings[k]);
    if (v === undefined) { skipped.push(k); continue; }
    g[k] = v; applied.push(k);
  }
  // Keep legacy antilink booleans in step with an imported mode.
  if (applied.includes('antilinkMode')) {
    g.antilink = g.antilinkMode !== 'off';
    g.deletelinks = g.antilinkMode === 'delete';
    g.antilinkkick = g.antilinkMode === 'kick';
  }
  return { ok: true, applied, skipped,
    federation: validFedName(plainObj(bundle.federation)?.name) };
}

// Output-coherence lint: rendered text must never leak object/NaN/
// jid shapes or claim deletion/tally/fallback it cannot prove.
// ctx.userContent exempts legit user words (null/free) only.
export function checkOutputCoherence(text, ctx = {}) {
  const issues = [], s = String(text ?? ''), kind = ctx.kind ?? 'generic';
  if (!s.trim()) issues.push('empty_output');
  if (s.includes('[object Object]')) issues.push('object_object_leak');
  if (!ctx.userContent && /\b(NaN|Infinity|-Infinity|undefined|null)\b/.test(s)) issues.push('nonfinite_or_null_rendered');
  if (s.length > (ctx.maxLen ?? 4000)) issues.push('unbounded_length');
  if (/\d{7,}@(s\.whatsapp\.net|g\.us|lid)\b/.test(s)) issues.push('jid_leak');
  if ((kind === 'wallet' || kind === 'shop') && s.trim() && !/realm|Arena|Group|DM/i.test(s))
    issues.push(kind + '_realm_unlabelled');
  if (kind === 'wallet' && /-\s?\d[\d,]*\s*(coins?|🪙)/i.test(s)) issues.push('wallet_negative_balance_rendered');
  if (kind === 'shop') {
    const items = s.split('\n').filter(l => /^\s*[•\-*]/.test(l));
    if (items.length && items.some(l => !/\d/.test(l))) issues.push('shop_item_without_price');
    if (!ctx.userContent && /\bfree\b/i.test(s) && ctx.freeAllowed !== true) issues.push('shop_free_claim_unproven');
  }
  if (kind === 'menu_all') {
    const m = s.match(/\((\d+) commands\)/);
    if (!m) issues.push('menu_header_missing_commands');
    else if (ctx.expectedCommands != null && Number(m[1]) !== ctx.expectedCommands) issues.push('menu_command_count_mismatch');
  }
  if (kind === 'bizcard') {
    const pills = [...s.matchAll(/\[([^\]]+)\]/g)].map(m => m[1].trim().toLowerCase());
    if (new Set(pills).size !== pills.length) issues.push('bizcard_duplicate_pills');
    if (s.split('\n').some(l => l.length > (ctx.maxLine ?? 300))) issues.push('bizcard_description_unbounded');
    if (s.trim() && !/contact|wa\.me|@|\+?\d[\d ]{6,}/i.test(s)) issues.push('bizcard_no_contact_route');
  }
  if (kind === 'catalog') {
    const ids = [...s.matchAll(/\bid[:=]\s*([^\s,)\]]+)/gi)].map(m => m[1]);
    if (new Set(ids).size !== ids.length) issues.push('catalog_duplicate_product_ids');
    if (ctx.fallback === true && !/showcase|fallback|sample/i.test(s)) issues.push('catalog_fallback_unnamed');
    if (/no products|empty/i.test(s) && !/error|unavailable|try again/i.test(s)) issues.push('catalog_empty_unnamed');
  }
  if (kind === 'ghost_close') {
    if (/deleted itself/.test(s) && ctx.deleted !== true) issues.push('deletion_claimed_not_deleted');
    if (ctx.tally == null && /Winner:|Tie:|\d+%/.test(s)) issues.push('tally_claimed_unavailable');
    const pcts = [...s.matchAll(/\((\d+)%\)/g)].map(m => Number(m[1]));
    if (pcts.length > 1 && Math.abs(pcts.reduce((a, b) => a + b, 0) - 100) > pcts.length)
      issues.push('tally_pct_sum_incoherent');
  }
  return issues;
}
export const isCoherent = (t, c) => checkOutputCoherence(t, c).length === 0;
// Send-path scrub: hard leaks only ([object Object], raw jid) are
// removed; legit user words (null/free) and claims are never
// rewritten silently — issues returned for logging.
export function scrubIncoherent(text, ctx = {}) {
  const issues = checkOutputCoherence(text, { userContent: true, ...ctx })
    .filter(i => i !== 'empty_output');
  const clean = String(text ?? '')
    .replaceAll('[object Object]', '(unavailable)')
    .replace(/\d{7,}@(s\.whatsapp\.net|g\.us|lid)\b/g, '@member');
  return { text: clean, issues };
}
