// Peace-xmd engine — WhatsApp economy + fun, ported from Devon's Septorch-floor
// systems into a standalone, testable core. No WhatsApp imports here: the
// adapter (src/whatsapp.js) feeds messages in and sends replies out.
import fs from 'node:fs';
import { compactReplacer, rehydrate, preloadSavecodec } from './savecodec.js';
import path from 'node:path';
import { findCommand, COMMANDS, CONTRACT_CENSUS, QUARANTINED }
  from './commands.js';
import { DeliveryLedger } from './delivery.js';
import { RetryRegistry, errorReply } from './errors.js';
import { journalBegin, journalComplete, journalInterrupted,
  journalDigest, journalKey, commandKind } from './journal.js';
import { resolveSetting, migrateSettings, settingDef,
  ownerVariable, settingDoor, jidList, prefixOf, modeOf }
  from './settings.js';
import { displayNameFor } from './identity.js';
import { resolveGroupTargets } from './grouptargets.js';
import { randomBytes, createHash } from 'node:crypto';
import { fedBanHit } from './useful.js';
import { ensureOwnerSyndicate, consumeBunkerBlast } from './syndicate.js';
import { militaryHeader, galaxyHeader } from './brand.js';
import { aiChat } from './feegaps.js';
import { classifyIntent, logIntent, REFUSAL, gradeSupport, ensureIntent } from './aiintent.js';
import { menuReply } from './menucard.js';
import { decorateReply } from './nextactions.js';
import { enrichReply } from './replyquality.js';
import { ALL_COMMANDS, CATEGORIES } from './registry.js';
import { cardArt, attachComposed } from './cardart.js';
import { createTicket, ticketLabel, recordEvent, menuStyleOf } from './smdpack.js';
import { emphasisOf, applyEmphasis, findCommands, finderModeOf, recordLedger, transferRisk, recordSanctionFlag, treasuryPay, treasuryIn, econSeasonOf, PROFILES } from './groupfocus.js';
import { settleDefaults, worksOf } from './economy.js';
import { NODES } from './geography.js';
import { recordRecent, personalMenu, onboardingReply, contextualHelp,
  accessPrefsOf, applyAccess, invalidateHome, recordUndo,
  CONFIRM_THRESHOLD, favsOf, bestNext } from './discovery.js';
import { antilinkMode } from './groupguards.js';
import { trackDefence, defenceReply, touchActivity, bumpWarn, clearWarn, warnLimitOf, sanitizeQueue, cleanGameChat, filterMap, touchLastCmd, enqueueModReview } from './defence.js';
import { ranksReply, momentReply, tierOf, titleOf, earnedTitles, displayTitle, FORBES_THRESHOLD, SOVEREIGN_WORTH } from './momentcard.js';
import { powerBreakdown, arsenalLine, blockMath, applyLosses, battleReport } from './battlereport.js';
import { cultPower, workMult, gangTithe, titheNote } from './wiring.js';
import { modeDenies, profileOf, powerVector, scalarPower, syncInstances, syncAllInstances, instanceLines, outcomeText, applyCoefficient, coefficientFor } from './worldcontract.js';
import { marketHeatMult, communityModeForChat } from './auditnext.js';
import { sqliteMirror, sqliteLoad, wireEventConsequences } from './auditrest.js';
import { emitEvent, registerFactRegistry, resolveFact } from './auditnext.js';
import { takeTextFormAnswer } from './nativeform.js';
import { seasonMap, loreText, shardsText, heistAttempt, findVault, PASS_PRICE, SHARD_SET_BONUS, CITIES } from './season.js';
const META_ALL = new Map(ALL_COMMANDS.flatMap(c =>
  [c.name, ...(c.aliases || [])].map(n => [n, c])));
// .menu is a real door but not a census primary; help/getcmd still
// answer for it instead of claiming it does not exist.
META_ALL.set('menu', { name: 'menu', category: 'economy',
  desc: 'Command menu by category', usage: '.menu [category|all|me]' });
// servercap24: live-tail law (servercap22-23 sibling) — a tail is
// live only as a finite number, future, within 31d. Raw reads let a
// corrupt jailUntil/icuUntil/depositSanctionUntil/watchlist lock
// doors forever with Infinity displays; no coercion.
const finN = (v, d = 0) => typeof v === 'number' && Number.isFinite(v) ? v : d;
const liveUntil = (v, now = Date.now()) => { const n = finN(v, NaN);
  return n > now && n <= now + 31 * 864e5 ? n : null; };
const jailBailOf = v => { const n = finN(v, NaN);
  return n > 0 ? Math.min(Math.round(n), 1e12) : 250_000; };
const CORE_CMDS=['quicktrade','sellall','cars','garage','buycar','sellcar','armoury','sf','joint','wallet','balance','bal','bank','deposit','dep','withdraw','with','give','pay','daily','weekly','work','rob','shop','buy','inventory','land','rent','hire','trainall','hq','clash','slots','math','ans','heist','mine','fish','drill','leaderboard','profile','register','ping','menu','help','stop','start','season','lore','shards','pass','shoot'];
const KNOWN={ has: n => META_ALL.has(n) || CORE_CMDS.includes(n) }; // no second 8k-entry set

// Economy deed-receipt narration: buy/hire/buycar receipts narrate,
// but core economy deeds (deposit, daily, work, give, rob, rent,
// loan, biz, tax…) were bare — no 🎙️ line, no 🎨 art door.
// Composed once at the decorate seam: explicit deed commands with
// a success marker narrate; cards, read-only views and
// refusals/usage/cooldowns stay clean. Slots is the one media
// exception: its caption and text narrate in sync, card kept.
// Zero-token, bounded, art rides the inspected .imagine door.
const ECON_ALIAS = { dep: 'deposit', with: 'withdraw', pay: 'give',
  slot: 'slots', hireall: 'trainall', gold: 'buygold',
  goldtier: 'buygold', c4: 'connect4', potato: 'hotpotato',
  emojiquiz: 'emojiguess', quiz: 'trivia', tictactoe: 'ttt',
  cf: 'coinflip', flip: 'coinflip', wordchain: 'wcg',
  squid: 'squidgame', sg: 'squidgame' };
const ECON_DEED = {
  deposit: /🏦 Deposited ₦/, withdraw: /💸 Withdrew ₦/,
  give: /🤝 .* → .*: ₦/, daily: /🎁 Daily ₦/, weekly: /🎁 Weekly ₦/,
  work: /earned ₦/, rob: /STREET ROBBERY|VAULT RAID/,
  sellcar: /💸 Sold .* for ₦/, sellall: /💸 Sold .* for ₦/,
  rent: /🏠 Rent ₦/, trainall: /⚔️ Trained .* for ₦/,
  armoury: /⬆️ \*Armoury Lv/, sf: /⬆️ \*Special Force Lv/,
  shoot: /Shot fired/, clash: /CLASH —/,
  ans: /✅ .* wins ₦/, heist: /BREACHED!|\*.* held\.\*|Go-slow!/,
  mine: /⛏️ Mined gems/, fish: /🎣 Caught fish/,
  drill: /🛢️ Pumped petroleum/, buygold: /GOLD TIER UNLOCKED/,
  loan: /\*LOAN |BAIL BOND POSTED|\*REPAID ₦/,
  biz: /OPEN in |\*Stocked |\*Staff hired|Staff let go|\*COLLECT —|Lv\d+\*.*demand|closed\* — stock/,
  tax: /Tax arrears paid|works Lv\d+\*|tax rate set|\*Skimmed ₦|TAX REVOLT/,
  slots: /🎰 .*\|.*\n(?:Won|Lost) ₦/,
  register: /✅ Registered,/,
  joint: /JOINT CLASH INVITE|JOINT CLASH — (?:VICTORY|REPELLED)|declined the joint clash/,
  // Fun/game settle receipts were bare the same way: wins, losses,
  // draws and the potato boom narrate; starts, hints, mid-game
  // boards, usage and refusals stay clean.
  wordle: /🎉 \*.*\* in \d+ — \+₦|💀 Out of tries/,
  riddle: /🎉 Correct! .* in \d+s → \+₦|⌛ Time's up!/,
  emojiguess: /🎉 Correct! .* in \d+s → \+₦|⌛ Time's up!/,
  guess: /🎉 \*Correct in \d+ tr/,
  trivia: /✅ Correct! \+₦|❌ Wrong\. Answer:/,
  scramble: /🎉 Correct! .* solved in \d+s|⌛ Time's up! Word was/,
  hangman: /🎉 \*.*\* — you win|💀 Hanged!/,
  rps: /🏆 You win!|💀 Devon wins|🤝 Draw|🏆 \*@.* wins\*|🤝 draw, bets refunded|Challenge declined, escrow refunded/,
  ttt: /🏆 You win|💀 Devon wins|🤝 Draw|🏆 \*.* wins\*|Challenge declined\./,
  connect4: /🏆 \*CONNECT FOUR!\*|🤝 Board full|Challenge declined\./,
  hotpotato: /💥🥔 \*BOOM!\*/,
  dice: /🎲 You rolled \*\d\*/,
  coinflip: /🪙 \*(?:Heads|Tails)\*/,
  // Arcade settles were bare the same way: flag win, accepted
  // word-chain word and the squid finale narrate; starts, hints,
  // lobby/mid-game moves, eliminations and refusals stay clean.
  flagans: /✅ .* correct — .* \+₦/,
  wcg: /✅ \*.*\* \(\+₦1,000\) — next starts with/,
  squidgame: /is the last one standing — ₦250,000 prize!|💀 Nobody survived\. The house wins\./ };
const ECON_SUB = { armoury: ['upgrade'], sf: ['upgrade'],
  loan: ['borrow', 'repay', 'bailbond'],
  biz: ['open', 'stock', 'staff', 'collect', 'upgrade', 'close'],
  tax: ['pay', 'works', 'rate', 'skim', 'revolt'] };
const econReceiptLore = (deed, sub) => {
  const act = String(sub && ECON_SUB[deed] ? sub : deed)
    .replace(/[^a-z0-9-]/gi, '').slice(0, 30) || deed;
  let h = 0; for (const c of deed + act) h = (h * 31 + c.codePointAt(0)) >>> 0;
  const tales = [
    `The market women of Balogun nod — ${act} done, and the ledger remembers.`,
    `Lagos never sleeps, and neither does money: ${act}, sealed in naira.`,
    `They say the Galaxy rewards those who move — today it reads: ${act}.`,
    `A danfo conductor rings his bell twice: ${act}, witnessed by the street.`,
    `In Peace Galaxy, patience compounds and the bold are crowned: ${act}.`,
    `The city clerks enter this ${act} in the big book — your name grows.`];
  return { story: tales[h % tales.length].slice(0, 180),
    art: `.imagine photorealistic Lagos Nigeria street scene, ${deed} ${act}, golden hour, cinematic light, rich detail`.slice(0, 200) };
};
const econNarrate = (r, cmd, arg) => {
  const deed = ECON_ALIAS[cmd] || cmd;
  const mark = ECON_DEED[deed];
  if (!mark || !r || typeof r.text !== 'string' || r.list
    || r.nativeCard) return r;
  // Media stays clean except the slots card, whose caption is its
  // text: narrate both in sync so neither surface reads bare.
  const slotCard = deed === 'slots' && r.media
    && typeof r.media.caption === 'string';
  if (r.media && !slotCard) return r;
  const sub = (String(arg || '').trim().split(/\s+/)[0] || '')
    .toLowerCase().replace(/^@.*$/, '');
  if (ECON_SUB[deed] && !ECON_SUB[deed].includes(sub)) return r;
  const t = r.text;
  if (t.startsWith('┌─') || t.includes('🎙️') || !mark.test(t)
    || (slotCard && r.media.caption.includes('🎙️'))) return r;
  const lore = econReceiptLore(deed, sub);
  const buttons = Array.isArray(r.buttons) ? [...r.buttons] : [];
  if (!buttons.some(b => b && typeof b === 'object'
    && b.label === '🎨 Photoreal art'))
    buttons.splice(Math.min(2, buttons.length), 0,
      { label: '🎨 Photoreal art', id: lore.art });
  const text = t + `\n🎙️ ${lore.story}`;
  // Register already carries three real doors; art must not
  // displace one under the cap-3 decorator.
  const exact = deed === 'register' ? { exactButtons: true } : {};
  if (slotCard) return { ...r, ...exact, text, buttons,
    media: { ...r.media, caption: r.media.caption === t
      ? text : r.media.caption + `\n🎙️ ${lore.story}` } };
  // Own runtime-composed deed card (same pipeline as novelsystems):
  // instant in-bubble image, zero bundled bytes; 🎨 door kept.
  const act = String(sub && ECON_SUB[deed] ? sub : deed)
    .replace(/[^a-z0-9-]/gi, '').slice(0, 30) || deed;
  const out = attachComposed({ ...r, ...exact, text, buttons },
    `deed|${deed}|${act}`, `✨ ${act}`, 'Peace Galaxy deed');
  // Card must not change button semantics: grid deeds (connect4)
  // keep their move buttons via the decorator, register keeps exact.
  if (deed !== 'register' && !r.exactButtons) delete out.exactButtons;
  return out;
};
// Parser tolerance (owner live 2026-12-31: ". myaccounts" should work):
// dot + space(s) before a KNOWN command/alias (or two-word form like
// ". list online") normalizes to ".cmd rest". ". some sentence" where
// the next word is not a command stays chat — never false-triggers.
export function normalizeCommandText(text) {
  const raw = String(text || '');
  const m = raw.trim().match(/^\.\s+(\w+)(?:\s+(\w+))?([\s\S]*)$/);
  if (!m) return raw;
  const word = m[1].toLowerCase();
  const joined = m[2] ? word + m[2].toLowerCase() : '';
  const known = w => KNOWN.has(w) || META_ALL.has(w) ||
    w === 'admin' || w === 'adminpanel';
  if (known(word))
    return '.' + word + (m[2] ? ' ' + m[2] : '') + (m[3] || '');
  if (joined && known(joined))
    return '.' + joined + (m[3] || '');
  return raw;
}
import { ownerJid } from './pairing.js';
import { makeDownloader, makeSearcher } from './download.js';
import { makeMaker } from './maker.js';
import { slotReply } from './slotcard.js';
import { walletCardSvg, balanceCardSvg, profileCardSvg, forbesCardSvg, svgMedia } from './walletcard.js';
import { resolveForces, forceTier } from './forces.js';
import { travelPlan, recordRegroup, recordCalm, regroupRefusal, calmRefusal, regroupStatus, waitText } from './regroup.js';
import { addFatigue, fatiguePenalty, locationOf, existingOperative } from './geography.js';
import { netWorthOf, heatOf, addHeat, payFrom, pullNote, lootShield, labourMult, registerValuers } from './connections.js';
import { rankCompare, freezeSeasonSnapshot, snapshotText, firstForbesOf, claimFirstForbes } from './coherence.js';
import { resolveByName, isTargetCommand, subcommandDoorOffset,
  mediavaultNameOffset,
  fixLidMentions, renderDisplayNames } from './nametag.js';
import { CAREERS } from './careers.js';
import { goldLabel, recordAdminBadge } from './adminbadge.js';
import { MATH_TIERS, computeSpeedPrize, generateMathQuestion, recordStreak } from './gamepools.js';
import { scopeAls } from './scopeals.js';
import { ARENA, scopeFor, scopeUsers, migrateRealms, ensureScopes, realmName,
  learnIdentity, canonicalJid, RateLimiter, fuzzySuggest, naturalRoute,
  shielded, stealCap, shieldExpiry, leftText } from './corepack.js';
// scopeAls lives in scopeals.js so event/ledger writers share it.
const HEAVY = new Set(['ai','aiask','codewrite','codereview','codegen','imagine','outfit','clothes','play','video','ytmp3','ytmp4','download','song']);
export const GOLD_PRICE = 5000000; // ₦5m identity tier
const PLACEHOLDER_NAMES = new Set(['', 'player', 'undefined', 'null', 'nan', 'unknown', 'traveller']);
// Display-name law lives in the identity graph (Batch 1 item 6):
// never undefined, never 'Player', never a raw JID.
export const cleanName = (x, id = '') => displayNameFor(x, id);
export const goldName = (x, id = '') => { const n = cleanName(x, id);
  return x?.gold ? `👑 ${n} ✨` : n; };

export const fmt = n => '₦' + Math.round(Number.isFinite(Number(n)) ? Number(n) : 0).toLocaleString('en-NG');
// Land-market card via cardArt so the manifest-gated photoreal
// override serves .land/.season too, not only buy receipts.
function landArt(){ return cardArt('land-market.jpg'); }
const now = () => Date.now();
// Shield-family refusals (scenedelta2): exact remaining + voice +
// alternative door. Zero-token prewritten; a database could not
// print these.
const shieldRefusal = (t, nowMs) =>
  `🛡️ *${t.name} is under newbie shield — ${leftText(shieldExpiry(t, nowMs), nowMs)} left.*\n` +
  `Your power dwarfs theirs, and Peace does not let a giant farm a newcomer still finding their feet. ` +
  `The shield falls when the clock runs out${!t.attackedFirst
    ? ' — or the moment they strike first and step into the arena themselves' : ''}. ` +
  `Hunt someone your own size meanwhile:`;
const SHIELD_DOORS = [{ label: '🏆 Rival your size', id: '.topmembers' },
  { label: '🎖️ HQ', id: '.hq' }, { label: '🏋️ Train', id: '.trainall' }];
// Battle commit doors (scenedelta3): revenge/rematch names the other
// fighter (name-not-JID resolution executes it; @ ids are dropped by
// the decorator), shield is the insurance buy, rebuild is hire or
// armoury — doors that commit, not navigate.
const nameDoor = (label, cmd, name) => {
  const n = String(name || '').replace(/[@<>\[\]|]/g, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, 40);
  return n ? { label: `${label} ${n}`, id: `${cmd} ${n}` } : null;
};
const victoryDoors = (atkName, atkLosses) => [
  nameDoor('⚔️ Revenge: clash', '.clash', atkName),
  { label: '🛡️ Buy insurance ₦500,000', id: '.buy insurance' },
  atkLosses?.length
    ? { label: '⚔️ Hire all — replace losses', id: '.hire all' }
    : { label: '🛡️ Armoury upgrade', id: '.armoury upgrade' },
].filter(Boolean);
const defeatDoors = defName => [
  nameDoor('⚔️ Rematch: clash', '.clash', defName),
  { label: '⚔️ Hire all — rebuild', id: '.hire all' },
  { label: '🛡️ Armoury upgrade', id: '.armoury upgrade' },
].filter(Boolean);
const H = 3600e3, D = 24 * H;

export const SHOP = {
  weapons: [
    { id: 'pistol', name: 'Pistol', price: 45000, atk: 18, def: 4 },
    { id: 'rifle', name: 'Rifle', price: 220000, atk: 55, def: 10 },
    { id: 'odm', name: 'ODM Gear ⚔️', price: 1200000, atk: 65, def: 45 },
    { id: 'nichirin', name: 'Nichirin Blade 🗡️', price: 2500000, atk: 120, def: 60 },
    { id: 'shadow', name: 'Shadow Blade 🌑', price: 4500000, atk: 185, def: 110 },
    { id: 'vibranium', name: 'Vibranium Shield 🛡️', price: 6000000, atk: 140, def: 260 },
    { id: 'plasma', name: 'Plasma Cannon 🔫', price: 15000000, atk: 420, def: 180 },
    { id: 'sarmat', name: 'Sarmat ☢️', price: 750000000, atk: 14000, def: 8500, cap: 2 },
    { id: 'tsar', name: 'Tsar Bomba 💥', price: 3000000000, atk: 55000, def: 35000, cap: 1 },
  ],
  defence: [
    { id: 'vest', name: 'Kevlar Vest', price: 60000, atk: 0, def: 30 },
    { id: 'bunker', name: 'Bunker 🏰', price: 287500000, atk: 0, def: 900 },
    { id: 'insurance', name: 'Insurance (80%)', price: 500000, atk: 0, def: 0, consumable: true },
    { id: 'nukeshield', name: 'Anti-Nuke Dome 🛡️', price: 75000000, atk: 0, def: 0, consumable: true },
  ],
  tools: [
    { id: 'pickaxe', name: 'Pickaxe ⛏️', price: 80000, atk: 6, def: 0 },
    { id: 'rod', name: 'Fishing Rod 🎣', price: 50000, atk: 3, def: 0 },
    { id: 'drill', name: 'Oil Drill 🛢️', price: 5000000, atk: 0, def: 0 },
    { id: 'ammo', name: 'Ammo Pack 🧨 (30 charges)', price: 20000, atk: 0, def: 0, consumable: true },
  ],
  land: [
    { id: 'yaba', name: 'Yaba Plot', price: 450000, rent: 9000 },
    { id: 'ikeja', name: 'Ikeja Plot', price: 900000, rent: 19000 },
    { id: 'vi', name: 'Victoria Island Plot', price: 4000000, rent: 95000 },
    { id: 'banana', name: 'Banana Island Plot', price: 25000000, rent: 650000 },
  ],
};
export const UNITS = {
  bodyguard: { name: 'Bodyguard', price: 15000, atk: 8, def: 24, cap: 50 },
  militant: { name: 'Militant', price: 30000, atk: 26, def: 16, cap: 50 },
  pmc: { name: 'PMC', price: 85000, atk: 68, def: 58, cap: 30 },
  safecracker: { name: 'Safe Cracker', price: 25000000, atk: 120, def: 40, cap: 15 },
  mechpilot: { name: 'Mech Pilot 🤖', price: 900000, atk: 300, def: 220, cap: 10 },
  assassin: { name: 'Assassin 🥷', price: 2000000, atk: 520, def: 200, cap: 10 },
};
export const CARS=[
 {id:'camry',name:'Toyota Camry',price:350000,upkeep:3000,clout:10},
 {id:'benz',name:'Mercedes-Benz C300',price:2500000,upkeep:18000,clout:60},
 {id:'range',name:'Range Rover Autobiography',price:9000000,upkeep:55000,clout:150},
 {id:'g63',name:'Mercedes-AMG G63',price:25000000,upkeep:140000,clout:320},
 {id:'rolls',name:'Rolls-Royce Cullinan',price:90000000,upkeep:450000,clout:900},
 {id:'bugatti',name:'Bugatti Chiron',price:450000000,upkeep:2000000,clout:3000}];
export const findCar=id=>CARS.find(c=>c.id===String(id||'').toLowerCase());
export const AMMO_CHARGES={pistol:12,rifle:30,odm:20,nichirin:25,shadow:25,plasma:10,sarmat:2,tsar:1};
export const hasWeapon=u=>Object.entries(u.items||{}).some(([id,q])=>q>0&&AMMO_CHARGES[id]);
export const AMMO_CAP=100000;
export const ammoOf=u=>{ if(u.ammo===undefined) u.ammo=Object.entries(u.items||{}).reduce((a,[id,q])=>a+(AMMO_CHARGES[id]||0)*qtyOf(q),0); u.ammo=Math.min(AMMO_CAP,qtyOf(u.ammo)); return u.ammo; };
export const cloutOf=u=>Object.entries(plainObj(u.cars)?u.cars:{}).reduce((a,[id,q])=>a+(findCar(id)?.clout||0)*qtyOf(q),0);
export const upkeepOf=u=>Object.entries(plainObj(u.cars)?u.cars:{}).reduce((a,[id,q])=>a+(findCar(id)?.upkeep||0)*qtyOf(q),0);
const JOBS = [['Okada rider', 8000], ['POS agent', 15000], ['Tailor', 22000], ['Crypto trader', 60000], ['Landlord', 120000]];
const allItems = () => Object.entries(SHOP).flatMap(([cat, items]) => items.map(i => ({ ...i, cat })));
export const findItem = id => allItems().find(i => i.id === String(id).toLowerCase());
registerValuers({ findItem, findCar, units: UNITS });
export const PURPOSE = {
  pistol:'sidearm for rob/clash', rifle:'heavy firepower for clash', odm:'mobility + blades',
  nichirin:'demon-slayer blade', shadow:'assassin blade', vibranium:'shield wall defence',
  plasma:'sci-fi cannon', sarmat:'strategic deterrent (cap 2)', tsar:'ultimate deterrent (cap 1)',
  vest:'absorbs hits in rob/clash', bunker:'fortress defence + nuke shelter', insurance:'consumable: cuts rob loot 80% once, nuke cover', nukeshield:'100% nuke immunity, 7 days',
  pickaxe:'required for .mine', rod:'required for .fish', drill:'required for .drill oil income', ammo:'30 charges for .shoot and .heist',
  yaba:'rent ₦9k/day', ikeja:'rent ₦19k/day', vi:'rent ₦95k/day', banana:'rent ₦650k/day',
};

// Narration depth (Stephanie: immersive connected zero-token
// narration + per-item photoreal art). Every shop item and car
// carries its own story line and its own photoreal art prompt —
// prewritten, zero-token, inspected downstream by mediaguard
// when the art button generates it. No generic category story.
export const ITEM_LORE = {
  pistol: ['Cold steel, warm pocket — the first argument every galaxy hustler learns to win.', 'photorealistic matte black pistol on dark velvet, dramatic rim light, Lagos night bokeh'],
  rifle: ['Long reach, longer memory. The street hears it once and remembers forever.', 'photorealistic assault rifle on concrete rooftop at dusk, cinematic haze'],
  odm: ['Blades, gas and gravity defied — you do not run from titans, you swing through them.', 'photorealistic omni-directional mobility gear with twin blades, steam jets, dynamic action'],
  nichirin: ['A blade that changes colour with its wielder — demons check the edge before they check you.', 'photorealistic katana with glowing patterned blade, embers, dark dojo'],
  shadow: ['Forged where light gave up. By the time they see the blade, the fight is history.', 'photorealistic black shadow blade wreathed in violet smoke, moonlit ridge'],
  vibranium: ['The wall that walks with you. Empires broke on less than this shield.', 'photorealistic vibranium round shield with tribal engraving, sparks deflecting'],
  plasma: ['Bottled starlight with a trigger. Cover is a suggestion; this is the reply.', 'photorealistic plasma cannon glowing cyan coils, sci-fi armoury'],
  sarmat: ['A continent in a silo, answering to your name. Diplomacy, galaxy edition.', 'photorealistic intercontinental missile in silo, floodlights, dawn mist'],
  tsar: ['The final punctuation mark. Nothing after it needs saying.', 'photorealistic colossal hydrogen bomb casing in hangar, warning stripes, scale figures'],
  vest: ['Kevlar hugs tighter than family — it takes the hit so your story continues.', 'photorealistic kevlar tactical vest on mannequin, studio light'],
  bunker: ['Concrete, steel and silence underground. When the sky falls, you sip tea below it.', 'photorealistic luxury underground bunker interior, steel door, warm lights'],
  insurance: ['Paper armour: one bad day, cushioned. The galaxy refunds the brave who planned.', 'photorealistic insurance policy document with gold seal and fountain pen'],
  nukeshield: ['A dome of defiance over everything you built. Let them knock.', 'photorealistic transparent energy dome over futuristic city at night'],
  pickaxe: ['Every empire starts as a hole in the ground and someone stubborn enough to dig.', 'photorealistic steel pickaxe striking glowing ore in dark mine'],
  rod: ['Patience with a hook. The river pays those who wait like royalty.', 'photorealistic fishing rod at golden Lagos lagoon sunrise, mist'],
  drill: ['It bites the earth and the earth pays rent in black gold.', 'photorealistic oil drill rig at sunset, dramatic clouds'],
  ammo: ['Thirty small thunderclaps, boxed and ready. Silence is just reloading.', 'photorealistic brass ammunition pack on worn leather, moody light'],
  yaba: ['Yaba never sleeps — tech, traffic and rent that arrives like clockwork.', 'photorealistic Yaba Lagos street plot at golden hour, tech hub skyline'],
  ikeja: ['Ikeja money moves in suits. Your plot sits where the capital breathes.', 'photorealistic Ikeja Lagos commercial district aerial, evening lights'],
  vi: ['Victoria Island: where the Atlantic watches wealth compound itself.', 'photorealistic Victoria Island Lagos waterfront towers at dusk'],
  banana: ['Banana Island — an address that introduces itself before you speak.', 'photorealistic Banana Island luxury waterfront mansion, palm trees, sunset'],
  camry: ['The people\u2019s chariot — humble outside, undefeated in every Lagos traffic war.', 'photorealistic Toyota Camry sedan in Lagos street, golden hour'],
  benz: ['Three-pointed star, first-class arrival. The gate opens before you knock.', 'photorealistic Mercedes-Benz C300 studio shot, black paint, rim light'],
  range: ['A rolling throne room. Potholes apologise as you pass.', 'photorealistic Range Rover Autobiography on coastal road, dramatic sky'],
  g63: ['Boxy, brutal, beautiful — the G-Wagon growls and the street makes way.', 'photorealistic Mercedes-AMG G63 matte black, city night neon'],
  rolls: ['Silence engineered to perfection. Wealth so calm it whispers.', 'photorealistic Rolls-Royce Cullinan in marble showroom, soft light'],
  bugatti: ['A hypercar that outruns gossip. 450 million reasons to stare.', 'photorealistic Bugatti Chiron hypercar, carbon fibre, studio spotlight'],
};
export const loreOf = id => { const k = String(id || '').toLowerCase();
  return Object.hasOwn(ITEM_LORE, k) ? ITEM_LORE[k] : null; };
export const artDoorOf = id => { const l = loreOf(id);
  return l ? `.imagine ${l[1]}`.slice(0, 200) : null; };
// Units narration: hireable forces carry the same own-story +
// photoreal art treatment as shop items/cars. Prewritten,
// zero-token, bounded; art inspected downstream by mediaguard.
export const UNIT_LORE = {
  bodyguard: ['A wall in a suit, eyes on every door — trouble meets him before it meets you.', 'photorealistic professional bodyguard in black suit, earpiece, Lagos hotel entrance, cinematic'],
  militant: ['Boots, grit and a cause. He holds ground the way roots hold earth.', 'photorealistic militant fighter in tactical gear holding position, dusty street, dramatic light'],
  pmc: ['Contract signed, conscience outsourced. Precision arrives exactly on schedule.', 'photorealistic private military contractor operator, modern kit, desert compound at dawn'],
  safecracker: ['Fingers that hear tumblers sing. No vault keeps secrets from him for long.', 'photorealistic safecracker opening massive bank vault, stethoscope, moody light'],
  mechpilot: ['Half pilot, half thunderstorm — when the mech stands, the battlefield shrinks.', 'photorealistic mech pilot in cockpit of towering combat robot, city skyline, cinematic'],
  assassin: ['You will not see the shadow move. You will only read about it afterwards.', 'photorealistic ninja assassin on moonlit rooftop, blue scarf, city lights below'],
};
export const unitLoreOf = id => { const k = String(id || '').toLowerCase();
  return Object.hasOwn(UNIT_LORE, k) ? UNIT_LORE[k] : null; };
export const unitArtDoorOf = id => { const l = unitLoreOf(id);
  return l ? `.imagine ${l[1]}`.slice(0, 200) : null; };
// Bundled per-item card art (tools/generate-item-art.py): every lore
// entry ships its own card under assets/cards/items/, read lazily
// through the bounded cache — instant, zero-token, zero-network.
// Missing asset (sparse deploy) leaves the reply exactly as before;
// the 🎨 photoreal provider door stays the upgrade path.
export const itemArtOf = id => { const k = String(id || '').toLowerCase();
  if (!/^[a-z0-9]+$/.test(k) || (!loreOf(k) && !unitLoreOf(k))) return Buffer.alloc(0);
  return cardArt(`items/${k}.jpg`); };
const attachItemArt = (out, id, title) => { const buf = itemArtOf(id);
  if (buf.length) { out.exactButtons = true; out.nativeCard = true;
    out.cardTitle = title;
    out.media = { type: 'image', buffer: buf, mimetype: 'image/jpeg', caption: out.text }; }
  return out; };
// Market event: deterministic per WAT day, shown price = applied price.
const EVENTS = [
  { name:'FX deflation crash', pct:-25, note:'gear cheaper, pocket cash safe' },
  { name:'Arms rush', pct:20, note:'weapons surge' },
  { name:'Galaxy festival sale', pct:-15, note:'everything discounted' },
  { name:'Supply squeeze', pct:15, note:'stock tight' },
  null, null,
];
export function marketEvent(nowMs = Date.now()) {
  const day = Math.floor((nowMs + 3600e3) / 864e5); // WAT
  return EVENTS[day % EVENTS.length];
}
export const priceOf = (item, nowMs = Date.now()) => {
  const ev = marketEvent(nowMs);
  const season = econSeasonOf(null, nowMs);
  return Math.round(item.price * (ev ? (100 + ev.pct) / 100 : 1) *
    season.price);
};
export const ARMOURY_TIERS = ['Street Armoury','Iron Armoury','Steel Armoury','Galaxy Armoury','Void Armoury'];
export const SF_TIERS = ['Recruit','Operator','Ghost Unit','Galaxy Special Force','Void Squadron'];
export const ladderCost = lv => 250000 * (lv + 1) * (lv + 1);

// Display-name exact shape (next92): a junk/push name with a
// newline or bidi controls survived the 64-char slice and
// forged owner/system lines in every door rendering u.name
// raw (jianghu headers, popbottle). One line, controls/bidi
// stripped, whitespace collapsed, <=64; empty heals to Player.
export const cleanUserName = name => {
  const v = typeof name === 'string'
    ? name.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, ' ')
      .replace(/\s+/g, ' ').trim().slice(0, 64).trim() : '';
  return v || 'Player';
};
function freshUser(name) {
  return { name: cleanUserName(name), wallet: 100000, bank: 0, safe: 0, xp: 0, level: 1,
    items: {}, units: {}, land: {}, cars: {}, insured: false, last: {}, wins: 0, losses: 0, created: now() };
}

// Corrupted persisted state (host migration, .bak recovery, signed
// charsave with bad numerics) must never render a negative wallet or
// NaN XP. No live path legitimately overdraws (payFrom/fines clamp),
// so negative/non-finite money is corruption: reset to 0 and NAME it
// repaired — never present the reset as a vouched-for balance.
// Corrupt persisted quantities (junk string, NaN, negative) must
// never render ×junk, throw in rent, or NaN a wallet in sellall.
export const qtyOf = v => (typeof v === 'number' && Number.isFinite(v) && v > 0)
  ? Math.floor(v) : 0;
// Top-level record junk (a bare string where a map/record lives)
// threw "Cannot create property ... on string" on EVERY command
// forever — the one store shape the list/queue/game/fed/settings
// junk slices never cleaned. One plain-object reader for the
// containers and records the engine writes into.
export const plainObj = v => !!v && typeof v === 'object'
  && !Array.isArray(v);
// Door-store junk (next59): titles/jointInvites as a bare string
// internal'd .title/.joint forever (the ??= door never resets a
// string); title records as object/number rendered "[object
// Object]"/"123"; a joint invite stamped years out never expired
// (2-min window bypass); a userLinks entry naming a scope that
// does not exist minted a fresh ₦100,000 account there. One
// reader: junk stores reset, junk records drop, real kept.
// Assigned-title exact shape (next93): the .title writer caps
// 32 chars and reserves peacethefirst|owner for the owner, but
// junk persisted titles survived the string-only check and
// rendered raw/unbounded in .title/.titles/.profile, forging
// owner/system lines and wearing the reserved Owner title.
// One line, controls/bidi stripped, <=32, reserved words only
// for the owner; real titles kept at face.
export const cleanAssignedTitle = (t, id, ownerId = '') => {
  if (typeof t !== 'string') return '';
  const v = t.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, 32).trim();
  if (!v || (/peacethefirst|owner/i.test(v) && id !== ownerId)) return '';
  return v;
};
export function sanitizeDoorStores(db, ownerId = '') {
  if (!plainObj(db.titles)) db.titles = {};
  for (const [id, t] of Object.entries(db.titles)) {
    const v = cleanAssignedTitle(t, id, ownerId);
    if (!v) delete db.titles[id]; else db.titles[id] = v;
  }
  if (!plainObj(db.jointInvites)) db.jointInvites = {};
  for (const [id, inv] of Object.entries(db.jointInvites))
    if (!plainObj(inv) || typeof inv.from !== 'string'
        || typeof inv.foe !== 'string'
        || !Number.isFinite(inv.at) || inv.at <= 0
        || inv.at > now() + 120000) delete db.jointInvites[id];
  if (!plainObj(db.userLinks)) db.userLinks = {};
  for (const [scope, links] of Object.entries(db.userLinks)) {
    if (!plainObj(links)) { delete db.userLinks[scope]; continue; }
    for (const [id, target] of Object.entries(links))
      if (typeof target !== 'string'
          || !plainObj(db.scopes?.[target])) delete links[id];
  }
  // Remaining ??= stores (next61): choiceSets/vvVault/fakecall/
  // undoEscrow as a bare string threw at their adapter doors
  // forever; junk choice records threw on tap and a set stamped
  // years out never expired; a negative undo amount minted to
  // the receiver; sanctionFlags junk internal'd .sanction; city
  // skim stores as strings internal'd .tax skim, junk corruption
  // rendered NaN on audit; seasonLocker junk poisoned the pool;
  // an import-revert stamped years out restored a ghost account
  // past the 24h window. Same reader: junk resets/drops, real
  // records kept, caps honoured.
  const t = now();
  const stampOk = (v, ahead) => Number.isFinite(v) && v > 0
    && v <= t + ahead;
  const moneyOk = v => Number.isFinite(v) && v >= 0;
  if (!plainObj(db.choiceSets)) db.choiceSets = {};
  for (const [id, set] of Object.entries(db.choiceSets)) {
    const opts = plainObj(set) && Array.isArray(set.options)
      ? set.options : null;
    if (!opts || !opts.length || opts.length > 12
        || !stampOk(set.expires, 3600e3) || set.expires < t
        || !Array.isArray(set.votedBy)
        || set.votedBy.some(v => typeof v !== 'string')
        || opts.some(o => !plainObj(o)
          || typeof o.cmd !== 'string'
          || !/^\.[\w-]+( [\w@.:\/-]+)*$/.test(o.cmd)
          || typeof o.label !== 'string'))
      delete db.choiceSets[id];
  }
  const setIds = Object.keys(db.choiceSets);
  if (setIds.length > 200)
    for (const id of setIds.slice(0, setIds.length - 200))
      delete db.choiceSets[id];
  if (!plainObj(db.vvVault)) db.vvVault = {};
  for (const [id, rec] of Object.entries(db.vvVault))
    if (!plainObj(rec) || !plainObj(rec.key)
        || !plainObj(rec.message)) delete db.vvVault[id];
  const vvIds = Object.keys(db.vvVault);
  if (vvIds.length > 60)
    for (const id of vvIds.slice(0, vvIds.length - 60))
      delete db.vvVault[id];
  if (!plainObj(db.fakecall)) db.fakecall = {};
  if (!plainObj(db.fakecall.users)) db.fakecall.users = {};
  for (const [id, u] of Object.entries(db.fakecall.users)) {
    if (!plainObj(u)) { delete db.fakecall.users[id]; continue; }
    if (!Array.isArray(u.videos)) u.videos = [];
    u.videos = u.videos.filter(v => plainObj(v)).slice(0, 5);
  }
  if (!Array.isArray(db.undoEscrow)) db.undoEscrow = [];
  db.undoEscrow = db.undoEscrow.filter(e => plainObj(e)
    && typeof e.from === 'string' && typeof e.to === 'string'
    && Number.isFinite(e.amount) && e.amount > 0
    && stampOk(e.at, 60000)).slice(-200);
  if (!Array.isArray(db.sanctionFlags)) db.sanctionFlags = [];
  db.sanctionFlags = db.sanctionFlags.filter(f => plainObj(f)
    && typeof f.from === 'string'
    && Array.isArray(f.reasons)
    && f.reasons.every(r => typeof r === 'string')
    && moneyOk(f.amount ?? 0) && moneyOk(f.fee ?? 0)
    && moneyOk(f.heat ?? 0)
    && typeof f.status === 'string').slice(-100);
  const maxFlag = db.sanctionFlags.reduce((m, f) =>
    Math.max(m, Number.isFinite(f.id) ? f.id : 0), 0);
  if (!moneyOk(db.sanctionSeq) || db.sanctionSeq < maxFlag)
    db.sanctionSeq = maxFlag;
  // City stores exact shapes (next79): junk fund 1e16 +
  // corruption 1e12 made .tax revolt seize/split ₦2.5e15 to
  // citizens present; string/bool works levels granted free
  // Lv5/Lv1 works never bought; junk-node keys and a 5000-char
  // skimmer persisted forever. Real node keys only, fund/skim
  // capped at the 1e15 wallet bound, corruption a clamped
  // count, works exact integer levels, skimmer a real JID.
  const nodeIds = new Set(NODES.map(n => n.id));
  for (const k of ['citySkim', 'cityFunds']) {
    if (!plainObj(db[k])) db[k] = {};
    for (const [id, v] of Object.entries(db[k]))
      if (!nodeIds.has(id) || !moneyOk(v)) delete db[k][id];
      else db[k][id] = Math.min(1e15, Math.floor(v));
  }
  if (!plainObj(db.cityCorruption)) db.cityCorruption = {};
  for (const [id, v] of Object.entries(db.cityCorruption))
    if (!nodeIds.has(id) || !moneyOk(v)) delete db.cityCorruption[id];
    else db.cityCorruption[id] = Math.min(100000, Math.floor(v));
  if (!plainObj(db.citySkimmer)) db.citySkimmer = {};
  for (const [id, v] of Object.entries(db.citySkimmer))
    if (!nodeIds.has(id) || typeof v !== 'string'
        || !/^\d{3,20}(@s\.whatsapp\.net|@lid)$/.test(v))
      delete db.citySkimmer[id];
  if (!plainObj(db.cityWorks)) db.cityWorks = {};
  for (const [id, v] of Object.entries(db.cityWorks)) {
    if (!nodeIds.has(id) || !plainObj(v)) {
      delete db.cityWorks[id]; continue;
    }
    const w = {};
    for (const kind of ['hospital', 'road', 'police', 'events'])
      w[kind] = moneyOk(v[kind])
        ? Math.min(5, Math.floor(v[kind])) : 0;
    db.cityWorks[id] = w;
  }
  if (!plainObj(db.cityTax)) db.cityTax = {};
  for (const [id, v] of Object.entries(db.cityTax))
    if (!nodeIds.has(id) || !Number.isFinite(v) || v < 0 || v > 0.3)
      delete db.cityTax[id];
  if (db.seasonLocker !== undefined && !moneyOk(db.seasonLocker))
    db.seasonLocker = 0;
  else if (moneyOk(db.seasonLocker))
    db.seasonLocker = Math.floor(db.seasonLocker);
  if (!plainObj(db.imports)) db.imports = {};
  for (const [chat, rows] of Object.entries(db.imports)) {
    if (!plainObj(rows)) { delete db.imports[chat]; continue; }
    for (const [id, at] of Object.entries(rows))
      if (!stampOk(at, 3600e3)) delete rows[id];
  }
  if (!plainObj(db.importApprovals)) db.importApprovals = {};
  for (const [chat, rows] of Object.entries(db.importApprovals)) {
    if (!plainObj(rows)) { delete db.importApprovals[chat]; continue; }
    for (const [id, rec] of Object.entries(rows)) {
      if (!plainObj(rec) || typeof rec.source !== 'string'
          || !stampOk(rec.at, 3600e3)) delete rows[id];
      else rec.approved = rec.approved === true;
    }
  }
  if (!plainObj(db.importRevert)) db.importRevert = {};
  for (const [chat, rows] of Object.entries(db.importRevert)) {
    if (!plainObj(rows)) { delete db.importRevert[chat]; continue; }
    for (const [id, rec] of Object.entries(rows))
      if (!plainObj(rec) || !plainObj(rec.prev)
          || !stampOk(rec.at, 60000)
          || (rec.prev.wallet !== undefined
            && !moneyOk(rec.prev.wallet))
          || (rec.prev.bank !== undefined
            && !moneyOk(rec.prev.bank)))
        delete rows[id];
  }
  if (!plainObj(db.pulse)) db.pulse = { last: 0, ticks: 0 };
  for (const k of ['ticks', 'reconnects'])
    db.pulse[k] = moneyOk(db.pulse[k])
      ? Math.floor(db.pulse[k]) : 0;
  if (!Array.isArray(db.pulse.rssTrend)) db.pulse.rssTrend = [];
  // Top stores beyond the ??= family (next62): onboardKits/
  // poolBags/escrowLocks/rankSeasons/strikes as a bare string
  // threw at their doors forever (starter kit, game draws,
  // escrow move, leaderboard freeze, career strike); junk pool
  // records threw on draw; a junk season month froze as spread
  // banana; a strike stamped years out paid +15% forever.
  if (!plainObj(db.onboardKits)) db.onboardKits = {};
  for (const [id, at] of Object.entries(db.onboardKits))
    if (!stampOk(at, 60000)) delete db.onboardKits[id];
  const kitIds = Object.keys(db.onboardKits);
  if (kitIds.length > 5000)
    for (const id of kitIds.slice(0, kitIds.length - 5000))
      delete db.onboardKits[id];
  if (!plainObj(db.poolBags)) db.poolBags = {};
  for (const [key, bag] of Object.entries(db.poolBags)) {
    if (!plainObj(bag) || !Array.isArray(bag.order)) {
      delete db.poolBags[key]; continue;
    }
    bag.order = [...new Set(bag.order.filter(i =>
      Number.isInteger(i) && i >= 0))].slice(0, 1000);
    if (!Number.isInteger(bag.last) || bag.last < -1)
      bag.last = -1;
  }
  if (!plainObj(db.escrowLocks)) db.escrowLocks = {};
  for (const [key, at] of Object.entries(db.escrowLocks))
    if (!stampOk(at, 60000) || at < t - 3600e3)
      delete db.escrowLocks[key];
  const cleanRank = store => {
    if (!plainObj(store)) return {};
    for (const [m, snap] of Object.entries(store)) {
      const rows = Array.isArray(snap) ? snap
        : plainObj(snap) && Array.isArray(snap.rows) ? snap.rows
        : null;
      if (!rows || !rows.length || rows.length > 10
          || rows.some(r => !plainObj(r)
            || typeof r.name !== 'string' || !r.name
            || !Number.isFinite(r.worth) || r.worth < 0))
        delete store[m];
    }
    return store;
  };
  db.rankSeasons = cleanRank(db.rankSeasons);
  if (plainObj(db.scopes))
    for (const scope of Object.values(db.scopes))
      if (plainObj(scope) && scope.rankSeasons !== undefined)
        scope.rankSeasons = cleanRank(scope.rankSeasons);
  if (!plainObj(db.strikes)) db.strikes = {};
  for (const [key, st] of Object.entries(db.strikes)) {
    if (!plainObj(st) || !Array.isArray(st.strikers)
        || !Number.isFinite(st.until) || st.until <= t
        || st.until > t + 25 * 3600e3) {
      delete db.strikes[key]; continue;
    }
    st.strikers = [...new Set(st.strikers.filter(x =>
      typeof x === 'string' && x))].slice(-50);
    st.count = st.strikers.length;
    if (!st.count) delete db.strikes[key];
  }
  // Remaining ??=/scope-link stores (next63): shipProof/
  // mediaVault/importPolicy as a bare string threw at their
  // doors forever (shipproof checklist, every group media
  // index, import policy set); junk ship current/checks and
  // junk vault lists/records threw too; a nuke stamped years
  // out stayed inbound forever; junk import mode rendered
  // banana/undefined; a junk access record internal'd .access;
  // a numeric realmLink minted a phantom realm with a fresh
  // ₦100,000 account; a numeric identity value internal'd
  // every command from that LID. Same reader: junk
  // resets/drops, real records kept, caps honoured.
  if (!plainObj(db.shipProof))
    db.shipProof = { current: null, log: [] };
  const shipCur = db.shipProof.current;
  if (shipCur !== null && shipCur !== undefined) {
    if (!plainObj(shipCur) || typeof shipCur.name !== 'string'
        || !shipCur.name) db.shipProof.current = null;
    else {
      if (!plainObj(shipCur.checks)) shipCur.checks = {};
      for (const [k, v] of Object.entries(shipCur.checks))
        if (typeof v !== 'string') delete shipCur.checks[k];
      if (typeof shipCur.draft !== 'string') shipCur.draft = '';
      shipCur.approved = shipCur.approved === true;
    }
  } else db.shipProof.current = null;
  db.shipProof.log = (Array.isArray(db.shipProof.log)
    ? db.shipProof.log : [])
    .filter(r => plainObj(r) && typeof r.name === 'string')
    .slice(-30);
  if (!plainObj(db.mediaVault)) db.mediaVault = {};
  for (const [chat, list] of Object.entries(db.mediaVault)) {
    if (!Array.isArray(list)) { delete db.mediaVault[chat]; continue; }
    db.mediaVault[chat] = list.filter(e => plainObj(e)
      && typeof e.id === 'string' && e.id).slice(-400);
  }
  if (!plainObj(db.importPolicy)) db.importPolicy = {};
  for (const [chat, pol] of Object.entries(db.importPolicy))
    if (!plainObj(pol)
        || !['fresh', 'allowed', 'cap', 'approval'].includes(pol.mode)
        || !['copy', 'move', 'link'].includes(pol.transfer)
        || !moneyOk(pol.cap ?? 0)) delete db.importPolicy[chat];
    else pol.cap = Math.floor(pol.cap ?? 0);
  if (!plainObj(db.accessPrefs)) db.accessPrefs = {};
  for (const [id, prefs] of Object.entries(db.accessPrefs))
    if (!plainObj(prefs)) delete db.accessPrefs[id];
  if (!plainObj(db.nukes)) db.nukes = {};
  for (const [chat, n] of Object.entries(db.nukes)) {
    const live = plainObj(n) && n.state === 'inbound'
      && typeof n.launcher === 'string'
      && Number.isFinite(n.detonateAt) && n.detonateAt > 0
      && n.detonateAt <= t + 180e3;
    const done = plainObj(n) && n.state === 'detonated'
      && stampOk(n.detonatedAt, 60000);
    if (!live && !done) { delete db.nukes[chat]; continue; }
    if (!plainObj(n.sheltered)) n.sheltered = {};
  }
  if (!plainObj(db.realmLinks)) db.realmLinks = {};
  for (const [chat, target] of Object.entries(db.realmLinks))
    if (target !== 'arena') delete db.realmLinks[chat];
  if (!plainObj(db.identity)) db.identity = {};
  for (const [lid, phone] of Object.entries(db.identity))
    if (!/^\d{3,20}@lid$/.test(lid)
        || typeof phone !== 'string'
        || !/^\d{3,15}@s\.whatsapp\.net$/.test(phone))
      delete db.identity[lid];
  return db;
}
export function sanitizeUserState(u) {
  if (!plainObj(u)) return u;
  u.name = cleanUserName(u.name);
  const repaired = [];
  // Core scalar envelopes (next86): junk wallet/bank/safe
  // 1e18 rendered/spent past the 1e15 wallet bound every
  // other money reader enforces; junk level 1e12 made
  // .daily want 100000+level*10000 absurd; junk xp 1e18
  // ran gain()'s level-up loop ~45k times to Lv44721.
  // Same reader: money inside 1e15, level inside the
  // 10000 envelope other readers use, xp inside one
  // level band at that cap; real records kept at face.
  for (const k of ['wallet', 'bank', 'safe']) {
    if (u[k] === undefined) { u[k] = 0; continue; }
    if (typeof u[k] !== 'number' || !Number.isFinite(u[k]) || u[k] < 0) {
      repaired.push(k); u[k] = 0;
    } else u[k] = Math.min(1e15, Math.floor(u[k]));
  }
  if (u.xp === undefined) u.xp = 0;
  else if (typeof u.xp !== 'number' || !Number.isFinite(u.xp) || u.xp < 0) {
    repaired.push('xp'); u.xp = 0;
  } else u.xp = Math.min(10000000, Math.floor(u.xp));
  if (u.level === undefined) u.level = 1;
  else if (typeof u.level !== 'number' || !Number.isFinite(u.level) || u.level < 1) {
    repaired.push('level'); u.level = 1;
  } else u.level = Math.min(10000, Math.floor(u.level));
  // Map fields as bare strings crashed their doors (u.last
  // 'banana' internal'd .daily/.work) or rendered NaN (cars
  // 'banana' -> Clout NaN). Reset to empty maps, named repaired.
  for (const k of ['items', 'units', 'land', 'cars', 'last']) {
    if (u[k] === undefined) { u[k] = {}; continue; }
    if (!plainObj(u[k])) { repaired.push(k); u[k] = {}; }
  }
  // Cooldown stamps: junk/negative/absurd-future values are not
  // door-produced (longest cooldown is days); a finite stamp
  // 10 years out locked .daily for 87620h. Drop them so the
  // door is simply ready; real recent stamps still cool down.
  for (const [k, v] of Object.entries(u.last)) {
    if (typeof v !== 'number' || !Number.isFinite(v) || v < 0
        || v > now() + 31 * 864e5) delete u.last[k];
  }
  // Holding quantities (next84): junk owned quantity NaN'd
  // the wallet on .buy (capLeft/qty NaN), negative/junk cars
  // sold back forever, junk units hired past cap, absurd
  // quantities rendered/sold at face. Exact generated shapes
  // only: known catalog ids in their own map, counted
  // quantities, item/unit caps honoured, uncapped holdings
  // inside the 100k count envelope; junk drops, real kept.
  const holdings = (map, known) => {
    for (const [id, q] of Object.entries(map)) {
      const cap = known(id);
      const n = cap && qtyOf(q) <= cap ? qtyOf(q) : 0;
      if (!n) delete map[id]; else map[id] = n;
    }
  };
  holdings(u.items, id => { const i = findItem(id);
    return i && i.cat !== 'land' && !i.consumable
      ? (i.cap || 100000) : 0; });
  holdings(u.land, id => { const i = findItem(id);
    return i && i.cat === 'land' ? 100000 : 0; });
  holdings(u.units, id => UNITS[id]?.cap || 0);
  holdings(u.cars, id => findCar(id) ? 100000 : 0);
  // Record counts (next87): junk wins/losses 1e18 rendered
  // an absurd clash record and earned clash titles. Same
  // reader: counts inside the 100k count envelope other
  // records use; real records kept at face.
  for (const k of ['wins', 'losses']) {
    if (u[k] === undefined) { u[k] = 0; continue; }
    if (typeof u[k] !== 'number' || !Number.isFinite(u[k]) || u[k] < 0) {
      repaired.push(k); u[k] = 0;
    } else u[k] = Math.min(100000, Math.floor(u[k]));
  }
  // Per-user sub-records (next64): career/debts as bare strings
  // internal'd their doors forever; arena/gameStats junk
  // rendered undefined/banana; partner junk was a phantom
  // @banana; galaxyPass junk held the pass grant; bankLocked
  // beyond the bank locked withdrawals with no debt to repay;
  // junk map quantities rendered Clout/Power NaN. Same reader:
  // junk resets/drops, real records kept, caps honoured.
  const t = now();
  if (u.career !== undefined && !plainObj(u.career)) {
    repaired.push('career'); delete u.career;
  }
  if (!Array.isArray(u.debts)) {
    if (u.debts !== undefined) repaired.push('debts');
    u.debts = [];
  }
  u.debts = u.debts.filter(d => plainObj(d)
    && typeof d.id === 'string' && d.id
    && Number.isFinite(d.owed) && d.owed > 0
    && Number.isFinite(d.principal) && d.principal > 0
    && ['system', 'clan'].includes(d.lender)
    && typeof d.collateral === 'string'
    && Number.isFinite(d.rate) && d.rate >= 0 && d.rate <= 0.05
    && Number.isFinite(d.dueAt) && d.dueAt > 0
    && d.dueAt <= t + 31 * 864e5).slice(-50);
  for (const d of u.debts) {
    d.owed = Math.floor(d.owed); d.principal = Math.floor(d.principal);
    if (!Number.isFinite(d.borrowedAt) || d.borrowedAt <= 0
        || d.borrowedAt > t + 3600e3) d.borrowedAt = t;
    if (!Number.isFinite(d.lastAccrual) || d.lastAccrual <= 0
        || d.lastAccrual > t + 3600e3) d.lastAccrual = t;
    d.defaulted = d.defaulted === true;
  }
  if (u.arena !== undefined) {
    if (!plainObj(u.arena)) { repaired.push('arena'); delete u.arena; }
    else {
      // Junk rating 1e18 topped arena rankings forever
      // (next87): rating inside 100..10000 (start 1000,
      // swing <=40), arena counts inside 100k.
      u.arena.rating = Number.isFinite(u.arena.rating)
        && u.arena.rating >= 100
        ? Math.min(10000, Math.floor(u.arena.rating)) : 1000;
      u.arena.wins = Math.min(100000, qtyOf(u.arena.wins));
      u.arena.losses = Math.min(100000, qtyOf(u.arena.losses));
    }
  }
  if (u.gameStats !== undefined) {
    if (!plainObj(u.gameStats)) {
      repaired.push('gameStats'); delete u.gameStats;
    } else {
      // Junk gameStats 1e18 topped .topgames (next87):
      // counts inside 100k, earned inside the 1e15 bound.
      for (const k of ['wins', 'losses', 'draws', 'streak',
          'best', 'played'])
        u.gameStats[k] = Math.min(100000, qtyOf(u.gameStats[k]));
      u.gameStats.earned = Math.min(1e15, qtyOf(u.gameStats.earned));
    }
  }
  if (u.partner !== undefined
      && !/^\d{3,20}@(s\.whatsapp\.net|lid)$/.test(u.partner)) {
    repaired.push('partner'); delete u.partner;
  }
  if (u.galaxyPass !== undefined && u.galaxyPass !== true
      && !(Number.isFinite(u.galaxyPass) && u.galaxyPass > 0
        && u.galaxyPass <= t + 3600e3)) {
    repaired.push('galaxyPass'); delete u.galaxyPass;
  }
  u.bankLocked = Number.isFinite(u.bankLocked) && u.bankLocked > 0
    ? Math.min(Math.floor(u.bankLocked), Math.floor(u.bank)) : 0;
  for (const k of ['heat', 'fatigue'])
    u[k] = Number.isFinite(u[k])
      ? Math.max(0, Math.min(100, Math.floor(u[k]))) : 0;
  u.armouryLv = Number.isFinite(u.armouryLv)
    ? Math.max(0, Math.min(ARMOURY_TIERS.length - 1,
        Math.floor(u.armouryLv))) : 0;
  u.sfLv = Number.isFinite(u.sfLv)
    ? Math.max(0, Math.min(SF_TIERS.length - 1,
        Math.floor(u.sfLv))) : 0;
  // Consumable quantities (next85): junk ammo 1e18 was free
  // shots/heists forever; junk convictions rendered an absurd
  // record; a junk dome stamp past the 31d live-tail window
  // persisted. Same reader: ammo inside the 100k count
  // envelope, convictions inside the writer's 1e6 cap, dome
  // stamp finite and inside the live window or dropped.
  if (u.ammo !== undefined) u.ammo = Math.min(100000, qtyOf(u.ammo));
  if (u.convictions !== undefined)
    u.convictions = Math.min(1000000, qtyOf(u.convictions));
  if (u.nukeshieldUntil !== undefined
      && !(Number.isFinite(u.nukeshieldUntil)
        && u.nukeshieldUntil <= t + 31 * 864e5)) {
    repaired.push('nukeshieldUntil'); delete u.nukeshieldUntil;
  }
  // Biz/favs/recent junk (next65): biz records as
  // ['banana',123,null] internal'd .biz forever, junk biz
  // fields rendered Lvbanana/stock banana, junk collect
  // NaN'd and zeroed the wallet, over-cap fields rendered
  // past every cap; junk favs/recent rendered phantom
  // ".banana-cmd" doors. Same reader: junk drops, real
  // records kept, fields counted (type caps at the door).
  if (u.biz !== undefined) {
    if (!Array.isArray(u.biz)) { repaired.push('biz'); u.biz = []; }
    u.biz = u.biz.filter(b => plainObj(b)).slice(0, 3);
    for (const b of u.biz) {
      if (typeof b.type !== 'string' || !b.type) b.type = 'stall';
      b.level = Math.min(100, Math.max(1, qtyOf(b.level) || 1));
      b.stock = qtyOf(b.stock);
      b.staff = qtyOf(b.staff);
      for (const k of ['till', 'equip', 'stockCost'])
        b[k] = Number.isFinite(b[k]) && b[k] > 0
          ? Math.floor(b[k]) : 0;
      for (const k of ['lastCollectAt', 'openedAt', 'equipAt'])
        if (!Number.isFinite(b[k]) || b[k] <= 0
            || b[k] > t + 3600e3) b[k] = t;
      if (typeof b.node !== 'string' || !b.node) delete b.node;
      if (typeof b.id !== 'string' || !b.id) delete b.id;
    }
  }
  // Jianghu/friends junk (next66): partial jianghu {} or
  // junk realm/stage/rep rendered "realm undefined stage
  // undefined" / banana / Power NaN at raw-reader doors
  // (.profile, hub state line) that never call ensureJ;
  // junk activeQuest rendered "[undefined] undefined";
  // junk friends rendered phantom @banana. Same reader:
  // junk defaults/clamps/drops, real records kept.
  if (u.jianghu !== undefined) {
    if (!plainObj(u.jianghu)) { repaired.push('jianghu'); delete u.jianghu; }
    else {
      const j = u.jianghu;
      j.realm = Number.isFinite(j.realm)
        ? Math.max(0, Math.min(16, Math.floor(j.realm))) : 0;
      j.stage = Number.isFinite(j.stage)
        ? Math.max(1, Math.min(9, Math.floor(j.stage))) : 1;
      j.rep = Number.isFinite(j.rep) ? Math.floor(j.rep) : 0;
      for (const k of ['qi', 'stones', 'cores']) j[k] = qtyOf(j[k]);
      // Full quest shape (next67): title-only rendered
      // "[undefined]" and internal'd attempt; junk fields
      // NaN-poisoned the wallet. Exact ranks/attrs are
      // re-checked in sanitizeJ; this reader keeps raw
      // doors (discovery/profile) honest before ensureJ.
      const aq = j.activeQuest;
      if (aq !== undefined && aq !== null
          && !(plainObj(aq)
            && typeof aq.title === 'string' && aq.title
            && typeof aq.rank === 'string' && aq.rank
            && Array.isArray(aq.checks) && aq.checks.length
            && plainObj(aq.reward)
            && ['cash', 'stones', 'qi', 'cores', 'xp'].every(k =>
              Number.isFinite(aq.reward[k]) && aq.reward[k] >= 0)))
        j.activeQuest = null;
    }
  }
  // Market-trade junk (next67): marketTrades 'banana'
  // charged wallet+goods then internal'd claiming nothing
  // charged; [null,...] internal'd every quote; trades
  // stamped years out wash-fee'd round-trips forever.
  // Same reader: junk drops, real recent trades kept.
  if (u.marketTrades !== undefined) {
    if (!Array.isArray(u.marketTrades)) {
      repaired.push('marketTrades'); u.marketTrades = [];
    }
    u.marketTrades = u.marketTrades.filter(tr => plainObj(tr)
      && typeof tr.good === 'string' && tr.good
      && ['buy', 'sell'].includes(tr.side)
      && Number.isFinite(tr.at) && tr.at > 0
      && tr.at <= t + 60000).slice(-20);
    for (const tr of u.marketTrades) tr.qty = qtyOf(tr.qty) || 1;
  }
  if (u.friends !== undefined)
    u.friends = (Array.isArray(u.friends) ? u.friends : [])
      .filter(f => /^\d{3,20}@(s\.whatsapp\.net|lid)$/.test(f))
      .slice(0, 500);
  for (const [k, cap] of [['favs', 20], ['recent', 10]])
    if (u[k] !== undefined)
      u[k] = (Array.isArray(u[k]) ? u[k] : [])
        .filter(n => typeof n === 'string' && META_ALL.has(n))
        .slice(0, cap);
  // Profile/economy scalar junk (next78): arrests/seizures/
  // injury rendered banana/[object Object] on .wallet, junk
  // afk echoed [object Object] (or a 5000-char wall past the
  // 200 door cap) to mentioners, negative credit defaults
  // boosted score/limit, future created held newbie-shield
  // age forever, junk insured/lawyer truthy granted cover
  // never bought, junk taxArrears/looted shapes persisted.
  // Same reader: exact generated shapes, junk resets/drops,
  // real records kept at face.
  const countCap = v => Math.min(100000, qtyOf(v));
  for (const k of ['arrests', 'seizures', 'injury'])
    if (u[k] !== undefined) u[k] = countCap(u[k]);
  if (u.afk !== undefined) {
    if (typeof u.afk !== 'string' || !u.afk.trim()) delete u.afk;
    else u.afk = u.afk.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]+/g, ' ')
      .trim().slice(0, 200) || undefined;
    if (u.afk === undefined) delete u.afk;
  }
  if (u.credit !== undefined) {
    if (!plainObj(u.credit)) { repaired.push('credit'); delete u.credit; }
    else {
      u.credit.repaid = countCap(u.credit.repaid);
      u.credit.defaults = countCap(u.credit.defaults);
    }
  }
  if (u.creditScore !== undefined
      && !(Number.isFinite(u.creditScore)
        && u.creditScore >= 250 && u.creditScore <= 850))
    delete u.creditScore;
  if (u.created !== undefined
      && !(Number.isFinite(u.created) && u.created > 0
        && u.created <= t + 3600e3)) {
    repaired.push('created'); delete u.created;
  }
  for (const k of ['insured', 'lawyer', 'attackedFirst'])
    if (u[k] !== undefined && u[k] !== true && u[k] !== false)
      delete u[k];
  if (u.taxArrears !== undefined)
    u.taxArrears = Number.isFinite(u.taxArrears) && u.taxArrears > 0
      ? Math.min(1e15, Math.floor(u.taxArrears)) : 0;
  for (const k of ['looted', 'lostLoot'])
    if (u[k] !== undefined)
      u[k] = Number.isFinite(u[k]) && u[k] > 0
        ? Math.min(1e15, Math.floor(u[k])) : 0;
  if (u.lastTaxDay !== undefined
      && !(Number.isInteger(u.lastTaxDay) && u.lastTaxDay > 0
        && u.lastTaxDay <= Math.floor((t + 3600e3) / 864e5) + 1))
    delete u.lastTaxDay;
  // Gold/shard/onboard/give-cap junk (next83): junk gold truthy
  // held the ₦5m GOLD tier free and blocked .buygold forever;
  // junk shard values counted as held and claimed the ₦50m set
  // bonus; junk shardClaimed blocked a real claim forever; junk
  // onboard string internal'd .start; junk givenToday string
  // bypassed the new-player transfer cap (string concat never
  // exceeds it). Same reader: exact generated shapes only
  // (gold = purchase stamp, shard = 1 per known city,
  // shardClaimed/onboard flags exact booleans), junk
  // drops/resets, real records kept at face.
  if (u.gold !== undefined
      && !(Number.isFinite(u.gold) && u.gold > 0
        && u.gold <= t + 3600e3)) {
    repaired.push('gold'); delete u.gold;
  }
  if (u.shards !== undefined) {
    if (!plainObj(u.shards)) { repaired.push('shards'); u.shards = {}; }
    else for (const k of Object.keys(u.shards))
      if (u.shards[k] !== 1
          || !CITIES.some(c => c.id === k)) delete u.shards[k];
  }
  if (u.shardClaimed !== undefined && u.shardClaimed !== true)
    delete u.shardClaimed;
  if (u.onboard !== undefined) {
    if (!plainObj(u.onboard)) { repaired.push('onboard'); delete u.onboard; }
    else {
      for (const k of ['done', 'skipped'])
        if (u.onboard[k] !== undefined
            && u.onboard[k] !== true && u.onboard[k] !== false)
          delete u.onboard[k];
      if (u.onboard.startedAt !== undefined
          && !(Number.isFinite(u.onboard.startedAt)
            && u.onboard.startedAt > 0
            && u.onboard.startedAt <= t + 3600e3))
        delete u.onboard.startedAt;
    }
  }
  if (u.givenToday !== undefined)
    u.givenToday = Number.isFinite(u.givenToday) && u.givenToday > 0
      ? Math.min(1e15, Math.floor(u.givenToday)) : 0;
  if (u.giveDay !== undefined
      && !(Number.isInteger(u.giveDay) && u.giveDay > 0
        && u.giveDay <= Math.floor((t + 3600e3) / 864e5) + 1))
    delete u.giveDay;
  if (u.flex !== undefined)
    u.flex = Number.isFinite(u.flex) && u.flex > 0
      ? Math.min(1e15, Math.floor(u.flex)) : 0;
  if (repaired.length)
    u._stateRepaired = [...new Set([
      ...(Array.isArray(u._stateRepaired) ? u._stateRepaired : []),
      ...repaired])];
  return u;
}

registerFactRegistry(() => ALL_COMMANDS);
export class Peace {
  constructor({ file = null, rng = Math.random, owner = '', ownerName = '', fetchImpl = null, downloader = null, maker = null, searcher = null } = {}) {
    this._ownerNameOpt = ownerName;
    this.file = file; this.rng = rng;
    // PEACE_OWNER arrives as a bare number on real hosts; sender ids are
    // JIDs. Normalize once or owner recognition (and owner DMs) silently
    // never match. LID owner ids pass through untouched.
    this.owner = ownerJid(owner) || owner || '';
    this.fetch = fetchImpl || globalThis.fetch;
    this.downloader = downloader || makeDownloader();
    this.searcher = searcher || makeSearcher();
    this.maker = maker || makeMaker();
    this.startedAt = Date.now();
    this.db = { groups: {}, math: {}, games: {}, reminders: [], banned: [],
      settings: { mode: 'public', prefix: '.', anticall: false }, stopped: false };
    this._saves = 0; this._saveErrors = 0; this._saveTimer = null;
    this.heavyLimiter = new RateLimiter(6, 60000);
    if (file && !fs.existsSync(file)) { const sq = sqliteLoad(file); if (plainObj(sq)) this.db = { ...this.db, ...sq }; }
    if (file && fs.existsSync(file)) {
      let loaded = null;
      try { loaded = JSON.parse(fs.readFileSync(file, 'utf8')); }
      catch { try { loaded = JSON.parse(fs.readFileSync(file + '.bak', 'utf8'));
        console.error('peace.json corrupt — recovered from .bak'); } catch { loaded = sqliteLoad(file); if (loaded) console.error('peace.json+.bak corrupt — recovered from SQLite mirror'); } }
      // Store junk (next58): a non-plain save root spreads its
      // characters/indices in as phantom stores; only a plain
      // object save loads.
      if (plainObj(loaded)) this.db = { ...this.db, ...loaded };
    }
    if (this.db.users) { this.db._legacyUsers = this.db.users; delete this.db.users; }
    ensureScopes(this.db); migrateRealms(this.db);
    sanitizeDoorStores(this.db, this.owner);
    for (const scope of Object.values(this.db.scopes || {}))
      for (const u of Object.values(plainObj(scope?.users) ? scope.users : {})) sanitizeUserState(u);
    // Schema versioning (audit P1): ordered, idempotent migrations.
    if (!Number.isFinite(this.db.schemaVersion)) this.db.schemaVersion = 1;
    if (this.db.schemaVersion < 2) { this.db.schemaVersion = 2;
      this.db.migrations = [...(Array.isArray(this.db.migrations)
        ? this.db.migrations : []),
        { to: 2, at: Date.now(), note: 'explicit-scope pulse + ticket ids' }]; }
    rehydrate(this.db);
    // db.users = current realm's users (non-enumerable: never serialized;
    // scopes are the persisted truth). Every legacy db.users access is
    // realm-scoped automatically inside handle().
    Object.defineProperty(this.db, 'users', { enumerable: false, configurable: true,
      get: () => scopeUsers(this.db, this.currentScope()),
      set: v => { scopeUsers(this.db, this.currentScope());
        this.db.scopes[this.currentScope()].users = v; } });
    // Explicit owner display name (PEACE_OWNER_NAME) wins over any
    // recorded/polluted name; unset falls back to 'Peacethefirst' in
    // syndicate display — never the bot account's pushName.
    if (this._ownerNameOpt) {
      if (!plainObj(this.db.settings)) this.db.settings = {};
      this.db.settings.ownerName = this._ownerNameOpt; }
    ensureOwnerSyndicate(this.db, this.owner);
    // Batch 1 reliability state: delivery ledger (bounded ring),
    // retry registry (single-use codes), contract census view,
    // unified-settings migration, restart-journal recovery.
    wireEventConsequences();
    this.delivery = new DeliveryLedger(500);
    this.retryRegistry = new RetryRegistry(200);
    // Batch 2 item 17: confirmations share the retry binding
    // (sender+chat, single-use, expiry) — one mechanism, two doors.
    this.confirmRegistry = new RetryRegistry(200);
    this.contractCensus = CONTRACT_CENSUS;
    this.quarantined = QUARANTINED;
    this.queueStats = null; // adapter attaches live lane counts
    migrateSettings(this.db);
    this.recovery = this.recoverJournal();
    // Audit P0 migration: legacy root-global novelWorld belongs to
    // Arena (its historical shared home); group realms start their
    // own board. Original records preserved, never merged silently.
    if (plainObj(this.db.novelWorld)) { scopeUsers(this.db, ARENA);
      const aw = (this.db.scopes[ARENA].world ??= {});
      if (!plainObj(aw.novelWorld)) aw.novelWorld = this.db.novelWorld;
      this.db.novelWorldMigration = { at: Date.now(), to: ARENA,
        missions: Array.isArray(this.db.novelWorld.missions) ? this.db.novelWorld.missions.length : 0 };
      delete this.db.novelWorld; }
    const legacyWorld = this.db.world; delete this.db.world;
    if (plainObj(legacyWorld)) {
      scopeUsers(this.db, ARENA);
      this.db.scopes[ARENA].world ??= legacyWorld; }
    // Scope record junk must not crash world access either:
    // scopeUsers resets a non-plain scope before .world is read.
    Object.defineProperty(this.db, 'world', { enumerable: false, configurable: true,
      get: () => { scopeUsers(this.db, this.currentScope());
        return this.db.scopes[this.currentScope()].world; },
      set: v => { scopeUsers(this.db, this.currentScope());
        this.db.scopes[this.currentScope()].world = v; } });
    // Compat accessor: db.novelWorld is THIS realm's novel world
    // (db.world.novelWorld), never a root-global board. Realm
    // scoping deleted the root key and broke every reader of the
    // old shape; non-enumerable so persistence never duplicates it.
    Object.defineProperty(this.db, 'novelWorld', { enumerable: false, configurable: true,
      get: () => (this.db.world ??= {}).novelWorld,
      set: v => { (this.db.world ??= {}).novelWorld = v; } });
  }
  // Explicit scope only (audit P0): background work must name its realm
  // via withScope/withChatScope; no mutable last-message fallback.
  currentScope() { return scopeAls.getStore() || ARENA; }
  // Adapter reports the bot account on connect: re-run adoption with
  // bot identity known so a PEACE_OWNER set to the bot number cannot
  // seat the bot as syndicate Boss.
  noteBotJid(jid, name = '') { if (!jid) return; this.botJid = jid;
    if (name) this.botName = name;
    if (this.owner) this.owner = canonicalJid(this.db, this.owner);
    ensureOwnerSyndicate(this.db, this.owner, '', { botJid: jid, botName: name }); }
  // Restart recovery (item 4): pending journal entries inherited
  // from a previous boot were interrupted mid-command. Safe
  // read-only public commands may replay once (adapter sends);
  // economy/destructive are reported, never auto-replayed.
  recoverJournal() {
    const interrupted = journalInterrupted(this.db);
    const replay = interrupted.filter(e => e.kind === 'safe' &&
      (META_ALL.get(e.text.trim().replace(/^[.!/#]/, '')
        .split(/\s+/)[0].toLowerCase())?.permission || 'public')
        === 'public').slice(0, 10);
    const rec = { interrupted, replay,
      digest: journalDigest(interrupted, replay) };
    this.recovery = rec;
    if (interrupted.length) this.save();
    return rec;
  }
  withScope(scope, fn) { return scopeAls.run(scope || ARENA, fn); }
  withChatScope(chat, isGroup, fn) {
    return this.withScope(scopeFor(this.db, chat, isGroup), fn); }
  emit(type, opts = {}) { try { return emitEvent(this.db, { type, worldId: this.currentScope(), ...opts }); } catch { return null; } }
  save() { // debounced async-path: bursts coalesce, disk stays calm
    preloadSavecodec();
    if (!this.file || this._saveTimer) return;
    this._saveTimer = setTimeout(() => { this._saveTimer = null; this.saveNow(); }, 200);
    this._saveTimer.unref?.();
  }
  saveNow() {
    if (!this.file) return;
    try {
      fs.mkdirSync(path.dirname(this.file), { recursive: true });
      const tmp = this.file + '.tmp';
      const t0 = Date.now();
      try { syncAllInstances(this.db); } catch {}
      const payload = JSON.stringify(this.db, compactReplacer);
      fs.writeFileSync(tmp, payload);
      this._saveMs = Date.now() - t0; this._saveBytes = payload.length;
      if (fs.existsSync(this.file)) fs.copyFileSync(this.file, this.file + '.bak');
      fs.renameSync(tmp, this.file); // atomic + .bak recovery
      if (!fs.existsSync(this.file + '.bak')) fs.copyFileSync(this.file, this.file + '.bak');
      // Mirror off the save path + skipped when unchanged (audit:
      // synchronous full-DB mirror taxed every save).
      // Full-payload digest: length+edge slices collided on a
      // same-length middle edit (wallet change) and skipped the
      // mirror, leaving recovery a stale world.
      const hash = createHash('sha256').update(payload).digest('hex');
      if (hash !== this._mirrorHash) { this._mirrorHash = hash;
        const file = this.file;
        setImmediate(() => { try {
          this._sqlite = sqliteMirror(file, payload); } catch {} }); }
      this._saves++;
    } catch (e) { this._saveErrors++; console.error('save failed', e.message); }
  }
  user(id, name) {
    id = canonicalJid(this.db, id);
    const linkedRaw = this.db.userLinks?.[this.currentScope()]?.[id];
    const linkedScope = (typeof linkedRaw === 'string'
      && plainObj(this.db.scopes?.[linkedRaw])) ? linkedRaw : null;
    const users = scopeUsers(this.db, linkedScope || this.currentScope());
    if (!users[id]) users[id] = freshUser(name);
    else if (!plainObj(users[id])) {
      // Corrupt whole record: reset named, wallet 0 — never a
      // vouched fresh-player mint for a record we cannot read.
      users[id] = { ...freshUser(name), wallet: 0,
        _stateRepaired: ['record'] };
    }
    if (typeof name === 'string' && name) users[id].name = cleanUserName(name);
    return sanitizeUserState(users[id]);
  }
  power(u) {
    let atk = 10, def = 10;
    for (const [id, q] of Object.entries(plainObj(u.items) ? u.items : {})) { const i = findItem(id); if (i) { atk += (i.atk || 0) * qtyOf(q); def += (i.def || 0) * qtyOf(q); } }
    for (const [id, q] of Object.entries(plainObj(u.units) ? u.units : {})) { const i = UNITS[id]; if (i) { atk += i.atk * qtyOf(q); def += i.def * qtyOf(q); } }
    const cult = cultPower(u);
    const mult = (1 + qtyOf(u.armouryLv) * 0.1) * (1 + qtyOf(u.sfLv) * 0.15) * cult.mult;
    atk = Math.ceil(atk * mult) + cult.flat; def = Math.ceil(def * mult) + cult.flat;
    const vector = powerVector(u, { atk, def });
    return { atk, def, total: atk + def, mult, cult, vector,
      scalar: scalarPower(vector, 'combat') };
  }
  gain(u, xp) { // next86: junk xp/level set mid-handle
    // (charsave import) must never run the loop unbounded.
    u.level = Number.isFinite(u.level) && u.level >= 1
      ? Math.min(10000, Math.floor(u.level)) : 1;
    u.xp = (Number.isFinite(u.xp) && u.xp > 0
      ? Math.min(10000000, Math.floor(u.xp)) : 0)
      + (Number.isFinite(xp) && xp > 0 ? xp : 0);
    while (u.xp >= u.level * 1000) { u.xp -= u.level * 1000; u.level++;
    if ([10,25,50,75,100,150,200].includes(u.level)) u._milestone = u.level; } }
  cool(u, key, ms) { const left = (u.last[key] || 0) + ms - now(); return left > 0 ? left : 0; }
  static wait(ms) { return waitText(ms); } // scenedelta9: seconds-true, never ceil-minute

  // Full registry incl. the 42 economy primaries — COMMANDS alone
  // made .getcmd call wallet/ping/slots "Unknown command".
  allCommands() { return ALL_COMMANDS; }
  dueSchedules() {
    const nowMs = Date.now();
    const clean = sanitizeQueue(this.db.schedules);
    const due = clean.filter(x => x.at <= nowMs);
    this.db.schedules = clean.filter(x => x.at > nowMs);
    if (due.length) this.save();
    return due;
  }
  dueReminders() {
    const nowMs = Date.now();
    const clean = sanitizeQueue(this.db.reminders);
    const due = clean.filter(r => r.at <= nowMs);
    this.db.reminders = clean.filter(r => r.at > nowMs);
    if (due.length) this.save();
    return due;
  }

  // Returns {text, buttons, mentions, media, action} or null when not a command.
  // No silent failures: a throw anywhere inside (handler, decorator)
  // on a dot command answers gracefully instead of vanishing into the
  // adapter's catch (live 2026-12-31: ".antilink on" → silence).
  handle(opts) {
    if (opts?.text) opts = { ...opts, text: normalizeCommandText(opts.text) };
    const fail = e => {
      console.error('handle error', String(opts?.text || '').slice(0, 60), e?.message);
      const raw = String(opts?.text || '').trim();
      if (!/^[.!/#]\w+/.test(raw)) return null;
      // Real error system (item 9): named failure + cause +
      // single-use retry code bound to this person/chat + support
      // code. Retry re-dispatches through every gate; the journal
      // key stops a completed economy action double-applying.
      const r = errorReply({ cmdText: raw, error: e,
        from: opts?.from || '', chat: opts?.chat || '',
        registry: this.retryRegistry });
      const entry = this.retryRegistry.map.get(r.supportCode);
      if (entry && opts?._jkey) entry.jkey = opts._jkey;
      return r;
    };
    try {
      const out = this._handleInner(opts);
      return out?.then ? out.catch(fail) : out;
    } catch (e) { return fail(e); }
  }
  _handleInner(opts) {
    const { chat = '', isGroup = false } = opts;
    ensureScopes(this.db);
    if (opts.altId) learnIdentity(this.db, opts.from, opts.altId);
    if (opts.botJid) this.botJid = opts.botJid;
    // Owner may be configured as LID; once the LID<->phone pair is
    // learned, owner identity is the canonical phone JID everywhere.
    if (this.owner) this.owner = canonicalJid(this.db, this.owner);
    const from = canonicalJid(this.db, opts.from);
    const mentions = (opts.mentions || []).map(id => canonicalJid(this.db, id));
    const quotedFrom = opts.quotedFrom
      ? canonicalJid(this.db, opts.quotedFrom) : '';
    const scope = scopeFor(this.db, chat, isGroup);
    const t0 = Date.now();
    // Name-not-JID: ".give Stephanie 500" resolves a unique realm
    // display name to that person, same as tagging them. Ambiguity
    // answers with candidate names and fires no action.
    let namedMentions = mentions, namedText = opts.text;
    const nm = String(opts.text || '').trim()
      .match(/^[.!/#](\w+)\s+(\S[\s\S]*)$/);
    const cmd0 = nm ? nm[1].toLowerCase() : '';
    const meta0 = nm ? META_ALL.get(cmd0) : null;
    // servercap34: .joint is the one two-person door
    // (".joint @ally @target"); the seam resolved only the
    // first name, so ".joint Bola Chidi" Extra-refused the
    // target, and a mixed name+mention form never resolved
    // at all. Joint resolves a second name (and one name
    // beside one mention, order kept); unknown/extra names
    // stay in the text for the handler's honest refusal.
    const isJoint = cmd0 === 'joint' || meta0?.name === 'joint';
    if (nm && (!mentions.length ||
        (isJoint && mentions.length === 1))) {
      const direct = isTargetCommand(cmd0, meta0);
      // Subcommand doors (".fame bond Stephanie"): name sits after
      // the subcommand word. Try that form first; no hit there
      // falls back to direct resolution when the door allows it.
      let offset = subcommandDoorOffset(cmd0, meta0, nm[2]);
      // Mediavault: name after filter words (".mediavault voice
      // today Stephanie galaxy"). Exact full name only at the
      // filter offset, so caption words are never eaten; a miss
      // leaves the caption search untouched (no direct fallback
      // onto a filter word that happens to be someone's name).
      const vaultOffset = mediavaultNameOffset(cmd0, meta0, nm[2]);
      if (direct || offset || vaultOffset > 0) {
        const users = scopeUsers(this.db, scope);
        const tokens = nm[2].trim().split(/\s+/);
        let hit = null;
        if (vaultOffset > 0) {
          offset = vaultOffset;
          hit = resolveByName(users, tokens.slice(offset).join(' '),
            { exactOnly: true });
        } else if (isJoint && mentions.length === 1) {
          offset = tokens[0].startsWith('@') ? 1 : 0;
          hit = resolveByName(users, tokens.slice(offset).join(' '));
        } else {
          hit = offset
            ? resolveByName(users, tokens.slice(offset).join(' ')) : null;
          if (!hit && direct) { offset = 0; hit = resolveByName(users, nm[2]); }
        }
        if (hit?.ambiguous) return {
          text: `🤔 *${tokens[offset]}* matches more than one person here: ${hit.ambiguous.join(' · ')}. Tag the right one with @ so I act on the right person — nothing was done.`,
          buttons: [{ label: '🥷 Menu', id: '.menu' }], mentions: [] };
        if (hit?.jid) {
          const first = canonicalJid(this.db, hit.jid);
          let restTokens = [...tokens.slice(0, offset),
            ...tokens.slice(offset + hit.consumed)];
          if (isJoint && mentions.length === 1) {
            namedMentions = offset ? [mentions[0], first]
              : [first, mentions[0]];
          } else if (isJoint && restTokens.length) {
            const second = resolveByName(users, restTokens.join(' '));
            if (second?.ambiguous) return {
              text: `🤔 *${restTokens[0]}* matches more than one person here: ${second.ambiguous.join(' · ')}. Tag the right one with @ so I act on the right person — nothing was done.`,
              buttons: [{ label: '🥷 Menu', id: '.menu' }], mentions: [] };
            if (second?.jid) {
              namedMentions = [first,
                canonicalJid(this.db, second.jid)];
              restTokens = restTokens.slice(second.consumed);
            } else namedMentions = [first];
          } else namedMentions = [first];
          const rest = restTokens.join(' ');
          namedText = `.${cmd0}${rest ? ' ' + rest : ''}`;
        }
      }
    }
    // Universal reply targeting (item 7): mention → name (above) →
    // replied-to author → typed number, for EVERY person-target
    // command at this one seam — handlers keep reading
    // mentions[0]. Typed numbers need 10-15 digits (an amount like
    // .give 5000000 is never a person); the number token is
    // stripped so amount parsing never eats it.
    const tmatch = String(namedText || '').trim()
      .match(/^[.!/#](\w+)\s*(.*)$/s);
    const tcmd = tmatch?.[1].toLowerCase() || '';
    const tmeta = META_ALL.get(tcmd) || null;
    if (tmatch && !namedMentions.length &&
        isTargetCommand(tcmd, tmeta)) {
      const tokens = (tmatch[2] || '').split(/\s+/).filter(Boolean);
      const numIdx = tokens.findIndex(t =>
        /^@?\+?\d{10,15}$/.test(t));
      const { targets } = resolveGroupTargets(
        { mentions: [], quotedFrom,
          args: numIdx >= 0 ? [tokens[numIdx].replace(/^@/, '')] : [],
          from });
      if (targets.length) {
        namedMentions = [canonicalJid(this.db, targets[0])];
        if (numIdx >= 0 && !quotedFrom) {
          tokens.splice(numIdx, 1);
          namedText = `.${tcmd}${tokens.length
            ? ' ' + tokens.join(' ') : ''}`;
        }
      }
    }
    // Restart journal (item 4): dot commands journal at begin,
    // complete at end. A redelivered message (same msgId) whose
    // economy/destructive key already completed is refused —
    // idempotency, never double-apply. Fresh commands (no msgId)
    // get a nonce key: user intent is never blocked.
    let jkey = null, jkind = 'safe';
    if (tmatch) {
      jkind = commandKind(tcmd, tmeta?.category || '');
      // Interrupted-identical guard: first fresh repeat of an
      // economy/destructive command a restart interrupted warns
      // instead of silently re-applying; sending again confirms.
      const held = this.recovery?.interrupted || [];
      const hi = jkind !== 'safe' ? held.findIndex(e =>
        e.chat === chat && e.from === from &&
        e.text.trim().toLowerCase() ===
          String(namedText).trim().toLowerCase()) : -1;
      if (hi >= 0) {
        held.splice(hi, 1);
        return { text: `⚠️ *${tcmd}* was interrupted by a restart ` +
          'before it finished — it may or may not have landed, so ' +
          'I did not re-apply it. Check .wallet, then send it ' +
          'again to confirm you want it run now.',
          buttons: [{ label: '💰 Wallet', id: '.wallet' },
            { label: '📓 Journal', id: '.delivery journal' }],
          mentions: [] };
      }
      jkey = journalKey({ chat, from, text: namedText,
        msgId: opts.msgId || randomBytes(6).toString('hex') });
      opts._jkey = jkey;
      // Delivery join context: adapter sends during this command
      // stamp cmd/world/correlation onto ledger rows.
      this._deliveryCtx = { cmd: tcmd, chat, worldId: scope,
        correlationId: jkey, at: Date.now() };
      const begun = journalBegin(this.db,
        { key: jkey, chat, from, text: namedText, kind: jkind });
      if (begun.duplicate)
        return { text: '🔁 That exact command already completed ' +
          '(redelivered message) — not applied twice. ' +
          'Check .wallet / .delivery journal.',
          buttons: [{ label: '💰 Wallet', id: '.wallet' }],
          mentions: [] };
      if (jkind === 'destructive' && this.file) this.saveNow();
      else this.save();
    }
    const finishJournal = ok => {
      if (!jkey) return;
      // Failure removes pending without a done record (retry may
      // legitimately run it); success records economy/destructive
      // keys so retry/replay can never double-apply.
      journalComplete(this.db, jkey, ok ? jkind : 'safe');
      this.save();
    };
    let rawOut;
    try {
      Object.defineProperty(this.db, '_worldId', { value: scope,
        enumerable: false, configurable: true, writable: true });
      rawOut = scopeAls.run(scope, () =>
        this._handle({ ...opts, text: namedText, from,
          mentions: namedMentions, quotedFrom }));
    } catch (e) { finishJournal(false); throw e; }
    if (rawOut?.then) rawOut = rawOut.then(
      r => { finishJournal(true); return r; },
      e => { finishJournal(false); throw e; });
    else finishJournal(true);
    // Buttons everywhere: every command reply leaves through the
    // next-action decorator (explicit preserved, moves/toggles/
    // pagination/mentioned/category doors inferred, cap 10).
    const cm = String(opts.text || '').trim().match(/^[.!/#](\w+)\s*(.*)$/s);
    const isTrueOwner = !!(this.owner && from === this.owner);
    const decorate = r => {
      // Non-command replies (group-guard kicks/warns) skip buttons but
      // still render people by name, never raw digits.
      if (!cm) return renderDisplayNames(r, scopeUsers(this.db, scope));
      let cmd = cm[1].toLowerCase();
      let arg = (cm[2] || '').trim();
      if (cmd === 'admin') cmd = 'adminpanel';
      const joined = cmd + (arg.split(/\s+/)[0] || '').toLowerCase();
      if (!META_ALL.has(cmd) && META_ALL.has(joined)) {
        cmd = joined; arg = arg.split(/\s+/).slice(1).join(' ');
      }
      const meta = META_ALL.get(cmd) || null;
      // Reply quality: usage/thin replies enriched with desc + live
      // state + tappable examples before buttons are decorated.
      scopeAls.run(scope, () => {
        const u = this.db.users?.[from];
        enrichReply(r, { cmd, meta, metaMap: META_ALL, isGroup,
          state: u ? { wallet: u.wallet, bank: u.bank, safe: u.safe,
            level: u.level, jianghu: u.jianghu || null,
            // Wallet-speed: catalogue scan only when enrich can use
            // it (.buy usage) — was every command, every tap.
            affordable: cmd === 'buy'
              ? allItems().filter(i => i.price <= u.wallet)
                  .sort((a, b) => a.price - b.price).slice(0, 3)
              : [] } : null,
          siblings: meta ? ALL_COMMANDS.filter(c => c.category === meta.category) : [] });
      });
      // Level-milestone card moment: gain() flags crossing 10/25/50...;
      // the reply that earned it carries the card (caption = its text).
      const mu = scopeAls.run(scope, () => this.db.users?.[from]);
      if (r && !r.media && mu?._milestone) {
        const lv = mu._milestone; delete mu._milestone;
        r = momentReply({ kicker: 'LEVEL MILESTONE', title: `Level ${lv}`, name: mu.name,
          sect: mu.jianghu?.sect, lines: [`${mu.name} reached Lv ${lv}`, 'The Galaxy takes note.'],
          caption: r.text, buttons: r.buttons || [] });
      }
      r = econNarrate(r, cmd, arg);
      const users = scopeUsers(this.db, scope);
      // Batch 2: recent (bounded, owner-only record), home cache
      // invalidation on economy/personal events, accessibility
      // render (compact/large/reduced/audio) as the last seam.
      if (r?.text && mu) recordRecent(mu, meta?.name || cmd);
      if (['economy', 'jianghu'].includes(meta?.category) ||
          ['access', 'fav', 'focus', 'daily', 'work', 'give', 'buy',
           'sellall', 'deposit', 'withdraw'].includes(cmd))
        invalidateHome(from);
      const rendered = renderDisplayNames(fixLidMentions(applyEmphasis(decorateReply(r, { cmd,
        arg, known: KNOWN, meta: META_ALL,
        isGroup, isAdmin: !!opts.isAdmin, isTrueOwner,
        isOwner: isTrueOwner || jidList(this.db.sudo).includes(from),
        category: meta?.category || 'economy' }), emphasisOf(this.db, opts.chat, from)), users), users);
      return applyAccess(rendered, accessPrefsOf(this.db, from),
        { from, skipAudio: cmd === 'access' });
    };
    const out = rawOut?.then ? rawOut.then(decorate) : decorate(rawOut);
    const done = () => { // observability: counts + slow commands (pack 3)
      const ms = Date.now() - t0;
      this._cmdStats ??= { run: 0, slow: [] };
      this._cmdStats.run++;
      const name = String(opts.text || '').trim().split(/\s+/)[0] || '?';
      if (ms > 1000) { this._cmdStats.slow.unshift({ name, ms, at: Date.now() });
        this._cmdStats.slow = this._cmdStats.slow.slice(0, 20); }
    };
    if (out?.then) out.then(done, done); else done();
    return out;
  }
  _handle({ from, name = '', chat = '', text = '', mentions = [], isGroup = false, isAdmin = false, botAdmin = false, botJid = '', msgKind = '', statusMention = false, quotedFrom = '', selfCmd = false, meta = null, _confirmed = '' }) {
    const raw = String(text).trim();
    // Every auto-guard action queues for admin review (.warnings queue).
    const modQ = (rule, action, warns = null) => { try {
      const g = this.db.groups?.[chat];
      if (g) enqueueModReview(g, { from, rule, action,
        snippet: raw, warns }); } catch {} };
    if (!plainObj(this.db.settings))
      this.db.settings = { mode: 'public', prefix: '.', anticall: false };
    if (!plainObj(this.db.groups)) this.db.groups = {};
    if (chat && this.db.groups[chat] !== undefined
        && !plainObj(this.db.groups[chat])) this.db.groups[chat] = {};
    this.db.banned = jidList(this.db.banned);
    // Junk persisted queues/games clean at the door, like
    // sudo/banned: .getschedule crashed on a string queue,
    // .scramble on a string games map, plain numbers trapped
    // by a junk math entry. Real entries/rounds untouched.
    this.db.reminders = sanitizeQueue(this.db.reminders);
    this.db.schedules = sanitizeQueue(this.db.schedules);
    cleanGameChat(this.db, chat, from);
    this.db.sudo = jidList(this.db.sudo);
    const isOwnerEarly = (this.owner && from === this.owner) || this.db.sudo.includes(from);
    if (this.db.banned.includes(from) && !isOwnerEarly) return null;
    if (isGroup && !isAdmin && !isOwnerEarly &&
        jidList(this.db.groups[chat]?.banned).includes(from))
      return { text: `🚫 @${from.split('@')[0]} is banned from this group (local ban).`,
        buttons: [], mentions: [from],
        actions: [{ type: 'participants', op: 'remove', targets: [from] }] };
    if (isGroup && !isAdmin && !isOwnerEarly) {
      const fedHit = fedBanHit(this.db, chat, from);
      if (fedHit) { this.save(); return fedHit; }
    }
    // AFK: own message clears it; mentioning an AFK user notifies.
    const me = this.db.users[from];
    if (me?.afk && !/^[.!/#]afk\b/.test(raw)) delete me.afk;
    if (isGroup && chat) {
      ensureOwnerSyndicate(this.db, this.owner, chat, { botJid: botJid || this.botJid, botName: this.botName || '' });
      const g = (this.db.groups[chat] ??= {});
      touchActivity(g, from, name);
    }
    // Defence: antispam counts EVERY message (commands included —
    // .ping x20 used to bypass), flood warns kick at the limit,
    // coordinated raids alert. Name-not-JID, zero-token.
    if (isGroup && chat && !isAdmin && !isOwnerEarly &&
        this.db.groups[chat]?.antispam === true) {
      const g = this.db.groups[chat];
      const hit = trackDefence(g, from);
      // A command bubble is never deleted (retap: rapid retap
      // testing crossed the flood line and the command itself
      // vanished). Flood/raid still warns/kicks; only plain
      // spam messages are deleted.
      const isCmd = /^[.!/#]\w+/.test(raw);
      if (hit.kind === 'raid') { modQ('antispam-raid', 'delete'); this.save();
        const r = defenceReply('raid', hit);
        return { text: r.text, buttons: r.buttons, mentions: [from],
          ...(isCmd ? {} : { action: { type: 'deleteCurrent' } }) }; }
      if (hit.kind === 'flood') {
        const n = bumpWarn(g, from); modQ('antispam-flood', n >= warnLimitOf(g) ? 'kick' : 'warn+delete', n);
        const limit = warnLimitOf(g);
        const r = defenceReply('flood', { name, warns: n, limit });
        if (n >= limit) { clearWarn(g, from); this.save();
          return { text: r.text, buttons: r.buttons, mentions: [from],
            actions: [...(isCmd ? [] : [{ type: 'deleteCurrent' }]),
              { type: 'participants', op: 'remove', targets: [from] }] }; }
        this.save();
        return { text: r.text, buttons: r.buttons, mentions: [from],
          ...(isCmd ? {} : { action: { type: 'deleteCurrent' } }) }; }
    }
    const prefix = prefixOf(this.db);
    const esc = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const m = raw.match(new RegExp(`^(?:${esc}|[.!/#])(\\w+)\\s*(.*)$`, 's'));
    if (!m) {
      // Open form claims plain text FIRST (conflict guard):
      // antilink/antibadword/filter/AFK must not eat a form
      // answer (a note with a link is still the answer).
      const formFirst = takeTextFormAnswer(chat, from, raw);
      if (formFirst) return formFirst;
      const g = this.db.groups[chat];
      const linkMode = isGroup && g && !isAdmin && /(chat\.whatsapp\.com|https?:\/\/)/i.test(raw)
        ? antilinkMode(g) : 'off';
      if (linkMode === 'kick') {
        const n = bumpWarn(g, from); modQ('antilink', n >= warnLimitOf(g) ? 'kick' : 'warn+delete', n);
        const limit = warnLimitOf(g); this.save();
        if (n >= limit) { clearWarn(g, from); this.save();
          return { text: `🚫 @${from.split('@')[0]} link-posting — kicked at ${limit} warnings.`,
            buttons: [], mentions: [from],
            actions: [{ type: 'deleteCurrent' }, { type: 'participants', op: 'remove', targets: [from] }] }; }
        return { text: `🚫 @${from.split('@')[0]} links are not allowed here. Warning ${n}/${limit}.`,
          buttons: [], mentions: [from], action: { type: 'deleteCurrent' } };
      }
      if (linkMode === 'delete') { modQ('antilink', 'delete');
        return { text: '', buttons: [], mentions: [], action: { type: 'deleteCurrent' } }; }
      if (linkMode === 'warn') { modQ('antilink', 'warn+delete');
        return { text: `🚫 @${from.split('@')[0]} links are not allowed here.`, buttons: [],
          mentions: [from], action: { type: 'deleteCurrent' } }; }
      if (isGroup && g?.antibadword === true && !isAdmin && /\b(fuck|shit|bitch)\b/i.test(raw)) { modQ('antibadword', 'delete');
        return { text: `🤬 @${from.split('@')[0]} mind your language.`, buttons: [],
          mentions: [from], action: { type: 'deleteCurrent' } }; }
      if (isGroup && g?.antitag === true && !isAdmin && mentions.length >= 5) {
        const n = bumpWarn(g, from); modQ('antitag', n >= warnLimitOf(g) ? 'kick' : 'warn+delete', n);
        const limit = warnLimitOf(g); this.save();
        if (n >= limit) { clearWarn(g, from); this.save();
          return { text: `🚫 @${from.split('@')[0]} mass-tagging — kicked at ${limit} warnings.`,
            buttons: [], mentions: [from],
            actions: [{ type: 'deleteCurrent' }, { type: 'participants', op: 'remove', targets: [from] }] }; }
        return { text: `🏷️ @${from.split('@')[0]} mass-tagging is not allowed. Warning ${n}/${limit}.`,
          buttons: [], mentions: [from], action: { type: 'deleteCurrent' } };
      }
      if (isGroup && g?.antigm === true && !isAdmin && (mentions.length >= 10 || /@(everyone|all|group)\b/i.test(raw))) { modQ('antigm', 'delete');
        return { text: `🚫 @${from.split('@')[0]} group-mention spam is not allowed here.`, buttons: [],
          mentions: [from], action: { type: 'deleteCurrent' } }; }
      if (isGroup && g?.antigst === true && !isAdmin && msgKind === 'groupstatus') { modQ('antigst', 'delete');
        return { text: '', buttons: [], mentions: [], action: { type: 'deleteCurrent' } }; }
      if (isGroup && g?.antistatusmention === true && !isAdmin && statusMention) { modQ('antistatusmention', 'delete');
        return { text: `🚫 @${from.split('@')[0]} status mentions are not allowed here.`, buttons: [],
          mentions: [from], action: { type: 'deleteCurrent' } }; }
      if (isGroup && g?.antiviewonce === true && !isAdmin && msgKind === 'viewonce') { modQ('antiviewonce', 'delete');
        return { text: `👁️ @${from.split('@')[0]} view-once media is not allowed here.`, buttons: [],
          mentions: [from], action: { type: 'deleteCurrent' } }; }
      if (isGroup && g?.antisticker === true && !isAdmin && msgKind === 'sticker') { modQ('antisticker', 'delete');
        return { text: `🚫 @${from.split('@')[0]} stickers are not allowed here.`, buttons: [],
          mentions: [from], action: { type: 'deleteCurrent' } }; }
      if (isGroup && g?.antibot === true && msgKind === 'bot') { modQ('antibot', 'delete');
        return { text: '', buttons: [], mentions: [], action: { type: 'deleteCurrent' } }; }
      if (isGroup && g?.antitagadmin === true && !isAdmin && mentions.length &&
          (g.admins || []).some(id => mentions.includes(id))) { modQ('antitagadmin', 'delete');
        return { text: `🚫 @${from.split('@')[0]} do not tag admins.`, buttons: [],
          mentions: [from], action: { type: 'deleteCurrent' } }; }
      const fmap = { ...filterMap(this.db, isGroup ? 'group' : 'dm'),
        ...filterMap(this.db, 'chat', chat) };
      if (msgKind === 'image' && resolveSetting(this.db, 'autosticker', { chat: isGroup ? chat : '' }).value)
        return { text: '', buttons: [], mentions: [], action: { type: 'sticker' } };
      const fhit = resolveSetting(this.db, 'autoreply').value === false ? null
        : Object.entries(fmap).find(([kw]) =>
        new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(raw));
      if (fhit && !isOwnerEarly) return { text: fhit[1], buttons: [], mentions: [] };
      const afkHit = mentions.map(id => this.db.users[id]).find(u => u?.afk);
      if (afkHit) return { text: `💤 ${afkHit.name} is AFK: ${String(afkHit.afk).replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]+/g, ' ').slice(0, 200)}`, buttons: [], mentions };
      // Typed form answers (retap: plain answers were ignored —
      // only button payloads advanced .nativeform). An open
      // form for THIS person in THIS chat claims their plain
      // text before games/natural routing; cancel stops it.
      // No-prefix game answers: active scramble/maths/trivia in this chat.
      cleanGameChat(this.db, chat, from);
      const gstate = this.db.games[chat] || {};
      if (gstate.scramble && /^[a-z]+$/i.test(raw))
        return this._handle({ from, name, chat, text: `.scramble ${raw}`, mentions, isGroup, isAdmin, botAdmin, botJid });
      if (this.db.math[chat || from] && /^-?\d+$/.test(raw))
        return this._handle({ from, name, chat, text: `.ans ${raw}`, mentions, isGroup, isAdmin, botAdmin, botJid });
      if (gstate.trivia && /^[a-d]$/i.test(raw))
        return this._handle({ from, name, chat, text: `.trivia ${raw}`, mentions, isGroup, isAdmin, botAdmin, botJid });
      // Hybrid natural router: exact natural phrasing -> registry command.
      // Manipulation guard first, never bypassed.
      const nat = naturalRoute(raw);
      if (nat && classifyIntent(raw).intent !== 'economy_manipulation')
        return this._handle({ from, name, chat, text: `.${nat.cmd} ${nat.arg}`.trim(), mentions, isGroup, isAdmin, botAdmin, botJid });
      const wantAI = raw.length > 1 && ((this.db.settings.chatbotpm && !isGroup) ||
        (this.db.settings.autoai && isGroup && botJid && mentions.includes(botJid)));
      if (wantAI && !isOwnerEarly) {
        // Intent quantization gate: manipulation hard-refused + logged before
        // any provider call; support queued + graded, never executed.
        const cls = classifyIntent(raw);
        logIntent(this.db, from, raw, cls); this.save();
        if (cls.intent === 'economy_manipulation')
          return { text: REFUSAL, buttons: [], mentions: [] };
        if (cls.intent.startsWith('support')) {
          ensureIntent(this.db);
          const t = createTicket(this.db, { from, intent: cls.intent,
            grade: gradeSupport(raw), text: raw, lastCmd: this.db.lastCmd?.[from] || '' });
          this.save();
          return { text: `🛟 Ticket #${t.id} — ${ticketLabel(cls.intent)} (${t.grade}) queued. Track it: .ticket ${t.id}`, buttons: [], mentions: [] };
        }
        return aiChat(this, raw.replace(/@\d+/g, '').trim() || raw)
          .then(out => out ? { text: `🤖 ${out}`, buttons: [], mentions: [] } : null)
          .catch(() => null);
      }
      return null;
    }
    let cmd = m[1].toLowerCase(), arg = (m[2] || '').trim();
    touchLastCmd(this.db, from, '.' + cmd);
    let args = arg.split(/\s+/).filter(Boolean);
    if (cmd === 'admin') cmd = 'adminpanel'; // .admin = dashboard; .gcsettings = toggles
    // Two-word forms resolve: ".list online" -> .listonline (owner live).
    if (!findCommand(cmd) && args[0] && findCommand(cmd + args[0].toLowerCase())) {
      cmd = cmd + args[0].toLowerCase();
      args = args.slice(1); arg = args.join(' ');
    }
    // Selfreply runs a bot-account command AS the owner, but pushName
    // is the bot's ("cutyp rebirth") — never rename the owner record
    // with it (live: syndicate Boss displayed the bot name).
    const u = this.user(from, selfCmd ? '' : name);
    if (!selfCmd && name && this.owner && from === this.owner
        && name !== this.botName && name !== this.db.settings?.botName
        && !(this.botJid && from === this.botJid))
      (this.db.settings ??= {}).ownerName = String(name).slice(0, 64);
    const isTrueOwner = !!(this.owner && from === this.owner);
    const isOwner = isTrueOwner || this.db.sudo.includes(from);
    if (this.db.stopped && !isOwner && cmd !== 'ping') return null; // owner stop is sticky
    const R = (text, buttons = []) => { this.save(); return { text, buttons }; };
    // Scenedelta9 refusal doors: commit, state-aware, quick-menu
    // mirrors buttons (anti-mix: list rides, buttons are the doors).
    const doorReply = (text, doors, title) => { this.save();
      const clean = doors.filter(Boolean)
        .filter((d, i, all) => all.findIndex(x => x.id === d.id) === i).slice(0, 3);
      return { text, buttons: clean, exactButtons: true,
        list: { title, sections: [{ title: 'Select — applied at once',
          rows: clean.map(d => ({ id: d.id, title: d.label,
            description: d.why || '' })) }] } }; };
    // Exact ready second (scenedelta14): "~HH:MM" hid up to 59s of
    // the sentence the waitText beside it already names exactly.
    const readyClock = left => `⏰ Ready ${new Date(now() + left)
      .toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit',
        second: '2-digit', hour12: true, timeZone: 'Africa/Lagos' })} WAT.`;
    const workDoor = () => this.cool(u, 'work', H) ? null
      : { label: '🧑‍💼 Work a shift', id: '.work', why: 'Wages now, no waiting' };
    const dailyDoor = () => this.cool(u, 'daily', 20 * H) ? null
      : { label: '🎁 Claim daily', id: '.daily', why: 'Refill is ready now' };
    const depositDoor = () => u.wallet > 0
      ? { label: '🏦 Deposit all', id: '.deposit all',
          why: 'Pocket safe from robbers while you wait' } : null;
    const trainDoor = { label: '🏋️ Train all', id: '.trainall',
      why: 'Stronger before the clock clears' };
    const rivalDoor = { label: '🏆 Rival your size', id: '.leaderboard',
      why: 'Someone who can be hit now' };
    const storyDoor = { label: '📖 Story', id: '.story',
      why: 'Progress that needs no clock' };
    // Scenedelta42: classic .math/.ans walls exact — live
    // round re-shown never rerolled, waiting prize + seconds
    // on every wall, settle buttons-only for deed narration.
    const mathTierDoor = k => { const v = MATH_TIERS[k]; return {
      label: `🧮 ${v.label}`, id: `.math ${k}`,
      why: `Win ${fmt(v.prize)}–${fmt(v.prize + v.speedBonus)} in ${Math.round(v.durationMs / 1000)}s` }; };
    const mathDoors = [{ label: '🧮 Classic ₦25,000', id: '.math',
        why: 'First correct in 90s takes it' },
      mathTierDoor('easy'), mathTierDoor('impossible')];
    const mathGameOf = key => { const g = this.db.math?.[key];
      return g && typeof g === 'object' && !Array.isArray(g)
        && Number.isFinite(g.ans) && Number.isFinite(g.at)
        && Number.isFinite(g.durationMs) && g.durationMs > 0
        && Number.isFinite(g.prize) && g.prize >= 0 ? g : null; };
    const mathLeft = g => Math.max(0,
      Math.ceil((g.durationMs - (now() - g.at)) / 1000));
    const mathWait = g => g.speedBonus
      ? `${fmt(g.prize)}–${fmt(g.prize + g.speedBonus)}`
      : fmt(g.prize);
    const mathPrompt = g => typeof g.prompt === 'string' && g.prompt
      ? g.prompt : 'the standing question';
    const mathStreak = () => { const st = u.streaks?.maths;
      return st && typeof st === 'object'
        ? Math.min(100000, Math.floor(Number(st.cur)) || 0) : 0; };
    const mathLiveHead = g =>
      `🧮 *[${String(g.label || 'Classic').toUpperCase()}] MATH* still live — ${mathLeft(g)}s left, ${mathWait(g)} waiting${g.speedBonus ? ' (faster = bigger speed bonus)' : ''}, streak 🔥${mathStreak()} riding.\n*${mathPrompt(g)} = ?*\nAnswer with .ans <number> — first correct takes it, no stake lost if the clock wins.`;
    const mathSettle = (text, doors) => { const out = R(text,
      doors.filter(Boolean).slice(0, 3)); out.exactButtons = true;
      return out; };
    const trailing = (max, what, usage) => args.length > max
      ? R(`⚠️ Extra “${args.slice(max).join(' ').slice(0, 40)}” — nothing ${what}. Usage: ${usage}`) : null;
    const PHYSICAL = ['work','rob','clash','heist','shoot','joint','mine','fish','drill','clockin','duel','explore','travel','whereami','flee','nuke','raid','market','supply','territory','profession','mercenary','job','shift','cultivate','breakthrough','story','contracts'];
    if (liveUntil(u.jailUntil) && PHYSICAL.includes(cmd))
      return doorReply(`🚔 *JAIL* — ${u.name} is behind bars, ${waitText(u.jailUntil - Date.now())} left on the sentence. No ${cmd} from a cell. Bail is ${fmt(jailBailOf(u.jailBail))} — pay it and walk now, an ally can post \`.court bail @you\`, or serve it out while evidence and heat decay:`,
        [{ label: `⚖️ Post bail ${fmt(jailBailOf(u.jailBail))}`, id: '.court bail',
           why: 'Walk out now' },
         { label: '👁️ Watchlist', id: '.court watchlist', why: 'See who is watching' },
         depositDoor()], '🚔 Jail doors');
    if (liveUntil(u.icuUntil) && PHYSICAL.includes(cmd))
      return doorReply(`🏥 *ICU* — ${u.name} is in a hospital bed, ${waitText(u.icuUntil - Date.now())} left until discharge. No ${cmd} from a bed — discharge yourself now, or an ally pays \`.icu visit @you\` to spring you:`,
        [{ label: '🏥 Discharge now', id: '.icu discharge', why: 'Back on your feet' },
         depositDoor(), storyDoor], '🏥 ICU doors');
    // servercap29: engine mention doors read existing operatives
    // only. this.user(@stranger) seeded a fresh 100k Player, so
    // .give minted an alt wallet, .rob/.clash/.shoot started the
    // newbie-shield clock before they ever played, and
    // .profile/.titles showed Peace/stranger a seeded net worth.
    const target = () => mentions[0] ? existingOperative(this, mentions[0]) : null;
    const noAccount = door => R(`👤 They have no account here yet — never played, so nothing was done. Their own first command creates their account. Usage: ${door}`);
    if (modeOf(this.db) === 'self' && !isOwner) return null;
    if (isGroup && this.db.groups[chat]?.bangroup === true && !isOwner && cmd !== 'bangroup') return null;
    if (isGroup && this.db.groups[chat]?.onlyadmin === true && !isAdmin && !isOwner) return null;
    // UX23 exact doors: .help/.menu extra tokens were ignored
    // (.help wallet banana, .menu economy 2 banana showed pages).
    // Valid: bare, .help <cmd>, .menu me, .menu/.help <cat|all|galaxy> [page].
    if (cmd === 'help' || cmd === 'menu') {
      const a0 = (args[0] || '').toLowerCase().replace(/^\./, '');
      const pageDoor = args.length === 2 && /^\d+$/.test(args[1]) &&
        (CATEGORIES.includes(a0) || a0 === 'all' || (cmd === 'menu' && a0 === 'galaxy'));
      const okDoor = !args.length || pageDoor ||
        (args.length === 1 && !(cmd === 'menu' && /^\d+$/.test(a0)));
      if (!okDoor)
        return R(`⚠️ Extra “${(args.length === 1 ? args : args.slice(1)).join(' ').slice(0, 40)}” — nothing shown. Usage: .${cmd}${cmd === 'menu' ? ' [me|<category> [page]|all [page]]' : ' [<command>|<category> [page]]'}`);
    }
    if (cmd === 'help' && !arg) {
      // Contextual help (item 16): state first — broke/wanted/
      // injured/clan/travelling/cultivating — doors tuned to it.
      this.save();
      return contextualHelp(this.db, u, from, chat);
    }
    if (cmd === 'help' && arg) {
      const want = arg.trim().toLowerCase().replace(/^\./, '').split(/\s+/)[0];
      const meta = META_ALL.get(want);
      if (meta) {
        // Scenedelta4 help family: a command card teaches how to
        // AIM it (tag / reply / name — universal targeting seam)
        // and ends with growth doors explaining why, not a flat
        // usage receipt with a duplicated example line.
        const usage = meta.usage || '.' + meta.name;
        const lines = [`❓ *.${meta.name}* — ${meta.desc}`,
          `Usage: ${usage}`,
          `Category: ${meta.category}${meta.aliases?.length ? ' · also: ' + meta.aliases.map(a => '.' + a).join(' ') : ''}`];
        if (isTargetCommand(want, meta)) {
          // Prefix before the @ in usage carries subcommand doors
          // (.clan invite @member -> .clan invite Ada), never a
          // bare .clan @name that would bounce.
          const at = usage.match(/^(\.[a-z0-9_]+(?:\s+[a-z0-9_-]+)*)\s+@\w+/i);
          const base = at ? at[1] : '.' + meta.name;
          lines.push('🎯 *Aim it three ways:*',
            `│ Tag: ${base} @name — pick them from the @ list`,
            `│ Reply: reply to their message with ${base}`,
            `│ Name: ${base} Ada — a known name works too`);
        }
        if (/reply to (an? )?(image|photo|video|media|sticker|audio)/i
            .test(`${meta.desc} ${usage}`))
          lines.push('🖼️ *Aim it at media:* reply to an image, ' +
            `video or sticker with .${meta.name} — ` +
            'the replied media is the input, no link needed.');
        const grow = meta.name === 'wallet' || meta.name === 'balance'
          ? ['💰 Pocket cash is robbable; banked cash is not.',
             '│ .deposit all protects it in the vault — ' +
             'withdraw when you are ready to spend.']
          : ['rob', 'clash', 'shoot', 'joint'].includes(meta.name)
          ? ['⚔️ Before you risk it: bank pocket cash first ' +
             '(.deposit all) to protect savings from robbers,',
             '│ and .topmembers shows rivals worth your size.']
          : meta.name === 'sticker'
          ? ['🎒 Save the good ones: reply to an image with ' +
             '.stickerpack add to collect it in your pack.']
          : meta.category === 'economy'
          ? ['🌱 Grow first: .daily claims a refill reward, ' +
             '.work earns wages, .shop turns cash into power.']
          : meta.category === 'jianghu'
          ? ['🌌 Grow first: .cultivate gathers qi toward ' +
             'the next gate; .galaxy shows the whole world.']
          : meta.category === 'group'
          ? ['🛡️ Run the room: .gcsettings shows every ' +
             'protection toggle and what each one guards.']
          : [`🧭 More like this: .menu ${meta.category} lists ` +
             'the family; .find <words> finds a door by intent.'];
        lines.push(...grow);
        const applyRows = [
          ...(u.wallet > 0
            ? [{ id: '.deposit all', title: '🏦 Deposit all',
                 description: 'Bank pocket cash — safe from robbers' }]
            : [{ id: '.daily', title: '🎁 Claim daily',
                 description: 'Refill reward straight into pocket' }]),
          { id: '.work', title: '💼 Work a shift',
            description: 'Earn wages now' },
          ...(meta.name === 'sticker'
            ? [{ id: '.stickerpack mine', title: '🎒 My pack',
                 description: 'Stickers you have collected' }]
            : [{ id: '.quicktrade', title: '⚡ Quick Trade',
                 description: 'Buy what you can afford now' }]),
          { id: `.menu ${meta.category}`, title: '🥷 Category',
            description: `Every ${meta.category} door` }];
        const out = R(lines.join('\n'),
          applyRows.slice(0, 3).map(r => ({ label: r.title, id: r.id })));
        out.exactButtons = true;
        out.list = { title: '📋 Quick doors', sections: [
          { title: 'Grow — applied at once', rows: applyRows }] };
        return out;
      }
      if (!CATEGORIES.includes(want) && want !== 'galaxy' && want !== 'all')
        return R(`⚠️ No command “${want}” — .menu all lists every command, .help <command> explains one.`,
          [{ label: '📋 All commands', id: '.menu all' }, { label: '🥷 Menu', id: '.menu' }]);
    }
    const browsePage = cmd === 'menu'
      ? (arg.trim().toLowerCase().match(/^browse(\d*)$/) || [])[1] : undefined;
    if (cmd === 'menu' && (!arg || browsePage !== undefined)) {
      const style = menuStyleOf(u, this.db.groups[chat] || {});
      if (style === 4 || browsePage !== undefined) {
        // Browse: native single-select ALONE (anti-mix law). 18
        // categories, 10-row cap: 9 categories + next-page row,
        // every category reachable (.menu browse2, browse3…).
        const per = 9, pages = Math.ceil(CATEGORIES.length / per);
        const page = Math.min(pages, Math.max(1,
          parseInt(browsePage || '1', 10) || 1));
        const rows = CATEGORIES.slice((page - 1) * per, page * per)
          .map(c => ({ id: `.menu ${c === 'jianghu' ? 'galaxy' : c}`,
            title: c === 'jianghu' ? '🌌 galaxy' : c,
            description: `${ALL_COMMANDS.filter(x => x.category === c).length} commands — tap to open` }));
        if (page < pages) rows.push({ id: `.menu browse${page + 1}`,
          title: `➡️ More categories (${page + 1}/${pages})`,
          description: 'Next page of the native list' });
        else if (pages > 1) rows.push({ id: '.menu browse',
          title: '⬅️ First page', description: 'Back to page 1' });
        return { text: `🥷 *Peace-xmd — Browse* (page ${page}/${pages})\nPick a category from the list. Full index: .menu all · styles: .menustyle 1|2|3|4`,
          buttons: [], exactButtons: true,
          list: { title: '📋 Categories', sections: [{ title: 'Browse — tap a category', rows }] } };
      }
      if (style === 1) return R(['🎛️ *Peace-xmd — Compact*',
        ...CATEGORIES.map(c => `${c === 'jianghu' ? '🌌 galaxy' : c} (${ALL_COMMANDS.filter(x => x.category === c).length}) — .menu ${c === 'jianghu' ? 'galaxy' : c}`),
        '.menustyle 2 full · 3 card'].join('\n'), ['.menu economy', '.menu galaxy', '.menustyle 3']);
      if (style === 2) return R(['🎛️ *Peace-xmd — Full* (top per category, .menu <category> for all)',
        ...CATEGORIES.flatMap(c => [`*${c === 'jianghu' ? 'galaxy' : c}*`,
          ...ALL_COMMANDS.filter(x => x.category === c).slice(0, 8).map(x => `.${x.name} — ${String(x.desc || '').slice(0, 44)}`)]),
        '.menustyle 1 compact · 3 card'].join('\n'), ['.menu economy', '.menustyle 1']);
    }
    if (cmd === 'menu' && arg.trim().toLowerCase() === 'me') {
      this.save();
      return personalMenu(this.db, u, from, chat);
    }
    if (cmd === 'menu' || cmd === 'help') {
      const out = menuReply({ category: arg, prefix, name: u.name,
        personal: !arg ? { recent: (u.recent || []).slice(0, 3),
          favs: favsOf(u).slice(0, 3),
          next: bestNext(this.db, u, from) } : null,
        uptimeSec: (Date.now() - (this.startedAt || Date.now())) / 1000,
        mode: modeOf(this.db), emphasis: emphasisOf(this.db, chat, from) });
      this.save(); return out;
    }
    if (HEAVY.has(cmd) && !isOwner && !this.heavyLimiter.allow(from)) {
      const retryS = Math.max(1, Math.ceil(this.heavyLimiter.retryAfterMs(from) / 1000));
      return R(`🐢 *Rate limit* — heavy commands (AI/media/downloads) are capped at 6/min so the bot stays alive for everyone. Retry in ${retryS}s. Light doors stay open meanwhile:`,
        [{ label: '💰 Wallet', id: '.wallet' }, { label: '🧭 Best next move', id: '.nextmove' }, { label: '🥷 Menu', id: '.menu' }]);
    }
    if ((['clash','shoot'].includes(cmd) && args.every(a => /^@/.test(a))) || (cmd === 'joint' && args.every(a => /^@/.test(a) || /^(accept|decline)$/i.test(a))) || (cmd === 'heist' && findVault(args[0]) && (args.length === 1 || (findVault(args[0]).id === 'enugu' && args.length === 2))) || (cmd === 'rob' && args.every(a => /^@/.test(a) || /^vault$/i.test(a)))) u.attackedFirst = true;
    if (['deposit','dep','depositall','depall'].includes(cmd) && liveUntil(u.depositSanctionUntil))
      return doorReply(`⛔ *DEPOSIT SANCTION* — the bank door is shut for ${waitText(u.depositSanctionUntil - Date.now())} after your bust, so pocket ${fmt(u.wallet)} stays exposed to robbers. Doors still open: seal it in the clan vault (heats your syndicate), spend it before someone takes it, or wait out the sanction:`,
        [{ label: '🔐 Clan vault deposit all', id: '.clan vault deposit all',
           why: 'Seals the pocket while sanctioned' },
         { label: '🛒 Spend it', id: '.shop', why: 'Cash to power, nothing to rob' },
         { label: '👁️ Watchlist', id: '.court watchlist', why: 'See who is watching' }],
        '⛔ Sanction doors');
    const quarantinedHit = QUARANTINED.find(q => q.name === cmd);
    if (quarantinedHit && !findCommand(cmd))
      return R(`⛔ *.${cmd}* was quarantined at boot ` +
        `(${quarantinedHit.problems.join(', ')}) — it is not ` +
        'running, and nothing was done. Owner: .delivery contract',
        [{ label: '📜 Contract', id: '.delivery contract' },
          { label: '🥷 Menu', id: '.menu' }]);
    const entry = findCommand(cmd);
    const sub0 = (args[0] || '').toLowerCase();
    const seasonOwned = entry && ((entry.name === 'season' && cmd === 'season' && sub0 !== 'advance') ||
      (entry.name === 'pass' && cmd === 'pass' && !['claim', 'vip', 'chest', 'status'].includes(sub0)));
    if (seasonOwned) cmd = entry.name;
    if (entry && !seasonOwned) {
      if (entry.ownerOnly && !isOwner) return R('Owner only.');
      if (entry.trueOwnerOnly && !isTrueOwner) return R('True owner only.');
      if (entry.ownerOrAdmin && !isOwner && !isAdmin)
        return R('Owner/admin only.');
      if (entry.groupOnly && !isGroup) return R('Group only command.');
      if (entry.adminOnly && !isAdmin && !isOwner) return R('Admins only.');
      if (entry.adminOnly && isGroup && !botAdmin) return R('Make Peace-xmd an admin first.');
      // Display/no-arg doors: an extra token used to be ignored and
      // the door executed anyway (.restart banana restarted).
      const NO_ARG = ['dice','coinflip','truth','dare','wyr','joke','quote','advice','pickup','waifu','neko','husbando','uuid','time','runtime','owner','repo','notes','grouplink','groupinfo','admins','stats','restart','channel',
        // Pack display/action doors (handlers take no argument):
        'news','arcade','alive','device','totalgc','foreigners','requests','listonline','inactive','topmembers','listinactive','sudolist','banlist','allvar','privacy','blocklist',
        'sticker','toimg','viewonce','approveall','rejectall','pin','unpin','clearchat','transcribe','hdimage','cleartmp','leavegc','fullpp','save',
        // Jianghu/novel display/action doors (handlers take no argument):
        'galaxy','cultivator','cultivate','breakthrough','explore','contracts','cook','aura','hiddenquest','transform','evolve','attrs','quests','shift','worktable','manasteel',
        // Careers/workloops/living display/action doors (handlers take no argument):
        'career','clockin','paycheck','resign','activeworks','depositall','club',
        'crafts','mastery','craftsmen','world','supply','nextmove',
        'grouplock','groupunlock','groupunmute',
        // Remaining pack no-arg action/display doors (handlers take no argument):
        'vcf','squidjoin','lawyer','breakup','acceptpartner','rejectpartner',
        'gamestats','topgames','myaccounts','fbanlist','fedlog','community',
        'permissions','rankxp','listfilters','partner','friends','guide',
        'menu2','creator','tagme','getschedule','rest',
        // UX21: jianghu body/foundation + display doors (no argument):
        'consolidate','bodytrain','bodybreakthrough','blessing',
        'home','totalmembers','pulse','tickets','guessflag','hintflag',
        // UX24: body constitution display door (no argument):
        'constitution',
        // UX25: ocr/update doors (handlers take no argument):
        'ocr','update'];
      if (NO_ARG.includes(entry.name) && args.length)
        return doorReply(`⚠️ Extra “${args.join(' ').slice(0, 40)}” — .${entry.name} takes no argument, nothing shown or done, nothing rolled or changed. Usage: .${entry.name} — bare door below applies at once:`,
          [{ label: `▶️ .${entry.name}`, id: `.${entry.name}`, why: 'Bare command, applied at once' },
           { label: '📖 Help', id: `.help ${entry.name}`, why: 'What this door does' }], '▶️ Bare door — applied at once');
      const wmode = isGroup ? (this.db.groups[chat]?.worldMode || communityModeForChat(this.db, chat) || 'blend') : 'blend';
      const denied = modeDenies(wmode, entry.name, entry.category, args[0], entry.capability);
      if (denied) return R(`🌍 This group is *${profileOf(wmode).name}* mode — ${denied} capability locked here, nothing done. Admin preview/change: .worldmode blend|real|galaxy`);
      // ONE AI gate (whole-system audit): every AI-category command
      // is intent-classified before any provider call — .ai/.gemini/
      // .blackbox etc. cannot bypass manipulation refusal/support
      // ticketing by calling a provider directly. Exempt doors carry
      // their own gate: support/suggest queue, aiask/assistant
      // classify+refuse+explain themselves, intent/aiprovider are
      // owner diagnostics whose arg is the thing being classified.
      if ((entry.category === 'ai' || entry.name === 'ai') && arg &&
          !['support', 'suggest', 'aiask', 'assistant', 'intent', 'aiprovider'].includes(entry.name)) {
        const cls = classifyIntent(arg);
        logIntent(this.db, from, arg, cls);
        if (cls.intent === 'economy_manipulation') { this.save(); return R(REFUSAL); }
        // Local fact first: a question local knowledge answers is
        // never a support ticket (zero tokens, no queue spam).
        if (cls.intent === 'support_question') {
          const fact = resolveFact(this.db, arg);
          if (fact.tier <= 2) return R(`🧠 ${fact.text}`);
        }
        if (cls.intent.startsWith('support')) {
          ensureIntent(this.db);
          const t = createTicket(this.db, { from, intent: cls.intent,
            grade: gradeSupport(arg), text: arg, lastCmd: '.' + cmd });
          this.save();
          return R(`🛟 Ticket #${t.id} — ${ticketLabel(cls.intent)} (${t.grade}) queued. Track it: .ticket ${t.id}`);
        }
      }
      const out = entry.run({ peace: this, u, from, name: u.name, chat, arg, args, cmd,
        mentions, quotedFrom, isOwner, isTrueOwner, isGroup, isAdmin, botAdmin, botJid,
        // Group metadata (participants) for member-list doors —
        // ahmedgaps read ctx.meta for months but nobody passed it,
        // so .kickall/.inactive/.gfilter always saw zero members.
        meta });
      return Promise.resolve(out).then(r => { this.save(); return r; });
    }

    const wmode2 = isGroup ? (this.db.groups[chat]?.worldMode || communityModeForChat(this.db, chat) || 'blend') : 'blend';
    const denied2 = modeDenies(wmode2, cmd, 'economy');
    if (denied2) return R(`🌍 This group is *${profileOf(wmode2).name}* mode — ${denied2} capability locked here, nothing done. Admin: .worldmode blend|real|galaxy`);
    if (['ping','stop','register','wallet','balance','bal','bank','inventory','inv','land','garage','quicktrade','hq','military'].includes(cmd) && args.length)
      return R(`⚠️ Extra “${args.join(' ').slice(0, 40)}” — .${cmd} takes no argument, nothing changed or shown. Usage: .${cmd}`);
    switch (cmd) {
      case 'ping': {
        const up = Math.floor((Date.now() - this.startedAt) / 60000);
        return R(`🏓 Peace-xmd alive · ${ALL_COMMANDS.length.toLocaleString()} commands · mode ${modeOf(this.db)} · up ${up >= 60 ? Math.floor(up / 60) + 'h ' + (up % 60) + 'm' : up + 'm'}\nTry .menu · .daily · .nextmove`, ['.menu', '.daily', '.nextmove']);
      }
      case 'stop': if (!isOwner) return R('Owner only.'); this.db.stopped = true; return R('🛑 Stopped. Owner: .start to resume.');
      case 'start': {
        // Owner stop is sticky and .start resumes it; for everyone
        // else (and the owner while running) .start is the
        // first-60s onboarding tour (item 14).
        if (isOwner && this.db.stopped) {
          if (args.length)
            return R(`⚠️ Extra “${args.join(' ').slice(0, 40)}” — nothing resumed. Bare .start resumes Peace-xmd.`);
          this.db.stopped = false;
          return R('▶️ Peace-xmd running.');
        }
        return onboardingReply(this.db, u, from, arg);
      }
      case 'register': return R(`✅ Registered, ${u.name}. Starter ${fmt(100000)} in wallet. First 60 seconds: .start — then .daily, .shop, .home`, [{ label: '🌱 Start tour', id: '.start' }, { label: '🎁 Daily', id: '.daily' }, { label: '🛒 Shop', id: '.shop' }]);
      case 'help': { const helpOut = R([
        '🥷 *Peace-xmd* — economy & fun',
        '💰 .wallet .bank .deposit <amt|all> .withdraw <amt|all> .give @user <amt>',
        '🎁 .daily .weekly .work .rob @user .slots <bet> .math .heist',
        '🛒 .shop [weapons|defence|tools|land] .buy <id> [qty] .inventory',
        '🏠 .land .rent  ⚔️ .hire <unit> [qty|all] .trainall .hq .clash @user',
        '⛏️ .mine .fish .drill  🏆 .leaderboard .profile .level',
      ].join('\n'), ['.daily', '.shop', '.wallet', '.math']);
        helpOut.list = { title: '📋 Quick doors', sections: [
          { title: 'Economy', rows: [
            { id: '.wallet', title: '💰 Wallet', description: 'Pocket, bank, net worth' },
            { id: '.daily', title: '🎁 Daily', description: 'Claim today\'s reward' },
            { id: '.work', title: '💼 Work', description: 'Earn wages' },
            { id: '.bank', title: '🏦 Bank', description: 'Vault balance' } ] },
          { title: 'Shop & play', rows: [
            { id: '.shop', title: '🛒 Shop', description: 'Weapons, defence, tools, land' },
            { id: '.quicktrade', title: '⚡ Quick Trade', description: 'Affordable now' },
            { id: '.inventory', title: '🎒 Inventory', description: 'What you own' },
            { id: '.menu', title: '🥷 Menu', description: 'Every category' } ] } ] };
        return helpOut; }
      case 'wallet': case 'balance': case 'bal': case 'bank': {
        // Galaxy wallet card beating the Septorch benchmark: dense
        // text + code-rendered SVG image (adapter ffmpeg PNG, caption
        // fallback). Was plain 5 lines, never wired — owner live.
        const j = u.jianghu || {};
        const nw = netWorthOf(this.db, from, u);
        const landVal = nw.land, assets = nw.assets;
        const clanVaultGang = nw.gang, clanVault = nw.clanVault;
        const netWorth = nw.total;
        const career = CAREERS.find(c => c.id === u.career?.id);
        const heat = heatOf(u);
        const depAmt = Math.max(1000, Math.floor(u.wallet / 5 / 1000) * 1000);
        const withAmt = Math.max(1000, Math.floor(u.bank / 5 / 1000) * 1000);
        const btns = [];
        if (u.wallet > 0) btns.push({ label: '🏦 Deposit All', id: '.deposit all' },
          { label: `🏦 Deposit ${fmt(Math.min(depAmt, u.wallet))}`, id: `.deposit ${Math.min(depAmt, u.wallet)}` });
        if (u.bank > 0) btns.push({ label: '💸 Withdraw All', id: '.withdraw all' },
          { label: `💸 Withdraw ${fmt(Math.min(withAmt, u.bank))}`, id: `.withdraw ${Math.min(withAmt, u.bank)}` });
        btns.push({ label: '🌌 Galaxy', id: '.galaxy' }, { label: '🛒 Shop', id: '.shop' });
        const isBalance = cmd !== 'wallet';
        const liquid = (Number(u.wallet)||0) + (Number(u.bank)||0);
        const sealed = (Number(u.safe)||0) + (Number(clanVault)||0);
        const text = isBalance ? [
          galaxyHeader('Galaxy Bank'),
          '┌─ム 🏦 𝗚𝗔𝗟𝗔𝗫𝗬 𝗕𝗔𝗡𝗞 · balance',
          `│ *${goldName(u, from)}* · Lv ${u.level} · ${tierOf(netWorth)}`,
          `│ 🏦 Bank balance ${fmt(u.bank)} — vault, safe from robbers`,
          `│ 💰 Pocket ${fmt(u.wallet)} — spendable, robbable (deposit to protect it)`,
          `│ 💧 Liquid ${fmt(liquid)} (pocket + bank) · 🔐 Sealed ${fmt(sealed)} (safe + clan vault)`,
          `│ 🏠 Assets ${fmt(assets)} · Σ Net worth ${fmt(netWorth)} ≈ $${Math.round(netWorth / 1550).toLocaleString('en-NG')}`,
          '│ ▶ Deposit pocket cash before robbers find it · withdraw when you move',
          '╰──────────────────╯',
        ].join('\n') : [
          galaxyHeader('Galaxy Treasury'),
          '┌─ム 🌌 𝗚𝗔𝗟𝗔𝗫𝗬 𝗪𝗔𝗟𝗟𝗘𝗧 · economy',
          `│ 🌌 Realm: ${realmName(this.db, this.currentScope(), chat)} — each realm its own wallet (.myaccounts)`,
          `│ *${goldName(u)}*${displayTitle(cleanAssignedTitle(this.db.titles?.[from], from, this.owner), earnedTitles(u, netWorth, { firstForbes: firstForbesOf(this.db, this.currentScope()) === from })) ? ' · ' + displayTitle(cleanAssignedTitle(this.db.titles?.[from], from, this.owner), earnedTitles(u, netWorth, { firstForbes: firstForbesOf(this.db, this.currentScope()) === from })) : ''} · Lv ${u.level} · ${u.xp} XP${career ? ` · ${career.icon} ${career.name}` : ''}`,
          `│ 💰 Wallet ${fmt(u.wallet)} — pocket cash, spendable, robbable`,
          ...(u._stateRepaired?.length ? [`│ ⚠️ State repaired: ${u._stateRepaired.join(', ')} was corrupted and reset — not a balance we can vouch for. Earn again via .daily/.work.`] : []),
          `│ 🏦 Bank ${fmt(u.bank)} — vault, safe from robbers`,
          ...(u.safe ? [`│ 🔐 Safe ${fmt(u.safe)} — locked away`] : []),
          ...(clanVault ? [`│ 🔐 Clan vault ${fmt(clanVault)} — sealed in ${clanVaultGang.name}, immune to nuke/rob/clash (\`.clan vault\`)`] : []),
          `│ 🏠 Assets ${fmt(assets)}${landVal ? ` (land ${fmt(landVal)})` : ''}${nw.galaxy ? ` · 🌌 Galaxy assets ${fmt(nw.galaxy)} (stones/cores/mats at market base)` : ''}`, 
          ...((j.stones || j.qi || j.cores || j.realm) ? [`│ 🌌 Galaxy ${j.stones || 0} stones · ${j.qi || 0} qi · ${j.cores || 0} cores · realm ${j.realm ?? 0} stage ${j.stage ?? 1}`] : []),
          `│ Σ Net worth ${fmt(netWorth)} ≈ $${Math.round(netWorth / 1550).toLocaleString('en-NG')} · ${tierOf(netWorth)}${titleOf(netWorth) ? ' · ' + titleOf(netWorth) : ''}`,
          ...((this.db.supply?.issued||0) ? [`│ 🏦 Supply issued ${fmt(this.db.supply.issued)} · liability ${fmt(this.db.supply.liability||0)} (.mint supply)`] : []),
          `│ 📍 ${locationOf(u).node.name}, ${locationOf(u).node.state}${locationOf(u).enRoute ? ' (en route)' : ''} · 🥵 fatigue ${Math.round(u.fatigue || 0)}/100${u.case ? ' · ⚖️ open case (.court)' : ''}`,
          ...(heat > 0 ? [`│ 🚨 Bounty heat ${heat}% ${'★'.repeat(Math.min(5, Math.ceil(heat / 20)))}${j.bounty ? ` · bounty ${j.bounty}` : ''} · wanted by ${forceTier(heat).name}`] : []),
          ...((u.arrests || u.seizures) ? [`│ 🚔 Record: ${u.arrests || 0} arrest(s) · ${u.seizures || 0} seizure(s)${u.injury ? ` · ICU injury ${u.injury}` : ''}`] : []),
          ...(liveUntil(u.watchlist?.until) ? [`│ 👁️ WATCHLIST tail strike ${Math.min(100, Math.max(1, Math.floor(finN(u.watchlist.strikes, 1))))} · ${waitText(u.watchlist.until - Date.now())} left, intercept odds raised — \`.court watchlist\``] : []),
          ...(liveUntil(u.depositSanctionUntil) ? [`│ ⛔ Deposit sanction ${waitText(u.depositSanctionUntil - Date.now())} left — bank door shut, pocket ${fmt(u.wallet)} exposed (\`.clan vault deposit all\` seals it)`] : []),
          ...(liveUntil(u.jailUntil) ? [`│ 🚔 Jailed ${waitText(u.jailUntil - Date.now())} left · bail ${fmt(jailBailOf(u.jailBail))} \`.court bail\``] : []),
          ...(cloutOf(u) > 0 ? [`│ 🚗 Clout ${cloutOf(u)} · garage ${Object.values(plainObj(u.cars)?u.cars:{}).reduce((a,q)=>a+qtyOf(q),0)} car(s) · upkeep ${fmt(upkeepOf(u))}/day`] : []),
          ...(nw.debts ? [`│ 🏦 Debts/arrears ${fmt(nw.debts)} — .loan · .tax`] : []),
          ...(nw.business ? [`│ 🏪 Business value ${fmt(nw.business)} — .biz collect`] : []),
          '│ ▶ .work .daily .galaxy .shop .rent .cars .nextmove',
          '╰──────────────────╯',
        ].join('\n');
        const out = R(text, btns.slice(0, 6));
        out.exactButtons = true; out.nativeCard = true;
        out.cardTitle = isBalance ? '🏦 Galaxy Balance' : '🌌 Galaxy Wallet';
        const cardData = { name: u.name, level: u.level,
          career: career ? `${career.icon} ${career.name}` : '',
          wallet: u.wallet, bank: u.bank, safe: u.safe || 0,
          clanVault, clanName: clanVaultGang?.name || '', assets,
          land: nw.land, items: nw.items, cars: nw.cars, units: nw.units,
          galaxy: nw.galaxy, netWorth, heat, tier: tierOf(netWorth),
          title: titleOf(netWorth) || '',
          location: `${locationOf(u).node.name}, ${locationOf(u).node.state}`,
          stones: j.stones || 0, qi: j.qi || 0, cores: j.cores || 0,
          realm: j.realm ?? 0, bounty: j.bounty || 0, chaos: j.chaos || 0 };
        out.media = svgMedia(isBalance ? balanceCardSvg(cardData)
          : walletCardSvg(cardData), text);
        return out;
      }
      case 'deposit': case 'dep': {
        { const tr = trailing(1, 'deposited', '.deposit <amount|all>'); if (tr) return tr; }
        if (liveUntil(u.depositSanctionUntil))
          return doorReply(`⛔ *DEPOSIT SANCTION* — the bank door is shut for ${waitText(u.depositSanctionUntil - Date.now())} after your bust, so pocket ${fmt(u.wallet)} stays exposed to robbers. Doors still open: seal it in the clan vault (heats your syndicate), spend it before someone takes it, or wait out the sanction:`,
        [{ label: '🔐 Clan vault deposit all', id: '.clan vault deposit all',
           why: 'Seals the pocket while sanctioned' },
         { label: '🛒 Spend it', id: '.shop', why: 'Cash to power, nothing to rob' },
         { label: '👁️ Watchlist', id: '.court watchlist', why: 'See who is watching' }],
        '⛔ Sanction doors');
        if (args[0] !== 'all' && !/^[1-9]\d*$/.test(args[0] || '')) return R(`Usage: .deposit <amount|all> — '${String(args[0] ?? '').slice(0, 40)}' is not an amount. Nothing deposited.`);
        const amt = args[0] === 'all' ? u.wallet : parseInt(args[0]);
        if (amt <= 0) return R('🏦 Wallet empty — nothing to deposit. Earn first: .daily · .work',
          [{ label: '🎁 Daily reward', id: '.daily' }, { label: '💼 Work', id: '.work' }]);
        if (amt > u.wallet) return R(`That is more than your wallet (${fmt(u.wallet)}). Nothing deposited${u.wallet > 0 ? ' — try .deposit all' : ' — wallet is empty, earn first: .daily'}.`);
        u.wallet -= amt; u.bank += amt;
        recordLedger(this.db, { kind: 'transfer', from: from + ':wallet',
          to: from + ':bank', amount: amt, detail: 'deposit' });
        return R(`🏦 Deposited ${fmt(amt)}. Bank: ${fmt(u.bank)}`);
      }
      case 'withdraw': case 'with': {
        { const tr = trailing(1, 'withdrawn', '.withdraw <amount|all>'); if (tr) return tr; }
        if (args[0] !== 'all' && !/^[1-9]\d*$/.test(args[0] || '')) return R(`Usage: .withdraw <amount|all> — '${String(args[0] ?? '').slice(0, 40)}' is not an amount. Nothing withdrawn.`);
        const freeBank = Math.max(0, u.bank - (u.bankLocked || 0));
        const amt = args[0] === 'all' ? freeBank : parseInt(args[0]);
        if (amt <= 0) return R(u.bankLocked ? `🏦 Bank ${fmt(u.bank)} is locked as loan collateral (${fmt(u.bankLocked)}) — repay to unlock: .loan repay all`
          : '🏦 Bank empty — nothing to withdraw. Deposit first: .deposit all',
          u.bankLocked ? [{ label: '🏦 Wallet', id: '.wallet' }]
            : [{ label: '🏦 Deposit all', id: '.deposit all' }, { label: '🏦 Wallet', id: '.wallet' }]);
        if (amt > freeBank) return R(`That is more than your free bank (${fmt(freeBank)}${u.bankLocked ? `, ${fmt(u.bankLocked)} locked as loan collateral` : ''}). Nothing withdrawn${freeBank > 0 ? ' — try .withdraw all' : ' — bank is empty, deposit first: .deposit all'}.`);
        u.bank -= amt; u.wallet += amt;
        recordLedger(this.db, { kind: 'transfer', from: from + ':bank',
          to: from + ':wallet', amount: amt, detail: 'withdraw' });
        return R(`💸 Withdrew ${fmt(amt)}. Wallet: ${fmt(u.wallet)}`);
      }
      case 'give': case 'pay': {
        const rest = args.filter(a => !/^@/.test(a));
        if (rest.length > 1 || (rest.length === 1 && !/^[1-9]\d*$/.test(rest[0])))
          return R(`⚠️ Usage: .give @user <amount> — “${rest.join(' ').slice(0, 40)}” is not just an amount. Nothing sent.`);
        if (mentions.length > 1)
          return R('⚠️ Usage: .give @user <amount> — one person at a time. Nothing sent.');
        const amt = parseInt(rest[0]) || 0;
        if (!mentions[0] || amt <= 0) return R('Usage: .give @user <amount>');
        if (mentions[0] === from)
          return R('🤝 Giving to yourself moves nothing and burns your daily transfer cap — nothing sent. Name someone else: .give @user <amount>');
        if ((botJid || this.botJid) && mentions[0] === (botJid || this.botJid))
          return R('🤝 Peace itself has no wallet to receive cash — nothing sent. Name someone else: .give @user <amount>');
        const t = target();
        if (!t) return noAccount('.give @user <amount>');
        if (u.wallet < amt) return R(`Not enough. Wallet: ${fmt(u.wallet)}`);
        const day = Math.floor((now() + 3600e3) / 864e5);
        if (u.giveDay !== day) { u.giveDay = day; u.givenToday = 0; }
        const cap = now() - (u.created || 0) < 7 * D ? 200000 : Infinity;
        if ((u.givenToday || 0) + amt > cap)
          return R(`🛡️ New-player transfer cap: ${fmt(cap)}/day for your first week (alt-farming guard). Sent today ${fmt(u.givenToday || 0)} — try ${fmt(Math.max(0, cap - (u.givenToday || 0)))} or less.`);
        // Expensive transfer confirm card (item 17): bound
        // sender+chat, single-use, expiry — hijack cannot consume.
        if (amt >= CONFIRM_THRESHOLD && _confirmed !== `.give ${amt}`) {
          const code = this.confirmRegistry.register(
            { text: `.give ${amt}`, from, chat,
              mentions: [mentions[0]] });
          return R(`🛡️ *Confirm transfer* — ${fmt(amt)} to ${t.name}. ` +
            `That is a big move; nothing has moved yet.\n` +
            `Confirm code: ${code} (yours only, this chat, 30 min)`,
            [{ label: `✅ Confirm ${fmt(amt)}`, id: `.undo confirm ${code}` },
             { label: '💰 Wallet', id: '.wallet' }]);
        }
        // Sanction graph (item 22): circular/funnel transfers are
        // allowed but priced — fee to system treasury + heat, shown,
        // flagged for appeal. Freedom with consequences, no lock.
        const risk = this.db.settings?.sanctionfee === false
          ? { score: 0, reasons: [], feePct: 0, heat: 0 }
          : transferRisk(this.db, from, mentions[0], amt, {
              sanctioned: !!liveUntil(u.depositSanctionUntil, now()),
              receiverSanctioned: !!liveUntil(t.depositSanctionUntil, now()),
              established: now() - (u.created || 0) > 30 * D &&
                now() - (t.created || 0) > 30 * D });
        const fee = Math.round(amt * risk.feePct);
        u.givenToday = (u.givenToday || 0) + amt;
        u.wallet -= amt; t.wallet += amt - fee;
        if (fee > 0) {
          treasuryIn(this.db, fee, { kind: 'fee', from,
            detail: `graph fee: ${risk.reasons.join(', ')}` });
          addHeat(u, risk.heat);
          recordSanctionFlag(this.db, { from, to: mentions[0],
            amount: amt, fee, heat: risk.heat, reasons: risk.reasons });
        }
        recordUndo(this.db, { from, to: mentions[0], amount: amt - fee,
          toName: t.name, kind: 'transfer' });
        recordLedger(this.db, { kind: 'transfer', from, to: mentions[0],
          amount: amt,
          detail: fee ? `graph fee ${fee}: ${risk.reasons.join(', ')}` : '',
          legs: fee ? [{ account: from, delta: -amt },
            { account: mentions[0], delta: amt - fee },
            { account: 'treasury:system', delta: fee }] : null });
        const feeNote = fee > 0
          ? `\n👁️ *Graph fee ${fmt(fee)}* (${risk.reasons.join(', ')}) → system treasury, heat +${risk.heat}. Circular money is priced, not locked — appeal a false positive: .sanction`
          : '';
        // Sanction alt-funnel: moving sanctioned pocket cash to
        // another account is allowed (freedom) but watched (balance)
        // — heat + announced, same law as the clan-vault door.
        if (liveUntil(u.depositSanctionUntil)) {
          addHeat(u, 5);
          recordEvent(this.db,{type:'transfer.sent',from,amount:-amt,detail:t.name});
          recordEvent(this.db,{type:'transfer.received',from:mentions[0],amount:amt,detail:u.name});
          return R(`🤝 ${u.name} → ${t.name}: ${fmt(amt - fee)}\n👁️ *Deposit sanction tail:* the bank door was shut, the transfer door was not — but the tail watched it move. Heat +5 (now ${u.heat}/100). Watchlist: \`.court watchlist\``,
            [{ label: '👁️ Watchlist', id: '.court watchlist' }, { label: '💰 Wallet', id: '.wallet' }]);
        }
        recordEvent(this.db,{type:'transfer.sent',from,amount:-amt,detail:t.name});
        recordEvent(this.db,{type:'transfer.received',from:mentions[0],amount:amt,detail:u.name});
        return R(`🤝 ${u.name} → ${t.name}: ${fmt(amt - fee)} in ${realmName(this.db, this.currentScope(), chat)} — both characters live in this world.${feeNote}\n↩️ Changed your mind? .undo reverses it for 5 minutes (escrow window).`,
          [{ label: '↩️ Undo transfer', id: '.undo' },
           { label: '💰 Wallet', id: '.wallet' }]);
      }
      case 'daily': {
        if (args.length) return R(`⚠️ .${cmd} takes no argument — “${args.join(' ').slice(0, 40)}” named, nothing claimed. Bare .${cmd} to proceed.`);
        const left = this.cool(u, 'daily', 20 * H);
        if (left) return doorReply(`⏳ Daily in ${Peace.wait(left)} — ${fmt(100000 + u.level * 10000)} is already counted and waiting, ${u.name}; the 20h refill clock is what stands between you and it, not another claim. ${readyClock(left)} Earn meanwhile:`,
          [workDoor(), depositDoor(), storyDoor], '⏳ Daily doors');
        const want = 100000 + u.level * 10000;
        const pay = treasuryPay(this.db, want, { kind: 'reward', to: from, detail: 'daily' });
        const amt = pay.paid; u.wallet += amt; u.last.daily = now(); this.gain(u, 100); recordEvent(this.db,{type:'daily.claimed',from,amount:amt}); this.emit('economy.earn',{actor:from,amount:amt,detail:'daily'});
        const defaultNotes = settleDefaults(this.db, from, u);
        const up = upkeepOf(u); let upNote='';
        if (up>0){ const paid=Math.min(up,u.wallet+u.bank); const fromPocket=Math.min(paid,u.wallet); u.wallet-=fromPocket; u.bank-=paid-fromPocket;
          upNote=` 🚗 Car upkeep ${fmt(up)} — paid ${fmt(paid)}${paid<up?` · unpaid ${fmt(up-paid)} (clout at risk, sell a car: .sellcar)`:''}.`; }
        const prof = PROFILES[emphasisOf(this.db, chat, from)];
        return R(outcomeText({ title: `🎁 Daily ${fmt(amt)}${pay.reduced ? ` (treasury reduced from ${fmt(want)} — reserve solvency, no phantom pay)` : ''}`,
          changes: [{label:'Wallet',after:u.wallet},{label:'Bank',after:u.bank}],
          consequences: [upNote.trim(), ...defaultNotes].filter(Boolean),
          next: [`${prof.icon} ${prof.label} focus — ${prof.home}`] }), prof.doors.map(([label,id])=>({label,id})));
      }
      case 'weekly': {
        if (args.length) return R(`⚠️ .${cmd} takes no argument — “${args.join(' ').slice(0, 40)}” named, nothing claimed. Bare .${cmd} to proceed.`);
        const left = this.cool(u, 'weekly', 7 * D);
        if (left) return doorReply(`⏳ Weekly in ${Peace.wait(left)} — ${fmt(750000 + u.level * 50000)} sits counted behind the 7-day clock, ${u.name}. ${readyClock(left)} The daily refill and wages still answer meanwhile:`,
          [dailyDoor(), workDoor(), depositDoor()], '⏳ Weekly doors');
        const want = 750000 + u.level * 50000;
        const pay = treasuryPay(this.db, want, { kind: 'reward', to: from, detail: 'weekly' });
        u.wallet += pay.paid; u.last.weekly = now(); this.gain(u, 500); recordEvent(this.db,{type:'weekly.claimed',from,amount:pay.paid}); this.emit('economy.earn',{actor:from,amount:pay.paid,detail:'weekly'});
        return R(outcomeText({ title: `🎁 Weekly ${fmt(pay.paid)}${pay.reduced ? ` (treasury reduced from ${fmt(want)} — reserve solvency)` : ''}`,
          changes: [{label:'Wallet',after:u.wallet}], next: ['.daily', '.wallet'] }), ['.daily', '.wallet']);
      }
      case 'work': {
        if (args.length) return R(`⚠️ .${cmd} takes no argument — “${args.join(' ').slice(0, 40)}” named, nothing earned. Bare .${cmd} to proceed.`);
        const left = this.cool(u, 'work', H);
        if (left) return doorReply(`⏳ *WORK* — you don close for now, ${u.name}. Next shift in ${Peace.wait(left)}; the hour between shifts is rest, not a lock. ${readyClock(left)} Meanwhile:`,
          [dailyDoor(), depositDoor(), storyDoor], '⏳ Work doors');
        const [job, base] = JOBS[Math.floor(this.rng() * JOBS.length)];
        const wm = workMult(u), lab = labourMult(u);
        const season = econSeasonOf(this.db);
        const eventsBonus = 1 + worksOf(this.db, lab.node.id).events * 0.03;
        const want = Math.round(base * (0.7 + this.rng() * 0.8) * wm * lab.mult * season.work * eventsBonus);
        const pay = treasuryPay(this.db, want, { kind: 'wage', to: from, detail: `work ${job}` });
        const amt = pay.paid;
        u.wallet += amt; u.last.work = now(); addFatigue(u, 6); this.gain(u, 40); recordEvent(this.db,{type:'work.done',from,amount:amt,detail:job}); this.emit('economy.earn',{actor:from,amount:amt,detail:job});
        return R(outcomeText({ title: `🧑‍💼 ${job}: earned ${fmt(amt)}${pay.reduced ? ` (treasury reduced from ${fmt(want)})` : ''}`,
          why: `${lab.text}. 🍂 ${season.name} wages ×${season.work}${wm > 1 ? ` · cultivation realm ${u.jianghu.realm} +${Math.round((wm-1)*100)}% pay` : ''}${eventsBonus > 1 ? ` · 🎉 city events +${Math.round((eventsBonus - 1) * 100)}%` : ''}`,
          changes: [{label:'Wallet',after:u.wallet}], next: ['.daily', '.shop'] }), ['.daily', '.shop']);
      }
      case 'rob': {
        const robRest = args.filter(a => !/^@/.test(a));
        if (robRest.length > 1 || (robRest.length === 1 && !/^vault$/i.test(robRest[0])))
          return R(`⚠️ Usage: .rob @user [vault] — “${robRest.join(' ').slice(0, 40)}” is not a rob door. Nothing robbed.`);
        if (!mentions[0]) return R('🦹 *Rob who?* Tag your mark by name — .rob @user for street pockets, .rob @user vault for their bank (weapon needed). No tag, no robbery; pick a fat pocket from the board:', SHIELD_DOORS);
        if (mentions[0] === from)
          return R('🦹 Robbing yourself loots nothing and farms your own record — nothing robbed. Name someone else: .rob @user');
        if ((botJid || this.botJid) && mentions[0] === (botJid || this.botJid))
          return R('🦹 Peace itself carries no pocket to rob — nothing robbed. Name someone else: .rob @user');
        const t = target();
        if (!t) return noAccount('.rob @user [vault]');
        // Anti-spam without flat locks: first two rapid crimes free
        // (forces/heat), then regroup ladder 4/5/16 + return run.
        { const rr = regroupRefusal(u); if (rr) return doorReply(rr, [trainDoor, rivalDoor, depositDoor()], '🧭 Regroup doors');
          const cr = calmRefusal(t); if (cr) return doorReply(cr, [rivalDoor, trainDoor, depositDoor()], '🕊️ Calm doors'); }
        if (shielded(t, now(), this.power(u).total / Math.max(1, this.power(t).total)))
          return R(shieldRefusal(t, now()), SHIELD_DOORS);
        const vault = args.some(a => a.toLowerCase() === 'vault');
        if (vault && !hasWeapon(u))
          return R(`🔫 *Bank/vault rob needs a weapon.* ${t.name}'s vault will not open for bare hands. Arm up, then raid:`,
            [{ label: '🔫 Buy Pistol', id: '.buy pistol' }, { label: '🛒 Weapons', id: '.shop weapons' }, { label: '💰 Wallet', id: '.wallet' }]);
        const pool = vault ? t.bank : t.wallet;
        if (pool < 10000) return R(vault
          ? `🏦 *${t.name}'s vault echoes.* Only ${fmt(t.bank)} sits in the bank — under the ${fmt(10000)} worth cracking a vault for. ${t.wallet >= 10000 ? `Their street pocket carries ${fmt(t.wallet)} though: .rob @user, no vault word.` : 'Street pocket is dry too.'} Find a fatter mark:`
          : `🦹 *${t.name}'s pockets echo.* Just ${fmt(t.wallet)} on them — under the ${fmt(10000)} worth a robbery. ${t.bank >= 10000 ? `But their bank holds ${fmt(t.bank)}: .rob @user vault (bring a weapon).` : 'Their bank is dry too.'} Find a fatter mark:`,
          SHIELD_DOORS);
        u.last.rob = now();
        const robTravel = travelPlan(u, t);
        const robRegroup = recordRegroup(u, { kind: 'rob', travelMin: robTravel.travelMin });
        const robCalm = recordCalm(t);
        const atk = powerBreakdown(u, UNITS, findItem), def = powerBreakdown(t, UNITS, findItem);
        const rollA = Math.round(atk.atk * (0.7 + this.rng() * 0.6));
        const rollD = Math.round(def.def * (0.7 + this.rng() * 0.6));
        const base = { attackerName: u.name, defenderName: t.name, atk, def, rollA, rollD,
          arsenalA: arsenalLine([u], findItem, 'atk'), arsenalD: arsenalLine([t], findItem, 'def'), UNITS, fmt };
        if (rollA > rollD) {
          const gross = stealCap(this.power(u).total, this.power(t).total,
            Math.round(pool * (vault ? 0.05 + this.rng() * 0.1 : 0.1 + this.rng() * 0.25)));
          const block = blockMath([u], t);
          const legs = [];
          let net = Math.round(gross * (100 - block.netPct) / 100);
          legs.push({ label: 'bodyguards blocked', amount: gross - net });
          const insured = !!t.insured;
          if (insured) { const before = net; net = Math.round(net * 0.2); t.insured = false;
            legs.push({ label: 'insurance absorbed', amount: before - net }); }
          const blast = mentions[0] ? consumeBunkerBlast(this.db, mentions[0]) : null;
          if (blast) { const before = net;
            net = Math.round(net * (blast.charged ? 0.25 : 0.75));
            legs.push({ label: 'blast doors absorbed', amount: before - net }); }
          if (net > pool) { legs.push({ label: 'pool cap', amount: net - pool }); net = pool; }
          addHeat(u, 3); addFatigue(u, 10);
          const fWin = resolveForces({ u, heat: u.heat, stakes: net, rng: this.rng, fmt, success: true });
          if (fWin.fine + fWin.seized > 0) treasuryIn(this.db, fWin.fine + fWin.seized, { kind: 'seizure', from, detail: 'forces fine/seizure' });
          if (fWin.heatAfter != null) u.heat = fWin.heatAfter;
          { const before = net; net = Math.round(net * fWin.lootKeptPct / 100);
            legs.push({ label: 'forces seized', amount: before - net }); }
          if (vault) t.bank -= net; else t.wallet -= net;
          const tithe = gangTithe(this.db, from, net);
          u.wallet += tithe.keep; u.wins++; t.losses++;
          u.looted = (u.looted || 0) + net; t.lostLoot = (t.lostLoot || 0) + net;
          recordLedger(this.db, { kind: 'loot', from: mentions[0], to: from,
            amount: net, detail: vault ? 'vault rob' : 'street rob',
            legs: [{ account: mentions[0], delta: -net },
              { account: from, delta: tithe.keep },
              ...(tithe.tithe ? [{ account: 'treasury:clan', delta: tithe.tithe }] : [])] });
          this.gain(u, 60);
          const lossesA = applyLosses(u, 0.04, this.rng, UNITS);
          const text = battleReport({ ...base,
            title: vault ? '🏝️⚔️ *OFFSHORE VAULT RAID — VICTORY!* ⚔️🏝️' : '🦹⚔️ *STREET ROBBERY — VICTORY!* ⚔️🦹',
            loot: { label: vault ? 'Vault Breached' : 'Pocket Looted', gross, net, block, insured,
              legs, kept: tithe.keep, tithe: tithe.tithe },
            lossesA,
            lossesD: applyLosses(t, 0.10, this.rng, UNITS, { minOne: true }),
            extra: [fWin.text, `💰 Wallet: ${fmt(u.wallet)} · 🔥 heat ${u.heat}/100 · 🥵 fatigue ${Math.round(u.fatigue)}/100 · Record ${u.wins}W/${u.losses}L`, ...(blast ? [`🚪 Allied bunker blast doors (${blast.host.name} ${blast.left}/${blast.max} Blast Defenses) absorbed ${blast.charged ? 75 : 25}% of the loot.`] : []), robTravel.text, robRegroup.text, robCalm.text, ...(titheNote(tithe, fmt) ? [titheNote(tithe, fmt)] : [])] });
          this.save();
          return { text, buttons: victoryDoors(u.name, lossesA), mentions };
        }
        u.losses++; t.wins++; addHeat(u, 4); addFatigue(u, 16);
        const f = resolveForces({ u, heat: u.heat, stakes: pool, rng: this.rng, fmt, success: false });
          if (f.fine + f.seized > 0) treasuryIn(this.db, f.fine + f.seized, { kind: 'seizure', from, detail: 'forces fine/seizure' });
        if (f.heatAfter != null) u.heat = f.heatAfter; const fine = f.fine + f.seized;
        const text = battleReport({ ...base,
          title: vault ? '🏝️🛡️ *OFFSHORE VAULT RAID — REPELLED!* 🛡️🏝️' : '🚔🛡️ *STREET ROBBERY — REPELLED!* 🛡️🚔',
          lossesA: applyLosses(u, 0.12, this.rng, UNITS, { minOne: true }),
          lossesD: applyLosses(t, 0.03, this.rng, UNITS),
          extra: [f.text, robTravel.text, robRegroup.text, robCalm.text, `💰 Wallet: ${fmt(u.wallet)} · 🔥 heat ${u.heat}/100 · Record ${u.wins}W/${u.losses}L`] });
        this.save();
        return { text, buttons: defeatDoors(t.name), mentions };
      }
      case 'shop': case 'quicktrade': {
        if (cmd === 'shop' && args.length === 1 && findItem(args[0])) {
          const i = findItem(args[0]), price = priceOf(i), l = loreOf(i.id);
          const owned = i.cat === 'land' ? (u.land[i.id] || 0) : (u.items[i.id] || 0);
          const afford = price <= u.wallet + u.bank;
          return attachItemArt({ text: `┌─ム 🛒 *${i.name}* · ${i.cat}\n│ 🎙️ ${l ? l[0] : PURPOSE[i.id] || ''}\n│ ${afford ? '✅' : '❌'} ${fmt(price)} · owned ${owned}${i.cap ? '/' + i.cap : ''}${i.atk ? ` · ATK ${i.atk}/DEF ${i.def}` : ''}${i.rent ? ` · rent ${fmt(i.rent)}/day` : ''}\n│ Purpose: ${PURPOSE[i.id] || ''}\n│ Wallet ${fmt(u.wallet)} · Bank ${fmt(u.bank)}\n╰──────────────────╯`,
            buttons: [{ label: `🛒 Buy ${i.name}`, id: `.buy ${i.id}` },
              ...(l ? [{ label: '🎨 Photoreal art', id: artDoorOf(i.id) }] : []),
              { label: `🛒 ${i.cat}`, id: `.shop ${i.cat}` }, { label: '⚡ Quick Trade', id: '.quicktrade' }],
            exactButtons: true }, i.id, `🛒 ${i.name}`);
        }
        if (cmd === 'shop' && args.length > 1)
          return R(`⚠️ Extra “${args.slice(1).join(' ').slice(0, 40)}” — nothing shown. Usage: .shop [weapons|defence|tools|land]`);
        const ev = marketEvent();
        const evLine = (ev ? `📉 Market event: *${ev.name}* ${ev.pct > 0 ? '+' : ''}${ev.pct}% — ${ev.note}` : '📊 Market: stable today') + ` · 🍂 ${econSeasonOf(this.db).name} prices ×${econSeasonOf(this.db).price} · 🌌 ${realmName(this.db, this.currentScope(), chat)}`;
        const cat = (args[0] || '').toLowerCase();
        const shopNote = cmd === 'shop' && cat && !SHOP[cat]
          ? `⚠️ No shop category “${cat}” — categories: weapons · defence · tools · land. Quick Trade instead:\n` : '';
        if (cmd === 'quicktrade' || !SHOP[cat]) {
          const aff = allItems().filter(i => priceOf(i) <= u.wallet).sort((a, b) => priceOf(a) - priceOf(b));
          const rows = aff.slice(0, 6).map(i => `│ ${i.name} · ${fmt(priceOf(i))} — ${PURPOSE[i.id] || ''}\n│   \`\`\`.buy ${i.id}\`\`\``);
          return { text: shopNote + `┌─ム ⚡ *QUICK TRADE* · Wallet ${fmt(u.wallet)} · Bank ${fmt(u.bank)}\n│ ${evLine}\n${rows.join('\n') || '│ Nothing affordable yet — .daily first.'}\n│ Categories: .shop weapons · defence · tools · land\n│ \`\`\`.hire all\`\`\` · \`\`\`.trainall\`\`\` · \`\`\`.sellall\`\`\`\n╰──────────────────╯`,
            buttons: [...aff.slice(0, 3).map(i => `.buy ${i.id}`), '.hire all', '.trainall', '.wallet'],
            choices: aff.slice(0, 4).map(i => ({ label: `Buy ${i.name}`, cmd: `.buy ${i.id}` })),
            list: { title: '🛒 Buy / browse', sections: [
              ...(aff.length ? [{ title: 'Affordable now', rows: aff.slice(0, 6).map(i => ({ id: `.buy ${i.id}`, title: i.name, description: `${fmt(priceOf(i))} · ${PURPOSE[i.id] || ''}` })) }] : []),
              { title: 'Categories', rows: ['weapons','defence','tools','land'].map(c => ({ id: `.shop ${c}`, title: `🛒 ${c}`, description: `Browse ${c}` })) } ] } };
        }
        const lines = SHOP[cat].map(i => {
          const owned = cat === 'land' ? (u.land[i.id] || 0) : (u.items[i.id] || 0);
          const price = priceOf(i);
          return `│ ${price <= u.wallet ? '✅' : '❌'} *${i.name}* · ${fmt(price)}${ev ? ` (was ${fmt(i.price)})` : ''} · owned ${owned}${i.cap ? '/' + i.cap : ''}\n│   ${PURPOSE[i.id] || ''}${i.atk ? ` · ATK ${i.atk}/DEF ${i.def}` : ''}\n│   \`\`\`.buy ${i.id}\`\`\``;
        });
        const shopOut = R(`┌─ム 🛒 *SHOP · ${cat.toUpperCase()}* · Wallet ${fmt(u.wallet)}\n│ ${evLine}\n${lines.join('\n')}\n│ Quantity: \`\`\`.buy <id> all\`\`\` cap-fills\n╰──────────────────╯`,
          [...SHOP[cat].filter(i => priceOf(i) <= u.wallet).slice(0, 3).map(i => `.buy ${i.id}`), '.quicktrade', '.hire all']);
        shopOut.list = { title: `🛒 Buy ${cat}`, sections: [{ title: cat, rows: SHOP[cat].slice(0, 10).map(i => ({ id: `.buy ${i.id}`, title: `${priceOf(i) <= u.wallet ? '✅' : '❌'} ${i.name}`, description: `${fmt(priceOf(i))} · owned ${cat === 'land' ? (u.land[i.id] || 0) : (u.items[i.id] || 0)} · ${PURPOSE[i.id] || ''}` })) }] };
        return shopOut;
      }
      case 'buy': {
        { const tr = trailing(2, 'bought', '.buy <item> [n|all]'); if (tr) return tr; }
        const item = findItem(args[0]);
        if (!item) {
          return Promise.resolve(this._handle({ from, name, chat, text: '.quicktrade', mentions, isGroup, isAdmin, botAdmin, botJid }))
            .then(qt => { if (qt?.text) qt.text = `⚠️ No item “${args[0] || ''}” — nothing bought. Affordable now:\n` + qt.text; return qt; });
        }
        const heatMult = marketHeatMult(this.db, this.currentScope());
        const price = Math.round(priceOf(item) * heatMult);
        if (args[1] !== undefined && !['all', 'max'].includes(args[1].toLowerCase()) && !(/^[1-9]\d*$/.test(args[1])))
          return R(`⚠️ Quantity “${args[1]}” is not a count — nothing bought. Use .buy ${item.id} <n>|all`);
        let qty = ['all', 'max'].includes((args[1] || '').toLowerCase()) ? Infinity
          : args[1] === undefined ? 1 : parseInt(args[1]);
        const owned = item.cat === 'land' ? (u.land[item.id] || 0) : (u.items[item.id] || 0);
        // Consumable caps (next85): ammo packs fill only to the
        // 100k envelope; domes stack only to 28d so a paid dome
        // never crosses the 31d live-tail window and cancels
        // itself. Charge only for the accepted quantity.
        const capLeft = item.id === 'insurance' ? (u.insured ? 0 : 1)
          : item.id === 'ammo' ? Math.floor((AMMO_CAP - ammoOf(u)) / 30)
          : item.id === 'nukeshield' ? Math.max(0, Math.floor(
              (28 * 864e5 - Math.max(0,
                (liveUntil(u.nukeshieldUntil) || Date.now()) - Date.now()))
              / (7 * 864e5)))
          : item.cap ? item.cap - owned : Infinity;
        qty = Math.min(qty, capLeft, Math.floor((u.wallet + u.bank) / price));
        if (qty <= 0) return R(item.id === 'insurance' && u.insured ? '🛡️ Already insured — one policy at a time, it pays out on the next hit.' : capLeft <= 0 ? `${item.name} at cap (${item.id === 'ammo' ? AMMO_CAP + ' charges' : item.id === 'nukeshield' ? '28 days — renew when 21 or fewer remain' : item.cap}).` : `Need ${fmt(price)}, pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)}.`);
        const pull = Math.max(0, price * qty - u.wallet);
        if (pull > 0) { u.bank -= pull; u.wallet += pull; }
        u.wallet -= price * qty;
        if (item.cat === 'land') { u.land[item.id] = owned + qty; syncInstances(u,'land',u.land); }
        else if (item.id === 'insurance') u.insured = true;
        else if (item.id === 'nukeshield') u.nukeshieldUntil = Math.max(Date.now(), liveUntil(u.nukeshieldUntil) || 0) + 7 * 864e5 * qty;
        else if (item.id === 'ammo') { u.ammo = Math.min(AMMO_CAP, ammoOf(u) + 30 * qty); }
        else { const hadAmmo = u.ammo !== undefined; u.items[item.id] = owned + qty; if (AMMO_CHARGES[item.id]) { if (hadAmmo) u.ammo = Math.min(AMMO_CAP, qtyOf(u.ammo) + AMMO_CHARGES[item.id] * qty); else ammoOf(u); } }
        this.gain(u, 20 * qty); recordEvent(this.db,{type:'shop.buy',from,amount:-price*qty,detail:`${qty}x ${item.id}`}); this.emit('market.trade',{actor:from,amount:-price*qty,detail:item.id});
        treasuryIn(this.db, price * qty, { kind: 'sink', from, detail: `shop buy ${qty}x ${item.id}` });
        const receipt=`✅ Bought ${qty}× ${item.name}${loreOf(item.id) ? `\n🎙️ ${loreOf(item.id)[0]}` : ''} · price paid ${fmt(price * qty)}${heatMult > 1 ? ` (market heat +${Math.round((heatMult - 1) * 100)}% in this world)` : ''}.${item.atk?` ⚔️ ATK ${item.atk}/DEF ${item.def||0}.`:''}${item.rent?` 🏠 rent ${fmt(item.rent*qty)}/day.`:''}${AMMO_CHARGES[item.id]||item.id==='ammo'?` 🧨 Total ammo: ${u.ammo} charges.`:''}${pull ? ` 🏦 Auto Bank Vault Fallback pulled ${fmt(pull)} from bank.` : ''} Wallet: ${fmt(u.wallet)} · Bank: ${fmt(u.bank)}`;
        const out=R(receipt,[{label:'🎒 Inventory',id:'.inventory'},{label:'⚡ Quick Trade',id:'.quicktrade'},{label:'💰 Wallet',id:'.wallet'}]);
        attachItemArt(out,item.id,`✅ ${item.name}`);
        if(!out.media){ const artFile=item.cat==='land'?'land-market.jpg':(item.cat==='weapons'||item.cat==='defence')?'weapon.jpg':null;
          if(artFile&&cardArt(artFile).length){out.exactButtons=true;out.nativeCard=true;out.cardTitle=`✅ ${item.name}`;out.media={type:'image',buffer:cardArt(artFile),mimetype:'image/jpeg',caption:receipt};} }
        return out;
      }
      case 'cars': case 'garage': {
        u.cars ??= {};
        if (cmd === 'cars' && args.length === 1 && findCar(args[0])) {
          const c = findCar(args[0]), price = priceOf(c), l = loreOf(c.id);
          const own = qtyOf(u.cars[c.id]);
          return attachItemArt({ text: `┌─ム 🚗 *${c.name}*\n│ 🎙️ ${l ? l[0] : ''}\n│ ${price <= u.wallet + u.bank ? '✅' : '❌'} ${fmt(price)} · owned ${own} · clout +${c.clout} · upkeep ${fmt(c.upkeep)}/day\n│ Pocket ${fmt(u.wallet)} · Bank ${fmt(u.bank)}\n╰──────────────────╯`,
            buttons: [{ label: `🚗 Buy ${c.name}`, id: `.buycar ${c.id}` },
              ...(l ? [{ label: '🎨 Photoreal art', id: artDoorOf(c.id) }] : []),
              { label: '🚗 Dealership', id: '.cars' }, { label: '🏎️ Garage', id: '.garage' }],
            exactButtons: true }, c.id, `🚗 ${c.name}`);
        }
        if (cmd === 'cars' && args.length > 0)
          return R(`⚠️ No car “${args.join(' ').slice(0, 40)}” — nothing shown. Cars: ${CARS.map(c => c.id).join(' · ')} — e.g. .cars bugatti`, ['.cars']);
        const ev=marketEvent();
        const rows=CARS.map(c=>{const price=priceOf(c),own=qtyOf(u.cars[c.id]);
          return `│ ${price<=u.wallet+u.bank?'✅':'❌'} *${c.name}* · ${fmt(price)}${own?` · owned ${own}`:''}\n│   upkeep ${fmt(c.upkeep)}/day · clout +${c.clout}\n│   \`\`\`.buycar ${c.id}\`\`\``;});
        const owned=Object.entries(u.cars).filter(([id,q])=>qtyOf(q)&&findCar(id)).map(([id,q])=>`${findCar(id).name} ×${qtyOf(q)}`);
        const text=[`┌─ム 🚗 *LUXURY CARS DEALERSHIP* · ₦ Naira`,
          `│ 💰 Pocket ${fmt(u.wallet)} · 🏦 Bank ${fmt(u.bank)} · 🚗 Clout ${cloutOf(u)} · upkeep ${fmt(upkeepOf(u))}/day`,
          `│ ${ev?`📉 FX event: ${ev.name} ${ev.pct>0?'+':''}${ev.pct}% — shown price = applied price`:'📊 Market stable today'}`,
          `│ ⚠️ Status-flex only: cars earn nothing, upkeep drains daily on .daily. Flex responsibly.`,
          ...rows,
          `│ 🏎️ Garage: ${owned.join(', ')||'empty — your first flex awaits'}`,
          ...instanceLines(u, 'car', u.cars, id => findCar(id)?.name),
          `│ Sell back 60%: \`\`\`.sellcar <id>\`\`\` · 🏦 bank fallback on buy, shown in receipt`,
          `╰──────────────────╯`].join('\n');
        const cheapest=CARS.find(c=>priceOf(c)<=u.wallet+u.bank)||CARS[0];
        const out=R(text,[{label:`🚗 Buy ${cheapest.name}`,id:`.buycar ${cheapest.id}`},{label:'🏎️ Garage',id:'.garage'},{label:'💰 Wallet',id:'.wallet'}]);
        out.exactButtons=true;out.nativeCard=true;out.cardTitle='🚗 Luxury Cars Dealership';
        if(cardArt('cars-dealership.jpg').length)out.media={type:'image',buffer:cardArt('cars-dealership.jpg'),mimetype:'image/jpeg',caption:text};
        return out;
      }
      case 'buycar': {
        { const tr = trailing(1, 'bought', '.buycar <id|number>'); if (tr) return tr; }
        u.cars ??= {}; const car=findCar(args[0])||(/^[1-9]\d*$/.test(args[0]||'')?CARS[parseInt(args[0])-1]:undefined);
        if(!car) return R(`🚗 Which car? Number or name: ${CARS.map((c,i)=>`${i+1} ${c.id}`).join(' · ')} — e.g. .buycar 1`,['.cars']);
        const price=priceOf(car);
        if(price>u.wallet+u.bank) return R(`Need ${fmt(price)}, pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)}.`,['.cars','.daily','.wallet']);
        const pull=Math.max(0,price-u.wallet); if(pull>0){u.bank-=pull;u.wallet+=pull;} u.wallet-=price;
        u.cars[car.id]=(u.cars[car.id]||0)+1; syncInstances(u,'car',u.cars); this.gain(u,50); recordEvent(this.db,{type:'car.buy',from,amount:-price,detail:car.id});
        treasuryIn(this.db, price, { kind: 'sink', from, detail: `car buy ${car.id}` });
        const receipt=outcomeText({ title:`🚗 ${car.name} is yours for ${fmt(price)}!`,
          summary: loreOf(car.id) ? `🎙️ ${loreOf(car.id)[0]}` : '',
          changes:[`Clout +${car.clout} (total ${cloutOf(u)})`,
            `Pocket: ${fmt(u.wallet)} · Bank: ${fmt(u.bank)}`],
          costs:[`${fmt(price)}${pull?` (🏦 Auto Bank Vault Fallback pulled ${fmt(pull)} from bank)`:''}`],
          consequences:[`upkeep ${fmt(car.upkeep)}/day drains on .daily`],
          next:['.garage','.cars','.wallet'] });
        const out=R(receipt,[{label:'🏎️ Garage',id:'.garage'},{label:'🚗 Dealership',id:'.cars'},{label:'💰 Wallet',id:'.wallet'}]);
        attachItemArt(out,car.id,`🚗 ${car.name}`);
        if(!out.media){ out.exactButtons=true;out.nativeCard=true;out.cardTitle=`🚗 ${car.name}`;
          if(cardArt('cars-dealership.jpg').length)out.media={type:'image',buffer:cardArt('cars-dealership.jpg'),mimetype:'image/jpeg',caption:receipt}; }
        return out;
      }
      case 'sellcar': {
        { const tr = trailing(1, 'sold', '.sellcar <id|number>'); if (tr) return tr; }
        u.cars ??= {}; const car=findCar(args[0])||(/^[1-9]\d*$/.test(args[0]||'')?CARS[parseInt(args[0])-1]:undefined);
        if(!car||!u.cars[car.id]) return R('No such car in your garage. .garage to see owned.',['.garage','.cars']);
        const want=Math.round(priceOf(car)*0.6);
        const soldInst=syncInstances(u,'car',u.cars).filter(x=>x.catalogId===car.id).sort((a,b)=>a.condition-b.condition)[0];
        u.cars[car.id]--; if(!u.cars[car.id])delete u.cars[car.id]; syncInstances(u,'car',u.cars);
        const val=treasuryPay(this.db,want,{kind:'sink',to:from,detail:`car sellback ${car.id}`}).paid;
        u.wallet+=val; recordEvent(this.db,{type:'car.sell',from,amount:val,detail:car.id});
        return R(outcomeText({ title:`💸 Sold ${car.name} for ${fmt(val)} (60% market)`,
          changes:[`Wallet +${fmt(val)} (now ${fmt(u.wallet)})`,
            ...(soldInst?[`Instance ${soldInst.instanceId} · condition ${soldInst.condition}% retired (worst of the fleet first)`]:[])],
          consequences:[`clout now ${cloutOf(u)} · upkeep ${fmt(upkeepOf(u))}/day`],
          next:['.garage','.cars','.wallet'] }),['.garage','.cars','.wallet']);
      }
      case 'sellall': {
        if (args[0] !== undefined) return R(`⚠️ .sellall takes no argument (“${args[0]}”) — nothing sold. Bare .sellall sells everything.`);
        let total = 0, sold = [], corrupt = 0;
        for (const [id, rawQ] of Object.entries(u.items || {})) {
          const i = findItem(id), q = qtyOf(rawQ);
          if (!i || !q) { if (rawQ) corrupt++; continue; }
          const val = Math.round(priceOf(i) * 0.6) * q; total += val; sold.push(`${q}× ${i.name}`);
          delete u.items[id];
        }
        const corruptNote = corrupt ? ` ⚠️ ${corrupt} corrupt entr${corrupt === 1 ? 'y' : 'ies'} skipped — not sold, not counted.` : '';
        if (!sold.length) return R(`🎒 Nothing to sell.${corruptNote} .quicktrade to buy gear.`);
        // Ammo belongs to weapons: selling the arsenal sells its charges
        // too (kept ammo + rebuy = free charges exploit).
        const soldWeapons = sold.some(x => /Pistol|Rifle|ODM|Nichirin|Shadow|Plasma|Sarmat|Tsar/.test(x));
        if (soldWeapons && !hasWeapon(u)) u.ammo = 0;
        const paidTotal = treasuryPay(this.db, total, { kind: 'sink', to: from, detail: 'sellall buyback' }).paid;
        u.wallet += paidTotal; recordEvent(this.db,{type:'shop.sell',from,amount:paidTotal,detail:sold.join(',')}); this.emit('market.trade',{actor:from,amount:paidTotal,detail:'sellall'});
        return R(outcomeText({ title: `💸 Sold ${sold.join(', ')} for ${fmt(paidTotal)} (60% market${paidTotal < total ? ', treasury reduced' : ''})`,
          changes: [{label:'Wallet',after:u.wallet}],
          consequences: [corruptNote.trim()].filter(Boolean),
          next: ['.quicktrade', '.wallet'] }), ['.quicktrade', '.wallet']);
      }
      case 'inventory': case 'inv': {
        const rowOf = ([id, rawQ]) => { const q = qtyOf(rawQ), i = findItem(id);
          return q && i ? `${i.name} ×${q}` : null; };
        const items = Object.entries(u.items || {}).map(rowOf).filter(Boolean);
        const land = Object.entries(u.land || {}).map(rowOf).filter(Boolean);
        const corruptInv = [...Object.entries(u.items || {}), ...Object.entries(u.land || {})]
          .filter(([id, q]) => q && !rowOf([id, q])).length;
        if (!items.length && !land.length && !corruptInv)
          return R(`🎒 *${u.name}*\nNo items yet — starter cash is ` +
            'for gear: .shop weapons · .daily · .work',
            ['.shop', '.daily', '.work']);
        return R(`🎒 *${u.name}*\n${items.join('\n') || 'No items.'}${land.length ? '\n🏠 ' + land.join(', ') : ''}${u.insured ? '\n🛡️ Insured' : ''}${corruptInv ? `\n⚠️ ${corruptInv} corrupt entr${corruptInv === 1 ? 'y' : 'ies'} hidden — not counted as owned.` : ''}\nSell everything: \`\`\`.sellall\`\`\``, ['.sellall', '.quicktrade', '.hq']);
      }
      case 'land': {
        const ev = marketEvent();
        const ownedPlots = Object.values(u.land || {}).reduce((a,q)=>a+qtyOf(q),0);
        const dailyRent = Object.entries(u.land || {}).reduce((a,[id,q])=>a+(findItem(id)?.rent||0)*qtyOf(q),0);
        const rows = SHOP.land.map(i=>{ const price=priceOf(i), own=qtyOf(u.land?.[i.id]);
          return `│ ${price <= u.wallet+u.bank ? '✅':'❌'} *${i.name}* · ${fmt(price)} · owned ${own}\n│   rent ${fmt(i.rent)}/day · yield ${(i.rent/price*100).toFixed(1)}%/day · pays back ~${Math.ceil(price/i.rent)}d\n│   \`\`\`.buy ${i.id}\`\`\``; });
        const text=[`┌─ム 🏙️ *LUXURY REAL ESTATE MARKET* · ₦ Naira`,
          `│ 💰 Pocket ${fmt(u.wallet)} · 🏦 Bank ${fmt(u.bank)} · plots owned ${ownedPlots} · rent ${fmt(dailyRent)}/day`,
          `│ 💸 All plots buy & earn daily rent in ₦ Naira!${ev?` Market: ${ev.name} ${ev.pct>0?'+':''}${ev.pct}%`:''}`,
          ...rows,
          `│ 🏦 Auto Bank Vault Fallback: low pocket cash? Balance pulls from bank automatically on buy — shown in receipt, never silent.`,
          ...(ownedPlots ? [`│ 🏠 Your parcels:`,
            ...instanceLines(u, 'land', u.land || {}, id => findItem(id)?.name)] : []),
          `│ Collect rent: \`\`\`.rent\`\`\` (10% tax, every 20h)`,
          `╰──────────────────╯`].join('\n');
        const cheapest = SHOP.land.find(i=>priceOf(i)<=u.wallet+u.bank) || SHOP.land[0];
        const out = R(text, [{label:`🏠 Buy ${cheapest.name}`,id:`.buy ${cheapest.id}`},{label:'💸 Collect Rent',id:'.rent'},{label:'💰 Wallet',id:'.wallet'}]);
        out.exactButtons=true; out.nativeCard=true; out.cardTitle='🏙️ Luxury Real Estate Market';
        if (landArt().length) out.media={type:'image',buffer:landArt(),mimetype:'image/jpeg',caption:text};
        return out;
      }
      case 'rent': {
        if (args.length) return R(`⚠️ .${cmd} takes no argument — “${args.join(' ').slice(0, 40)}” named, nothing collected. Bare .${cmd} to proceed.`);
        const left = this.cool(u, 'rent', 20 * H);
        if (left) { const grossWait = Object.entries(u.land || {})
            .reduce((sum, [id, q]) => sum + (findItem(id)?.rent || 0) * qtyOf(q), 0);
          return doorReply(`⏳ Rent again in ${Peace.wait(left)} — tenants are still earning the ${fmt(grossWait)} gross behind the 20h clock (10% tax at collection). ${readyClock(left)} Earn meanwhile:`,
            [workDoor(), dailyDoor(), depositDoor()], '⏳ Rent doors'); }
        let gross = 0;
        for (const [id, q] of Object.entries(u.land || {})) gross += (findItem(id)?.rent || 0) * qtyOf(q);
        if (!gross) return R('No land paying rent. .shop land');
        const season = econSeasonOf(this.db);
        const total = Math.round(gross * season.rent);
        // Tenants pay from the city/market reserve; 10% tax funds
        // the land's city (public works), solvency-honest.
        const landNode = { yaba: 'yaba', ikeja: 'ikeja', vi: 'ikoyi', banana: 'lekki' }[
          Object.keys(u.land || {}).find(id => qtyOf(u.land[id]))] || 'yaba';
        const pay = treasuryPay(this.db, total, { kind: 'rent', to: from, detail: 'land rent' });
        const tax = Math.round(pay.paid * 0.1);
        u.wallet += pay.paid - tax; u.last.rent = now();
        if (tax > 0) treasuryIn(this.db, tax, { to: `city:${landNode}`, kind: 'tax', from, detail: 'rent tax' });
        recordEvent(this.db,{type:'land.rent',from,amount:pay.paid-tax,detail:`tax ${tax}`});
        return R(outcomeText({ title:`🏠 Rent ${fmt(pay.paid)}${pay.reduced ? ` (treasury reduced from ${fmt(total)})` : ''} − tax ${fmt(tax)}`,
          summary:`🍂 ${season.name} rent ×${season.rent}`,
          changes:[`Wallet +${fmt(pay.paid - tax)} = ${fmt(pay.paid - tax)} · now ${fmt(u.wallet)}`],
          consequences:[`${fmt(tax)} tax → ${landNode} city fund`],
          next:['.land','.wallet'] }),['.land','.wallet']);
      }
      case 'hire': {
        { const tr = trailing(2, 'hired', '.hire <unit> [n|all|info]'); if (tr) return tr; }
        if ((args[0] || '').toLowerCase() === 'all' && args[1] !== undefined) return R(`⚠️ Extra “${args[1]}” — nothing hired. Usage: .hire all`);
        if ((args[0] || '').toLowerCase() === 'all')
          return this._handle({ from, name, chat, text: '.trainall', mentions, isGroup, isAdmin, botAdmin, botJid });
        const unitId = (args[0] || '').toLowerCase();
        const unit = Object.hasOwn(UNITS, unitId) ? UNITS[unitId] : null;
        if (!unit) {
          const rows = Object.entries(UNITS).map(([id, x]) =>
            `│ ${x.price <= u.wallet ? '✅' : '❌'} *${x.name}* · ${fmt(x.price)} · owned ${u.units[id] || 0}/${x.cap} · ATK ${x.atk}/DEF ${x.def}\n│   🎙️ ${unitLoreOf(id)[0]}\n│   \`\`\`.hire ${id} info\`\`\` · \`\`\`.hire ${id} all\`\`\``);
          const note = args[0] ? `⚠️ No unit “${String(args[0]).slice(0, 40)}” — nothing hired. Units:\n` : '';
          const out = R(note + `┌─ム ⚔️ *HIRE* · Wallet ${fmt(u.wallet)}\n${rows.join('\n')}\n│ Cap-fill everything affordable:\n│ \`\`\`.hire all\`\`\` · \`\`\`.trainall\`\`\`\n╰──────────────────╯`,
            ['.hire all', '.trainall', '.hq', '.quicktrade']);
          out.list = { title: '⚔️ Hire units', sections: [{ title: 'Units', rows: Object.entries(UNITS).map(([id, x]) => ({ id: `.hire ${id} info`, title: `${x.price <= u.wallet ? '✅' : '❌'} ${x.name}`, description: `${fmt(x.price)} · owned ${u.units[id] || 0}/${x.cap} · ATK ${x.atk}/DEF ${x.def} · ${unitLoreOf(id)[0]}` })) }] };
          return out;
        }
        const owned = u.units[unitId] || 0;
        if ((args[1] || '').toLowerCase() === 'info') {
          const lore = unitLoreOf(unitId);
          return attachItemArt(R(`┌─ム ⚔️ *${unit.name}* · ${fmt(unit.price)} each\n│ 🎙️ ${lore[0]}\n│ Owned ${owned}/${unit.cap} · ATK ${unit.atk}/DEF ${unit.def} each\n│ Wallet ${fmt(u.wallet)} · Bank ${fmt(u.bank)}\n╰──────────────────╯`,
            [{ label: `⚔️ Hire 1 ${unit.name}`, id: `.hire ${unitId}` },
             { label: '⚔️ Hire all affordable', id: `.hire ${unitId} all` },
             { label: '🎨 Photoreal art', id: unitArtDoorOf(unitId) },
             { label: '⚔️ All units', id: '.hire' }]), unitId, `⚔️ ${unit.name}`);
        }
        if (args[1] !== undefined && !['all', 'max'].includes(args[1].toLowerCase()) && !(/^[1-9]\d*$/.test(args[1])))
          return R(`⚠️ Quantity “${args[1]}” is not a count — nothing hired. Use .hire ${unitId} <n>|all|info`);
        let qty = ['all', 'max'].includes((args[1] || '').toLowerCase()) ? Infinity
          : args[1] === undefined ? 1 : parseInt(args[1]);
        qty = Math.min(qty, unit.cap - owned, Math.floor((u.wallet + u.bank) / unit.price));
        if (qty <= 0) return R(owned >= unit.cap ? `${unit.name} at cap ${unit.cap}.` : `Need ${fmt(unit.price)} each, pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)}.`);
        const pay = payFrom(u, unit.price * qty); u.units[unitId] = owned + qty;
        recordEvent(this.db,{type:'hire',from,amount:-unit.price*qty,detail:`${qty}x ${unitId}`}); this.emit('economy.spend',{actor:from,amount:-unit.price*qty,detail:`hire ${unitId}`});
        treasuryIn(this.db, unit.price * qty, { kind: 'sink', from, detail: `hire ${qty}x ${unitId}` });
        const p = this.power(u);
        return attachItemArt(R(outcomeText({ title: `⚔️ Hired ${qty}× ${unit.name} (${owned + qty}/${unit.cap})`,
          summary: `🎙️ ${unitLoreOf(unitId)[0]}`,
          changes: [{label:'Wallet',after:u.wallet},{label:'Bank',after:u.bank}],
          consequences: [`Power ATK ${p.atk} DEF ${p.def}.${pullNote(pay, fmt)}`],
          next: ['.trainall', '.hq', '.clash'] }), ['.trainall', '.hq', '.clash']), unitId, `⚔️ ${unit.name}`);
      }
      case 'trainall': case 'hireall': {
        if (args[0] !== undefined) return R(`⚠️ .${cmd} takes no argument (“${args[0]}”) — nothing trained. Bare .${cmd} cap-fills.`);
        let spent = 0, hired = [];
        for (const [id, unit] of Object.entries(UNITS)) {
          const owned = u.units[id] || 0;
          const qty = Math.min(unit.cap - owned, Math.floor((u.wallet + u.bank) / unit.price));
          if (qty > 0) { payFrom(u, unit.price * qty); u.units[id] = owned + qty; spent += unit.price * qty; hired.push(`${qty}× ${unit.name}`); }
        }
        if (!hired.length) return R('Nothing to train — caps full or wallet empty. .daily · .work earn first.', ['.daily', '.work', '.hq']);
        const p = this.power(u);
        recordEvent(this.db,{type:'hire.all',from,amount:-spent,detail:hired.join(',')}); this.emit('economy.spend',{actor:from,amount:-spent,detail:'trainall'});
        treasuryIn(this.db, spent, { kind: 'sink', from, detail: 'trainall' });
        return R(outcomeText({ title: `⚔️ Trained ${hired.join(', ')} for ${fmt(spent)} (pocket+bank)`,
          changes: [{label:'Wallet',after:u.wallet},{label:'Bank',after:u.bank}],
          consequences: [`Power ATK ${p.atk} DEF ${p.def}`],
          next: ['.hq', '.clash', '.quicktrade'] }), ['.hq', '.clash', '.quicktrade']);
      }
      case 'armoury': case 'sf': {
        const isSf = cmd === 'sf';
        const key = isSf ? 'sfLv' : 'armouryLv';
        const tiers = isSf ? SF_TIERS : ARMOURY_TIERS;
        const lv = u[key] || 0;
        const label = isSf ? 'Special Force' : 'Armoury';
        if (args.length && (args[0] || '').toLowerCase() !== 'upgrade') return R(`⚠️ Unknown “${args.join(' ').slice(0, 40)}” for .${cmd} — nothing upgraded. Bare .${cmd} to view, .${cmd} upgrade to upgrade.`);
        { const tr = trailing(1, 'upgraded', `.${cmd} upgrade`); if (tr) return tr; }
        if ((args[0] || '').toLowerCase() === 'upgrade') {
          if (lv >= tiers.length - 1) return R(`🏆 ${label} maxed: *${tiers[lv]}* Lv ${lv}.`);
          const cost = ladderCost(lv);
          if (u.wallet + u.bank < cost) return R(`Need ${fmt(cost)} to upgrade ${label} to Lv ${lv + 1}, pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)}.`);
          const pay = payFrom(u, cost); u[key] = lv + 1;
          recordEvent(this.db,{type:'upgrade',from,amount:-cost,detail:`${cmd} lv${lv+1}`}); this.emit('economy.spend',{actor:from,amount:-cost,detail:`${cmd} upgrade`});
          treasuryIn(this.db, cost, { kind: 'sink', from, detail: `${cmd} upgrade lv${lv+1}` });
          const p = this.power(u);
          return R(outcomeText({ title: `⬆️ *${label} Lv ${lv + 1} — ${tiers[lv + 1]}* · power ×${p.mult.toFixed(2)}`,
            changes: [{label:'Wallet',after:u.wallet},{label:'Bank',after:u.bank}],
            consequences: [`ATK ${p.atk} DEF ${p.def}.${pullNote(pay, fmt)}`],
            next: ['.hq', isSf ? '.armoury' : '.sf', '.clash'] }),
            ['.hq', isSf ? '.armoury' : '.sf', '.clash']);
        }
        const rows = tiers.map((t, i) => `│ ${i === lv ? '▶' : i < lv ? '✅' : '🔒'} Lv ${i} *${t}* · ×${(1 + i * (isSf ? 0.15 : 0.1)).toFixed(2)}${i > lv ? ` · upgrade ${fmt(ladderCost(i - 1))}` : ''}`);
        return R(`┌─ム ${isSf ? '🥷' : '🛡️'} *${label.toUpperCase()} Lv ${lv} — ${tiers[lv]}* · Wallet ${fmt(u.wallet)}\n${rows.join('\n')}\n│ \`\`\`.${cmd} upgrade\`\`\`\n╰──────────────────╯`,
          [`.${cmd} upgrade`, '.hq', isSf ? '.armoury' : '.sf']);
      }
      case 'joint': {
        { const bad = args.filter(a => !/^@/.test(a) && !/^(accept|decline)$/i.test(a));
          if (bad.length) return R(`⚠️ Extra “${bad.join(' ').slice(0, 40)}” — no invite sent, nothing fought. Usage: .joint @ally @target`); }
        sanitizeDoorStores(this.db, this.owner);
        const sub = (args[0] || '').toLowerCase();
        if (sub === 'accept' || sub === 'decline') {
          const inv = this.db.jointInvites[from];
          if (!inv) return R('🤝 No pending joint invite for you — only the invited ally can accept. Start one: .joint @ally @target', ['.joint', '.hq']);
          delete this.db.jointInvites[from];
          if (now() - inv.at > 2 * 60000)
            return R(`⌛ Joint invite expired (2 min window). ${inv.fromName} can re-invite: .joint @ally @target`, ['.hq', '.clash']);
          if (sub === 'decline') return R(`🤝 ${u.name} declined the joint clash. No hard feelings — .hq to train.`, ['.hq']);
          const leader = existingOperative(this, inv.from), ally = u, foe = existingOperative(this, inv.foe);
          if (!leader || !foe) return R('🤝 That joint invite names someone with no account here — never played, nothing fought. .joint @ally @target', ['.hq']);
          { const rr = regroupRefusal(leader) || regroupRefusal(ally); if (rr) return doorReply(rr, [trainDoor, rivalDoor, depositDoor()], '🧭 Regroup doors');
            const cr = calmRefusal(foe); if (cr) return doorReply(cr, [rivalDoor, trainDoor, depositDoor()], '🕊️ Calm doors'); }
          leader.last.clash = now(); ally.last.clash = now();
          const jointTravel = travelPlan(leader, foe);
          const jointRegroup = recordRegroup(leader, { kind: 'joint', travelMin: jointTravel.travelMin });
          recordRegroup(ally, { kind: 'joint', travelMin: jointTravel.travelMin });
          const jointCalm = recordCalm(foe);
          leader.last.clash = now(); ally.last.clash = now(); addFatigue(leader, 14); addFatigue(ally, 12); addFatigue(foe, 10);
          const a1 = powerBreakdown(leader, UNITS, findItem), a2 = powerBreakdown(ally, UNITS, findItem);
          const atk = { atk: a1.atk + a2.atk, gearAtk: a1.gearAtk + a2.gearAtk,
            weapons: a1.weapons + a2.weapons, vests: a1.vests + a2.vests };
          const def = powerBreakdown(foe, UNITS, findItem);
          const rollA = Math.round(atk.atk * (0.7 + this.rng() * 0.6));
          const rollD = Math.round(def.def * (0.7 + this.rng() * 0.6));
          const base = { attackerName: `${leader.name} + ${ally.name}`, defenderName: foe.name,
            atk, def, rollA, rollD, arsenalA: arsenalLine([leader, ally], findItem, 'atk'),
            arsenalD: arsenalLine([foe], findItem, 'def'), UNITS, fmt };
          const ments = [inv.from, inv.foe];
          if (rollA > rollD) {
            const gross = Math.min(foe.wallet, Math.round(foe.wallet * 0.15) + 10000);
            const block = blockMath([leader, ally], foe);
            const legs = [];
            let net = Math.min(foe.wallet, Math.round(gross * (100 - block.netPct) / 100));
            legs.push({ label: 'bodyguards blocked', amount: gross - net });
            const shield = lootShield(this.db, inv.foe, foe, net);
            legs.push({ label: shield.insured && shield.blast
                ? 'insurance + blast absorbed'
                : shield.insured ? 'insurance absorbed' : 'blast doors absorbed',
              amount: net - shield.net });
            net = shield.net;
            addHeat(leader, 3); addHeat(ally, 2);
            const jf = resolveForces({ u: leader, heat: heatOf(leader), stakes: net, rng: this.rng, fmt, success: true });
          if (jf.fine + jf.seized > 0) treasuryIn(this.db, jf.fine + jf.seized, { kind: 'seizure', from, detail: 'forces fine/seizure' });
            if (jf.heatAfter != null) leader.heat = jf.heatAfter;
            { const before = net; net = Math.round(net * jf.lootKeptPct / 100);
              legs.push({ label: 'forces seized', amount: before - net }); }
            const shareLeader0 = Math.round(net * a1.atk / Math.max(1, a1.atk + a2.atk));
            const shareAlly0 = net - shareLeader0;
            const tL = gangTithe(this.db, inv.from, shareLeader0), tA = gangTithe(this.db, from, shareAlly0);
            const shareLeader = tL.keep, shareAlly = tA.keep;
            foe.wallet -= net; leader.wallet += shareLeader; ally.wallet += shareAlly;
            recordEvent(this.db,{type:'joint.loot',from:inv.from,amount:shareLeader,detail:foe.name});
            recordEvent(this.db,{type:'joint.loot',from,amount:shareAlly,detail:foe.name});
            leader.wins++; ally.wins++; foe.losses++;
            leader.looted = (leader.looted || 0) + shareLeader;
            ally.looted = (ally.looted || 0) + shareAlly;
            foe.lostLoot = (foe.lostLoot || 0) + net;
            recordLedger(this.db, { kind: 'loot', from: inv.foe, to: inv.from,
              amount: net, detail: 'joint clash loot',
              legs: [{ account: inv.foe, delta: -net },
                { account: inv.from, delta: shareLeader },
                { account: from, delta: shareAlly },
                ...(tL.tithe + tA.tithe ? [{ account: 'treasury:clan', delta: tL.tithe + tA.tithe }] : [])] });
            const lossesA = [...applyLosses(leader, 0.04, this.rng, UNITS),
              ...applyLosses(ally, 0.04, this.rng, UNITS)];
            const text = battleReport({ ...base, title: '⚔️ *JOINT CLASH — VICTORY!* ⚔️',
              loot: { label: 'Loot', gross, net, block, legs,
                kept: shareLeader + shareAlly, tithe: tL.tithe + tA.tithe },
              lossesA,
              lossesD: applyLosses(foe, 0.10, this.rng, UNITS, { minOne: true }),
              extra: [`🤝 Split by attack power (${a1.atk} vs ${a2.atk}): ${leader.name} +${fmt(shareLeader)} · ${ally.name} +${fmt(shareAlly)}`, jf.text, ...shield.notes, jointTravel.text, jointRegroup.text, jointCalm.text] });
            this.save();
            return { text, buttons: victoryDoors(leader.name, lossesA), mentions: ments };
          }
          leader.losses++; ally.losses++; foe.wins++; addHeat(leader, 4); addHeat(ally, 3);
          const jf2 = resolveForces({ u: leader, heat: heatOf(leader), stakes: foe.wallet, rng: this.rng, fmt, success: false });
          if (jf2.fine + jf2.seized > 0) treasuryIn(this.db, jf2.fine + jf2.seized, { kind: 'seizure', from, detail: 'forces fine/seizure' });
          if (jf2.heatAfter != null) leader.heat = jf2.heatAfter;
          const text = battleReport({ ...base, title: '💀 *JOINT CLASH — REPELLED!* 💀',
            lossesA: [...applyLosses(leader, 0.12, this.rng, UNITS, { minOne: true }), ...applyLosses(ally, 0.08, this.rng, UNITS)],
            lossesD: applyLosses(foe, 0.03, this.rng, UNITS),
            extra: [`🛡️ ${foe.name} held the line.`, jf2.text, jointTravel.text, jointRegroup.text, jointCalm.text] });
          this.save();
          return { text, buttons: defeatDoors(foe.name), mentions: ments };
        }
        // Invite forms: .joint @ally @target · reply to target + .joint @ally
        let allyId = mentions[0], foeId = mentions[1];
        if (!foeId && allyId && quotedFrom && quotedFrom !== from) foeId = quotedFrom;
        if (!allyId || !foeId)
          return R('🤝 *Joint clash:* .joint @ally @target — or reply to the target\'s message with .joint @ally. Ally gets an Accept button (2 min to tap). Loot splits by attack power.',
            ['.hq', '.clash']);
        if (allyId === from || foeId === from || allyId === foeId)
          return R('🤝 Ally and target must be two other people. .joint @ally @target', ['.hq']);
        if ((botJid || this.botJid) && (allyId === (botJid || this.botJid) || foeId === (botJid || this.botJid)))
          return R('🤝 Peace itself can neither ally nor be the target — no invite sent, nothing fought. .joint @ally @target', ['.hq']);
        const ally = existingOperative(this, allyId), foe = existingOperative(this, foeId);
        if (!ally || !foe) return noAccount('.joint @ally @target');
        this.db.jointInvites[allyId] = { from, fromName: u.name, foe: foeId, at: now() };
        this.save();
        return { text: `🤝⚔️ *JOINT CLASH INVITE*\n${u.name} + ${ally.name} vs ${foe.name} (wallet ${fmt(foe.wallet)})\n@${allyId.split('@')[0]} tap Accept within 2 min — loot splits by attack power.`,
          buttons: [{ label: '✅ Accept Joint Clash', id: '.joint accept' },
            { label: '❌ Decline', id: '.joint decline' }],
          exactButtons: true, mentions: [allyId, foeId] };
      }
      case 'shoot': {
        { const bad = args.filter(a => !/^@/.test(a)); if (bad.length) return R(`⚠️ Extra “${bad.join(' ').slice(0, 40)}” — nothing shot. Usage: .shoot @user`); }
        if (!mentions[0]) return R('🔫 *Shoot who?* Aim three ways — tag them: .shoot @user · reply to their message with .shoot · or name them: .shoot Ada. One ammo charge per shot; a hit takes 5% of their pocket + ₦5,000 before insurance, blast doors and forces take their cuts, and both sides can lose troops. No target named, no ammo spent — pick a pocket worth the charge:',
          !hasWeapon(u) ? [{ label: '🔫 Buy Pistol', id: '.buy pistol' }, { label: '🛒 Weapons', id: '.shop weapons' }]
            : ammoOf(u) <= 0 ? [{ label: '🧨 Buy Ammo', id: '.buy ammo' }, { label: '🛒 Weapons', id: '.shop weapons' }]
            : [{ label: '🏆 Rival your size', id: '.topmembers' }, { label: '🏋️ Train all', id: '.trainall' }]);
        if (mentions[0] === from)
          return R('🔫 Shooting yourself loots nothing and burns ammo — nothing shot. Name someone else: .shoot @user', SHIELD_DOORS);
        if ((botJid || this.botJid) && mentions[0] === (botJid || this.botJid))
          return R('🔫 Peace itself is not a target — nothing shot, no ammo spent. Name someone else: .shoot @user', SHIELD_DOORS);
        const t = target();
        if (!t) return noAccount('.shoot @user');
        if (!hasWeapon(u))
          return R('🔫 *No weapon.* Bare hands do not shoot. Arm up first:',
            [{ label: '🔫 Buy Pistol', id: '.buy pistol' }, { label: '🛒 Weapons', id: '.shop weapons' }, { label: '💰 Wallet', id: '.wallet' }]);
        if (ammoOf(u) <= 0)
          return R('🧨 *Out of ammo.* Your weapon clicks empty. Restock:',
            [{ label: '🧨 Buy Ammo', id: '.buy ammo' }, { label: '🛒 Weapons', id: '.shop weapons' }, { label: '💰 Wallet', id: '.wallet' }]);
        if (shielded(t, now(), this.power(u).total / Math.max(1, this.power(t).total)))
          return R(shieldRefusal(t, now()) + ' No ammo spent.', SHIELD_DOORS);
        { const rr = regroupRefusal(u); if (rr) return doorReply(rr + ' No ammo spent.', [trainDoor, { label: '🧨 Buy ammo', id: '.buy ammo', why: 'Restock while the team regroups' }, depositDoor()], '🧭 Regroup doors');
          const cr = calmRefusal(t); if (cr) return doorReply(cr + ' No ammo spent.', [rivalDoor, trainDoor, depositDoor()], '🕊️ Calm doors'); }
        const shootTravel = travelPlan(u, t);
        const shootRegroup = recordRegroup(u, { kind: 'shoot', travelMin: shootTravel.travelMin });
        const shootCalm = recordCalm(t);
        u.ammo--; addFatigue(u, 8); addHeat(u, 2);
        const atk = powerBreakdown(u, UNITS, findItem), def = powerBreakdown(t, UNITS, findItem);
        const rollA = Math.round(atk.atk * (0.7 + this.rng() * 0.6) * (1 - fatiguePenalty(u)));
        const rollD = Math.round(def.def * (0.7 + this.rng() * 0.6));
        // Scenedelta8: shoot is a scene, not a receipt — same
        // battleReport causality as clash (scale, power/bonus why,
        // top-3 arsenal, closed loot, losses both sides), doors
        // that commit. Losses are real unit deductions, lighter
        // than clash: a shot is one charge, not a full assault.
        const base = { attackerName: u.name, defenderName: t.name, atk, def, rollA, rollD,
          arsenalA: arsenalLine([u], findItem, 'atk'), arsenalD: arsenalLine([t], findItem, 'def'), UNITS, fmt };
        const shootDoors = (hit, lossesA) => {
          const again = ammoOf(u) > 0
            ? nameDoor(hit ? '🔫 Shoot again:' : '🔫 Rematch: shoot', '.shoot', t.name) : null;
          const restock = { label: `🧨 Buy ammo (${ammoOf(u)} left)`, id: '.buy ammo' };
          const shieldDoor = { label: '🛡️ Buy insurance ₦500,000', id: '.buy insurance' };
          const rebuild = lossesA?.length
            ? { label: '⚔️ Hire all — replace losses', id: '.hire all' }
            : { label: '🛡️ Armoury upgrade', id: '.armoury upgrade' };
          const doors = [again || restock,
            hit ? shieldDoor : rebuild,
            hit ? rebuild : shieldDoor].filter(Boolean);
          const rowDoors = [...doors, restock,
            nameDoor('⚔️ Revenge: clash', '.clash', t.name),
            { label: '🏦 Deposit all — pocket safe', id: '.deposit all' }]
            .filter(Boolean)
            .filter((d, i, all) => all.findIndex(x => x.id === d.id) === i);
          return { buttons: doors, exactButtons: true,
            list: { title: '🔫 Shoot doors', sections: [{ title: 'Select — applied at once',
              rows: rowDoors.map(d => ({ id: d.id, title: d.label })) }] } };
        };
        if (rollA > rollD) {
          const gross = Math.min(t.wallet, Math.round(t.wallet * 0.05) + 5000);
          const legs = [];
          const shield = lootShield(this.db, mentions[0], t, gross);
          legs.push({ label: shield.insured && shield.blast
              ? 'insurance + blast absorbed'
              : shield.insured ? 'insurance absorbed' : 'blast doors absorbed',
            amount: gross - shield.net });
          let loot = shield.net;
          const sf2 = resolveForces({ u, heat: heatOf(u), stakes: loot, rng: this.rng, fmt, success: true });
          if (sf2.fine + sf2.seized > 0) treasuryIn(this.db, sf2.fine + sf2.seized, { kind: 'seizure', from, detail: 'forces fine/seizure' });
          if (sf2.heatAfter != null) u.heat = sf2.heatAfter;
          { const before = loot; loot = Math.round(loot * sf2.lootKeptPct / 100);
            legs.push({ label: 'forces seized', amount: before - loot }); }
          const tithe = gangTithe(this.db, from, loot);
          t.wallet -= loot; u.wallet += tithe.keep; u.wins++; t.losses++; this.gain(u, 40);
          recordEvent(this.db,{type:'shoot.loot',from,amount:tithe.keep,detail:t.name});
          u.looted = (u.looted || 0) + loot; t.lostLoot = (t.lostLoot || 0) + loot;
          recordLedger(this.db, { kind: 'loot', from: mentions[0], to: from,
            amount: loot, detail: 'shoot loot',
            legs: [{ account: mentions[0], delta: -loot },
              { account: from, delta: tithe.keep },
              ...(tithe.tithe ? [{ account: 'treasury:clan', delta: tithe.tithe }] : [])] });
          const lossesA = applyLosses(u, 0.02, this.rng, UNITS);
          const text = battleReport({ ...base, title: '🔫💥 *Shot fired — HIT!*',
            loot: { label: 'Loot', gross, net: loot, legs,
              kept: tithe.keep, tithe: tithe.tithe },
            lossesA,
            lossesD: applyLosses(t, 0.06, this.rng, UNITS, { minOne: true }),
            extra: [`🧨 Ammo left: ${u.ammo} · Wallet: ${fmt(u.wallet)} · 🔥 heat ${heatOf(u)}/100 · Record ${u.wins}W/${u.losses}L`,
              sf2.text, ...shield.notes, shootTravel.text, shootRegroup.text, shootCalm.text,
              ...(titheNote(tithe, fmt) ? [titheNote(tithe, fmt)] : [])] });
          this.save();
          return { text, ...shootDoors(true, lossesA), mentions };
        }
        u.losses++; t.wins++; addHeat(u, 2);
        const sf3 = resolveForces({ u, heat: heatOf(u), stakes: t.wallet, rng: this.rng, fmt, success: false });
          if (sf3.fine + sf3.seized > 0) treasuryIn(this.db, sf3.fine + sf3.seized, { kind: 'seizure', from, detail: 'forces fine/seizure' });
        if (sf3.heatAfter != null) u.heat = sf3.heatAfter;
        const lossesA = applyLosses(u, 0.06, this.rng, UNITS, { minOne: true });
        const text = battleReport({ ...base, title: '🔫 *Shot fired — MISSED.*',
          lossesA,
          lossesD: applyLosses(t, 0.02, this.rng, UNITS),
          extra: [`🧨 Ammo left: ${u.ammo} · 🔥 heat ${heatOf(u)}/100 · Record ${u.wins}W/${u.losses}L — the charge is gone, ${t.name} keeps every naira.`,
            sf3.text, shootTravel.text, shootRegroup.text, shootCalm.text] });
        this.save();
        return { text, ...shootDoors(false, lossesA), mentions };
      }
      case 'hq': case 'military': {
        const p = this.power(u);
        const forces = Object.entries(UNITS).map(([id, x]) =>
          `│ ${x.name}: ${u.units[id] || 0}/${x.cap} · ATK ${x.atk}/DEF ${x.def}`);
        const gear = Object.entries(u.items).map(([id, q]) => `${findItem(id)?.name || id} ×${q}`);
        const hqOut = R([
          militaryHeader('Galaxy War Division'),
          `┌─ム 🎖️ *PEACE MILITARY COMMAND — ${u.name}*`,
          `│ 💰 Wallet ${fmt(u.wallet)} · Bank ${fmt(u.bank)} · Safe ${fmt(u.safe)}`,
          `│ ⚔️ Deployed forces:`, ...forces,
          `│ 🛡️ Armoury Lv ${u.armouryLv || 0} *${ARMOURY_TIERS[u.armouryLv || 0]}* · ×${(1 + (u.armouryLv || 0) * 0.1).toFixed(2)}`,
          `│ 🥷 Special Force Lv ${u.sfLv || 0} *${SF_TIERS[u.sfLv || 0]}* · ×${(1 + (u.sfLv || 0) * 0.15).toFixed(2)}`,
          `│ 🎒 Arsenal: ${gear.join(', ') || 'none — .quicktrade'}`,
          `│ 💪 ATK ${p.atk} · DEF ${p.def} · Total ${p.total} (×${p.mult.toFixed(2)})`,
          `│ 🏆 Record ${u.wins}W/${u.losses}L · 🔥 heat ${heatOf(u)}/100 wanted by ${forceTier(heatOf(u)).name} · 🥵 fatigue ${Math.round(u.fatigue || 0)}/100`,
          `│ 📍 ${locationOf(u).node.name}, ${locationOf(u).node.state} · Σ net worth ${fmt(netWorthOf(this.db, from, u).total)}`,
          `│ ${regroupStatus(u)}`,
          '│ ```.hire all``` · ```.trainall``` · ```.armoury upgrade``` · ```.sf upgrade```',
          '│ ```.joint @ally @target``` · ```.rob @user vault``` · ```.quicktrade```',
          '╰──────────────────╯',
        ].join('\n'), [{ label: '⚔️ Hire All', id: '.hire all' }, { label: '🎖️ Train All', id: '.trainall' },
          { label: '🛡️ Armoury', id: '.armoury' }, { label: '🥷 Special Force', id: '.sf' },
          { label: '⚡ Quick Trade', id: '.quicktrade' }]);
        hqOut.nativeCard = true; hqOut.cardTitle = '🎖️ Peace Military Command';
        return hqOut;
      }
      case 'clash': {
        { const bad = args.filter(a => !/^@/.test(a)); if (bad.length) return R(`⚠️ Extra “${bad.join(' ').slice(0, 40)}” — nothing fought. Usage: .clash @user`); }
        if (!mentions[0]) return R('⚔️ *Clash who?* Name your opponent — tag them: .clash @user. No name, no fight; the board shows who is worth your steel:', SHIELD_DOORS);
        if (mentions[0] === from)
          return R('⚔️ Clashing yourself loots nothing and farms your own record — nothing fought. Name someone else: .clash @user', ['.hq']);
        if ((botJid || this.botJid) && mentions[0] === (botJid || this.botJid))
          return R('⚔️ Peace itself is not a clash opponent — nothing fought. Name someone else: .clash @user', ['.hq']);
        const t = target();
        if (!t) return noAccount('.clash @user');
        if (shielded(t, now(), this.power(u).total / Math.max(1, this.power(t).total)))
          return R(shieldRefusal(t, now()), SHIELD_DOORS);
        { const rr = regroupRefusal(u); if (rr) return doorReply(rr, [trainDoor, rivalDoor, depositDoor()], '🧭 Regroup doors');
          const cr = calmRefusal(t); if (cr) return doorReply(cr, [rivalDoor, trainDoor, depositDoor()], '🕊️ Calm doors'); }
        // No clock: clash again now, tired troops fight at a penalty.
        const tired = fatiguePenalty(u);
        u.last.clash = now();
        const clashTravel = travelPlan(u, t);
        const clashRegroup = recordRegroup(u, { kind: 'clash', travelMin: clashTravel.travelMin });
        const clashCalm = recordCalm(t);
        const atk = powerBreakdown(u, UNITS, findItem), def = powerBreakdown(t, UNITS, findItem);
        const rollA = Math.round(atk.atk * (0.7 + this.rng() * 0.6) * (1 - tired));
        const rollD = Math.round(def.def * (0.7 + this.rng() * 0.6) * (1 - fatiguePenalty(t)));
        const base = { attackerName: u.name, defenderName: t.name, atk, def, rollA, rollD,
          arsenalA: arsenalLine([u], findItem, 'atk'), arsenalD: arsenalLine([t], findItem, 'def'), UNITS, fmt };
        addFatigue(u, 14); addFatigue(t, 10);
        if (rollA > rollD) {
          const gross = Math.min(t.wallet, stealCap(this.power(u).total, this.power(t).total,
            Math.round(t.wallet * 0.15) + 10000));
          const block = blockMath([u], t);
          const legs = [];
          let net = Math.min(t.wallet, Math.round(gross * (100 - block.netPct) / 100));
          legs.push({ label: 'bodyguards blocked', amount: gross - net });
          const shield = lootShield(this.db, mentions[0], t, net);
          legs.push({ label: shield.insured && shield.blast
              ? 'insurance + blast absorbed'
              : shield.insured ? 'insurance absorbed' : 'blast doors absorbed',
            amount: net - shield.net });
          net = shield.net;
          addHeat(u, 3);
          const cf = resolveForces({ u, heat: heatOf(u), stakes: net, rng: this.rng, fmt, success: true });
          if (cf.fine + cf.seized > 0) treasuryIn(this.db, cf.fine + cf.seized, { kind: 'seizure', from, detail: 'forces fine/seizure' });
          if (cf.heatAfter != null) u.heat = cf.heatAfter;
          { const before = net; net = Math.round(net * cf.lootKeptPct / 100);
            legs.push({ label: 'forces seized', amount: before - net }); }
          // Blend coefficient (audit): both roads on one character
          // earn crime at 85%; the held-back share stays with the
          // victim, named as a leg — never burned, never silent.
          { const wmode = isGroup ? (this.db.groups[chat]?.worldMode || 'blend') : 'blend';
            const coeff = coefficientFor(wmode, 'crime');
            if (coeff < 1) { const before = net;
              net = applyCoefficient(net, wmode, 'crime');
              legs.push({ label: `Blend ×${coeff} held back for victim`, amount: before - net }); } }
          t.wallet -= net; const tithe = gangTithe(this.db, from, net);
          recordEvent(this.db,{type:'clash.loot',from,amount:tithe.keep,detail:t.name}); this.emit('combat.result',{actor:from,amount:tithe.keep,detail:`clash vs ${t.name}`});
          u.wallet += tithe.keep; u.wins++; t.losses++; this.gain(u, 120);
          u.looted = (u.looted || 0) + net; t.lostLoot = (t.lostLoot || 0) + net;
          recordLedger(this.db, { kind: 'loot', from: mentions[0], to: from,
            amount: net, detail: 'clash loot',
            legs: [{ account: mentions[0], delta: -net },
              { account: from, delta: tithe.keep },
              ...(tithe.tithe ? [{ account: 'treasury:clan', delta: tithe.tithe }] : [])] });
          const lossesA = applyLosses(u, 0.04, this.rng, UNITS);
          const text = battleReport({ ...base, title: '⚔️ *CLASH — VICTORY!* ⚔️',
            loot: { label: 'Loot', gross, net, block, legs,
              kept: tithe.keep, tithe: tithe.tithe },
            lossesA,
            lossesD: applyLosses(t, 0.10, this.rng, UNITS, { minOne: true }),
            extra: [`🏆 Record ${u.wins}W/${u.losses}L · 🥵 fatigue ${Math.round(u.fatigue)}/100${tired ? ` (fought at −${Math.round(tired * 100)}%)` : ''} · 🔥 heat ${heatOf(u)}/100 · Wallet ${fmt(u.wallet)}`, cf.text, ...shield.notes, clashTravel.text, clashRegroup.text, clashCalm.text, ...(titheNote(tithe, fmt) ? [titheNote(tithe, fmt)] : [])] });
          this.save();
          const card = momentReply({ kicker: 'CLASH VICTORY', title: `${u.name} wins`, name: u.name,
            sect: u.jianghu?.sect, lines: [`Beat ${t.name} · roll ${rollA.toLocaleString()} vs ${rollD.toLocaleString()}`,
              `Loot ${fmt(net)} · ${u.wins}W/${u.losses}L`],
            caption: text, buttons: victoryDoors(u.name, lossesA) });
          return { ...card, mentions };
        }
        const loss = Math.min(u.wallet, 30000); u.wallet -= loss; u.losses++; t.wins++; addHeat(u, 4);
        const cf2 = resolveForces({ u, heat: heatOf(u), stakes: t.wallet, rng: this.rng, fmt, success: false });
          if (cf2.fine + cf2.seized > 0) treasuryIn(this.db, cf2.fine + cf2.seized, { kind: 'seizure', from, detail: 'forces fine/seizure' });
        if (cf2.heatAfter != null) u.heat = cf2.heatAfter;
        const text = battleReport({ ...base, title: '💀 *CLASH — DEFEAT!* 💀',
          lossesA: applyLosses(u, 0.12, this.rng, UNITS, { minOne: true }),
          lossesD: applyLosses(t, 0.03, this.rng, UNITS),
          extra: [`💸 Lost ${fmt(loss)} · Record ${u.wins}W/${u.losses}L · 🔥 heat ${heatOf(u)}/100 · Wallet ${fmt(u.wallet)}`, cf2.text, clashTravel.text, clashRegroup.text, clashCalm.text] });
        this.save();
        return { text, buttons: defeatDoors(t.name), mentions };
      }
      case 'slots': case 'slot': {
        const slotOdds = 'Odds: triple 7️⃣ 50× (1 in 216), 💎 20×, other triple 8×, adjacent pair 1.5× — expected return 0.89×, minimum ₦100.';
        const spinDoor = () => u.wallet >= 100
          ? { label: `🎰 Spin ${fmt(Math.min(u.wallet, 1000))}`, id: `.slots ${Math.min(u.wallet, 1000)}`, why: 'Bet your wallet covers' } : null;
        const slotDoors = () => [spinDoor(), dailyDoor(), workDoor()].filter(Boolean);
        if (args.length > 1)
          return doorReply(`⚠️ Extra “${args.slice(1).join(' ').slice(0, 40)}” — nothing played, wallet ${fmt(u.wallet)} untouched. ${slotOdds}`, slotDoors(), '🎰 Slots doors');
        if (args[0] !== undefined && !(/^\d+$/.test(args[0]) && parseInt(args[0]) >= 100 && parseInt(args[0]) <= u.wallet)) {
          const want = /^\d+$/.test(args[0]) ? parseInt(args[0]) : null;
          const why = want === null ? `“${args[0].slice(0, 40)}” is not a bet`
            : want < 100 ? `Bet ${fmt(want)} is ${fmt(100 - want)} under the ₦100 minimum`
            : `Bet ${fmt(want)} exceeds wallet ${fmt(u.wallet)} — ${fmt(want - u.wallet)} short`;
          return doorReply(`🎰 ${why}. Nothing played. Usage: .slots <bet>. ${slotOdds}`, slotDoors(), '🎰 Slots doors');
        }
        const bet = args[0] === undefined ? Math.min(u.wallet, 1000) : parseInt(args[0]);
        if (bet < 100) return doorReply(`🎰 Wallet ${fmt(u.wallet)} is ${fmt(100 - u.wallet)} short of the ₦100 minimum — nothing played. ${slotOdds} Earn the gap:`,
          [dailyDoor(), workDoor(), storyDoor].filter(Boolean), '🎰 Slots doors');
        u.wallet -= bet;
        treasuryIn(this.db, bet, { kind: 'sink', from, detail: 'slots bet' });
        const faces = ['🍒', '🍋', '💎', '⭐', '🔔', '7️⃣'];
        const spin = [0, 1, 2].map(() => faces[Math.floor(this.rng() * faces.length)]);
        let mult = 0;
        if (spin[0] === spin[1] && spin[1] === spin[2]) mult = spin[0] === '7️⃣' ? 50 : spin[0] === '💎' ? 20 : 8;
        else if (spin[0] === spin[1] || spin[1] === spin[2]) mult = 1.5;
        const winWant = Math.round(bet * mult);
        const win = treasuryPay(this.db, winWant, { kind: 'reward', to: from, detail: 'slots win' }).paid;
        u.wallet += win; this.gain(u, 10); recordEvent(this.db,{type:'slots',from,amount:win-bet,detail:spin.join('')});
        this.save();
        const card = slotReply({ spin, bet, win, mult, wallet: u.wallet, name: u.name || '', want: winWant });
        // No list here: econNarrate deed wrapper skips list
        // replies, and the slots card must narrate in sync.
        const doors = [...card.buttons,
          ...(u.wallet >= 100 ? [] : [workDoor()].filter(Boolean))].slice(0, 3);
        return { ...card, buttons: doors };
      }
      case 'math': {
        const key = chat || from;
        const live = mathGameOf(key);
        const liveNow = live && now() - live.at <= live.durationMs;
        const tierArg = (args[0] || '').toLowerCase();
        if (args.length > 1)
          return doorReply(`⚠️ Extra “${args.slice(1).join(' ').slice(0, 40)}” — nothing started${liveNow ? `, round still live (${mathLeft(live)}s left, ${mathWait(live)} waiting)` : ''}. Usage: .math [easy|medium|hard|extreme|impossible|tiers]`,
            liveNow ? [{ label: '🧮 Math tiers', id: '.math tiers', why: 'Prize ranges, clocks, XP' }] : mathDoors,
            '🧮 Math doors');
        if (tierArg === 'tiers' || tierArg === 'help') {
          const rows = Object.entries(MATH_TIERS).map(([k, v]) =>
            `• *${k}* — ${fmt(v.prize)}–${fmt(v.prize + v.speedBonus)} (${fmt(v.prize)} + up to ${fmt(v.speedBonus)} speed) · ${Math.round(v.durationMs / 1000)}s · +${v.xp} XP`);
          return doorReply(`🧮 *Math Tiers* (Classic → Impossible) — no stake, streak 🔥${mathStreak()}${liveNow ? `\n⏳ Round still live: ${mathLeft(live)}s left, ${mathWait(live)} waiting — answer it before starting another.` : ''}\n• *classic* — ${fmt(25000)} · 90s · +80 XP\n${rows.join('\n')}\nStart: .math <tier> · Answer: .ans <number>`,
            mathDoors, '🧮 Math tier doors');
        }
        if (tierArg && !Object.prototype.hasOwnProperty.call(MATH_TIERS, tierArg))
          return doorReply(`⚠️ Unknown tier *${tierArg.slice(0, 40)}* — nothing started${liveNow ? `, round still live (${mathLeft(live)}s left, ${mathWait(live)} waiting)` : ''}. Usage: .math [${Object.keys(MATH_TIERS).join('|')}]`,
            liveNow ? [{ label: '🧮 Math tiers', id: '.math tiers', why: 'Prize ranges, clocks, XP' }] : mathDoors,
            '🧮 Math doors');
        // Bare or a tier word while live re-shows the round —
        // it used to silently reroll over the standing game.
        if (liveNow)
          return doorReply(mathLiveHead(live),
            [{ label: '🧮 Math tiers', id: '.math tiers', why: 'Prize ranges, clocks, XP' }],
            '🧮 Math doors');
        const head = live
          ? `⌛ Time's up! Answer was *${live.ans}* — ${mathWait(live)} unclaimed, no stake lost.\n` : '';
        if (tierArg) {
          const q = generateMathQuestion(tierArg, this.rng, this);
          this.db.math[key] = { ...q, by: from, at: now() };
          return doorReply(`${head}🧮 *[${q.label.toUpperCase()}] MATH CHALLENGE* (${Math.round(q.durationMs / 1000)}s)\n*${q.prompt} = ?*\nPrize: ${fmt(q.prize)}–${fmt(q.prize + q.speedBonus)} (${fmt(q.prize)} + up to ${fmt(q.speedBonus)} speed bonus, +${q.xp} XP), streak 🔥${mathStreak()} riding.\nAnswer with .ans <number> — first correct takes it.`,
            [{ label: '🧮 Math tiers', id: '.math tiers', why: 'Prize ranges, clocks, XP' }],
            '🧮 Math doors');
        }
        const a = 3 + Math.floor(this.rng() * 40), b = 3 + Math.floor(this.rng() * 40);
        const ops = [['+', a + b], ['-', a - b], ['×', a * b]];
        const [op, ans] = ops[Math.floor(this.rng() * ops.length)];
        this.db.math[key] = { ans, by: from, at: now(), prize: 25000, durationMs: 90000, xp: 80, label: 'Classic', prompt: `${a} ${op} ${b}` };
        return doorReply(`${head}🧮 *CLASSIC MATH* (90s) — first correct wins ${fmt(25000)} (+80 XP), streak 🔥${mathStreak()} riding:\n*${a} ${op} ${b} = ?*\nAnswer with .ans <number> · Bigger pots: .math easy|medium|hard|extreme|impossible`,
          [{ label: '🧮 Math tiers', id: '.math tiers', why: 'Prize ranges, clocks, XP' }],
          '🧮 Math doors');
      }
      case 'ans': {
        const key = chat || from;
        const game = mathGameOf(key);
        const liveNow = game && now() - game.at <= game.durationMs;
        if (args.length > 1)
          return doorReply(`⚠️ Extra “${args.slice(1).join(' ').slice(0, 40)}” — answer not counted${liveNow ? `, round still live (${mathLeft(game)}s left, ${mathWait(game)} waiting)` : ''}. Usage: .ans <number>`,
            liveNow ? [{ label: '🧮 Math tiers', id: '.math tiers', why: 'Prize ranges, clocks, XP' }] : mathDoors,
            '🧮 Math doors');
        if (!game) {
          if (this.db.math && key in this.db.math) delete this.db.math[key];
          return doorReply(`🧮 No live math game — nothing waiting. Classic pays ${fmt(25000)} in 90s, tiers climb to ${fmt(1000000)} (impossible + speed). Start one:`,
            mathDoors, '🧮 Math doors');
        }
        const elapsed = now() - game.at;
        const dur = game.durationMs || 90000;
        if (elapsed > dur) {
          delete this.db.math[key];
          return mathSettle(`⌛ Time's up! Answer was *${game.ans}* — ${mathWait(game)} unclaimed, no stake lost, streak 🔥${mathStreak()} untouched. Run it back:`,
            [{ label: `🧮 ${game.tier ? game.label || game.tier : 'Classic'} again`, id: `.math${game.tier ? ` ${game.tier}` : ''}` },
             { label: '🧮 Math tiers', id: '.math tiers' }]);
        }
        const raw = String(args[0] || '').trim();
        if (!/^-?\d+$/.test(raw))
          return doorReply(`⚠️ Usage: .ans <number> — round still live, ${mathLeft(game)}s left, ${mathWait(game)} waiting.\n*${mathPrompt(game)} = ?*`,
            [{ label: '🧮 Math tiers', id: '.math tiers', why: 'Prize ranges, clocks, XP' }],
            '🧮 Math doors');
        if (parseInt(raw, 10) !== game.ans)
          return doorReply(`❌ Wrong — ${mathLeft(game)}s left, ${mathWait(game)} still waiting, streak 🔥${mathStreak()} riding.\n*${mathPrompt(game)} = ?*\nAnswer with .ans <number> — first correct takes it.`,
            [{ label: '🧮 Math tiers', id: '.math tiers', why: 'Prize ranges, clocks, XP' }],
            '🧮 Math doors');
        delete this.db.math[key];
        const speed = game.speedBonus ? computeSpeedPrize(elapsed, dur, 0, game.speedBonus) : 0;
        const total = game.prize + speed;
        const xp = game.xp || 80;
        recordStreak(u, 'maths', true);
        const mathPay = treasuryPay(this.db, total, { kind: 'reward', to: from, detail: 'math prize' });
        u.wallet += mathPay.paid; this.gain(u, xp); recordEvent(this.db,{type:'math.win',from,amount:total,detail:game.tier||'classic'});
        const secs = Math.max(0, Math.round(elapsed / 1000));
        const extra = game.tier ? ` [${game.label}] (${secs}s${speed ? `, incl. ${fmt(speed)} speed bonus` : ''})` : ` (${secs}s)`;
        return mathSettle(`✅ ${u.name} wins ${fmt(mathPay.paid)}!${mathPay.reduced ? ` (treasury reduced from ${fmt(total)})` : ''}${extra} +${xp} XP, streak 🔥${mathStreak()}. Wallet: ${fmt(u.wallet)}`,
          [{ label: '🧮 Play again', id: `.math${game.tier ? ` ${game.tier}` : ''}` },
           { label: '🧮 Math tiers', id: '.math tiers' },
           { label: '🏆 Leaderboard', id: '.leaderboard' }]);
      }
      case 'season': {
        if ((sub0 === 'econ' || sub0 === 'economy') && args.length > 1)
          return R(`⚠️ Extra “${args.slice(1).join(' ').slice(0, 40)}” — nothing shown. Usage: .season econ`);
        if (sub0 === 'econ' || sub0 === 'economy') {
          const es = econSeasonOf(this.db);
          return R(`🍂 *ECONOMIC SEASON — ${es.name}* (${waitText(Math.max(0, es.endsAt - now()))} left)\n${es.note}\n` +
            `Applied everywhere shown: shop prices ×${es.price} · wages ×${es.work} · market sell ×${es.marketSell} / buy ×${es.marketBuy} · rent ×${es.rent}\n` +
            `Modifiers are bounded ±25% and never mint: wages/rewards still debit the treasury (.moneyledger treasury), customers pay city/market funds (.biz).\n` +
            `Next phases rotate weekly: inflation · scarcity · festival · fuel · harvest · boom.`,
            [{ label: '📈 Market', id: '.market' }, { label: '🛒 Shop', id: '.shop' },
             { label: '🏦 Treasury', id: '.moneyledger treasury' }]);
        }
        if (args.length) return R(`⚠️ Unknown “${args.join(' ').slice(0, 40)}” for .season — bare .season for the story map, .season econ for economic modifiers, .season advance is owner-only.`);
        const text = seasonMap(this.db, u, fmt) +
          `\n🍂 Economic season: *${econSeasonOf(this.db).name}* — ${econSeasonOf(this.db).note} (.season econ)`;
        const out = R(text, [{ label: '📜 Read Story Lore', id: '.lore' },
          { label: '💎 My Shards', id: '.shards' },
          { label: '💥 Heist Lagos', id: '.heist lagos' },
          { label: `🎟️ Galaxy Pass (${fmt(PASS_PRICE)})`, id: '.pass' }]);
        out.exactButtons = true; out.nativeCard = true; out.cardTitle = '🌌 Galaxy Season Story Map';
        if (landArt().length) out.media = { type: 'image', buffer: landArt(), mimetype: 'image/jpeg', caption: text };
        return out;
      }
      case 'lore':
        if (args.length) return R(`⚠️ Extra “${args.join(' ').slice(0, 40)}” — nothing shown. Usage: .lore`);
        return R(loreText(this.db), [{ label: '🗺️ Season Map', id: '.season' },
          { label: '💎 My Shards', id: '.shards' }, { label: '💥 Heist Lagos', id: '.heist lagos' }]);
      case 'shards': {
        if (args.length && sub0 !== 'claim') return R(`⚠️ Unknown “${args.join(' ').slice(0, 40)}” for .shards — nothing claimed. Bare .shards to view, .shards claim for the set bonus.`);
        { const tr = trailing(1, 'claimed', '.shards claim'); if (tr) return tr; }
        if (sub0 === 'claim') {
          const held = CITIES.filter(c => u.shards?.[c.id]).length;
          if (u.shardClaimed) return R('🏆 Shard set bonus already claimed this season. .season for the finale.', ['.season', '.lore']);
          if (held < 6) return R(`💎 Incomplete set: ${held}/6 shards. Missing cities drop theirs on first successful raid — .season map, .heist <city>.`, ['.season', '.shards']);
          u.shardClaimed = true;
          const shardPay = treasuryPay(this.db, SHARD_SET_BONUS, { kind: 'reward', to: from, detail: 'shard set bonus' });
          u.wallet += shardPay.paid; this.gain(u, 500);
          return R(`🏆🌌 *SIX SHARDS, ONE SKY!* Set bonus ${fmt(shardPay.paid)} paid${shardPay.reduced ? ` (treasury reduced from ${fmt(SHARD_SET_BONUS)})` : ''}. Wallet: ${fmt(u.wallet)}. The finale door knows your name — .lore`, ['.lore', '.season', '.wallet']);
        }
        return R(shardsText(u, fmt), [{ label: '🗺️ Season Map', id: '.season' },
          { label: '💥 Heist Lagos', id: '.heist lagos' }, { label: '🎟️ Galaxy Pass', id: '.pass' }]);
      }
      case 'pass': {
        if (args.length && sub0 !== 'buy') return R(`⚠️ Unknown “${args.join(' ').slice(0, 40)}” for .pass — nothing bought or claimed. Bare .pass views the Galaxy Pass, .pass buy takes it (${fmt(PASS_PRICE)} in-game), .pass status shows the free Season 1 pass, .pass claim takes free rewards waiting.`,
          [{ label: '🎟️ Free pass status', id: '.pass status' }, { label: '🗺️ Season Map', id: '.season' }]);
        { const tr = trailing(1, 'bought', '.pass buy'); if (tr) return tr; }
        if (sub0 === 'buy') {
          if (u.galaxyPass) return R('🎟️ You already hold the Galaxy Pass this season. Abuja +25% and locker breach are yours — .heist abuja', ['.heist abuja', '.season']);
          if (u.wallet + u.bank < PASS_PRICE)
            return R(`🎟️ Galaxy Pass is ${fmt(PASS_PRICE)} in-game. Pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)} — short ${fmt(PASS_PRICE - u.wallet - u.bank)}. Earn: .heist lagos · .work · .daily`, ['.heist lagos', '.daily', '.wallet']);
          const fromBank = Math.max(0, PASS_PRICE - u.wallet);
          u.wallet -= PASS_PRICE - fromBank; u.bank -= fromBank; u.galaxyPass = now();
          treasuryIn(this.db, PASS_PRICE, { kind: 'sink', from, detail: 'galaxy pass' });
          return R(`🎟️🌌 *Galaxy Pass held!* Paid ${fmt(PASS_PRICE)}${fromBank ? ` (incl. ${fmt(fromBank)} auto-pulled from bank)` : ''}. Abuja raids +25% loot + Evidence Locker breach, Dubai vault open. Wallet: ${fmt(u.wallet)} · Bank: ${fmt(u.bank)}`,
            [{ label: '💥 Heist Abuja', id: '.heist abuja' }, { label: '🗺️ Season Map', id: '.season' }]);
        }
        // Scene-delta37: bare .pass hid the free season pass behind
        // claim — name its exact level/xp distance/reward waiting,
        // and never offer a dead claim door.
        const sj = (u.jianghu && typeof u.jianghu === 'object') ? u.jianghu : {};
        const sXp = Number.isFinite(sj.passXp) ? Math.max(0, Math.floor(sj.passXp)) : 0;
        const sLv = 1 + Math.floor(sXp / 100);
        const sClaimed = Number.isFinite(sj.passClaimed) ? Math.min(Math.max(0, Math.floor(sj.passClaimed)), sLv) : 0;
        let sStones = 0, sCash = 0;
        for (let lv = sClaimed + 1; lv <= sLv; lv++) { sStones += lv * 5; sCash += lv * 20000; }
        return R(`🎟️🌌 *Galaxy Pass* — ${u.galaxyPass ? 'held ✅' : `${fmt(PASS_PRICE)} in-game, never real money`}\n` +
          '│ Abuja heists +25% loot · Evidence Locker breach (5% of pool)\n│ Dubai Palm Star Tower access\n' +
          `│ Pocket ${fmt(u.wallet)} · Bank ${fmt(u.bank)}\n` +
          `🎟️ Free Season 1 pass Lv${sLv} · xp ${sXp} · ${sLv * 100 - sXp} xp to Lv${sLv + 1}` +
          `${sClaimed < sLv ? ` · waiting: +${sStones} stones and +${fmt(sCash)} (.pass claim)` : ' · nothing waiting to claim'} · .pass status for quests · VIP dormant, not for sale.`,
          [...(u.galaxyPass ? ['.heist abuja', '.season'] : ['.pass buy', '.season']),
           ...(sClaimed < sLv ? ['.pass claim'] : ['.pass status'])]);
      }
      case 'heist': {
        const vault = findVault(args[0]);
        if (!vault && !args.length) return R('🏦 *Heist where?* ```.heist lagos``` · ibadan · ph · enugu · kano · abuja · intl: accra, london, dubai…\nFull map: .season', ['.season', '.lore', '.shards']);
        if (!vault) return R(`🏦 Unknown heist city “${String(args[0] ?? '').slice(0, 40)}” — nothing raided. Usage: .heist <city> · .heist enugu <answer>`, ['.season', '.lore', '.shards']);
        if (args.length > (vault.id === 'enugu' ? 2 : 1))
          return R(`⚠️ Extra “${args.slice(vault.id === 'enugu' ? 2 : 1).join(' ').slice(0, 40)}” — nothing raided. Usage: .heist <city>${vault.id === 'enugu' ? ' <answer>' : ''}`);
        const crew = Object.values(this.db.gangs || {}).find(g => g.members?.includes(from));
        const out = heistAttempt({ db: this.db, u, vault: findVault(args[0]),
          answer: args[1], crewSize: crew?.members.length || 1,
          power: this.power(u).total, rng: this.rng, fmt, gang: crew || null });
        if (out.ok) this.gain(u, 200);
        this.save();
        return out;
      }
      case 'mine': case 'fish': case 'drill': {
        if (args.length) return R(`⚠️ .${cmd} takes no argument — “${args.join(' ').slice(0, 40)}” named, nothing earned. Bare .${cmd} to proceed.`);
        const tool = { mine: 'pickaxe', fish: 'rod', drill: 'drill' }[cmd];
        if (!u.items[tool]) { const t = findItem(tool);
          return R(`You need a ${t.name} — ${fmt(t.price)}. Wallet: ${fmt(u.wallet)}${u.wallet >= t.price ? ', you can afford it now.' : `, short ${fmt(t.price - u.wallet)} — .daily first.`} Tap to buy, then .${cmd} again.`,
            u.wallet >= t.price ? [`.buy ${tool}`, '.daily'] : ['.daily', '.work']); }
        const left = this.cool(u, cmd, H);
        if (left) { const other = ['mine', 'fish', 'drill']
            .filter(c => c !== cmd && u.items[{ mine: 'pickaxe', fish: 'rod', drill: 'drill' }[c]]
              && !this.cool(u, c, H))
            .map(c => ({ label: `${{ mine: '⛏️ Mine', fish: '🎣 Fish', drill: '🛢️ Drill' }[c]} instead`,
              id: '.' + c, why: 'That labour clock is ready now' }));
          return doorReply(`⏳ *${cmd.toUpperCase()}* again in ${Peace.wait(left)} — your ${findItem(tool).name} rests between hours of labour, ${u.name}; the ground does not refill faster for tapping. ${readyClock(left)} Meanwhile:`,
            [...other, workDoor(), depositDoor()], '⏳ Labour doors'); }
        u.last[cmd] = now();
        const base = { mine: 40000, fish: 25000, drill: 300000 }[cmd];
        const lab = labourMult(u);
        const season = econSeasonOf(this.db);
        const want = Math.round(base * (0.5 + this.rng()) * (1 + (u.items[tool] - 1) * 0.25) * lab.mult * season.work);
        const amt = treasuryPay(this.db, want, { kind: 'wage', to: from, detail: `labour ${cmd}` }).paid;
        u.wallet += amt; addFatigue(u, cmd === 'drill' ? 12 : 8); this.gain(u, 30);
        recordEvent(this.db,{type:`labour.${cmd}`,from,amount:amt,detail:lab.node.id});
        return R(`${{ mine: '⛏️ Mined gems', fish: '🎣 Caught fish', drill: '🛢️ Pumped petroleum' }[cmd]}: +${fmt(amt)}. ${lab.text}. Wallet: ${fmt(u.wallet)}`);
      }
      case 'buygold': case 'goldtier': case 'gold': {
        if (args.length) return R(`⚠️ .${cmd} takes no argument — “${args.join(' ').slice(0, 40)}” named, nothing bought. Bare .buygold to proceed.`);
        if (u.gold) return R(`👑 You already hold the GOLD tier. Your tag: ${goldLabel(u.name)}`);
        if (u.wallet + u.bank < GOLD_PRICE) return R(`👑 GOLD tier is ${fmt(GOLD_PRICE)}. Pocket ${fmt(u.wallet)} + bank ${fmt(u.bank)} — short ${fmt(GOLD_PRICE - u.wallet - u.bank)}.`, ['.daily', '.slots 10000', '.forbes']);
        const goldPay = payFrom(u, GOLD_PRICE); u.gold = now();
        recordEvent(this.db,{type:'gold.buy',from,amount:-GOLD_PRICE});
        treasuryIn(this.db, GOLD_PRICE, { kind: 'sink', from, detail: 'gold tier' }); this.save();
        const label = goldLabel(u.name);
        // WhatsApp truth: a member label is set by the account itself — the
        // bot can only apply it to its OWN label. Owner running Peace as
        // their account gets it applied live; other buyers get the gold tag
        // on every Peace surface + the exact label string for any client
        // that can set their own tag.
        const self = isOwner && isGroup;
        // Keep badge state truthful: .adminbadge status/off/on in
        // this group must see the label buygold just applied.
        if (self) recordAdminBadge(this.db, chat, { on: true, label });
        return { text: `👑 *GOLD TIER UNLOCKED* — ${goldName(u)}\nTag: ${label}${pullNote(goldPay, fmt)}\nWallet: ${fmt(u.wallet)} · Bank: ${fmt(u.bank)}` +
            (self ? '\n🏅 Applied to the member list in this group now.'
                  : '\nGold shows on your profile, Forbes and cards here. WhatsApp only lets an account set its own member tag, so no bot can paint another member\'s tag — run .adminbadge gold on your own account/bot to wear it in the member list.'),
          buttons: ['.profile', '.forbes', '.slots 10000'],
          ...(self ? { action: { type: 'adminbadge', on: true, label } } : {}) };
      }
      case 'titles': {
        const titleRest = args.filter(a => !/^@/.test(a));
        if (titleRest.length || mentions.length > 1)
          return R(`⚠️ Extra “${titleRest.join(' ').slice(0, 40) || 'second person'}” — nothing shown. Usage: .titles [@user]`);
        if (mentions[0] && !target()) return noAccount('.titles [@user]');
        const t = target() || u, tid = mentions[0] || from;
        const worth = netWorthOf(this.db, tid, t).total;
        const earned = earnedTitles(t, worth, { firstForbes: firstForbesOf(this.db, this.currentScope()) === tid });
        const assignedRaw = this.db.titles?.[tid];
        const assigned = cleanAssignedTitle(assignedRaw, tid, this.owner) || null;
        const lines = [`🏷️ *${goldName(t)}* titles`,
          assigned ? `👑 Owner-assigned: *${assigned}* (displays first)` : null,
          ...earned.map(([x, how]) => `${x} — ${how}`)].filter(Boolean);
        return R(lines.length > 1 ? lines.join('\n') + '\nEarned titles are state-proven, non-transferable (alt accounts start clean).' : `🏷️ ${goldName(t)} has no titles yet — Forbes, breakthroughs, clash wins and streaks earn them. Proof: titles recompute from live state; alts start clean.`,
          ['.forbes', '.profile', '.galaxy']);
      }
      case 'title': {
        // Owner-assigned titles (Septorch shape: The Architect, Black
        // Mamba). Global scope, owner/sudo only, owner title reserved.
        sanitizeDoorStores(this.db, this.owner);
        if (mentions.length > 1)
          return R('⚠️ Extra second person — nothing assigned. Usage: .title @user <title>');
        const t = target();
        if (!t && mentions[0]) return noAccount('.title @user <title>');
        if (!t && args.length)
          return R(`⚠️ Unknown “${args.join(' ').slice(0, 40)}” — nothing shown or assigned. Usage: .title · .title @user <title>`);
        if (!t) { const mine = cleanAssignedTitle(this.db.titles[from], from, this.owner);
          return R(mine ? `🏷️ Your title: *${mine}*` : 'No title yet. Owner assigns: .title @user <title>', ['.profile', '.forbes']); }
        if (!isOwner) return R('Owner only — titles are assigned by the owner.');
        const tid = mentions[0];
        const rest = arg.replace(/@\S+/g, '').trim();
        if (!rest || /^clear$/i.test(rest)) { delete this.db.titles[tid]; this.save();
          return R(`🏷️ Title cleared for ${t.name}.`); }
        if (rest.length > 32) return R('Title too long — 32 characters max.');
        if (/peacethefirst|owner/i.test(rest) && tid !== this.owner)
          return R('That title is reserved.');
        this.db.titles[tid] = rest; this.save();
        return R(`🏷️ ${t.name} is now *${rest}* — shows on wallet, profile, leaderboard and Forbes.`, ['.forbes', '.leaderboard']);
      }
      case 'leaderboard': case 'lb': case 'forbes': {
        // One net worth (connections) + deterministic tie-break
        // (coherence rankCompare) + season snapshot that actually
        // freezes: first view of the month locks the receipt, delta
        // is vs that frozen receipt, .leaderboard snapshot re-reads it.
        if (args.length && (args[0] || '').toLowerCase() !== 'snapshot' &&
            !(cmd !== 'forbes' && args.length === 1 && /^[1-9]\d*$/.test(args[0])))
          return R(`⚠️ “${args.join(' ').slice(0, 40)}” is not a leaderboard door — nothing shown. Usage: .${cmd}${cmd !== 'forbes' ? ' [page]' : ''} · .${cmd} snapshot [YYYY-MM]`);
        if ((args[0] || '').toLowerCase() === 'snapshot') {
          if (args.length > 2 || (args[1] && !/^\d{4}-(0[1-9]|1[0-2])$/.test(args[1])))
            return R(`⚠️ “${args.slice(1).join(' ').slice(0, 40)}” is not a month — nothing shown. Usage: .${cmd} snapshot [YYYY-MM]`);
          const month = args[1] || new Date().toISOString().slice(0, 7);
          return R(snapshotText(this.db, month, fmt, this.currentScope()),
            [{ label: '🏆 Leaderboard', id: '.leaderboard' }, { label: '♛ Forbes', id: '.forbes' }]);
        }
        const ranked0 = Object.entries(this.db.users)
          .filter(([, x]) => x && typeof x === 'object')
          .map(([id, x]) => { const worth = netWorthOf(this.db, id, x).total;
            const et = earnedTitles(x, worth, { firstForbes: firstForbesOf(this.db, this.currentScope()) === id });
            const dt = displayTitle(cleanAssignedTitle(this.db.titles?.[id], id, this.owner), et);
            const level = Math.max(1, Math.floor(Number(x.level)) || 1);
            return { id, name: goldName(x, id) + (dt ? ` · ${dt}` : ''), worth, level, me: id === from, tier: tierOf(worth) }; })
          .sort(rankCompare)
          .map((x, i, all) => ({ ...x, rank: i + 1,
            name: all.filter(y => y.name === x.name).length > 1
              ? `${x.name} #${String(x.id).replace(/\D/g, '').slice(-4) || i + 1}` : x.name }));
        const snap = freezeSeasonSnapshot(this.db, ranked0, Date.now(), this.currentScope());
        const prevRank = Object.fromEntries((snap.rows || []).map(x => [x.id, x.rank]));
        const ranked = ranked0.map(x => ({ ...x,
          delta: prevRank[x.id] ? prevRank[x.id] - x.rank : 0 }));
        const isForbes = cmd === 'forbes';
        const gate = isForbes ? FORBES_THRESHOLD : 0;
        const qualified = isForbes ? ranked.filter(x => x.worth >= gate) : ranked;
        const page = Math.max(1, parseInt(args[0]) || 1);
        const top = qualified.slice(0, 10);
        if (!top.some(x => x.me) && qualified.some(x => x.me))
          top.push(qualified.find(x => x.me));
        const arrow = d => d > 0 ? ` ▲${d}` : d < 0 ? ` ▼${Math.abs(d)}` : '';
        const rows = top.map(x =>
          `${x.rank}. ${x.name} — ${fmt(x.worth)} · ${x.tier} (Lv ${x.level})${arrow(x.delta)}${x.me ? ' ◀ you' : ''}`);
        const title = cmd === 'forbes' ? 'FORBES' : 'LEADERBOARD';
        const meRow = ranked.find(x => x.me);
        const rest = !isForbes && ranked.length > 10
          ? '\n' + ranked.slice(10 + (page - 1) * 20, 10 + page * 20)
              .map(x => `${x.rank}. ${x.name} — ${fmt(x.worth)}${arrow(x.delta)}${x.me ? ' ◀ you' : ''}`).join('\n') +
            (ranked.length > 10 + page * 20 ? `\nMore: .leaderboard ${page + 1}` : '')
          : '';
        let announce = '';
        if (isForbes && qualified[0] && claimFirstForbes(this.db, this.currentScope(), qualified[0].id)) {
          announce = `\n🎉 *${qualified[0].name}* is the FIRST to enter Forbes — 👑 First Crown earned! (receipt: ${fmt(qualified[0].worth)} net worth)`;
        }
        const crown = isForbes && qualified[0]
          ? `\n👑 Crown holder: ${qualified[0].name} — ${fmt(qualified[0].worth)}${qualified[0].worth >= SOVEREIGN_WORTH ? ' · 🌌 Galaxy Sovereign' : ''}` : '';
        const cutoff = isForbes
          ? `\nForbes entry: $300,000 net worth (${fmt(gate)}) · ${qualified.length} entered of ${ranked.length}` + crown +
            (announce) + (meRow && meRow.worth < gate ? `\nYou need ${fmt(gate - meRow.worth)} more to enter Forbes (you: ${fmt(meRow.worth)} ≈ $${Math.round(meRow.worth / 1550).toLocaleString('en-NG')}, ${Math.min(99, Math.floor(meRow.worth / gate * 100))}% of the way).` : '')
          : `\n${ranked.length} ranked · top 10 on card, rest below · 📸 ${snap.month} snapshot frozen (▲▼ vs receipt) — .leaderboard snapshot`;
        this.save();
        const ranks = ranksReply({ title, rows: top,
          subtitle: cmd === 'forbes' ? 'Richest in this realm · net worth (cash+bank+safe+assets)' : 'Realm standings · net worth',
          caption: `🏆 *${cmd === 'forbes' ? 'Forbes' : 'Leaderboard'}*\n🌌 Realm: ${realmName(this.db, this.currentScope(), chat)} — standings are this realm only (.myaccounts)\n${rows.join('\n') || (isForbes ? 'No one has entered Forbes yet — first to $300,000 net worth takes the crown 👑' : 'No players yet.')}${rest}${cutoff}`,
          buttons: [{ label: '💰 Wallet', id: '.wallet' }, { label: '🎁 Daily', id: '.daily' },
            { label: '🌌 Galaxy', id: '.galaxy' }] });
        ranks.nativeCard = true;
        ranks.cardTitle = cmd === 'forbes' ? '♛ Forbes — Galaxy Rich List' : '🏆 Galaxy Leaderboard';
        return ranks;
      }
      case 'profile': case 'level': case 'rank': {
        { const profRest = mentions[0] ? args.filter(a => !/^@/.test(a)) : args;
          if (profRest.length || mentions.length > 1) return R(`🤔 Unknown target *${profRest.join(' ').slice(0, 40) || 'second person'}* — nothing shown. Usage: \`.${cmd}\` (you) · \`.${cmd} @user\``, ['.profile', '.menu']); }
        if (mentions[0] && !target()) return noAccount(`.${cmd} [@user]`);
        const t = target() || u, p = this.power(t);
        const tId = mentions[0] || from, tWorth = netWorthOf(this.db, tId, t).total;
        const pTitle = cleanAssignedTitle(this.db.titles?.[tId], tId, this.owner);
        const pText = `👤 *${goldName(t)}*${pTitle ? ' · ' + pTitle : ''}${t.gold ? `\nTag: ${goldLabel(t.name)}` : ''}\nLevel ${t.level} · ${t.xp}/${t.level * 1000} XP\nNet worth ${fmt(tWorth)} · ${tierOf(tWorth)}${titleOf(tWorth) ? ' · ' + titleOf(tWorth) : ''}\nPower ATK ${p.atk} DEF ${p.def} · ${t.wins}W/${t.losses}L\n🚗 Clout ${cloutOf(t)} · garage ${Object.values(plainObj(t.cars)?t.cars:{}).reduce((a,q)=>a+qtyOf(q),0)} car(s)${t.jianghu ? `\n🌌 Galaxy realm ${t.jianghu.realm} stage ${t.jianghu.stage} · rep ${t.jianghu.rep} (.galaxy)` : ''}`;
        const pr = R(pText, ['.wallet', '.galaxy', '.daily']);
        pr.exactButtons = true; pr.nativeCard = true; pr.cardTitle = '👤 Galaxy Profile';
        pr.media = svgMedia(profileCardSvg({ name: t.name, level: t.level,
          xp: t.xp, netWorth: tWorth, atk: p.atk,
          def: p.def, wins: t.wins, losses: t.losses, wallet: t.wallet,
          bank: t.bank, realm: t.jianghu?.realm ?? 0,
          stage: t.jianghu?.stage ?? 1, rep: t.jianghu?.rep ?? 0 }), pText);
        return pr;
      }
      default: {
        // A setting key with no direct command (.econseason,
        // .warnLimit, .compact) is not an unknown command —
        // name the door that owns it, write nothing.
        const sDef = settingDef(cmd) || ownerVariable(cmd);
        if (sDef) return R(`⚙️ *${sDef.key}* is a setting, not a ` +
          `command — nothing changed. Use ${settingDoor(sDef)}.`,
          [{ label: `⚙️ ${sDef.key}`, id: settingDoor(sDef)
              .replace(/ <[^>]+>$/, '').replace(/ on\|off$/, '') },
            { label: '🥷 Menu', id: '.menu' }]);
        const sug = fuzzySuggest(cmd, [...COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]), 'wallet','daily','weekly','work','rob','shop','buy','inventory','land','rent','hire','trainall','hq','clash','slots','math','ans','heist','mine','fish','drill','leaderboard','buygold','profile','give','deposit','withdraw','register','ping']);
        const hits = finderModeOf(this.db, chat) !== 'off' ? findCommands(cmd, 3) : [];
        const best = sug || hits[0]?.name;
        return best ? R(`🤔 Unknown command .${cmd} — did you mean *.${best}*?${hits.length > 1 ? ' Also: ' + hits.slice(1).map(h => '.' + h.name).join(' ') : ''} Plain words: .find <what you want>`,
          [{ label: `▶ ${best}`, id: `.${best}` }, { label: '🔎 Find command', id: '.find' }, { label: '🥷 Menu', id: '.menu' }])
          : R(`🤔 Unknown command .${cmd} — no close match. Try .find <plain words> or .menu.`, ['.find', '.menu']);
      }
    }
  }
}
