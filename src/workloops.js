// Peace-xmd Work & Craft — jobs as a living loop, not a flat .profession
// work roll. Originated design (owner seed: jobs/works in the cultivation
// world, blacksmith/mine scenes, Unicode/image system messages, Forbes-
// style tables — floor, not copy):
//
//   learn a craft under a master -> mastery xp per profession (all kept,
//   switch freely) -> exam gates each rank (like promotion quests gate
//   realms) -> generated job board (employer/rank/checks/pay/produce) ->
//   a SHIFT is a sequence: approach choice -> workplace event choice ->
//   quality-graded finish. Commissions pay premiums for delivered goods.
//   Player orders escrow cash/goods between real players. Production
//   feeds the living market supply chains; craftsmen table ranks craft.
//
// Text game, three visual layers: Unicode scene art in chat, SVG scene
// card image (adapter renders PNG), box tables for boards/ledgers, and
// next-action buttons on every reply. Equipment never helps an exam or a
// quality roll — the hands/body learn, gear is combat only.
import { ensureJ, gainQi, attributes, SECTS, REGIONS, JOBS, sceneCard, JOB_RANKS, jobRank } from './jianghu.js';
import { ensureWorld, movePrice, chronicle, GOODS } from './livingworld.js';
import { stress, temper } from './constitution.js';
import { sceneReply } from './scenecard.js';
import { existingOperative } from './geography.js';
import { energyGate } from './energy.js';
import { isJobForgeIntent, jobforgeReply } from './jobforge.js';

const R = (text, buttons = []) => ({ text, buttons });
const fmt = n => '₦' + Math.round(n).toLocaleString('en-NG');
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const trailing = (ctx, max, what, usage) => ctx.args.length > max ? R(`⚠️ Extra “${ctx.args.slice(max).join(' ').slice(0, 40)}” — nothing ${what}. Usage: ${usage}`) : null;

export const RANKS = ['Apprentice', 'Journeyman', 'Craftsman', 'Expert', 'Master', 'Grandmaster', 'Sage of Craft'];
export const RANK_XP = [0, 100, 300, 700, 1500, 3000, 6000];

// place/master/scene per profession. checks: attribute weights for quality.
// produce: goods the shift yields (feeds market/commissions/forge/alchemy).
export const CRAFTS = {
  miner:      { name:'Miner', icon:'⛏️', place:'Spirit Ore Mine', master:'Old Kola, one-eyed foreman', glyph:'▲',
    hue:['#171126','#33224F','#C9A227'], checks:{str:3,vit:2,per:2}, produce:['ore',3], chain:'ore → blacksmith weapons',
    scene:['╭─⛏️ SPIRIT ORE MINE ─╮','│  ▲   lanterns swing  │','│ ▓▓▓  picks ring deep │','╰─ veins glow violet ─╯'],
    tasks:['Open a fresh ore vein','Haul spirit ore for the forge','Clear a collapsed tunnel','Prospect for crystal pockets'],
    event:['The tunnel groans — dust falls like rain.','Brace the beams first','Swing faster, finish the vein'] },
  blacksmith: { name:'Blacksmith', icon:'⚒️', place:'Thunder Forge', master:'Master Adebayo of the Anvil', glyph:'◆',
    hue:['#1D0F14','#4A1F24','#FF9E45'], checks:{str:3,wil:2,int:2}, produce:['ore',2], chain:'ore → weapons/armour, celestial craft',
    scene:['╭─⚒️ THUNDER FORGE ─╮','│  🔥  hammer sings   │','│ ▬▬▬  steel breathes │','╰─ sparks like stars ─╯'],
    tasks:['Forge blades for a sect order','Repair caravan guard armour','Hammer spirit-ore ingots','Temper a named sword'],
    event:['The furnace flares white — the steel is at the edge.','Quench now, save the temper','One more hammer fall, risk the crack'] },
  herbalist:  { name:'Herbalist', icon:'🌿', place:'Hundred-Herb Garden', master:'Grandma Sade, herb witch', glyph:'❀',
    hue:['#0E1D14','#1E4030','#7BD88A'], checks:{per:3,int:2,agi:2}, produce:['herbs',3], chain:'herbs → alchemy pills, chef feasts, medicine',
    scene:['╭─🌿 HERB GARDEN ─╮','│ ❀  dew on spirit leaf│','│ ≋≋  rows breathe qi  │','╰─ bees guard the gate╯'],
    tasks:['Gather dawn-dew spirit herbs','Tend the qi-fed herb rows','Hunt a century-old ginseng','Prune poison vines safely'],
    event:['A purple herb pulses — rare, and maybe poisonous.','Test it with silver needle first','Pluck it barehanded, trust your skin'] },
  alchemist:  { name:'Alchemist', icon:'🧪', place:'Nine-Turn Furnace Hall', master:'Daoist Pill-Crazy Lin', glyph:'●',
    hue:['#120E2A','#2C2560','#9D8CFF'], checks:{int:3,wil:3,per:1}, produce:['pills',1], chain:'herbs → breakthrough pills',
    scene:['╭─🧪 FURNACE HALL ─╮','│  ●  pills orbit fire │','│ ≋≋  smoke writes runes│','╰─ nine turns, one pill╯'],
    tasks:['Brew breakthrough pills','Refine detox elixirs','Stabilise a wild furnace','Distil monster-core essence'],
    event:['The furnace lid rattles — pill spirit wants out early.','Seal it with qi, hold the turn','Crack the lid, gamble on a mutant pill'] },
  chef:       { name:'Spirit Chef', icon:'🍲', place:'Jade Ladle Kitchen', master:'Chef Bisi, ladle like a sword', glyph:'◐',
    hue:['#201208','#4A2A10','#FFC24D'], checks:{per:2,cha:2,agi:2}, produce:['food',2], chain:'herbs/cores → spirit feasts, energy, healing',
    scene:['╭─🍲 JADE LADLE ─╮','│  ♨  broth remembers  │','│ ▬▬  knives dance     │','╰─ feast heals heroes ─╯'],
    tasks:['Cook a sect banquet','Brew restorative spirit soup','Feed a caravan of cultivators','Invent a new qi dish'],
    event:['A guest elder sends the soup back: "No soul."','Re-fire it with your own qi','Serve it colder and prouder'] },
  healer:     { name:'Healer', icon:'🪷', place:'White Lotus Clinic', master:'Physician Yemi of the Needles', glyph:'✚',
    hue:['#101C26','#22404F','#8AD8E8'], checks:{int:3,cha:2,wil:2}, produce:['herbs',1], chain:'herbs → medicine, reputation',
    scene:['╭─🪷 LOTUS CLINIC ─╮','│  ✚  needles like rain│','│ ≋≋  incense calms qi │','╰─ no one turned away ─╯'],
    tasks:['Treat wounded caravan guards','Purge poison from a disciple','Set bones after a sect duel','Brew fever medicine for a village'],
    event:['The patient\'s qi rebels against your needles.','Slow down, guide it gently','Force the meridian open'] },
  merchant:   { name:'Merchant', icon:'⚖️', place:'Kaifeng Trade Caravan', master:'Madam Funke, caravan queen', glyph:'¤',
    hue:['#1A1408','#40340F','#E8C84D'], checks:{cha:3,luck:2,per:2}, produce:['stones',2], chain:'goods → cash, market prices move',
    scene:['╭─⚖️ TRADE CARAVAN ─╮','│  ¤  scales never lie │','│ ▬▬  camels of silk   │','╰─ profit rides home ─╯'],
    tasks:['Run a silk route to the capital','Haggle spirit stones at ghost market','Escort goods through bandit hills','Corner the herb market before festival'],
    event:['A rival house undercuts your price in public.','Match it, protect your name','Hold price, sell the story instead'] },
  scholar:    { name:'Scholar', icon:'📚', place:'Azure Manual Library', master:'Elder Tunde, keeper of manuals', glyph:'§',
    hue:['#0F1626','#24365E','#7FA8E8'], checks:{int:4,wil:2,cha:1}, produce:['stones',1], chain:'knowledge → qi, manuals, techniques',
    scene:['╭─📚 MANUAL LIBRARY ─╮','│  §  pages breathe    │','│ ▬▬  ink like rivers  │','╰─ knowledge is power ─╯'],
    tasks:['Lecture sect juniors','Restore a burnt manual','Translate an ancient stele','Debate a rival school'],
    event:['A junior asks a question you cannot answer.','Admit it, research together','Bluff with ancient-sounding nonsense'] },
  arraymaster:{ name:'Array Master', icon:'🔮', place:'Array Formation Hall', master:'Formations Elder Ngozi', glyph:'✦',
    hue:['#160B26','#37215E','#C48CFF'], checks:{int:3,wil:3,per:2}, produce:['stones',3], chain:'stones → gathering arrays, sect defence',
    scene:['╭─🔮 ARRAY HALL ─╮','│  ✦  runes orbit slow │','│ ◎◎  formation hums   │','╰─ heaven, diagrammed ─╯'],
    tasks:['Set a qi-gathering array','Repair a sect defence formation','Trap a spirit beast in runes','Chart a feng-shui vein'],
    event:['One rune inverts — the array starts eating qi.','Ground it through your own body','Let it feed, see what it becomes'] },
  beastmaster:{ name:'Beast Master', icon:'🐾', place:'Spirit Beast Pen', master:'Beast-Whisperer Damilola', glyph:'♞',
    hue:['#141C0E','#2E441C','#A8D84D'], checks:{cha:2,wil:3,vit:2}, produce:['cores',2], chain:'beasts → monster cores, servants, mounts',
    scene:['╭─🐾 BEAST PEN ─╮','│  ♞  eyes in the dark │','│ ≋≋  growls soften    │','╰─ trust, then teeth ─╯'],
    tasks:['Tame a spirit wolf','Harvest cores from a hunt','Train a sect mount','Calm a berserk boar king'],
    event:['The beast lunges — chain snaps.','Stand still, meet its eyes','Dodge and throw the binding rope'] },
  talisman:   { name:'Talisman Scribe', icon:'🧧', place:'Vermilion Talisman Shop', master:'Scribe Iya Alake', glyph:'符',
    hue:['#220D0D','#521F1F','#FF7A5C'], checks:{int:2,agi:2,wil:3}, produce:['stones',2], chain:'ink/blood → talismans, cash',
    scene:['╭─🧧 TALISMAN SHOP ─╮','│  符  brushes fly      │','│ ▬▬  vermilion rivers │','╰─ paper that fights ─╯'],
    tasks:['Scribe explosion talismans','Ward a merchant house','Copy a thunder talisman','Bless a wedding caravan'],
    event:['Your brush trembles on the final stroke.','Breathe, finish slow and true','Flick it fast — style over safety'] },
  assassin:   { name:'Assassin', icon:'🌑', place:'Shadow Veil Den', master:'No one. That is the point.', glyph:'☾',
    hue:['#0C0C18','#23233D','#8C8CD8'], checks:{agi:3,per:3,luck:1}, produce:['cores',1], chain:'names → cash, chaos, bounty',
    scene:['╭─🌑 SHADOW DEN ─╮','│  ☾  names on the wall│','│ ≋≋  silence is rent  │','╰─ leave no echo ─────╯'],
    tasks:['Erase a marked name','Shadow a corrupt magistrate','Steal a sect ledger','Deliver a warning, not a corpse'],
    event:['The target\'s child wakes and sees your mask.','Vanish, abort the contract','Finish fast, carry the weight'] },
};
const EMPLOYERS = ['Azure Sword Sect', 'Merchant Houses', 'Imperial Court', 'White Lotus Pavilion',
  'Thunder Forge Clan', 'Ghost Market', 'Righteous Alliance', 'a nameless elder', 'Kaifeng caravan guild'];
const BOARD_RANKS = ['D', 'C', 'B', 'A', 'S', 'SS', 'SSS'];
const GOOD_NAME = { ore:'Spirit Ore', herbs:'Spirit Herbs', cores:'Monster Cores', stones:'Spirit Stones', pills:'Breakthrough Pills', food:'Spirit Food' };
// servercap13: persisted orders are escrow — sanitize corrupt
// shapes on touch (never NaN-poison a wallet), cap new posts
// per poster/global so 1x1 escrow spam cannot grow db forever.
// Valid legacy orders are kept (escrow is never silently dropped);
// caps only refuse NEW posts.
export const ORDER_CAPS = { perPoster: 10, global: 200 };
const sanitizeOrders = (db, ctx) => {
  if (!Array.isArray(db.workOrders)) db.workOrders = [];
  const seen = new Set(), clean = [];
  for (const o of db.workOrders.slice(0, 10000)) {
    if (!o || typeof o !== 'object' || Array.isArray(o)) continue;
    const id = Number(o.id), qty = Number(o.qty), price = Number(o.price);
    if (!Number.isInteger(id) || id <= 0 || seen.has(id)) continue;
    if (!['buy', 'sell'].includes(o.side)) continue;
    if (!Object.hasOwn(GOOD_NAME, o.good)) continue;
    if (!Number.isInteger(qty) || qty <= 0 || qty > 1e9) continue;
    if (!Number.isInteger(price) || price <= 0 || price > 1e12) continue;
    if (typeof o.by !== 'string' || !o.by || o.by.length > 128) continue;
    // servercap30: a legacy order posted by a non-player (or Peace)
    // is not fillable — filling seeded a fresh wallet and paid it.
    if (ctx && (o.by === ctx.botJid || !existingOperative(ctx.peace, o.by))) continue;
    seen.add(id);
    clean.push({ id, side: o.side, good: o.good, qty, price, by: o.by,
      name: String(o.name || 'Player').slice(0, 64),
      at: Number.isFinite(o.at) ? o.at : 0 });
  }
  db.workOrders = clean;
  return clean;
};

// Work state was sanitized nowhere (next69): work:'banana'
// internal'd .crafts/.mastery/.jobs, mastery/log strings
// internal'd .mastery/.learn, junk mastery rendered
// craftsmen "undefined Blacksmith / NaN" and exam
// "undefined", junk board/commission/active records could
// render undefined or mint on deliver. Exact generated
// shapes survive; junk drops/nulls, real records kept.
const _plainW = v => !!v && typeof v === 'object' && !Array.isArray(v);
const _numW = (v, d, lo, hi) =>
  (typeof v === 'number' && Number.isFinite(v))
    ? Math.min(hi, Math.max(lo, Math.floor(v))) : d;
const _strW = (v, cap) =>
  typeof v === 'string' && v ? v.slice(0, cap) : null;
const _boardOk = b => _plainW(b)
  && Object.hasOwn(CRAFTS, b.prof)
  && BOARD_RANKS.includes(b.rank)
  && Number.isFinite(b.rankIdx) && b.rankIdx >= 0 && b.rankIdx <= 6
  && _strW(b.title, 200) && _strW(b.employer, 120)
  && Number.isFinite(b.energy) && b.energy >= 0 && b.energy <= 1000
  && Number.isFinite(b.pay) && b.pay > 0 && b.pay <= 1e9
  && Array.isArray(b.produce) && Object.hasOwn(GOOD_NAME, b.produce[0])
  && Number.isFinite(b.produce[1]) && b.produce[1] > 0
  && b.produce[1] <= 1000
  && Number.isFinite(b.chance) && b.chance >= 0 && b.chance <= 100;
const _boardClean = b => ({ id: _strW(b.id, 80) || 'job',
  prof: b.prof, rank: b.rank, rankIdx: Math.floor(b.rankIdx),
  title: b.title.slice(0, 200), employer: b.employer.slice(0, 120),
  region: _strW(b.region, 80) || '', energy: Math.floor(b.energy),
  pay: Math.floor(b.pay), produce: [b.produce[0], Math.floor(b.produce[1])],
  chance: Math.floor(b.chance) });
const _comOk = c => _plainW(c)
  && Object.hasOwn(GOOD_NAME, c.good)
  && Number.isFinite(c.qty) && c.qty > 0 && c.qty <= 10000
  && _strW(c.employer, 120)
  && Number.isFinite(c.pay) && c.pay > 0 && c.pay <= 1e9;
const _comClean = c => ({ id: _strW(c.id, 80) || 'com', good: c.good,
  qty: Math.floor(c.qty), employer: c.employer.slice(0, 120),
  pay: Math.floor(c.pay) });

export function ensureWork(j) {
  if (!_plainW(j.work))
    j.work = { mastery: {}, board: null, commissions: null,
      activeShift: null, activeCommission: null, log: [], earned: 0 };
  const w = j.work;
  // Sanitize IN PLACE: doors hold mastery/activeShift
  // references across ensureWork calls (qualityChance,
  // mastery) and mutate them; rebuilding objects would
  // silently drop stage/rank/xp mutations.
  if (!_plainW(w.mastery)) w.mastery = {};
  for (const k of Object.keys(w.mastery)) {
    const m = w.mastery[k];
    if (!Object.hasOwn(CRAFTS, k) || !_plainW(m)) {
      delete w.mastery[k]; continue;
    }
    m.xp = _numW(m.xp, 0, 0, 10000000);
    m.rank = _numW(m.rank, 0, 0, RANKS.length - 1);
    m.shifts = _numW(m.shifts, 0, 0, 1000000);
    m.earned = _numW(m.earned, 0, 0, 1e12);
    if (!['-', 'S', 'A', 'B', 'C'].includes(m.best)) m.best = '-';
    m.streak = _numW(m.streak, 0, 0, 1000000);
  }
  const cleanList = (list, ok, clean, cap) => {
    if (!Array.isArray(list) || !list.length || !list.every(ok))
      return null;
    list.length = Math.min(list.length, cap);
    for (const e of list) Object.assign(e, clean(e));
    return list;
  };
  w.board = cleanList(w.board, _boardOk, _boardClean, 6);
  w.commissions = cleanList(w.commissions, _comOk, _comClean, 3);
  if (_boardOk(w.activeShift)
      && ['approach', 'event'].includes(w.activeShift.stage)) {
    const s = w.activeShift, stage = s.stage;
    Object.assign(s, _boardClean(s));
    s.stage = stage;
    s.edge = Number.isFinite(s.edge)
      ? Math.max(-1, Math.min(1, s.edge)) : 0;
    s.risk = _numW(s.risk, 0, 0, 10);
  } else w.activeShift = null;
  if (_comOk(w.activeCommission))
    Object.assign(w.activeCommission, _comClean(w.activeCommission));
  else w.activeCommission = null;
  if ('activeShiftProf' in w && !Object.hasOwn(CRAFTS, w.activeShiftProf))
    delete w.activeShiftProf;
  if (!Array.isArray(w.log)) w.log = [];
  else {
    const kept = w.log.filter(l => _plainW(l) && _strW(l.title, 200)
      && ['S', 'A', 'B', 'C'].includes(l.grade)
      && Number.isFinite(l.pay) && l.pay >= 0 && l.pay <= 1e9)
      .slice(0, 20);
    for (const l of kept) {
      l.title = l.title.slice(0, 200);
      if (!Object.hasOwn(CRAFTS, l.prof)) l.prof = null;
      l.pay = Math.floor(l.pay);
      if (!Number.isFinite(l.at)) l.at = 0;
    }
    w.log.length = 0; w.log.push(...kept);
  }
  w.earned = _numW(w.earned, 0, 0, 1e12);
  // migrate the old single-profession xp into per-profession mastery
  if (j.profession && CRAFTS[j.profession] && !w.mastery[j.profession] && j.profXp > 0)
    w.mastery[j.profession] = { xp: _numW(j.profXp, 0, 0, 10000000), rank: 0, shifts: 0, earned: 0, best: '-', streak: 0 };
  return w;
}
const mastery = (j, prof) => (ensureWork(j).mastery[prof] ??=
  { xp: 0, rank: 0, shifts: 0, earned: 0, best: '-', streak: 0 });
const rankOf = m => RANKS[clamp(m.rank, 0, RANKS.length - 1)];
const examReady = m => m.rank < RANKS.length - 1 && m.xp >= RANK_XP[m.rank + 1];
const payMult = m => 1 + m.rank * 0.35 + Math.min(0.5, m.xp / 4000); // rank gates the money, xp alone does not

function table(headers, rows) {
  const widths = headers.map((h, i) => Math.max(h.length, ...rows.map(r => String(r[i]).length)));
  const line = (l, m, r) => l + widths.map(w => '═'.repeat(w + 2)).join(m) + r;
  const row = cells => '║' + cells.map((c, i) => ' ' + String(c).padEnd(widths[i]) + ' ').join('║') + '║';
  return [line('╔', '╦', '╗'), row(headers), line('╠', '╬', '╣'),
    ...rows.map(row), line('╚', '╩', '╝')].join('\n');
}
// Partial jianghu records may lack pills/food stores:
// hold rendered "undefined" and addGood NaN'd (next68).
const _hold = v => (typeof v === 'number' && Number.isFinite(v) && v > 0)
  ? Math.floor(v) : 0;
const holdOf = (j, good) => _hold(good === 'cores' ? j.cores
  : good === 'stones' ? j.stones : good === 'pills' ? j.pills
  : good === 'food' ? j.food : j.mats?.[good]);
function addGood(j, good, qty) {
  const amt = (typeof qty === 'number' && Number.isFinite(qty))
    ? Math.trunc(qty) : 0;
  const next = Math.max(0, holdOf(j, good) + amt);
  if (good === 'cores') j.cores = next;
  else if (good === 'stones') j.stones = next;
  else if (good === 'pills') j.pills = next;
  else if (good === 'food') j.food = next;
  else { j.mats ??= {}; j.mats[good] = next; }
}
function qualityChance(u, prof, rankIdx) {
  const j = ensureJ(u), a = attributes(u), c = CRAFTS[prof], m = mastery(j, prof);
  let wsum = 0, score = 0;
  for (const [attr, w] of Object.entries(c.checks)) { score += a[attr] * w; wsum += w; }
  const expected = 10 + j.realm * 7;
  // hands and body only: attributes, mastery, rank, luck. Gear contributes zero.
  return clamp(0.58 + (score / wsum - expected) / 55 + m.rank * 0.045
    + Math.min(0.08, m.xp / 6000) + a.luck / 3000 - rankIdx * 0.055 - (j.injury || 0) * 0.03, 0.05, 0.97);
}
function genBoard(u, rng) {
  const j = ensureJ(u);
  const profs = Object.keys(CRAFTS);
  const picks = [];
  if (j.profession && CRAFTS[j.profession]) picks.push(j.profession);
  const shuffled = [...profs].sort(() => rng() - 0.5);
  for (const p of shuffled) { if (picks.length >= 6) break; if (!picks.includes(p)) picks.push(p); }
  if (j.profession && CRAFTS[j.profession]) picks.splice(2, 0, j.profession); // your craft, two ranks
  picks.length = 6;
  const board = picks.map((prof, i) => {
    const c = CRAFTS[prof], rankIdx = clamp(i - 1 + Math.floor(j.realm / 3), 0, 6);
    const m = mastery(j, prof);
    return { id: `job-${Date.now()}-${i}`, prof, rank: BOARD_RANKS[rankIdx], rankIdx,
      title: c.tasks[(Math.floor(rng() * c.tasks.length) + i) % c.tasks.length],
      employer: EMPLOYERS[(Math.floor(rng() * EMPLOYERS.length) + i * 3) % EMPLOYERS.length],
      region: REGIONS[j.region].name, energy: 12 + rankIdx * 4,
      pay: Math.round((45000 + rankIdx * 55000 + j.realm * 30000) * (0.85 + rng() * 0.5) * payMult(m)),
      produce: [c.produce[0], c.produce[1] + rankIdx],
      chance: Math.round(qualityChance(u, prof, rankIdx) * 100) };
  });
  const goods = ['ore', 'herbs', 'cores', 'stones', 'pills', 'food'];
  const commissions = [0, 1, 2].map(i => {
    const good = goods[(Math.floor(rng() * goods.length) + i * 2) % goods.length], qty = 3 + Math.floor(rng() * 6) + j.realm;
    const base = { ore:18000, herbs:12000, cores:45000, stones:60000, pills:90000, food:30000 }[good];
    return { id: `com-${Date.now()}-${i}`, good, qty,
      employer: EMPLOYERS[(Math.floor(rng() * EMPLOYERS.length) + i * 4) % EMPLOYERS.length],
      pay: Math.round(base * qty * (1.5 + rng() * 0.6)) };
  });
  return { board, commissions };
}

const C = [];
const cmd = (name, desc, run, aliases = []) =>
  C.push({ name, category:'jianghu', desc, run, usage:`.${name}`, aliases, ownerOnly:false, groupOnly:false, adminOnly:false });

cmd('crafts', 'Work & craft hub: jobs, workplaces, mastery, orders', ctx => {
  const j = ensureJ(ctx.u), w = ensureWork(j);
  const rows = Object.entries(CRAFTS).map(([id, c]) => {
    const m = w.mastery[id];
    return [c.name, c.place, m ? `${rankOf(m)} ${m.xp}xp` : 'unlearned'];
  });
  return R(`⚒️ *WORK & CRAFT — hands earn, body levels*\n` +
    `Learn under masters, exam-gated ranks, generated jobs, shift choices, commissions, player orders. Gear never helps craft — attributes + mastery do.\n` +
    table(['CRAFT', 'WORKPLACE', 'YOUR MASTERY'], rows) +
    `\n🧭 Active: ${j.profession || 'none'} · earned crafting ${fmt(w.earned)}\n` +
    `.jobs board · .workplace <craft> scene · .learn <craft> lesson/exam · .mastery ledger · .orders player market · .craftsmen table`,
    ['.jobs', '.workplace blacksmith', '.mastery', '.craftsmen']);
}, ['workhub', 'professions']);

cmd('workplace', 'Visit a workplace: scene card, master, chain, jobs', ctx => {
  const j = ensureJ(ctx.u);
  const arg = (ctx.args[0] || j.profession || 'blacksmith').toLowerCase();
  const prof = CRAFTS[arg] ? arg : Object.keys(CRAFTS).find(p =>
    CRAFTS[p].place.toLowerCase().includes(arg) || p.startsWith(arg));
  if (!prof) return R('Usage: .workplace <' + Object.keys(CRAFTS).join('|') + '> · hub: .crafts', ['.crafts']);
  const c = CRAFTS[prof], m = mastery(j, prof);
  const caption = `${c.scene.join('\n')}\n${c.icon} *${c.place}* — ${c.name}\n` +
    `Master: ${c.master}\nChain: ${c.chain}\nChecks: ${Object.keys(c.checks).map(k => k.toUpperCase()).join('/')}` +
    ` · shift yields ${c.produce[1]}+ ${GOOD_NAME[c.produce[0]]}\n` +
    table(['YOU', 'VALUE'], [['Rank', rankOf(m)], ['Mastery xp', m.xp], ['Shifts', m.shifts],
      ['Earned', fmt(m.earned)], ['Best quality', m.best],
      ['Next', examReady(m) ? `EXAM ready: .learn ${prof} exam` : m.rank >= 6 ? 'peak' : `${RANK_XP[m.rank + 1] - m.xp} xp to exam`]]);
  return sceneReply({ title: c.place, glyph: c.glyph, hue: c.hue,
    lines: [`Master: ${c.master}`],
    rows: [['Craft', c.name], ['Your rank', rankOf(m)], ['Mastery', `${m.xp} xp`],
      ['Shifts', m.shifts], ['Earned', fmt(m.earned)]],
    buttons: ['.jobs', `.learn ${prof}`] },
    caption, ['.jobs', `.learn ${prof}`, '.mastery']);
}, ['place']);

cmd('jobs', 'Cultivation jobs + generated board + commissions · .jobs search/list/draft = JobForge real jobs', ctx => {
  // JobForge bridge intents delegate; bare/station stays cultivation.
  if (isJobForgeIntent(ctx.arg)) return jobforgeReply(ctx, ctx.arg);
  const j = ensureJ(ctx.u), w = ensureWork(j);
  const station = (ctx.args[0] || '').toLowerCase();
  if (JOBS[station]) { // station job (parallel lane): take it, .shift works it
    j.job = station;
    const job = JOBS[station], xp = j.jobs[station] || 0;
    return R(`${sceneCard(job.scene, job.icon + ' ' + job.name)}\n${job.desc}\nRank: *${JOB_RANKS[jobRank(xp)]}* · mastery ${xp} xp · shift ⚡${job.energy} · base pay ${fmt(job.pay)}\nWork a shift: .shift · generated board: .jobs`, ['.shift', '.jobs', '.worktable']);
  }
  const { board, commissions } = genBoard(ctx.u, ctx.peace.rng);
  w.board = board; w.commissions = commissions;
  const rows = board.map((b, i) => [`${i + 1}`, b.rank, CRAFTS[b.prof].name, fmt(b.pay), `${b.chance}%`]);
  const coms = commissions.map((c, i) =>
    `c${i + 1}. ${c.employer} wants ${c.qty} ${GOOD_NAME[c.good]} — pays ${fmt(c.pay)} (you hold ${holdOf(j, c.good)})`);
  return R(`🧭 *CULTIVATION JOBS* — stations: ` +
    Object.entries(JOBS).map(([id, job]) => `${job.icon}.jobs ${id}`).join(' ') +
    `\nYours: ${j.job && Object.hasOwn(JOBS, j.job) ? JOBS[j.job].name : 'none'} · shifts ${j.shifts || 0} · .shift works it · .scene <place> · .worktable\n\n` +
    `📋 *JOB BOARD* — ${REGIONS[j.region].name}, generated for your hands\n` +
    table(['#', 'RANK', 'CRAFT', 'PAY', 'QUALITY'], rows) + '\n' +
    board.map((b, i) => `${i + 1}. ${CRAFTS[b.prof].icon} ${b.title} — for ${b.employer} · ⚡${b.energy} · yields ${b.produce[1]} ${GOOD_NAME[b.produce[0]]}`).join('\n') +
    `\n\n📦 *COMMISSIONS* (deliver goods, premium pay)\n${coms.join('\n')}\n\n` +
    `Take a shift: .job accept <1-6> · commission: .job accept c<1-3> then .job deliver\n` +
    `A shift is a sequence: approach choice → workplace event → quality-graded finish.`,
    ['.job accept 1', '.job accept c1', '.crafts']);
}, ['jobboard', 'workboard']);

cmd('job', 'Job shift: accept/choose/deliver/abandon — sequence, not one roll', ctx => {
  const j = ensureJ(ctx.u), w = ensureWork(j);
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'accept') {
    const tr = trailing(ctx, 2, 'accepted', '.job accept <1-6|c1-c3>'); if (tr) return tr;
    const pick = (ctx.args[1] || '1').toLowerCase();
    if (!/^(c[1-3]|[1-9]\d?)$/.test(pick))
      return R(`⚠️ “${String(ctx.args[1]).slice(0, 40)}” is not a board pick — nothing accepted. Usage: .job accept <1-6|c1-c3>`);
    if (pick.startsWith('c')) {
      if (!w.commissions) { const g = genBoard(ctx.u, ctx.peace.rng); w.board = g.board; w.commissions = g.commissions; }
      const c = w.commissions[parseInt(pick.slice(1)) - 1];
      if (!c) return R('Pick c1-c3 from .jobs');
      w.activeCommission = c;
      return R(`📦 *COMMISSION ACCEPTED* — ${c.employer} wants ${c.qty} ${GOOD_NAME[c.good]} for ${fmt(c.pay)}.\nYou hold ${holdOf(j, c.good)}. Produce it (.jobs shifts, .explore, .market) then .job deliver.`,
        ['.job deliver', '.jobs', '.market']);
    }
    if (w.activeShift) return R(`Shift in progress: ${w.activeShift.title} (${w.activeShift.stage}). .job choose <n> · .job abandon`);
    if (!w.board) { const g = genBoard(ctx.u, ctx.peace.rng); w.board = g.board; w.commissions = g.commissions; }
    const b = w.board[parseInt(pick) - 1];
    if (!b) return R('Pick 1-6 from .jobs');
    if (j.energy < b.energy) return energyGate(ctx.u, j, b.energy, 'Shift');
    j.energy -= b.energy; j.profession = b.prof;
    w.activeShift = { ...b, stage: 'approach', edge: 0, risk: 0 };
    const c = CRAFTS[b.prof];
    return R(`${c.scene.join('\n')}\n⚒️ *SHIFT STARTED [${b.rank}]* ${c.icon} ${b.title}\nFor ${b.employer} at ${c.place} · pay ${fmt(b.pay)} · quality chance ~${b.chance}%\n\n` +
      `*Approach — choose:*\n1. Steady hands (safe, +quality)\n2. Push hard (more yield, strain risk)\n3. Master's technique (needs Journeyman+, big quality)`,
      ['.job choose 1', '.job choose 2', '.job choose 3']);
  }
  if (sub === 'choose') {
    const s = w.activeShift;
    if (!s) return R('No shift in progress. Board: .jobs', ['.jobs']);
    const tr = trailing(ctx, 2, 'chosen', '.job choose <n>'); if (tr) return tr;
    const maxChoice = s.stage === 'approach' ? 3 : 2;
    if (!/^[1-9]$/.test(ctx.args[1] || '') || parseInt(ctx.args[1]) > maxChoice)
      return R(`⚠️ “${String(ctx.args[1] ?? '').slice(0, 40)}” is not a choice here — nothing chosen, shift unchanged. Usage: .job choose <1-${maxChoice}>`);
    const n = parseInt(ctx.args[1]), c = CRAFTS[s.prof], m = mastery(j, s.prof);
    if (s.stage === 'approach') {
      if (n === 3 && m.rank < 1) return R(`Master's technique needs Journeyman rank (you: ${rankOf(m)}). Lesson/exam: .learn ${s.prof} — or choose 1/2.`,
        ['.job choose 1', '.job choose 2', `.learn ${s.prof}`]);
      if (n === 1) { s.edge += 0.06; }
      else if (n === 2) { s.edge -= 0.02; s.risk += 1; s.produce = [s.produce[0], s.produce[1] + 2]; }
      else { s.edge += 0.12; s.risk += 1; }
      s.stage = 'event';
      return R(`${c.icon} *${s.title}* — work underway at ${c.place}.\n\n⚠️ *Event:* ${c.event[0]}\n1. ${c.event[1]}\n2. ${c.event[2]}`,
        ['.job choose 1', '.job choose 2']);
    }
    // event choice -> finish, quality-graded
    if (n === 1) s.edge += 0.04; else { s.edge += ctx.peace.rng() < 0.5 ? 0.14 : -0.12; s.risk += 1; }
    const chance = clamp(qualityChance(ctx.u, s.prof, s.rankIdx) + s.edge, 0.05, 0.98);
    const roll = ctx.peace.rng();
    const grade = roll < chance * 0.25 ? 'S' : roll < chance ? 'A' : roll < chance + 0.2 ? 'B' : 'C';
    const mult = { S: 2, A: 1.25, B: 0.8, C: 0.4 }[grade];
    const pay = Math.round(s.pay * mult);
    const qty = Math.max(1, Math.round(s.produce[1] * mult));
    ctx.u.wallet += pay; addGood(j, s.produce[0], qty);
    const xp = Math.round((18 + s.rankIdx * 10) * mult);
    m.xp += xp; m.shifts++; m.earned += pay; w.earned += pay;
    if (grade === 'S' || grade === 'A') { m.streak++; if (m.best === '-' || grade < m.best) m.best = grade; }
    else m.streak = 0;
    j.profXp += xp; gainQi(ctx.u, 8 + s.rankIdx * 4);
    const lines = [];
    if (s.prof === 'assassin') { j.chaos += 1; j.bounty += 40000; lines.push('🌑 Chaos +1, bounty grows.'); }
    if (['healer', 'chef', 'scholar'].includes(s.prof) && grade !== 'C') { j.rep += 1; lines.push('🤝 Reputation +1.'); }
    if (s.risk >= 2 && grade === 'C') { j.injury = (j.injury || 0) + 1; lines.push(...stress(j, 8, 'workplace accident'), '🤕 Injury +1 from pushing too hard.'); }
    else temper(j, { foundation: 1, strain: -2 });
    // production feeds the living market: supply up, price eases for everyone
    const world = ensureWorld(ctx.peace);
    if (GOODS[s.produce[0]]) {
      const price = movePrice(world, s.produce[0], qty);
      lines.push(`📈 Your ${qty} ${GOOD_NAME[s.produce[0]]} entered the market — price now ${fmt(price)}.`);
      if (grade === 'S') chronicle(world, `⚒️ ${ctx.u.name} (${rankOf(m)} ${c.name}) produced S-grade work: ${s.title}`);
    }
    w.log.unshift({ title: s.title, prof: s.prof, grade, pay, at: Date.now() });
    w.log = w.log.slice(0, 20);
    const exam = examReady(m) ? `\n🎓 *EXAM READY* — ${rankOf(m)} → ${RANKS[m.rank + 1]}: .learn ${s.prof} exam (rank gates pay)` : '';
    w.activeShift = null; w.activeShiftProf = s.prof;
    const caption = `⚒️ *SHIFT COMPLETE — quality grade ${grade}*\n${c.icon} ${s.title} for ${s.employer}\n` +
      table(['RESULT', 'VALUE'], [['Pay', fmt(pay)], ['Yield', `${qty} ${GOOD_NAME[s.produce[0]]}`],
        ['Mastery', `+${xp} xp (${m.xp})`], ['Rank', rankOf(m)], ['Streak', m.streak], ['Wallet', fmt(ctx.u.wallet)]]) +
      (lines.length ? '\n' + lines.join('\n') : '') + exam;
    return sceneReply({ title: `${c.place} · Grade ${grade}`, glyph: c.glyph, hue: c.hue,
      lines: [`${s.title} — for ${s.employer}`],
      rows: [['Pay', fmt(pay)], ['Yield', `${qty} ${GOOD_NAME[s.produce[0]]}`],
        ['Mastery', `${m.xp} xp`], ['Rank', rankOf(m)], ['Wallet', fmt(ctx.u.wallet)]],
      buttons: ['.jobs', '.mastery'] },
      caption, ['.jobs', '.mastery', '.craftsmen']);
  }
  if (sub === 'deliver') {
    const tr = trailing(ctx, 1, 'delivered', '.job deliver'); if (tr) return tr;
    const c = w.activeCommission;
    if (!c) return R('No commission accepted. Board: .jobs → .job accept c1', ['.jobs']);
    if (holdOf(j, c.good) < c.qty)
      return R(`Need ${c.qty} ${GOOD_NAME[c.good]} (hold ${holdOf(j, c.good)}). Produce: .jobs shifts · gather .explore · buy .market · player orders .orders`,
        ['.jobs', '.market', '.orders']);
    addGood(j, c.good, -c.qty); ctx.u.wallet += c.pay; w.earned += c.pay; j.rep += 1;
    const world = ensureWorld(ctx.peace);
    if (GOODS[c.good]) movePrice(world, c.good, c.qty);
    chronicle(world, `📦 ${ctx.u.name} delivered ${c.qty} ${GOOD_NAME[c.good]} to ${c.employer}`);
    w.activeCommission = null;
    return R(`📦✅ *COMMISSION DELIVERED* — ${c.qty} ${GOOD_NAME[c.good]} to ${c.employer}: +${fmt(c.pay)}, rep +1. Wallet ${fmt(ctx.u.wallet)}`,
      ['.jobs', '.craftsmen']);
  }
  if (sub === 'abandon') {
    const tr = trailing(ctx, 1, 'abandoned', '.job abandon'); if (tr) return tr;
    const s = w.activeShift; w.activeShift = null; w.activeCommission = null; j.rep -= 1;
    return R(s ? `Shift abandoned: ${s.title}. Rep -1, energy spent stays spent.` : 'Nothing active. Board: .jobs', ['.jobs']);
  }
  if (sub)
    return R(`⚠️ Unknown “${sub.slice(0, 40)}” — nothing done. Usage: .job [accept|choose|deliver|abandon]`, ['.jobs', '.crafts']);
  return R(`⚒️ Shift: ${w.activeShift ? `${w.activeShift.title} (${w.activeShift.stage}) — .job choose <n>` : 'none'}` +
    `\nCommission: ${w.activeCommission ? `${w.activeCommission.qty} ${GOOD_NAME[w.activeCommission.good]} — .job deliver` : 'none'}\nBoard: .jobs · hub: .crafts`,
    ['.jobs', '.crafts']);
});

cmd('learn', 'Learn a craft: lessons under a master, exam-gated ranks', ctx => {
  const j = ensureJ(ctx.u), w = ensureWork(j);
  const prof = (ctx.args[0] || '').toLowerCase();
  if (!CRAFTS[prof]) return R('Usage: .learn <' + Object.keys(CRAFTS).join('|') + '> [exam] · hub: .crafts', ['.crafts']);
  const c = CRAFTS[prof], m = mastery(j, prof);
  if ((ctx.args[1] || '').toLowerCase() === 'exam') {
    if (!examReady(m)) return R(m.rank >= RANKS.length - 1
      ? `👑 ${rankOf(m)} — peak of ${c.name}. Teach others: .craftsmen`
      : `Exam for ${RANKS[m.rank + 1]} needs ${RANK_XP[m.rank + 1]} mastery xp (have ${m.xp}). Lessons: .learn ${prof} · shifts: .jobs`,
      [`.learn ${prof}`, '.jobs']);
    if (j.energy < 20) return energyGate(ctx.u, j, 20, 'Exam');
    j.energy -= 20;
    // body/hands only — gear contributes exactly zero to an exam
    const chance = clamp(qualityChance(ctx.u, prof, m.rank + 1) + 0.12, 0.1, 0.95);
    if (ctx.peace.rng() < chance) {
      m.rank++; j.profession = prof;
      temper(j, { foundation: 3, daoHeart: 1 });
      chronicle(ensureWorld(ctx.peace), `🎓 ${ctx.u.name} passed the ${c.name} exam: ${rankOf(m)}`);
      return R(`🎓⚒️ *EXAM PASSED* — ${c.master} nods once. You are now *${rankOf(m)} ${c.name}*.\nPay multiplier up, master's technique ${m.rank >= 1 ? 'unlocked in shifts' : ''}. Next exam at ${m.rank < 6 ? RANK_XP[m.rank + 1] + ' xp' : '— peak'}.`,
        ['.jobs', '.mastery', '.craftsmen']);
    }
    stress(j, 6, 'failed craft exam');
    return R(`🎓💥 Exam failed at ${Math.round(chance * 100)}% — ${c.master}: "Hands remember what pride forgets." Mastery xp kept (${m.xp}); train attributes (.sysstats), take lessons, retry. Gear would not have helped.`,
      [`.learn ${prof}`, '.jobs']);
  }
  const cost = 20000 + m.rank * 30000;
  if (ctx.u.wallet < cost) return R(`Lesson with ${c.master} costs ${fmt(cost)}. Wallet ${fmt(ctx.u.wallet)}. Earn: .jobs`);
  if (j.energy < 10) return energyGate(ctx.u, j, 10, 'Lesson');
  ctx.u.wallet -= cost; j.energy -= 10; j.profession = prof;
  const xp = 25 + Math.floor(ctx.peace.rng() * 20);
  m.xp += xp; j.profXp += xp; gainQi(ctx.u, 6);
  const caption = `${c.scene.join('\n')}\n📖 *LESSON — ${c.name}* with ${c.master}\n` +
    `+${xp} mastery xp (${m.xp}) · rank ${rankOf(m)} · fee ${fmt(cost)}` +
    (examReady(m) ? `\n🎓 *EXAM READY* → ${RANKS[m.rank + 1]}: .learn ${prof} exam` : `\nNext exam at ${m.rank < 6 ? RANK_XP[m.rank + 1] : '—'} xp. Work shifts to grow faster: .jobs`);
  return sceneReply({ title: c.place, glyph: c.glyph, hue: c.hue,
    lines: [`Lesson with ${c.master}`],
    rows: [['Craft', c.name], ['Mastery', `${m.xp} xp`], ['Rank', rankOf(m)], ['Fee', fmt(cost)]],
    buttons: ['.jobs', `.learn ${prof}`] },
    caption, ['.jobs', `.learn ${prof}`, '.mastery']);
}, ['apprentice', 'lesson']);

cmd('mastery', 'Mastery ledger: every craft, rank, exam, earnings', ctx => {
  const j = ensureJ(ctx.u), w = ensureWork(j);
  const rows = Object.entries(CRAFTS).map(([id, c]) => {
    const m = w.mastery[id];
    return [c.name, m ? rankOf(m) : '-', m ? m.xp : 0, m ? m.shifts : 0, m ? fmt(m.earned) : '-',
      m && examReady(m) ? 'EXAM!' : m && m.rank < 6 ? RANK_XP[m.rank + 1] - m.xp : '-'];
  });
  return R(`📒 *MASTERY LEDGER — ${ctx.u.name}*\n` +
    table(['CRAFT', 'RANK', 'XP', 'SHIFTS', 'EARNED', 'TO EXAM'], rows) +
    `\nActive craft: ${j.profession || 'none'} · total crafting earnings ${fmt(w.earned)}\n` +
    `All crafts kept forever, switch freely. Rank gates pay + technique; xp alone does not.\n` +
    (w.log.length ? `Recent: ${w.log.slice(0, 3).map(l => `[${l.grade}] ${l.title} ${fmt(l.pay)}`).join(' · ')}\n` : '') +
    `.learn <craft> · .jobs · .workplace <craft>`,
    ['.jobs', '.crafts', '.craftsmen']);
}, ['ledger', 'crafts-sheet']);

cmd('orders', 'Player orders: escrow buy/sell goods between players', ctx => {
  const j = ensureJ(ctx.u);
  const orders = sanitizeOrders(ctx.peace.db, ctx);
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'post') {
    const tr = trailing(ctx, 5, 'posted', '.orders post buy|sell <good> <qty> <price>'); if (tr) return tr;
    const side = (ctx.args[1] || '').toLowerCase(), good = (ctx.args[2] || '').toLowerCase();
    const qty = /^\d+$/.test(ctx.args[3] || '') ? parseInt(ctx.args[3]) : 0, price = /^\d+$/.test(ctx.args[4] || '') ? parseInt(ctx.args[4]) : 0;
    if (!['buy', 'sell'].includes(side) || !GOOD_NAME[good] || !qty || !price
      || qty > 1e9 || price > 1e12)
      return R('Usage: .orders post buy|sell <ore|herbs|cores|stones|pills|food> <qty> <price each>\nBuy escrows cash, sell escrows goods. Fill: .orders fill <id>');
    if (orders.filter(o => o.by === ctx.from).length >= ORDER_CAPS.perPoster)
      return R(`🧾 Order limit reached (${ORDER_CAPS.perPoster} open orders max) — fill or cancel one first: .orders`, ['.orders']);
    if (orders.length >= ORDER_CAPS.global)
      return R(`🧾 Order board full (${ORDER_CAPS.global} open orders max) — wait for fills/cancels: .orders`, ['.orders']);
    if (side === 'buy') {
      if (ctx.u.wallet < qty * price) return R(`Escrow needs ${fmt(qty * price)}. Wallet ${fmt(ctx.u.wallet)}.`);
      ctx.u.wallet -= qty * price;
    } else {
      if (holdOf(j, good) < qty) return R(`You hold ${holdOf(j, good)} ${GOOD_NAME[good]}.`);
      addGood(j, good, -qty);
    }
    const order = { id: orders.reduce((m, o) => Math.max(m, o.id), 0) + 1,
      side, good, qty, price, by: ctx.from, name: String(ctx.u.name || 'Player').slice(0, 64), at: Date.now() };
    orders.push(order);
    return R(`🧾 *ORDER #${order.id} POSTED* — ${side.toUpperCase()} ${qty} ${GOOD_NAME[good]} @ ${fmt(price)} each (${fmt(qty * price)} escrowed).\nOther players fill it: .orders fill ${order.id} · cancel: .orders cancel ${order.id}`,
      ['.orders', '.jobs']);
  }
  if (sub === 'fill') {
    const tr = trailing(ctx, 2, 'filled', '.orders fill <id>'); if (tr) return tr;
    const id = parseInt(ctx.args[1]);
    const idx = orders.findIndex(o => o.id === id);
    if (idx < 0) return R('No such order. Board: .orders', ['.orders']);
    const o = orders[idx];
    if (o.by === ctx.from) return R('That is your own order. Cancel: .orders cancel ' + id);
    const other = existingOperative(ctx.peace, o.by); if (!other) return R('No such order. Board: .orders'); const oj = ensureJ(other);
    if (o.side === 'buy') { // poster escrowed cash, filler delivers goods
      if (holdOf(j, o.good) < o.qty) return R(`Filler needs ${o.qty} ${GOOD_NAME[o.good]} (hold ${holdOf(j, o.good)}).`);
      addGood(j, o.good, -o.qty); addGood(oj, o.good, o.qty);
      ctx.u.wallet += o.qty * o.price;
    } else { // poster escrowed goods, filler pays cash
      if (ctx.u.wallet < o.qty * o.price) return R(`Need ${fmt(o.qty * o.price)}. Wallet ${fmt(ctx.u.wallet)}.`);
      ctx.u.wallet -= o.qty * o.price; other.wallet += o.qty * o.price;
      addGood(j, o.good, o.qty);
    }
    orders.splice(idx, 1);
    chronicle(ensureWorld(ctx.peace), `🧾 Order #${o.id} filled: ${o.qty} ${GOOD_NAME[o.good]} @ ${fmt(o.price)} (${o.name} ↔ ${ctx.u.name})`);
    return R(`🧾✅ *ORDER #${o.id} FILLED* — ${o.qty} ${GOOD_NAME[o.good]} @ ${fmt(o.price)} between ${o.name} and ${ctx.u.name}. Wallet ${fmt(ctx.u.wallet)}`,
      ['.orders', '.jobs']);
  }
  if (sub === 'cancel') {
    const tr = trailing(ctx, 2, 'cancelled', '.orders cancel <id>'); if (tr) return tr;
    const id = parseInt(ctx.args[1]);
    const idx = orders.findIndex(o => o.id === id && o.by === ctx.from);
    if (idx < 0) return R('No such order of yours. Board: .orders');
    const [o] = orders.splice(idx, 1);
    if (o.side === 'buy') ctx.u.wallet += o.qty * o.price; else addGood(j, o.good, o.qty);
    return R(`🧾 Order #${id} cancelled, escrow returned.`, ['.orders']);
  }
  const rows = orders.slice(0, 12).map(o =>
    [`#${o.id}`, o.side.toUpperCase(), GOOD_NAME[o.good], o.qty, fmt(o.price), o.name]);
  return R(`🧾 *PLAYER ORDERS* — escrowed, player-to-player\n` +
    (rows.length ? table(['ID', 'SIDE', 'GOOD', 'QTY', 'EACH', 'BY'], rows) : 'No open orders yet.') +
    `\nPost: .orders post buy ore 4 20000 · fill: .orders fill <id> · cancel yours: .orders cancel <id>\n` +
    `NPC market prices: .market — undercut or premium, your call.`,
    ['.orders post buy ore 4 20000', '.market', '.jobs']);
}, ['orderbook', 'playerorders']);

cmd('craftsmen', 'Craftsmen table: ranked by mastery, rank, earnings', ctx => {
  const rows = Object.values(ctx.peace.db.users)
    .map(u => { if (!_plainW(u) || !_plainW(u.jianghu)) return null;
      // One junk record must not poison the table for all.
      const j = ensureJ(u); ensureWork(j);
      if (!Object.keys(j.work.mastery).length) return null;
      const ms = Object.entries(j.work.mastery);
      if (!ms.length) return null;
      const xp = ms.reduce((s, [, m]) => s + m.xp, 0);
      const [bestProf, best] = ms.sort((a, b) => b[1].rank - a[1].rank || b[1].xp - a[1].xp)[0];
      return { name: _strW(u.name, 64) || 'Player', xp, earned: j.work.earned || 0,
        title: `${rankOf(best)} ${CRAFTS[bestProf].name}`, shifts: ms.reduce((s, [, m]) => s + m.shifts, 0) }; })
    .filter(Boolean).sort((a, b) => b.xp - a.xp).slice(0, 10)
    .map((r, i) => [`${i + 1}`, r.name, r.title, r.xp, r.shifts, fmt(r.earned)]);
  return R(`🏆 *CRAFTSMEN OF THE GALAXY*\n` +
    (rows.length ? table(['#', 'NAME', 'TITLE', 'XP', 'SHIFTS', 'EARNED'], rows) : 'No craftsmen yet — be first: .learn blacksmith') +
    `\nRank is exam-earned, never bought. Climb: .learn <craft> · .jobs · .mastery`,
    ['.jobs', '.mastery', '.crafts']);
}, ['crafttable', 'artisans']);

export const WORK_COMMANDS = C;
export { table as boxTable, ensureWork as ensureWorkState };
