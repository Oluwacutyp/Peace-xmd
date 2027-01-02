// Discovery / onboarding / accessibility / home (Batch 2, items
// 11-20). Extends what exists — menucard, groupfocus finder,
// nextactions, settings schema, batch-1 retry binding — instead of
// parallel systems. Zero-token deterministic throughout; every
// store bounded; personal data keyed to its owner only.
//
// Counter-design defended here:
//  - starter-kit farming via alts/rejoin: kit once per identity
//    GRAPH (every LID/phone form the graph links), bounded ledger.
//  - personal menu leaking: recent/favs live on the owner's own
//    user record, rendered only for that sender.
//  - TTS flooding/OOM: audio reply opt-in, 60s per-person cooldown,
//    180-char cap, URL media only (no buffer), global in-flight cap.
//  - home aggregation cost: 60s bounded cache, invalidated on
//    economy events for that person; pull-only, never a spam pulse.
//  - undo after counterparty spent: escrow window + balance check;
//    spent funds = honest refusal, money is never minted back.
//  - confirm hijack: batch-1 RetryRegistry binding (sender+chat,
//    single-use, expiry; hijack attempt does not consume).
//  - favourites/recent unbounded: hard caps 20/10, deduped.
//  - finder suggesting admin/destructive to members: permission
//    annotated, no button for doors the tapper cannot use.
import { PROFILES, emphasisOf } from './groupfocus.js';
import { ORISHA, orishaByName } from './orisha.js';
import { locationOf } from './geography.js';
import { heatOf } from './connections.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const fmt = n => '₦' + Math.round(Number.isFinite(Number(n))
  ? Number(n) : 0).toLocaleString('en-NG');
// servercap24: live-tail law — corrupt jail/icu/injury rows are
// not live state on any card (see engine.js).
const finN = (v, d = 0) => typeof v === 'number' && Number.isFinite(v) ? v : d;
const liveUntil = (v, now = Date.now()) => { const n = finN(v, NaN);
  return n > now && n <= now + 31 * 864e5 ? n : null; };
const injured = u => finN(u?.injury) > 0;
const clean = (s, cap = 60) => String(s ?? '')
  .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e]/g, '')
  .replace(/\s+/g, ' ').trim().slice(0, cap);

// Registry source injected by registry.js (same seam as the finder)
// so this module never imports the registry (no cycle).
let SOURCE = null;
export const setDiscoverySource = list => { SOURCE = list; };
const metaOf = name => (SOURCE || []).find(c =>
  c.name === name || (c.aliases || []).includes(name)) || null;

// ── 11. Honest census ───────────────────────────────────────────────
// Primaries, aliases, modes and variants counted SEPARATELY — an
// alias or a subcommand mode is never sold as a command. Modes are
// declared alternatives in usage (".x on|off|status" = 3 modes of
// one primary). Discoverability per category: share of commands
// with a real desc, an example-bearing usage, declared buttons or
// a category door, and an alias door. Buried = thin desc + bare
// usage + no alias: exists, but nobody will ever find it.
export function honestCensus(list) {
  const cmds = Array.isArray(list) ? list : [];
  let aliases = 0, modes = 0;
  const byCategory = {};
  const buriedAll = [];
  for (const c of cmds) {
    const al = (c.aliases || []).length;
    aliases += al;
    const usage = String(c.usage || `.${c.name}`);
    const modeCount = (usage.match(/\|/g) || []).length;
    if (modeCount) modes += modeCount + 1;
    const hasDesc = String(c.desc || '').trim().length >= 20;
    const hasExample = usage.length > c.name.length + 1;
    const hasButtons = c.buttons && c.buttons !== 'decorator';
    const hasDoor = al > 0;
    const score = (hasDesc ? 40 : 0) + (hasExample ? 30 : 0) +
      (hasButtons ? 15 : 0) + (hasDoor ? 15 : 0);
    const cat = c.category || 'uncategorised';
    const bucket = byCategory[cat] ??= { primaries: 0, aliases: 0,
      modes: 0, scoreSum: 0, buried: [] };
    bucket.primaries++; bucket.aliases += al;
    if (modeCount) bucket.modes += modeCount + 1;
    bucket.scoreSum += score;
    if (!hasDesc && !hasExample && !hasDoor) {
      bucket.buried.push(c.name);
      buriedAll.push({ name: c.name, category: cat });
    }
  }
  for (const b of Object.values(byCategory)) {
    b.score = b.primaries
      ? Math.round(b.scoreSum / b.primaries) : 0;
    delete b.scoreSum;
    b.buried = b.buried.slice(0, 5);
  }
  return { primaries: cmds.length, aliases,
    names: cmds.length + aliases, modes,
    variants: aliases, byCategory,
    buried: buriedAll.slice(0, 20),
    buriedTotal: buriedAll.length };
}

export const censusTextFromSource = () => censusText(SOURCE || []);
export function censusText(list) {
  const c = honestCensus(list);
  const cats = Object.entries(c.byCategory)
    .sort((a, b) => a[1].score - b[1].score);
  const lines = [
    '📊 *Honest census* — counted, not inflated',
    `Primaries: ${c.primaries.toLocaleString()} real commands`,
    `Aliases: ${c.aliases.toLocaleString()} extra names for them ` +
      `(total names ${c.names.toLocaleString()})`,
    `Modes: ${c.modes.toLocaleString()} subcommand modes ` +
      '(on|off|status…) — modes are not commands',
    '',
    '*Discoverability by category* (desc/examples/buttons/doors):',
    ...cats.map(([cat, b]) =>
      `│ ${cat === 'jianghu' ? 'galaxy' : cat}: ${b.score}/100 · ` +
      `${b.primaries} primaries · ${b.aliases} aliases`),
    '',
    `🕳️ Buried (${c.buriedTotal} thin-desc, no example, no alias): ` +
      (c.buried.map(b => `.${b.name}`).join(' ') || 'none'),
    'Owner: buried doors need desc/example/alias love, not new primaries.',
  ];
  return lines.join('\n');
}

// ── 15. Guided category doors ───────────────────────────────────────
export const CATEGORY_DOORS = {
  economy: { blurb: 'Earn, bank and spend — wallet, daily, work, shop and trade live here.',
    examples: ['.daily', '.work', '.wallet'] },
  jianghu: { blurb: 'The Galaxy living world — cultivate, sects, quests, story and war.',
    examples: ['.galaxy', '.cultivate', '.quests'] },
  group: { blurb: 'Run your group — admins, anti-link, welcome, focus and safety.',
    examples: ['.adminpanel', '.gcsettings', '.focus'] },
  tools: { blurb: 'Useful utilities — JobForge real jobs (.jobforge search), finder, settings, stickers, converters.',
    examples: ['.find show my money', '.settings', '.menu tools'] },
  games: { blurb: 'Play — races, trivia, word games and PvP wagers.',
    examples: ['.topgames', '.trivia', '.dice'] },
  arcade: { blurb: 'Casino floor — slots and chance games with real wallet stakes.',
    examples: ['.slots 10000', '.arcade'] },
  fun: { blurb: 'Lighten the chat — jokes, truths, dares and reactions bait.',
    examples: ['.joke', '.truth', '.dare'] },
  anime: { blurb: 'Anime doors — airing, schedule, search and cards.',
    examples: ['.airing', '.schedule', '.menu anime'] },
  reactions: { blurb: 'Say it with a gif — hug, kiss, pat and friends.',
    examples: ['.hug', '.kiss', '.pat'] },
  downloaders: { blurb: 'Fetch media — songs, videos and files from links.',
    examples: ['.play', '.menu downloaders'] },
  makers: { blurb: 'Make things — logos, quotes, stickers and voice notes.',
    examples: ['.tts hello', '.menu makers'] },
  search: { blurb: 'Look it up — web, images, lyrics and facts.',
    examples: ['.menu search', '.find money'] },
  ai: { blurb: 'Ask the brain — chat, code and image generation doors.',
    examples: ['.ai hello', '.menu ai'] },
  coding: { blurb: 'Code helpers — write, review and explain snippets.',
    examples: ['.menu coding', '.find code'] },
  islamic: { blurb: 'Islamic doors — ayat, hadith and dua with respect.',
    examples: ['.ayat', '.hadith'] },
  yoruba: { blurb: 'Yoruba tradition — Orisha, oriki, ofo, Ifa and ancestors.',
    examples: ['.orisha', '.ifa', '.ase'] },
  trading: { blurb: 'Trading desk — live crypto, FX, gold and your paper portfolio.',
    examples: ['.desk', '.crypto btc', '.portfolio', '.forex', '.goldprice'] },
  owner: { blurb: 'Owner-only control room — delivery, contract, census and bot state.',
    examples: ['.delivery census', '.stats'] },
};
export const categoryDoor = cat =>
  CATEGORY_DOORS[cat] || { blurb: `The ${cat} doors — browse below, ` +
    'every command here is real and registry-listed.',
    examples: [`.menu ${cat}`, '.find help'] };

// ── 12. Personal menu: recent + favourites ─────────────────────────
export const RECENT_MAX = 10, FAV_MAX = 20;
const RECENT_SKIP = new Set(['menu', 'help', 'fav', 'home', 'access',
  'undo', 'start', 'retry', 'find', 'ping']);
export function recordRecent(u, primary) {
  if (!u || !primary || RECENT_SKIP.has(primary)) return;
  const cur = recentOf(u);
  u.recent = [primary, ...cur.filter(n => n !== primary)]
    .slice(0, RECENT_MAX);
}
// Door guard (next65): junk favs/recent rendered phantom
// ".banana-cmd" doors; only registry-known names are doors.
// SOURCE unset (unit import) keeps the string filter only.
export const favsOf = u => (Array.isArray(u?.favs) ? u.favs : [])
  .filter(n => typeof n === 'string'
    && (!SOURCE?.length || metaOf(n))).slice(0, FAV_MAX);
export const recentOf = u => (Array.isArray(u?.recent) ? u.recent : [])
  .filter(n => typeof n === 'string'
    && (!SOURCE?.length || metaOf(n))).slice(0, RECENT_MAX);

// Best next action by live state (shared by personal menu + home).
export function bestNext(db, u, from) {
  const now = Date.now();
  if (liveUntil(u.jailUntil, now)) return { label: '⚖️ Court — bail out',
    id: '.court', why: 'you are in jail' };
  if (liveUntil(u.icuUntil, now)) return { label: '🏥 ICU discharge',
    id: '.icu', why: 'you are in hospital' };
  if ((u.wallet || 0) + (u.bank || 0) < 10000)
    return { label: '🎁 Claim daily', id: '.daily', why: 'pocket is low' };
  if (heatOf(u) >= 60) return { label: '👁️ Check watchlist',
    id: '.court watchlist', why: `heat ${heatOf(u)}/100` };
  if (u.jianghu?.activeQuest) return { label: '📋 Attempt quest',
    id: '.quest attempt', why: u.jianghu.activeQuest.title || 'quest open' };
  if (!u.last?.daily || now - u.last.daily > 20 * 3600e3)
    return { label: '🎁 Claim daily', id: '.daily', why: 'daily is ready' };
  if (!u.last?.work || now - u.last.work > 3600e3)
    return { label: '💼 Work a shift', id: '.work', why: 'shift is ready' };
  return { label: '🧭 Best next move', id: '.nextmove',
    why: 'world state check' };
}

function unfinishedQuests(u) {
  const out = [];
  if (u.jianghu?.activeQuest)
    out.push(`📋 ${clean(u.jianghu.activeQuest.title, 50)} — .quest attempt`);
  if (u.onboard && !u.onboard.done && !u.onboard.skipped)
    out.push('🌱 Onboarding unfinished — .start resumes it');
  return out.slice(0, 3);
}

export function personalMenu(db, u, from, chat) {
  const recent = recentOf(u);
  const favs = favsOf(u);
  const next = bestNext(db, u, from);
  const quests = unfinishedQuests(u);
  const lines = [
    `🥷 *Your menu, ${clean(u.name, 30) || 'traveller'}* — yours only`,
    `🧭 Best next: ${next.label} (${next.why})`,
    '',
    `🕘 Recent: ${recent.length
      ? recent.map(n => `.${n}`).join(' · ') : 'nothing yet — .menu explores'}`,
    `⭐ Favourites: ${favs.length
      ? favs.map(n => `.${n}`).join(' · ') : 'none — .fav add wallet'}`,
    ...(quests.length ? ['', '⏳ Unfinished:', ...quests] : []),
    '',
    'Doors: .fav add <cmd> · .home · .menu all · .access',
  ];
  // Tap law: recent/fav are doors, not just text. Cap 3 =
  // best-next + top favourite + top recent (deduped).
  const buttons = [{ label: next.label, id: next.id }];
  if (favs[0] && `.${favs[0]}` !== next.id)
    buttons.push({ label: `⭐ ${favs[0]}`, id: `.${favs[0]}` });
  const rec = recent.find(n => `.${n}` !== next.id && n !== favs[0]);
  if (rec) buttons.push({ label: `🕘 ${rec}`, id: `.${rec}` });
  if (buttons.length < 3) buttons.push({ label: '🏠 Home', id: '.home' });
  return R(lines.join('\n'),
    { buttons: buttons.slice(0, 3), exactButtons: true });
}

// ── 14. Onboarding first-60s ────────────────────────────────────────
export const STARTER_KIT = 50000;
const KIT_LEDGER_MAX = 5000;
// Every form the identity graph links to this person.
export function identityForms(db, from) {
  const forms = new Set([from]);
  for (const [lid, phone] of Object.entries(db?.identity || {}))
    if (lid === from || phone === from) { forms.add(lid); forms.add(phone); }
  return [...forms];
}
export function kitClaimed(db, from) {
  const kits = db?.onboardKits && typeof db.onboardKits === 'object'
    && !Array.isArray(db.onboardKits) ? db.onboardKits : {};
  return identityForms(db, from).some(f =>
    Number.isFinite(kits[f]) && kits[f] > 0
    && kits[f] <= Date.now() + 60000);
}
export function claimKit(db, u, from) {
  if (kitClaimed(db, from)) return { ok: false, already: true };
  if (!db.onboardKits || typeof db.onboardKits !== 'object'
      || Array.isArray(db.onboardKits)) db.onboardKits = {};
  for (const f of identityForms(db, from)) db.onboardKits[f] = Date.now();
  const keys = Object.keys(db.onboardKits);
  while (keys.length > KIT_LEDGER_MAX)
    delete db.onboardKits[keys.shift()];
  u.wallet = (Number(u.wallet) || 0) + STARTER_KIT;
  return { ok: true, amount: STARTER_KIT };
}
// Progress derived from live state, not just a stored step — a
// resumed flow can never claim a step the world says is undone.
export function onboardProgress(db, u, from) {
  return {
    kit: kitClaimed(db, from),
    patron: db?.orisha?.patrons?.[from] || null,
    job: !!u.last?.work,
    quest: !!(u.jianghu?.activeQuest || u.jianghu?.questsDone),
    group: !!u.last?.daily,
    done: !!u.onboard?.done, skipped: !!u.onboard?.skipped,
  };
}
export function onboardingReply(db, u, from, arg = '') {
  const sub = clean(arg, 40).toLowerCase();
  if (sub && sub !== 'skip' && sub !== 'kit' &&
      !sub.startsWith('patron'))
    return R(`⚠️ Extra “${sub.slice(0, 40)}” — .start takes no ` +
      'such door, nothing changed. Usage: .start · .start kit · ' +
      '.start patron <name> · .start skip',
      { buttons: [{ label: '🌱 Start tour', id: '.start' }],
        exactButtons: true });
  u.onboard ??= { startedAt: Date.now() };
  if (sub === 'skip') {
    u.onboard.skipped = true;
    return R('🌱 Onboarding skipped — no pressure. Your doors: ' +
      '.home (today card) · .menu (everything) · .start resumes ' +
      'the tour any time.',
      { buttons: [{ label: '🏠 Home', id: '.home' },
        { label: '🥷 Menu', id: '.menu' }], exactButtons: true });
  }
  if (sub === 'kit') {
    const got = claimKit(db, u, from);
    if (!got.ok) return R('🌱 Starter kit already claimed once ' +
      'for this identity — alts and rejoins share the same graph, ' +
      'so it cannot be farmed. Earn more: .daily · .work',
      { buttons: [{ label: '🎁 Daily', id: '.daily' },
        { label: '🌱 Continue tour', id: '.start' }],
        exactButtons: true });
    return R(`🎒 *Starter kit claimed:* ${fmt(got.amount)} → wallet ` +
      `${fmt(u.wallet)}. Once per identity, forever.\n` +
      'Next: choose your patron Orisha — thunder, iron or sweet water.',
      { buttons: [{ label: '⚡ Shango patron', id: '.start patron shango' },
        { label: '⚔️ Ogun patron', id: '.start patron ogun' },
        { label: '🌻 Oshun patron', id: '.start patron oshun' }],
        exactButtons: true });
  }
  if (sub.startsWith('patron')) {
    if (sub.split(/\s+/).length > 2)
      return R(`⚠️ Extra “${sub.split(/\s+/).slice(2).join(' ').slice(0, 40)}” — nothing changed. Usage: .start patron <name>`,
        { buttons: [{ label: '🌱 Start tour', id: '.start' }],
          exactButtons: true });
    const o = orishaByName(sub.split(/\s+/)[1] || '');
    if (!o) return R('🪘 Choose a patron: ' +
      ORISHA.slice(0, 6).map(x => `.start patron ${x.id}`).join(' · ') +
      '\nFull pantheon: .orisha',
      { buttons: [{ label: '⚡ Shango patron', id: '.start patron shango' },
        { label: '🪘 All Orisha', id: '.orisha' }], exactButtons: true });
    ((db.orisha ??= { patrons: {}, ase: {} }).patrons)[from] = o.id;
    return R(`🛡️ *${o.plain}* ${o.emoji} walks with you — ${o.buff}\n` +
      `_${o.greeting}_\nNext: your first job pays real naira.`,
      { buttons: [{ label: '💼 First job', id: '.work' },
        { label: '🌱 Continue tour', id: '.start' }],
        exactButtons: true });
  }
  const p = onboardProgress(db, u, from);
  if (p.kit && p.patron && p.job && p.quest && p.group && !p.done) {
    u.onboard.done = true;
    return R('🌟 *First-60 complete* — kit, patron, job, quest and ' +
      'group activity all live. Your daily card is .home; your ' +
      'personal doors are .menu me.',
      { buttons: [{ label: '🏠 Home', id: '.home' },
        { label: '🥷 My menu', id: '.menu me' }], exactButtons: true });
  }
  const step = !p.kit ? ['🎒 Claim your starter kit', '.start kit',
      `Step 1/5 — starter wallet ${fmt(STARTER_KIT)}, once per identity.`]
    : !p.patron ? ['🪘 Choose patron', '.start patron shango',
      'Step 2/5 — a patron Orisha whose road is yours.']
    : !p.job ? ['💼 First job', '.work',
      'Step 3/5 — work a shift, earn your first real pay.']
    : !p.quest ? ['📋 First quest', '.quests',
      'Step 4/5 — take a quest from the board.']
    : ['🎁 Group activity', '.daily',
      'Step 5/5 — claim daily with the group, then .home is yours.'];
  return R([
    `🌱 *Welcome to Peace-xmd, ${clean(u.name, 30) || 'traveller'}* — first 60 seconds`,
    'One wallet, one Galaxy, 3,600+ doors. This tour is resumable: leave and .start picks up here.',
    '',
    `${p.kit ? '✅' : '⬜'} Starter kit · ${p.patron ? '✅' : '⬜'} Patron · ` +
    `${p.job ? '✅' : '⬜'} First job · ${p.quest ? '✅' : '⬜'} First quest · ` +
    `${p.group ? '✅' : '⬜'} Group activity`,
    '',
    step[2],
    'Skip any time: .start skip',
  ].join('\n'),
  { buttons: [{ label: step[0], id: step[1] },
    { label: '🏠 Home', id: '.home' },
    { label: '⏭️ Skip tour', id: '.start skip' }],
    exactButtons: true });
}

// ── 16. Contextual help ─────────────────────────────────────────────
export function contextualHelp(db, u, from, chat) {
  const now = Date.now();
  const heat = heatOf(u);
  const gang = Object.values(db?.gangs || {})
    .find(g => g?.members?.includes(from));
  const loc = locationOf(u);
  const states = [];
  if (liveUntil(u.jailUntil, now)) states.push(['🚔 *Jailed* — bail or serve; ' +
    'time decays evidence.', { label: '⚖️ Court', id: '.court' }]);
  else if (liveUntil(u.icuUntil, now) || injured(u))
    states.push(['🏥 *Injured / ICU* — discharge, or an ally visits.',
      { label: '🏥 ICU', id: '.icu' }]);
  else if ((u.wallet || 0) + (u.bank || 0) < 10000)
    states.push(['💸 *Broke* — daily + work refill the pocket fast.',
      { label: '🎁 Claim daily', id: '.daily' }]);
  else if (heat >= 50)
    states.push([`🚨 *Wanted* — heat ${heat}/100. Lay low, check the ` +
      'watchlist, keep pocket cash banked.',
      { label: '👁️ Watchlist', id: '.court watchlist' }]);
  if (loc.enRoute) states.push([`🧭 *Travelling* — en route to ` +
    `${loc.enRoute.to}; arrive, then act.`,
    { label: '📍 Where am I', id: '.whereami' }]);
  if (gang) states.push([`🏴‍☠️ *Clan* — ${clean(gang.name, 24)} ` +
    'vault + war doors open.',
    { label: '🏴‍☠️ Syndicate', id: '.clan' }]);
  if (u.jianghu?.realm || u.jianghu?.qi)
    states.push([`🧘 *Cultivating* — realm ${u.jianghu.realm ?? 0} ` +
      `stage ${u.jianghu.stage ?? 1}, qi ${u.jianghu.qi || 0}.`,
      { label: '🧘 Cultivate', id: '.cultivate' }]);
  if (!states.length) states.push(['🌌 *Steady* — earn, explore, ' +
    'or pick a fight worth winning.',
    { label: '🧭 Best next move', id: '.nextmove' }]);
  const next = bestNext(db, u, from);
  const lines = [
    '🥷 *Peace-xmd* — useful first, tuned to your state',
    '',
    ...states.slice(0, 3).map(([line]) => line),
    '',
    '🛡️ *Group* — .adminpanel · .gcsettings · .antilink · .tagall',
    '🌐 *Federation* — .federation · .fban · .community',
    '💰 *Economy* — .wallet · .daily · .work · .shop',
    '⚔️ *Galaxy war* — .hire all · .trainall · .hq',
    '🤖 *Own bot* — .deploy · .pair',
    '',
    '🎮 .menu games · .menu all — everything else',
    '❓ .help <command> explains one · .find <words> finds doors',
    '',
    '🎯 *Aim at a person* — three ways, same target:',
    '│ Tag: .rob @name — pick them from the @ list',
    '│ Reply: reply to their message with .clash',
    '│ Name: .clash Ada — a known name works too',
    '│ Media: reply to an image with .sticker',
    '',
    '🌱 *Grow* — .daily claims a refill reward,',
    '│ .work earns wages, .shop turns cash into power.',
    (u.wallet || 0) > 0
      ? '│ .deposit all banks pocket cash — safe from robbers.'
      : '│ Bank pocket cash early — pocket is robbable.',
  ];
  const buttons = [{ label: next.label, id: next.id },
    { label: '🥷 Menu', id: '.menu' },
    { label: '📋 All commands', id: '.menu all' }]
    .filter((b, i, a) => a.findIndex(x => x.id === b.id) === i)
    .slice(0, 3);
  const out = R(lines.join('\n'), { buttons, exactButtons: true });
  // Quick-menu select-and-apply beyond shop: grow rows commit at
  // once (claim/earn/bank), each row says why. Anti-mix law:
  // buttons ride, list mirrors — never a mixed payload.
  out.list = { title: '📋 Quick doors', sections: [
    ...(states.length ? [{ title: 'Your state', rows: states.slice(0, 3)
      .filter(([, b]) => !['.daily', '.work', '.deposit all', '.quicktrade'].includes(b.id))
      .map(([, b]) => ({ id: b.id, title: b.label, description: 'Your next door, tuned to your state' })) }] : []),
    { title: 'Grow — applied at once', rows: [
      { id: '.daily', title: '🎁 Claim daily', description: 'Refill reward straight into pocket' },
      { id: '.work', title: '💼 Work a shift', description: 'Earn wages now' },
      ...((u.wallet || 0) > 0
        ? [{ id: '.deposit all', title: '🏦 Deposit all', description: 'Bank pocket cash — safe from robbers' }]
        : [{ id: '.wallet', title: '💰 Wallet', description: 'Pocket, bank, net worth' }]),
      { id: '.quicktrade', title: '⚡ Quick Trade', description: 'Buy what you can afford now' } ] },
    { title: 'Explore', rows: [
      { id: '.shop', title: '🛒 Shop', description: 'Weapons, defence, tools, land' },
      { id: '.menu all', title: '📋 All commands', description: 'Every door, listed' } ] } ] };
  return out;
}

// ── 17. Confirm + undo escrow ───────────────────────────────────────
export const CONFIRM_THRESHOLD = 1_000_000;
export const UNDO_WINDOW_MS = 5 * 60000;
const UNDO_MAX = 200;
// Record a reversible economy move. Undo re-checks the receiver's
// live balance — spent funds refuse honestly, never mint.
export function recordUndo(db, entry) {
  if (!entry || !Number.isFinite(entry.amount)
      || entry.amount <= 0) return;
  if (!Array.isArray(db.undoEscrow)) db.undoEscrow = [];
  db.undoEscrow.push({ ...entry, at: Date.now() });
  if (db.undoEscrow.length > UNDO_MAX)
    db.undoEscrow = db.undoEscrow.slice(-UNDO_MAX);
}
export function undoLast(db, from, userOf) {
  const list = Array.isArray(db?.undoEscrow) ? db.undoEscrow : [];
  const idx = [...list].reverse()
    .findIndex(e => e && typeof e === 'object'
      && e.from === from && !e.undone
      && typeof e.to === 'string'
      && Number.isFinite(e.amount) && e.amount > 0
      && Number.isFinite(e.at) && e.at <= Date.now() + 60000);
  if (idx < 0) return { ok: false, reason: 'nothing' };
  const e = list[list.length - 1 - idx];
  if (Date.now() - e.at > UNDO_WINDOW_MS)
    return { ok: false, reason: 'expired', entry: e };
  const sender = userOf(e.from), receiver = userOf(e.to);
  if (!sender || !receiver) return { ok: false, reason: 'gone' };
  if ((receiver.wallet || 0) < e.amount)
    return { ok: false, reason: 'spent', entry: e,
      have: receiver.wallet || 0 };
  receiver.wallet -= e.amount;
  sender.wallet = (sender.wallet || 0) + e.amount;
  e.undone = true;
  return { ok: true, entry: e };
}

// ── 18. Accessibility ───────────────────────────────────────────────
export const ACCESS_DEFAULTS = { compact: false, largeText: false,
  audioReply: false, reducedButtons: false, language: 'en' };
export const LANGUAGES = ['en', 'yo', 'pcm', 'ha', 'ig'];
export function accessPrefsOf(db, from) {
  const rec = db?.accessPrefs?.[from];
  const raw = rec && typeof rec === 'object' && !Array.isArray(rec)
    ? rec : {};
  // Junk strings are truthy: compact:'off' must not compact.
  return { compact: raw.compact === true,
    largeText: raw.largeText === true,
    audioReply: raw.audioReply === true,
    reducedButtons: raw.reducedButtons === true,
    language: LANGUAGES.includes(raw.language) ? raw.language : 'en' };
}
export const GREETINGS = { en: 'Welcome home', yo: 'Káàbọ̀ sílé',
  pcm: 'Welcome back, no wahala', ha: 'Barka da zuwa gida',
  ig: 'Nnọọ n’ụlọ' };

// Audio-reply flood guard: per-person cooldown + global cap.
const audioLast = new Map();
let audioInFlight = 0;
export const AUDIO_COOLDOWN_MS = 60000, AUDIO_MAX_CHARS = 180;
export function applyAccess(reply, prefs, { from = '', skipAudio = false } = {}) {
  if (!reply || typeof reply !== 'object' || !reply.text) return reply;
  const p = { ...ACCESS_DEFAULTS, ...(prefs || {}) };
  let text = String(reply.text);
  if (p.compact) {
    text = text.split('\n')
      .map(l => l.replace(/^[┌╰├│╭╮╯─ム\s]+/, '').trim())
      .filter(Boolean).slice(0, 14).join('\n');
  }
  if (p.largeText) {
    // WhatsApp has no font-size door; honest large-text = short
    // lines, bold lead, no frame art to squint through.
    text = text.split('\n')
      .map(l => l.replace(/^[┌╰├│╭╮╯─ム\s]+/, '').trim())
      .filter(Boolean)
      .map(l => l.length <= 42 ? l : l.replace(/(.{42}\S*)\s+/g, '$1\n'))
      .join('\n');
    if (!text.startsWith('*')) text = `*${text.split('\n')[0]}*\n` +
      text.split('\n').slice(1).join('\n');
  }
  reply.text = text;
  if (p.reducedButtons && Array.isArray(reply.buttons)) {
    // Confirm pairs stay usable: never below 2 when 2+ were offered.
    reply.buttons = reply.buttons.slice(0, 2);
    if (Array.isArray(reply.choices))
      reply.choices = reply.choices.slice(0, 2);
  }
  if (p.audioReply && !reply.media && from && !skipAudio) {
    const now = Date.now();
    const last = audioLast.get(from) || 0;
    if (now - last >= AUDIO_COOLDOWN_MS && audioInFlight < 4) {
      const spoken = text.replace(/[*_~`#>|]/g, '')
        .replace(/\s+/g, ' ').trim().slice(0, AUDIO_MAX_CHARS);
      if (spoken.length >= 8) {
        audioLast.set(from, now);
        if (audioLast.size > 500) audioLast.clear();
        audioInFlight++;
        setTimeout(() => { audioInFlight--; }, 5000).unref?.();
        reply.audioReply = true;
        reply.media = { type: 'audio', ptt: true,
          mimetype: 'audio/mpeg', caption: text,
          url: 'https://translate.google.com/translate_tts?ie=UTF-8' +
            `&client=tw-ob&tl=${p.language === 'yo' ? 'yo' : 'en'}` +
            `&q=${encodeURIComponent(spoken)}` };
      }
    }
  }
  return reply;
}

// ── 20. Daily home ──────────────────────────────────────────────────
const homeCache = new Map(); // bounded, TTL, economy-invalidated
export const HOME_TTL_MS = 60000, HOME_CACHE_MAX = 200;
let homeHits = 0, homeMisses = 0;
export const homeCacheStats = () =>
  ({ size: homeCache.size, hits: homeHits, misses: homeMisses });
export function invalidateHome(from) {
  for (const k of homeCache.keys())
    if (k.startsWith(`${from}|`)) homeCache.delete(k);
}
export function homeCard(db, u, from, chat, { now = Date.now() } = {}) {
  const emphasis = emphasisOf(db, chat, from);
  const key = `${from}|${chat}|${emphasis}`;
  const hit = homeCache.get(key);
  if (hit && now - hit.at < HOME_TTL_MS) {
    homeHits++;
    return structuredClone(hit.reply);
  }
  homeMisses++;
  const prof = PROFILES[emphasis] || PROFILES.galaxy;
  const prefs = accessPrefsOf(db, from);
  const heat = heatOf(u);
  const loc = locationOf(u);
  const gang = Object.values(db?.gangs || {})
    .find(g => g?.members?.includes(from));
  const j = u.jianghu || {};
  const next = bestNext(db, u, from);
  const urgent = [];
  if (liveUntil(u.jailUntil, now)) urgent.push('🚔 jailed — .court');
  if (liveUntil(u.icuUntil, now)) urgent.push('🏥 ICU — .icu');
  if (heat >= 60) urgent.push(`🚨 wanted heat ${heat}/100`);
  if ((u.wallet || 0) + (u.bank || 0) < 10000)
    urgent.push('💸 pocket low — .daily');
  if (!u.last?.daily || now - u.last.daily > 20 * 3600e3)
    urgent.push('🎁 daily ready');
  const health = liveUntil(u.icuUntil, now) ? '🏥 in ICU'
    : injured(u) ? `🩹 injured (${Math.round(finN(u.injury))})`
    : `💚 steady · fatigue ${Math.round(u.fatigue || 0)}/100`;
  // Focus orders the card: profile lead line first, urgent always
  // visible, quiet stays truly minimal.
  const lines = [
    `🏠 *${GREETINGS[prefs.language]}, ${clean(u.name, 30) || 'traveller'}*`,
    `${prof.icon} Focus ${prof.label} — ${prof.home}`,
    `💰 Wallet ${fmt(u.wallet)} · 🏦 Bank ${fmt(u.bank)} · Lv ${u.level || 1}`,
    `❤️ Health ${health} · 🚨 Heat ${heat}/100`,
    `📍 Location ${loc.node.name}, ${loc.node.state}` +
      (loc.enRoute ? ` (en route → ${loc.enRoute.to})` : ''),
    `🏴‍☠️ Clan ${gang ? clean(gang.name, 40) : 'none yet — .clan'}`,
    `📋 Quests ${j.activeQuest
      ? clean(j.activeQuest.title, 50) + ' — .quest attempt'
      : 'none active — .quests'} · 🔥 streak ${j.questStreak || 0}`,
    ...(urgent.length ? [`⚠️ Urgent: ${urgent.slice(0, 3).join(' · ')}`] : []),
    `🧭 Next: ${next.label} (${next.why})`,
  ];
  const quiet = emphasis === 'quiet';
  const reply = R((quiet ? lines.slice(0, 4) : lines).join('\n'), {
    buttons: quiet
      ? [{ label: next.label, id: next.id },
        { label: '🥷 Menu', id: '.menu' }]
      : [{ label: next.label, id: next.id },
        { label: '🥷 My menu', id: '.menu me' },
        { label: prof.doors[0][0], id: prof.doors[0][1] }]
        .filter((b, i, a) => a.findIndex(x => x.id === b.id) === i)
        .slice(0, 3),
    exactButtons: true });
  homeCache.set(key, { at: now, reply: structuredClone(reply) });
  while (homeCache.size > HOME_CACHE_MAX)
    homeCache.delete(homeCache.keys().next().value);
  return reply;
}

// ── Commands ────────────────────────────────────────────────────────
const C = [];
const cmd = (name, category, desc, run, opts = {}) => C.push({
  name, category, desc, run, usage: opts.usage || `.${name}`,
  aliases: opts.aliases || [] });

cmd('fav', 'tools',
  'Your favourites: .fav add|remove <command> · .fav list (yours only, max 20)',
  ctx => {
    const u = ctx.u;
    const sub = (ctx.args[0] || 'list').toLowerCase();
    if (sub === 'add' || sub === 'remove') {
      const want = (ctx.args[1] || '').toLowerCase().replace(/^\./, '');
      const meta = metaOf(want);
      if (!meta) return R(`⭐ No command “${clean(want, 30)}” — ` +
        'nothing saved. Find one: .find <words> · .menu all',
        { buttons: [{ label: '📋 All commands', id: '.menu all' }],
          exactButtons: true });
      const favs = favsOf(u);
      if (sub === 'add') {
        if (favs.includes(meta.name))
          return R(`⭐ *.${meta.name}* is already a favourite.`,
            { buttons: [{ label: '⭐ My favourites', id: '.fav' }],
              exactButtons: true });
        if (favs.length >= FAV_MAX)
          return R(`⭐ Favourites full (${FAV_MAX}) — remove one ` +
            'first: .fav remove <command>',
            { buttons: [{ label: '⭐ My favourites', id: '.fav' }],
              exactButtons: true });
        u.favs = [...favs, meta.name];
        return R(`⭐ *.${meta.name}* saved to your favourites ` +
          `(${u.favs.length}/${FAV_MAX}) — ${meta.desc}`,
          { buttons: [{ label: `▶ ${meta.name}`, id: `.${meta.name}` },
            { label: '🥷 My menu', id: '.menu me' }],
            exactButtons: true });
      }
      u.favs = favs.filter(n => n !== meta.name);
      return R(`⭐ *.${meta.name}* removed from favourites ` +
        `(${u.favs.length}/${FAV_MAX}).`,
        { buttons: [{ label: '⭐ My favourites', id: '.fav' }],
          exactButtons: true });
    }
    if (sub !== 'list') return R('⭐ Usage: .fav add <command> · ' +
      '.fav remove <command> · .fav list — e.g. .fav add wallet',
      { buttons: [{ label: '⭐ Favourite wallet', id: '.fav add wallet' }],
        exactButtons: true });
    const favs = favsOf(u);
    if (!favs.length) return R('⭐ *Your favourites* — none yet.\n' +
      'Save doors you use daily: .fav add wallet · .fav add daily\n' +
      'They lead your personal menu (.menu me), yours only.',
      { buttons: [{ label: '⭐ Favourite wallet', id: '.fav add wallet' },
        { label: '🥷 My menu', id: '.menu me' }], exactButtons: true });
    return R(['⭐ *Your favourites* — yours only',
      ...favs.map(n => `⭐ .${n} — ${metaOf(n)?.desc || ''}`),
      '', 'Add: .fav add <command> · Remove: .fav remove <command>']
      .join('\n'),
    { buttons: favs.slice(0, 2)
        .map(n => ({ label: `▶ ${n}`, id: `.${n}` }))
        .concat([{ label: '🥷 My menu', id: '.menu me' }]),
      exactButtons: true });
  }, { usage: '.fav [add|remove <command>|list]',
    aliases: ['favourites', 'favorites'] });

cmd('home', 'tools',
  'Daily home card: money, health, heat, clan, location, quests, urgent, next move',
  ctx => homeCard(ctx.peace.db, ctx.u, ctx.from, ctx.chat),
  { usage: '.home', aliases: ['myhome'] });

cmd('undo', 'economy',
  'Undo your last transfer inside the escrow window, or confirm an expensive action (.undo confirm <code>)',
  async ctx => {
    const peace = ctx.peace;
    if ((ctx.args[0] || '').toLowerCase() === 'confirm') {
      const code = (ctx.args[1] || '').toUpperCase();
      const { entry, error } = peace.confirmRegistry.take(code,
        { from: ctx.from, chat: ctx.chat });
      if (error === 'not-yours')
        return R('🛡️ That confirmation belongs to another ' +
          'person/chat — nothing was run, and the code was not ' +
          'consumed. Your own confirmations carry your own code.',
          { buttons: [{ label: '🏠 Home', id: '.home' }],
            exactButtons: true });
      if (error) return R(`🛡️ That confirmation code is ${error === 'expired'
        ? 'expired' : 'unknown or already used'} — nothing was run. ` +
        'Send the original command again if you still want it.',
        { buttons: [{ label: '🏠 Home', id: '.home' }],
          exactButtons: true });
      // Full re-dispatch with a one-shot bypass token so the
      // confirmed action runs through every gate exactly once.
      return peace.handle({ from: ctx.from, name: ctx.name,
        chat: ctx.chat, text: entry.text, mentions: entry.mentions || [],
        isGroup: ctx.isGroup, isAdmin: ctx.isAdmin,
        botAdmin: ctx.botAdmin, botJid: ctx.botJid,
        _confirmed: entry.text });
    }
    if (ctx.args.length) return R('↩️ Usage: .undo (last transfer, ' +
      '5-minute escrow window) · .undo confirm <code>',
      { buttons: [{ label: '💰 Wallet', id: '.wallet' }],
        exactButtons: true });
    const out = undoLast(peace.db, ctx.from,
      id => peace.db.users?.[id] || null);
    if (out.ok) {
      invalidateHome(ctx.from); invalidateHome(out.entry.to);
      return R(`↩️ *Undone* — ${fmt(out.entry.amount)} returned ` +
        `from ${clean(out.entry.toName, 30) || 'receiver'} to your ` +
        `wallet (${fmt(ctx.u.wallet)}). Escrow window honoured.`,
        { buttons: [{ label: '💰 Wallet', id: '.wallet' },
          { label: '🏠 Home', id: '.home' }], exactButtons: true });
    }
    if (out.reason === 'spent')
      return R(`↩️ Cannot undo — the receiver has already spent ` +
        `it (their pocket holds ${fmt(out.have)} of ` +
        `${fmt(out.entry.amount)}). Undo never mints money back; ` +
        'ask them to .give it back, or let it stand.',
        { buttons: [{ label: '💰 Wallet', id: '.wallet' }],
          exactButtons: true });
    if (out.reason === 'expired')
      return R('↩️ Undo window closed (5 minutes) — that transfer ' +
        'is settled. The receiver can .give it back if they agree.',
        { buttons: [{ label: '💰 Wallet', id: '.wallet' }],
          exactButtons: true });
    return R('↩️ Nothing to undo — no recent transfer of yours is ' +
      'inside the escrow window. Transfers offer undo for 5 minutes.',
      { buttons: [{ label: '💰 Wallet', id: '.wallet' },
        { label: '🏠 Home', id: '.home' }], exactButtons: true });
  }, { usage: '.undo · .undo confirm <code>' });

cmd('access', 'tools',
  'Accessibility: compact, large-text, audio reply, reduced buttons, language (.access compact on)',
  ctx => {
    const db = ctx.peace.db;
    const prefs = accessPrefsOf(db, ctx.from);
    const key = (ctx.args[0] || '').toLowerCase();
    const val = (ctx.args[1] || '').toLowerCase();
    const KEYS = { compact: 'compact', large: 'largeText',
      largetext: 'largeText', audio: 'audioReply',
      audioreply: 'audioReply', reduced: 'reducedButtons',
      buttons: 'reducedButtons' };
    const store = () => { // junk record internal'd .access (next63)
      if (!db.accessPrefs || typeof db.accessPrefs !== 'object'
          || Array.isArray(db.accessPrefs)) db.accessPrefs = {};
      const rec = db.accessPrefs[ctx.from];
      if (!rec || typeof rec !== 'object' || Array.isArray(rec))
        db.accessPrefs[ctx.from] = {};
      return db.accessPrefs[ctx.from];
    };
    if (key === 'language' || key === 'lang') {
      if (!LANGUAGES.includes(val)) return R('🌍 Languages: ' +
        LANGUAGES.join(' · ') + ' — e.g. .access language yo\n' +
        'Home/help greetings honour it; command names stay universal.',
        { buttons: [{ label: '🌍 Yoruba', id: '.access language yo' },
          { label: '🌍 Pidgin', id: '.access language pcm' }],
          exactButtons: true });
      store().language = val;
      return R(`🌍 Language: *${val}* — ${GREETINGS[val]}. ` +
        'Home and help greetings now speak it.',
        { buttons: [{ label: '🏠 Home', id: '.home' }],
          exactButtons: true });
    }
    if (KEYS[key]) {
      if (!['on', 'off'].includes(val)) return R(
        `♿ .access ${key} on|off — currently ` +
        `${prefs[KEYS[key]] ? 'ON' : 'OFF'}.`,
        { buttons: [{ label: `♿ ${key} on`, id: `.access ${key} on` },
          { label: `♿ ${key} off`, id: `.access ${key} off` }],
          exactButtons: true });
      store()[KEYS[key]] = val === 'on';
      const note = key.startsWith('audio')
        ? ' Audio replies are opt-in, capped and cooled down (60s) so they never flood.'
        : key.startsWith('large')
          ? ' WhatsApp has no font-size door — large-text means short lines, bold lead, no frame art.'
          : '';
      return R(`♿ *${key}* ${val.toUpperCase()} for you.${note} ` +
        'Try .home or .menu to feel it.',
        { buttons: [{ label: '🏠 Home', id: '.home' },
          { label: '♿ All access', id: '.access' }],
          exactButtons: true });
    }
    if (key) return R(`♿ Unknown access door “${clean(key, 30)}” — ` +
      'compact · large · audio · reduced · language',
      { buttons: [{ label: '♿ All access', id: '.access' }],
        exactButtons: true });
    return R([
      '♿ *Accessibility — yours, per person*',
      `Compact: ${prefs.compact ? 'ON' : 'OFF'} — .access compact on|off`,
      `Large-text: ${prefs.largeText ? 'ON' : 'OFF'} — .access large on|off`,
      `Audio reply: ${prefs.audioReply ? 'ON' : 'OFF'} — .access audio on|off (opt-in, 60s cooldown)`,
      `Reduced buttons: ${prefs.reducedButtons ? 'ON' : 'OFF'} — .access reduced on|off`,
      `Language: ${prefs.language} — .access language en|yo|pcm|ha|ig`,
      '',
      'Example: .access compact on, then .home',
    ].join('\n'),
    { buttons: [{ label: '♿ Compact on', id: '.access compact on' },
      { label: '🔊 Audio on', id: '.access audio on' },
      { label: '🏠 Home', id: '.home' }], exactButtons: true });
  }, { usage: '.access [compact|large|audio|reduced on|off · language <code>]',
    aliases: ['a11y', 'accessibility'] });

export const DISCOVERY_COMMANDS = C;
