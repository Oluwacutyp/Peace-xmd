// Peace-xmd Galaxy — living-world story game. Wuxia open-world shape
// (sects, martial arts, inner ways, professions, reputation, bounty) fused
// with cultivation-novel progression (realms, bottlenecks, tribulation,
// spirit stones, sect contribution, foundation quality). Original world and
// text; mechanics are genre-standard. State lives on user.jianghu so the
// existing atomic JSON persistence carries it.
import { ensureWorld, worldMods, territoryHeld } from './worldstate.js';
import { cardArt, attachCard, attachComposed } from './cardart.js';
import { regenEnergy, maxEnergy, energyGate } from './energy.js';
import { doorReply } from './corepack.js';
import { modePreview, registerPowerParts, powerVector, scalarPower, applyCoefficient, coefficientFor, regaliaPowerOf, petPowerOf,
  powerModifiers } from './worldcontract.js';
import { existingOperative } from './geography.js';
import { recordEvent } from './smdpack.js';
import { recordLedger } from './groupfocus.js';
export { maxEnergy, energyGate };
import { breakthroughReply, momentReply } from './momentcard.js';
import { ensureConstitution, stress, temper, constitutionPowerMult, breakthroughBonus, tickConsequences, registerConstitution, registerCultivation, dualSync, dualSplit, trackLines, rollBlessing, maybeStick, ensureCultivation } from './constitution.js';
const R = (text, buttons = [], extra = {}) => ({ text, buttons, ...extra });
const fmt = n => '₦' + Math.round(n).toLocaleString('en-NG');
const trailing = (ctx, max, what, usage) => ctx.args.length > max ? R(`⚠️ Extra “${ctx.args.slice(max).join(' ').slice(0, 40)}” — nothing ${what}. Usage: ${usage}`) : null;
const H = 3600e3;
// Bundled lore card art (tools/generate-lore-art.py): sect/path/
// profession/region detail + choose receipts attach own card
// instantly, zero-token zero-network; photoreal door kept.
export const loreArtOf = (kind, id) => {
  const k = String(id || '').toLowerCase();
  if (!/^[a-z]+$/.test(k) || !['sect','path','prof','region'].includes(kind)) return Buffer.alloc(0);
  return cardArt(`lore/${kind}-${k}.jpg`); };
const attachLore = (out, kind, id, title) => attachCard(out, `lore/${kind}-${String(id).toLowerCase()}.jpg`, title);

export const REALMS = ['Body Tempering','Qi Condensation','Foundation Establishment','Golden Core',
  'Nascent Soul','Soul Formation','Void Refinement','Body Integration','Mahayana','Tribulation Crossing',
  'Immortal Ascension','Earth Immortal','Heavenly Immortal','Golden Immortal','Immortal King',
  'Immortal Emperor','Dao Ancestor'];
export const VIP_LIVE = false; // dormant until players love the world; no selling now
export const WORLD_MODES = { real:'🌆 Real World (universal regions/countries, gang/crime/clash)', cultivation:'🌌 Galaxy (sects/realms/cultivation)', blend:'☯️ Blend (both worlds, one character/wallet/ledger)' };
// Exact reader (next92): junk worldMode resolved raw and
// .worldmode rendered "this group: undefined"; writers only
// store real|cultivation|blend, anything else reads blend.
export const groupMode = (peace, chat) => {
  const m = peace?.db?.groups?.[chat]?.worldMode;
  return Object.hasOwn(WORLD_MODES, m) ? m : 'blend';
};
export const SECTS = {
  azure:  { name:'Azure Sword Sect', icon:'🗡️', bonus:'sword +15% power', stat:'atk', mult:1.15, desc:'Orthodox sword path. Honour, discipline, duels at dawn.' },
  lotus:  { name:'White Lotus Pavilion', icon:'🪷', bonus:'healing +25%, qi +10%', stat:'qi', mult:1.10, desc:'Healers and fan dancers. Mercy with teeth.' },
  iron:   { name:'Iron Body Hall', icon:'🥋', bonus:'defence +20%', stat:'def', mult:1.20, desc:'Fists, gauntlets, bodies like temple bells.' },
  shadow: { name:'Shadow Veil Court', icon:'🌑', bonus:'crit +12%, bounty pay +20%', stat:'crit', mult:1.12, desc:'Assassins, spies, names whispered then buried.' },
  thunder:{ name:'Thunder Forge Clan', icon:'⚒️', bonus:'forging quality +1 tier chance', stat:'forge', mult:1.15, desc:'Smiths who hammer lightning into steel.' },
  flying: { name:'Flying Sword Sect', icon:'⚔️', bonus:'sword aura +20%, travel free', stat:'atk', mult:1.20, desc:'Swords ride the wind. So do their disciples.' },
  blood:  { name:'Blood Sect', icon:'🩸', bonus:'lifesteal duels, chaos contracts +25%', stat:'crit', mult:1.15, desc:'Forbidden arts, crimson banners, no apologies.' },
  wanderer:{ name:'Free Wanderer', icon:'🍃', bonus:'explore loot +20%, no sect rules', stat:'loot', mult:1.20, desc:'No master, no leash. The road is the sect.' },
};
// Jianghu narration: sects/paths carry own story + photoreal art
// prompt, same treatment as shop items/units. Prewritten,
// zero-token, bounded; art inspected downstream by mediaguard.
export const SECT_LORE = {
  azure: ['Dawn drills on a cliff of blue stone — ten thousand swords rise as one breath.', 'photorealistic azure-robed sword sect disciples training at dawn on misty cliff, cinematic'],
  lotus: ['Petals on still water, needles hidden in sleeves — the pavilion heals, then settles scores.', 'photorealistic white lotus pavilion healers in silk robes beside lotus pond, soft dawn light'],
  iron: ['They ring the great bell with their foreheads. The bell has started apologising first.', 'photorealistic iron body martial artists training bare-chested before giant temple bell, dramatic'],
  shadow: ['No gate, no banner, no names on the roster — only a veil, and debts collected in silence.', 'photorealistic shadow assassin court in dark silk veils, moonlit rooftop, cinematic noir'],
  thunder: ['Every hammerfall answers the sky. Their blades are born already remembering lightning.', 'photorealistic thunder forge clan smiths hammering glowing sword, lightning storm forge'],
  flying: ['They commute by sword and judge you for walking. The wind files their travel receipts.', 'photorealistic cultivators riding flying swords above clouds at sunrise, epic scale'],
  blood: ['Crimson banners, forbidden manuals, duels that end with someone else\u2019s heartbeat borrowed.', 'photorealistic blood sect cultivator in crimson robes, red banners, dark palace hall'],
  wanderer: ['One staff, one gourd, every road in the Galaxy — the only rule is keep moving.', 'photorealistic lone wanderer cultivator with staff on mountain road, golden hour, cinematic'],
};
export const sectLoreOf = id => { const k = String(id || '').toLowerCase();
  return Object.hasOwn(SECT_LORE, k) ? SECT_LORE[k] : null; };
export const sectArtDoorOf = id => { const l = sectLoreOf(id);
  return l ? `.imagine ${l[1]}`.slice(0, 200) : null; };
export const SKILLS = {
  // martial (weapon), inner (passive), mystic (burst/utility)
  flowing:  { name:'Flowing Sword Form', kind:'martial', weapon:'sword', power:18, cost:0, desc:'Water over stone. Combo opener.' },
  nameless: { name:'Nameless Spear Thrust', kind:'martial', weapon:'spear', power:22, cost:80000, desc:'One thrust, no name, no mercy.' },
  twin:     { name:'Twin Moon Blades', kind:'martial', weapon:'dual', power:20, cost:60000, desc:'Two moons, one throat.' },
  umbrella: { name:'Rain Umbrella Dance', kind:'martial', weapon:'umbrella', power:16, cost:50000, desc:'Beautiful. Then the ribs open.' },
  fan:      { name:'Jade Fan Gale', kind:'martial', weapon:'fan', power:15, cost:45000, desc:'A scholar\'s weapon, a storm\'s temper.' },
  mo:       { name:'Mo Blade Avalanche', kind:'martial', weapon:'mo', power:28, cost:150000, desc:'Heavy blade, heavier consequences.' },
  breath:   { name:'Nine Breaths Inner Way', kind:'inner', power:10, cost:0, desc:'Qi regen + cultivation speed.' },
  ironheart:{ name:'Iron Heart Mental Method', kind:'inner', power:14, cost:100000, desc:'Dao heart hardens. Tribulation +8%.' },
  voidstep: { name:'Void Step', kind:'mystic', power:24, cost:200000, desc:'Blink through the enemy\'s guard.' },
  lion:     { name:'Lion\'s Roar', kind:'mystic', power:26, cost:180000, desc:'Sound that cracks roof tiles and resolve.' },
  taiji:    { name:'Tai Chi Reversal', kind:'mystic', power:20, cost:120000, desc:'Borrow their force. Return it with interest.' },
  toad:     { name:'Toad Style Leap', kind:'mystic', power:18, cost:90000, desc:'Ugly. Devastating. Unforgettable.' },
};
export const REGIONS = {
  qinghe:  { name:'Qinghe Village', danger:1, loot:'herbs', desc:'Sleepy river village. Where every legend starts barefoot.' },
  bamboo:  { name:'Bamboo Sea', danger:2, loot:'herbs', desc:'Bandits, pandas, and a hermit who owes everyone money.' },
  kaifeng: { name:'Kaifeng Capital', danger:3, loot:'stones', desc:'Imperial capital. Sect rivalries, ghost markets, politics.' },
  desert:  { name:'Hexi Desert', danger:4, loot:'ore', desc:'Caravans, buried tombs, sand that remembers armies.' },
  ghost:   { name:'Ghost Market', danger:5, loot:'stones', desc:'Opens at midnight. Prices are memories and fingers.' },
  abyss:   { name:'Sunken Abyss', danger:7, loot:'ore', desc:'Catacombs under a drowned dynasty. Bring light. And luck.' },
};
// Profession/region narration: own story + photoreal art prompt,
// same treatment as sects/paths. Prewritten, zero-token, bounded;
// art inspected downstream by mediaguard.
export const REGION_LORE = {
  qinghe: ['River mist, woodsmoke, barefoot legends — Qinghe pretends nothing ever happens here.', 'photorealistic sleepy ancient river village at dawn, mist over water, cinematic'],
  bamboo: ['Ten thousand green spears sway overhead; bandits and pandas share the same paths.', 'photorealistic endless bamboo sea forest, panda and masked bandit silhouettes, green light'],
  kaifeng: ['Lanterns, ledgers and loaded dice — the capital smiles while it counts your secrets.', 'photorealistic imperial ancient capital at night, lanterns, ghost market crowds, cinematic'],
  desert: ['The Hexi wind buries caravans and uncovers older armies. Sand keeps every receipt.', 'photorealistic vast desert caravan at golden hour, ancient buried statues in sand'],
  ghost: ['Midnight stalls sell memories, fingers and futures — haggle carefully, pay exactly.', 'photorealistic midnight ghost market, masked vendors, lanterns and strange wares, noir'],
  abyss: ['A drowned dynasty sleeps below; its stone generals still guard doors that breathe.', 'photorealistic sunken ancient palace catacombs underwater, stone general statue, god rays'],
};
export const regionLoreOf = id => { const k = String(id || '').toLowerCase();
  return Object.hasOwn(REGION_LORE, k) ? REGION_LORE[k] : null; };
export const regionArtDoorOf = id => { const l = regionLoreOf(id);
  return l ? `.imagine ${l[1]}`.slice(0, 200) : null; };
const CONTRACTS = [
  { id:'escort', name:'Escort the silk caravan', danger:2, pay:120000, rep:2 },
  { id:'bandits', name:'Clear Bamboo Sea bandits', danger:3, pay:200000, rep:3 },
  { id:'beast', name:'Hunt the Ironhide Boar King', danger:4, pay:350000, rep:-0 },
  { id:'assassin', name:'Silence a corrupt magistrate', danger:5, pay:600000, rep:-4 },
  { id:'tomb', name:'Recover the Jade Seal from the Abyss', danger:7, pay:1200000, rep:5 },
  { id:'duel', name:'Champion a merchant house duel', danger:4, pay:450000, rep:2 },
];
// Story: branching nodes. choice -> {text, fx:{qi,stones,rep,chaos,item,flag}, next}
export const STORY = [
  { id:'prologue', title:'Chapter 1 · Barefoot in Qinghe', text:'Rain. A masked rider burns the village granary and drops a jade pendant with your family name carved inside. Your aunt grabs your sleeve: "Run, or become someone."',
    choices:[ {label:'Chase the rider', fx:{qi:30,chaos:1,heat:2,injury:1}, next:'rider', out:'You chase through mud and rooftops. He escapes — but drops a sect token.'},
              {label:'Save the granary', fx:{rep:3,qi:15,loot:20000,gangRep:1}, next:'granary', out:'Buckets, smoke, saved harvest. The village elder bows to you.'},
              {label:'Hide and watch', fx:{qi:10,flag:'patient'}, next:'watch', out:'You memorise his sword form. Patience is also a weapon.'} ] },
  { id:'rider', title:'Chapter 2 · The Token', text:'The token bears the Azure Sword mark — and fresh blood. A patrol captain demands you hand it over.',
    choices:[ {label:'Give it, ask questions', fx:{rep:2,stones:5,loot:15000}, next:'sectgate', out:'She respects honesty. "Come to the sect gate at dawn."'},
              {label:'Swallow it and run', fx:{chaos:2,qi:40,heat:3,injury:1}, next:'sectgate', out:'You run. It hurts. It works. Somewhere, a captain laughs.'} ] },
  { id:'granary', title:'Chapter 2 · Elder\'s Debt', text:'The elder opens a buried box: a manual, spirit stones, and a letter in your mother\'s hand.',
    choices:[ {label:'Read the letter', fx:{qi:50,flag:'mother'}, next:'sectgate', out:'"When the pendant returns, the Galaxy will come for you. Be ready."'},
              { label:'Take stones, skip letter', fx:{stones:20,loot:30000}, next:'sectgate', out:'Stones now, feelings later. The elder sighs like a closing door.'} ] },
  { id:'watch', title:'Chapter 2 · Borrowed Form', text:'At night you practise the rider\'s form behind the mill. A wandering drunk corrects your stance with a chicken bone.',
    choices:[ {label:'Bow and beg teaching', fx:{qi:70,flag:'master'}, next:'sectgate', out:'"Fine. But you carry my wine. Forever." A master is a master.'},
              {label:'Steal the form, leave', fx:{qi:45,chaos:1}, next:'sectgate', out:'Stolen forms cut both ways. You feel the edge already.'} ] },
  { id:'sectgate', title:'Chapter 3 · Sect Gate at Dawn', text:'Six banners. Six futures. Recruiters circle like polite wolves. (Join for real with .sect join <id> — story continues either way.)',
    choices:[ {label:'Test your sword publicly', fx:{rep:3,qi:30,loot:25000,gangRep:1}, next:'kaifeng', out:'Three exchanges, one gasp from the crowd. Names travel fast.'},
              {label:'Slip in as a servant', fx:{flag:'spy',qi:20}, next:'kaifeng', out:'Nobody watches servants. You watch everybody.'} ] },
  { id:'kaifeng', title:'Chapter 4 · Kaifeng Nights', text:'Capital. A ghost-market auction sells a map to the Sunken Abyss — and your pendant\'s twin.',
    choices:[ {label:'Bid with everything', fx:{stones:-10,flag:'map',item:'pistol'}, next:'abyss', out:'You win the map. Half the room memorises your face.'},
              {label:'Rob the auction house', fx:{chaos:4,stones:30,loot:120000,heat:8,gangRep:2}, next:'abyss', out:'Chaos, silk, screaming. You leave richer and wanted.'},
              {label:'Follow the seller home', fx:{qi:40,flag:'map'}, next:'abyss', out:'Patience again. The seller leads you to a door with no handle.'} ] },
  { id:'abyss', title:'Chapter 5 · Sunken Abyss', text:'Under the drowned dynasty, a stone general kneels before a sealed door. Your pendant burns cold.',
    choices:[ {label:'Press pendant to door', fx:{qi:120,flag:'seal'}, next:'general', out:'The door opens like an eye. Something inside knows your name.'},
              {label:'Fight the stone general', fx:{qi:80,chaos:1,injury:2,loot:80000}, next:'general', out:'Stone cracks. So do two ribs. Worth it.'} ] },
  { id:'general', title:'Chapter 6 · The General\'s Price', text:'"Heir of the Jade Seal," the general rumbles. "Take the inheritance and the hunt that comes with it — or walk away mortal."',
    choices:[ {label:'Take the inheritance', fx:{qi:200,rep:5,flag:'heir',loot:200000,gangRep:3,heat:5}, next:'end1', out:'Power floods your meridians. So do a hundred old enemies\' dreams.'},
              {label:'Walk away', fx:{rep:2,flag:'free'}, next:'end1', out:'You choose the road over the throne. The general laughs like thunder.'} ] },
  { id:'end1', title:'Season 1 Finale · Winds Rising', text:'Word spreads: the pendant has returned. Sects sharpen swords. Season 2 opens when you reach Foundation Establishment — cultivate, contract, forge. The Galaxy is watching.',
    choices:[ {label:'Face the winds', fx:{qi:50}, next:'end1', out:'You step into the wind. It steps back.'} ] },
];
const storyNode = id => STORY.find(s => s.id === id) || STORY[0];


// Corrupt-state coherence: persisted/imported junk must not throw or
// render NaN/undefined. Sanitize on first sight of a jianghu object
// (load/import/clone replaces it; in-session mutations trusted, doors
// still guard inputs). Near-zero steady-state cost on 256MB host.
const _jSeen = new WeakSet();
const _plain = v => !!v && typeof v === 'object' && !Array.isArray(v);
const _num = (v, d, lo, hi) => (typeof v === 'number' && Number.isFinite(v)) ? Math.min(hi, Math.max(lo, Math.floor(v))) : d;
const _str = (v, cap) => typeof v === 'string' ? v.slice(0, cap) : null;
// Live-tail law (servercap24-26): benefit tails are finite, future,
// <=31d, never coerced; corrupt tails grant nothing.
const liveUntil = (v, now = Date.now()) =>
  typeof v === 'number' && Number.isFinite(v) && v > now && v <= now + 31 * 864e5 ? v : null;
function _bounded(v, depth = 0) {
  if (typeof v === 'number') return Number.isFinite(v) ? Math.max(-1e12, Math.min(1e12, v)) : 0;
  if (typeof v === 'string') return v.slice(0, 500);
  if (typeof v === 'boolean' || v === null) return v;
  if (Array.isArray(v)) return depth > 3 ? [] : v.slice(0, 200).map(x => _bounded(x, depth + 1));
  if (_plain(v)) { if (depth > 3) return {}; const o = {}; for (const k of Object.keys(v).slice(0, 200)) o[k.slice(0, 80)] = _bounded(v[k], depth + 1); return o; }
  return null;
}
function sanitizeJ(j) {
  if (_jSeen.has(j)) return;
  _jSeen.add(j);
  const BIG = 1e12, now = Date.now();
  j.realm = _num(j.realm, 0, 0, REALMS.length - 1);
  j.stage = _num(j.stage, 1, 1, 9);
  for (const k of ['qi','stones','cores','contribution','pills','profXp','duels','aura','deaths','food','sysXp','statPoints','questStreak','questsDone','questsFailed','shifts','bankedQi','bankedSysXp','trialsDone','cells','crystals','shadowPts','bounty','chaos'])
    j[k] = _num(j[k], 0, 0, BIG);
  // Pass xp was BIG-bounded only (next71): junk passXp
  // 1e9 claimed Lv10000001, minting wallet ~1e18 and
  // stones 2.5e14 in a quadratic loop. Season envelope:
  // xp <=10000 (Lv101), claimed never past earned level.
  j.passXp = _num(j.passXp, 0, 0, 10000);
  j.passClaimed = Math.min(_num(j.passClaimed, 0, 0, 101),
    1 + Math.floor(j.passXp / 100));
  if ('rep' in j) j.rep = _num(j.rep, 0, -BIG, BIG);
  if ('energy' in j) j.energy = _num(j.energy, 100, 0, 100000);
  j.blood = _num(j.blood, 50, 0, 100);
  if ('injury' in j) j.injury = _num(j.injury, 0, 0, 100000);
  if ('vip' in j) j.vip = _num(j.vip, 0, 0, 100);
  if ('evolution' in j) j.evolution = _num(j.evolution, 0, 0, 3);
  if ('sysLevel' in j) j.sysLevel = _num(j.sysLevel, 1, 1, 9999);
  if ('energyAt' in j) j.energyAt = _num(j.energyAt, 0, 0, now + 10 * 365 * 864e5);
  if ('transformUntil' in j) j.transformUntil = liveUntil(j.transformUntil, now) ?? 0;
  if (!Object.hasOwn(SECTS, j.sect)) j.sect = null;
  if (!Object.hasOwn(REGIONS, j.region)) j.region = 'qinghe';
  if (!STORY.some(x => x.id === j.story)) j.story = 'prologue';
  if (!Object.hasOwn(WORLD_MODES, j.world)) j.world = 'real';
  if ('profession' in j && j.profession !== null && !Object.hasOwn(PROFS, j.profession)) j.profession = null;
  if ('system' in j && j.system !== null && !['vampire','werewolf','dragon','warlock'].includes(j.system)) j.system = null;
  if ('path' in j && j.path !== null && !Object.hasOwn(PATHS, j.path)) j.path = null;
  // Junk form rendered as current form (next70); only
  // the three generated form labels survive.
  if ('form' in j) j.form = ['🐺 True Alpha', '✨ Golden Form',
    '🌑 Shadow Ash Form'].includes(j.form) ? j.form : null;
  if ('family' in j) j.family = _str(j.family, 80);
  if ('knightOf' in j) j.knightOf = _str(j.knightOf, 80);
  if ('dailyDay' in j) j.dailyDay = _str(j.dailyDay, 20) ?? '';
  {
    const sk = {};
    if (_plain(j.skills)) for (const k of Object.keys(j.skills)) if (Object.hasOwn(SKILLS, k)) sk[k] = _num(j.skills[k], 1, 1, 9999);
    j.skills = Object.keys(sk).length ? sk : { flowing: 1, breath: 1 };
  }
   j.equipped = Array.isArray(j.equipped) ? [...new Set(j.equipped.filter(x => SKILLS[x]))].slice(0, 20) : ['flowing'];
  {
    if (!_plain(j.stats)) j.stats = {};
    for (const k of ['str','agi','vit','int','luck','per','cha','wil']) j.stats[k] = _num(j.stats[k], 5, 0, 100000);
  }
  if (!_plain(j.jobs)) j.jobs = {};
  {
    // Quests/flags/hidden/daily/ach were bounded
    // generically (next71): junk quest string NaN-
    // poisoned passXp, junk flag granted the story
    // achievement, junk hidden rendered discovered and
    // blocked phoenix, junk daily blocked the claim.
    // Only exact generated keys/values survive.
    const q = {};
    if (_plain(j.quests))
      for (const k of ['cultivate','explore','contract',
          'cook','alchemy','auction','aura','breakthrough',
          'duel','errand','forge','profession','sect',
          'skill','story','quest'])
        if (k in j.quests)
          q[k] = _num(j.quests[k], 0, 0, 1000000);
    j.quests = q;
    const truthy = (src, keys) => {
      const o = {};
      if (_plain(src)) for (const k of keys)
        if (src[k] === true) o[k] = true;
      return o;
    };
    j.flags = truthy(j.flags, ['patient','mother','master',
      'spy','map','seal','heir','free']);
    j.hidden = truthy(j.hidden,
      ['phoenix','demon','chef','house']);
    j.daily = truthy(j.daily,
      ['cultivate','explore','contract','cook']);
    j.ach = truthy(j.ach, ['first_blood','foundation',
      'golden','rich','sect_elder','heir']);
    // Mats were floored unbounded (next71): 1e12 ore/
    // herbs rendered and stored. Exact keys, bounded.
    j.mats = { ore: _num(j.mats?.ore, 0, 0, 100000),
      herbs: _num(j.mats?.herbs, 0, 0, 100000) };
  }
  {
    // Abilities/books were bounded generically (next69):
    // Lv9999.9999 rendered, unknown ids kept, books rendered
    // banana/-5/1e9. Only real ABILITIES ids at Lv1-8/sub1-8
    // and finite book counts survive. Id list mirrors
    // ABILITIES below (defined later in this module).
    const IDS = ['shadow','blood','earth','lightning','fire','ice',
      'transformation','dragon'];
    const ab = {}, bk = {};
    if (_plain(j.abilities)) for (const k of IDS) {
      const a = j.abilities[k];
      if (_plain(a)) ab[k] = { level: _num(a.level, 1, 1, 8),
        sub: _num(a.sub, 1, 1, 8) };
    }
    if (_plain(j.books)) for (const k of IDS)
      if (k in j.books) bk[k] = _num(j.books[k], 0, 0, 100000);
    j.abilities = ab; j.books = bk;
  }
  {
    // Shadow kept unknown ids at Lv1e12 (next70), each
    // worth x15 power. Only real SHADOW_TREE ids at
    // bounded levels survive.
    const sh = {};
    if (_plain(j.shadow))
      for (const k of ['cloak', 'step', 'drain', 'domain', 'ash'])
        if (k in j.shadow) sh[k] = _num(j.shadow[k], 0, 0, 10000);
    j.shadow = sh;
  }
   // Servants kept junk name/level (next69): undefined/
   // Lvundefined rendered, train made LvNaN, power 1e12.
   // Exact hire shape: named, finite level, bounded power.
   j.servants = Array.isArray(j.servants)
    ? j.servants.filter(_plain).slice(0, 100).map(x => ({
        name: _str(x.name, 80) || 'Servant',
        level: _num(x.level, 1, 1, 10000),
        power: _num(x.power, 0, 0, 100000) })) : [];
   // Junk questLog entries internal'd .quest log (next67):
   // only real deed records render; junk drops.
   j.questLog = Array.isArray(j.questLog)
     ? j.questLog.filter(e => _plain(e)
         && typeof e.title === 'string' && e.title
         && typeof e.rank === 'string' && e.rank
         && ['critical', 'success', 'partial', 'failure']
           .includes(e.outcome)
         && Number.isFinite(e.chance))
       .slice(0, 20).map(e => ({ ..._bounded(e),
         title: e.title.slice(0, 200), rank: e.rank.slice(0, 10),
         chance: Math.max(0, Math.min(100, Math.round(e.chance))) }))
     : [];
  // Gear/soulbound power was bounded only at 1e12
  // (next70): soul strike dealt 3.1e12 damage. Real
  // forge/beast/celestial power plus refine headroom
  // caps at 100000; tier/refine/grade exact shapes.
  for (const k of ['weapon','armor','soulbound']) if (k in j) {
    if (!_plain(j[k])) { j[k] = null; continue; }
    const g = { ..._bounded(j[k]),
      name: _str(j[k].name, 80) ?? 'Gear',
      power: _num(j[k].power, 0, 0, 100000) };
    if ('tier' in g) g.tier = _num(g.tier, 1, 0, 6);
    if ('refine' in g) g.refine = _num(g.refine, 0, 0, 100);
    if ('grade' in g && !['celestial', 'mortal'].includes(g.grade))
      delete g.grade;
    if (k === 'soulbound') g.skill = 'Soul Strike';
    j[k] = g;
  }
  if ('talent' in j) j.talent = _plain(j.talent)
    ? { name: _str(j.talent.name, 80) ?? 'Mortal', mult: (typeof j.talent.mult === 'number' && Number.isFinite(j.talent.mult)) ? Math.min(3, Math.max(1, j.talent.mult)) : 1 } : null;
  // Contract is generated null and never set by any
  // door (next71); junk objects only stored pay/name.
  j.contract = null;
  // Job/board/trial/promotion were bounded as plain
  // objects only (next68): a REAL job string nulled on
  // every reload (.shift "No job yet" after restart), a
  // job object internal'd .jobs, junk trial rendered
  // undefined/NaN and negative-need claimed free
  // promotion, junk promotion trapped .trial start
  // forever. Only exact generated shapes survive.
  if ('job' in j)
    j.job = (typeof j.job === 'string' && Object.hasOwn(JOBS, j.job))
      ? j.job : null;
  {
    const jb = {};
    if (_plain(j.jobs)) for (const k of Object.keys(j.jobs))
      if (Object.hasOwn(JOBS, k)) jb[k] = _num(j.jobs[k], 0, 0, BIG);
    j.jobs = jb;
  }
  if ('trial' in j) {
    const t = j.trial;
    const ok = _plain(t)
      && TRIAL_KINDS.some(([kind]) => kind === t.kind)
      && typeof t.label === 'string' && t.label
      && Number.isFinite(t.need) && t.need >= 1 && t.need <= 30
      && Number.isFinite(t.at) && t.at >= 0 && t.at <= BIG
      && Number.isFinite(t.level) && t.level >= 1 && t.level <= 9999
      && RANKS.includes(t.rank)
      && Number.isFinite(t.forRealm)
      && t.forRealm >= 0 && t.forRealm < REALMS.length
      && (t.forStage === undefined
        || (Number.isFinite(t.forStage)
          && t.forStage >= 1 && t.forStage <= 9))
      && (t.gate === undefined || ['realm', 'system'].includes(t.gate));
    j.trial = ok ? { ..._bounded(t), label: t.label.slice(0, 80),
      need: Math.floor(t.need), at: Math.floor(t.at),
      level: Math.floor(t.level) } : null;
  }
  if ('promotion' in j) {
    const p = j.promotion;
    const ok = _plain(p) && ((p.gate === 'realm'
        && Number.isFinite(p.realm)
        && p.realm >= 0 && p.realm < REALMS.length
        && Number.isFinite(p.stage) && p.stage >= 1 && p.stage <= 9)
      || (p.gate === 'system'
        && Number.isFinite(p.level) && p.level >= 1 && p.level <= 9999));
    j.promotion = ok ? _bounded(p) : null;
  }
  // Junk activeQuest rendered "[undefined] undefined"
  // (next66); title-only internal'd attempt and junk
  // fields NaN-poisoned the wallet (next67). Only the
  // full questBoard shape survives; junk nulls. The
  // persisted board shares the same shape (next68):
  // a real board survives reload, junk regenerates.
  const _questOk = q => _plain(q)
    && typeof q.title === 'string' && q.title
    && typeof q.icon === 'string' && q.icon
    && typeof q.type === 'string' && q.type
    && RANKS.includes(q.rank)
    && Number.isFinite(q.foe) && q.foe > 0
    && Number.isFinite(q.energy) && q.energy >= 0
    && Number.isFinite(q.mult) && q.mult > 0
    && Number.isFinite(q.repFx)
    && Array.isArray(q.paths)
    && q.paths.every(x => typeof x === 'string')
    && Array.isArray(q.checks) && q.checks.length
    && q.checks.every(c => _plain(c)
      && ['str', 'agi', 'vit', 'int', 'luck', 'per', 'cha', 'wil']
        .includes(c.attr)
      && Number.isFinite(c.w) && c.w > 0)
    && _plain(q.reward)
    && ['cash', 'stones', 'qi', 'cores', 'xp'].every(k =>
      Number.isFinite(q.reward[k]) && q.reward[k] >= 0);
  if ('activeQuest' in j)
    j.activeQuest = _questOk(j.activeQuest)
      ? _bounded(j.activeQuest) : null;
  if ('board' in j)
    j.board = (Array.isArray(j.board) && j.board.length
        && j.board.every(_questOk))
      ? j.board.slice(0, 5).map(q => _bounded(q)) : null;
  if ('constitution' in j) {
    if (!_plain(j.constitution)) j.constitution = {};
    const c = j.constitution;
    for (const k of ['foundation','strain','heartDemon','daoHeart'])
      if (k in c) c[k] = _num(c[k], 50, 0, 100);
    if ('soul' in c) c.soul = _num(c.soul, 50, 0, 200);
    if ('karma' in c) c.karma = _num(c.karma, 0, -100, 100);
    for (const k of ['bodyExp','clock'])
      if (k in c) c[k] = _num(c[k], 0, 0, BIG);
    // bodyRealm 999 rendered BODY_REALMS[undefined];
    // insight was unbounded (next70).
    if ('bodyRealm' in c) c.bodyRealm = _num(c.bodyRealm, 0, 0, 9);
    if ('insight' in c) c.insight = _num(c.insight, 0, 0, 10000);
    if ('bodyStage' in c) c.bodyStage = _num(c.bodyStage, 1, 1, 9);
    if ('cultType' in c && !['qi','body','dual'].includes(c.cultType)) c.cultType = 'qi';
    if ('blessed' in c) c.blessed = c.blessed === true;
    // Pending/decisions/dilemma were bounded generically
    // (next70): junk pending fx minted wallet/stones/qi/
    // rep 1e12 on tick, null pending internal'd
    // .cultivate, junk dilemma/decisions internal'd
    // .decision. Only exact generated shapes survive;
    // fx clamps to the dilemma envelope.
    const _fx = fx => {
      if (!_plain(fx)) return {};
      const o = {};
      const cap = { rep: 10, chaos: 10, stones: 1000, qi: 1000,
        cash: 100000, bounty: 100000, strain: 30 };
      for (const k of Object.keys(cap)) if (k in fx)
        o[k] = _num(fx[k], 0, k === 'strain' ? 0 : -cap[k], cap[k]);
      if (_plain(fx.temper)) {
        o.temper = {};
        for (const k of ['foundation','daoHeart','karma','soul',
            'strain','heartDemon'])
          if (k in fx.temper)
            o.temper[k] = _num(fx.temper[k], 0, -20, 20);
      }
      return o;
    };
    const _later = l => _plain(l)
      && typeof l.title === 'string' && l.title
      && typeof l.text === 'string' && l.text
      ? { after: _num(l.after, 3, 1, 30),
          title: l.title.slice(0, 200),
          text: l.text.slice(0, 500), fx: _fx(l.fx) } : null;
    if ('pending' in c) c.pending = Array.isArray(c.pending)
      ? c.pending.filter(p => _plain(p)
          && Number.isFinite(p.at)
          && typeof p.title === 'string' && p.title
          && typeof p.text === 'string' && p.text)
        .slice(0, 50).map(p => ({
          at: _num(p.at, 0, 0, BIG),
          title: p.title.slice(0, 200),
          text: p.text.slice(0, 500), fx: _fx(p.fx) })) : [];
    if ('decisions' in c) c.decisions = Array.isArray(c.decisions)
      ? c.decisions.filter(d => _plain(d)
          && typeof d.title === 'string' && d.title
          && typeof d.choice === 'string' && d.choice)
        .slice(0, 20).map(d => ({
          title: d.title.slice(0, 200),
          choice: d.choice.slice(0, 200),
          karma: _num(d.karma, 0, -100, 100),
          at: _num(d.at, 0, 0, BIG) })) : [];
    if ('dilemma' in c) {
      const d = c.dilemma;
      const ok = _plain(d)
        && typeof d.title === 'string' && d.title
        && typeof d.text === 'string' && d.text
        && Array.isArray(d.choices) && d.choices.length
        && d.choices.length <= 5
        && d.choices.every(ch => _plain(ch)
          && typeof ch.label === 'string' && ch.label
          && typeof ch.out === 'string' && ch.out);
      c.dilemma = ok ? {
        id: _str(d.id, 40) ?? 'dilemma',
        title: d.title.slice(0, 200),
        text: d.text.slice(0, 500),
        choices: d.choices.map(ch => ({
          label: ch.label.slice(0, 200),
          out: ch.out.slice(0, 500),
          fx: _fx(ch.fx),
          temper: _fx({ temper: ch.temper }).temper ?? {},
          strain: _num(ch.strain, 0, 0, 30),
          ...(Number.isFinite(ch.blood)
            ? { blood: _num(ch.blood, 0, 0, 100) } : {}),
          ...(_later(ch.later)
            ? { later: _later(ch.later) } : {}) })) } : null;
    }
    // Junk favor granted favored status and bypassed
    // stuck gates; junk stuck rendered need undefined.
    if ('favor' in c)
      c.favor = ['unstuck', 'dual'].includes(c.favor)
        ? c.favor : null;
    if ('stuck' in c) {
      const s = c.stuck;
      c.stuck = _plain(s) && Number.isFinite(s.realm)
        && Number.isFinite(s.stage) && Number.isFinite(s.need)
        ? { realm: _num(s.realm, 0, 0, REALMS.length - 1),
            stage: _num(s.stage, 1, 1, 9),
            need: _num(s.need, 3, 1, 10),
            since: _num(s.since, 0, 0, BIG) } : null;
    }
    if ('restedDay' in c) c.restedDay = _str(c.restedDay, 20) ?? '';
  }
}

export function ensureJ(u) {
  u.jianghu ??= { realm:0, stage:1, qi:0, stones:10, sect:null, contribution:0,
    skills:{ flowing:1, breath:1 }, equipped:['flowing'], weapon:null, armor:null,
    mats:{ ore:0, herbs:0 }, pills:0, rep:0, chaos:0, bounty:0, region:'qinghe',
    story:'prologue', flags:{}, contract:null, profession:null, profXp:0,
    energy:100, energyAt:Date.now(), vip:0, passXp:0, passClaimed:0, quests:{}, ach:{}, duels:0,
    cores:0, servants:[], aura:0, world:'real', deaths:0, hidden:{}, food:0,
    system:null, sysLevel:1, sysXp:0, statPoints:0, stats:{str:5,agi:5,vit:5,int:5,luck:5,per:5,cha:5,wil:5}, injury:0, activeQuest:null, board:null, questLog:[], questStreak:0, questsDone:0, questsFailed:0,
    jobs:{}, job:null, shifts:0, bankedQi:0, bankedSysXp:0, promotion:null, blood:50, transformUntil:0, evolution:0, daily:{}, dailyDay:'', path:null, talent:null, trial:null, trialsDone:0, abilities:{}, books:{}, cells:0, crystals:0, shadowPts:0, shadow:{}, family:null, knightOf:null, form:null, soulbound:null };
  if (!_plain(u.jianghu)) u.jianghu = {};
  const j = u.jianghu;
  sanitizeJ(j);
  // Partial jianghu (e.g. an empty {} written by another door) must
  // not poison market/supply: mats + numeric stores always exist.
  if (!j.mats || typeof j.mats !== 'object') j.mats = { ore: 0, herbs: 0 };
  for (const k of ['ore', 'herbs'])
    j.mats[k] = (typeof j.mats[k] === 'number' && Number.isFinite(j.mats[k]) && j.mats[k] > 0) ? Math.min(100000, Math.floor(j.mats[k])) : 0;
  for (const k of ['cores', 'stones', 'qi', 'energy', 'rep', 'chaos', 'bounty'])
    if (typeof j[k] !== 'number' || !Number.isFinite(j[k])) j[k] = k === 'energy' ? 100 : 0;
  j.cores = Math.max(0, Math.floor(j.cores)); j.stones = Math.max(0, Math.floor(j.stones));
  j.cores ??= 0; j.servants ??= []; j.aura ??= 0; j.world ??= 'real'; j.deaths ??= 0;
  j.hidden ??= {}; j.food ??= 0; j.system ??= null; j.sysLevel ??= 1; j.sysXp ??= 0;
  j.statPoints ??= 0; j.stats ??= {str:5,agi:5,vit:5,int:5}; for (const k of ['luck','per','cha','wil']) j.stats[k] ??= 5; j.injury ??= 0; j.activeQuest ??= null; j.board ??= null; j.questLog ??= []; j.questStreak ??= 0; j.questsDone ??= 0; j.questsFailed ??= 0; j.blood ??= 50;
  j.jobs ??= {}; j.job ??= null; j.shifts ??= 0; j.bankedQi ??= 0; j.bankedSysXp ??= 0; j.promotion ??= null; j.transformUntil ??= 0; j.evolution ??= 0; j.daily ??= {}; j.dailyDay ??= ''; j.path ??= null; j.talent ??= null; j.trial ??= null; j.trialsDone ??= 0; j.abilities ??= {}; j.books ??= {}; j.cells ??= 0; j.crystals ??= 0; j.shadowPts ??= 0; j.shadow ??= {}; j.family ??= null; j.knightOf ??= null; j.form ??= null; j.soulbound ??= null;
  ensureConstitution(j);
  regenEnergy(j); // 1/2min, remainder kept, cap scales with realm/body
  return j;
}
export const qiNeed = j => Math.round(100 * Math.pow(2.2, j.realm) * Math.pow(1.35, j.stage - 1));
// ── Progression law (owner redesign) ─────────────────────────────────────
// The BODY levels, not the equipment. Qi/XP earned at a bottleneck is never
// lost and never auto-promotes: overflow banks quietly, and banked overflow
// tempers the body (partial strength, diminishing, cap +35%) so a hero stuck
// at Lv10 awaiting the promotion quest still grows and can fight above level.
// Promotion quest (.trial) gates ONLY major crossings: Stage 9 -> next
// named realm (and system Lv9->10,19->20...). Minor stages: no quest.
// Bought/dropped gear adds combat power only; it never moves breakthrough
// chance. Exceptions: celestial-grade crafting and soulbound/evolution gear
// that grows with the body.
export function tempering(j) {
  const ratio = (j.bankedQi || 0) / qiNeed(j) + 0.5 * (j.bankedSysXp || 0) / (j.sysLevel * 100);
  return 0.35 * (1 - Math.exp(-ratio));
}
export function gainQi(u, amount) {
  const j = ensureJ(u); if (!(amount > 0)) return 0;
  const room = Math.max(0, qiNeed(j) - j.qi);
  const fill = Math.min(room, amount);
  j.qi += fill;
  const overflow = amount - fill;
  j.bankedQi = (j.bankedQi || 0) + overflow;
  return overflow; // banked quietly; callers may note it, never spam it
}
export function bodyPower(u) {
  const j = ensureJ(u);
  let p = 20 + j.realm * 120 + j.stage * 15;
  for (const [id, lv] of Object.entries(j.skills)) if (SKILLS[id]) p += SKILLS[id].power * lv;
  p += j.aura * 12;
  p += (j.stats.str + j.stats.agi) * 2 + j.sysLevel * 6 + j.evolution * 80 + j.cells * 3
    + Object.values(j.abilities).reduce((a,x)=>a+x.level*20+x.sub*3,0)
    + Object.values(j.shadow).reduce((a,x)=>a+x*15,0);
  const c = ensureCultivation(j); if (c.cultType === 'body' || c.cultType === 'dual') p += c.bodyRealm * 100 + c.bodyStage * 14;
  return Math.round(p * (1 + tempering(j)));
}
// Canonical power parts (audit): jianghu owns the Galaxy tables, so
// it registers its exact dimensions into worldcontract's one vector
// instead of every surface inventing power arithmetic. No jianghu
// record = no Galaxy dimensions (never creates one on a read);
// a present record heals through ensureJ exactly as jPower did.
registerPowerParts(u => {
  if (!_plain(u?.jianghu)) return {};
  const j = ensureJ(u);
  const modifiers = [];
  if (liveUntil(j.transformUntil))
    modifiers.push({ name: 'transform', mult: 1.5 });
  const sect = SECTS[j.sect];
  if (sect && (sect.stat === 'atk' || sect.stat === 'def'))
    modifiers.push({ name: `sect:${j.sect}`, mult: sect.mult });
  return {
    galaxy: bodyPower(u),
    // Pet rides retinue, regalia rides equipment — the same
    // dimensions tournament/standing already weight (audit).
    retinue: j.servants.reduce((sum, x) => sum + x.power, 0) + petPowerOf(j),
    gear: (j.weapon?.power || 0) + (j.armor?.power || 0) * 0.6 +
      (j.soulbound?.power || 0) + regaliaPowerOf(j.novel),
    modifiers,
  };
});
export function jPower(u) { // combat power: the galaxy scalar of the
  // one vector, situational modifiers named and applied once.
  // Numbers identical to the old hand sum (seed-pinned).
  ensureJ(u);
  const base = scalarPower(powerVector(u), 'galaxy');
  const mult = powerModifiers(u).reduce((a, m) => a * m.mult, 1);
  return Math.round(base * mult);
}
// Stat caps by evolution (novel law): the vessel limits the stat, not points.
// Each evolution widens the vessel; realm adds a little. Gear never raises it.
export const statCapFor = j => [25, 50, 80, 120][Math.min(3, j.evolution || 0)] + (j.realm || 0) * 5;
// Weak opponents give no EXP after breakthrough: prey two+ realms below you
// teaches the body nothing (loot/cash still drop — only EXP/qi dries up).
export function expYield(j, foeTier, base) {
  if ((j.realm || 0) >= 1 && foeTier <= j.realm - 2) return 0;
  return base;
}
export function breakthroughChance(u, major) {
  const j = ensureJ(u);
  // Body only: will/vitality/luck, dao-heart skill, pill, talent, tempering.
  // Ordinary equipment contributes exactly zero.
  let chance = (major ? 0.55 : 0.8) + (j.skills.ironheart ? 0.08 : 0)
    + Math.min(0.08, (j.stats.wil - 5) * 0.004) + Math.min(0.05, (j.stats.vit - 5) * 0.003)
    + Math.min(0.04, (j.stats.luck - 5) * 0.002)
    + ((j.talent?.mult || 1) - 1) * 0.1 + tempering(j) * 0.15 - j.realm * 0.02;
  if (j.pills > 0) chance += 0.15;
  chance += Math.min(0.25, j.novel?.pillBonus || 0); // graded pill (tier×purity, .pillforge use)
  chance -= Math.min(0.15, (j.novel?.impurity || 0) / 1000); // pill impurity/poison clouds the meridians (.pillpoison detox)
  // Soulbound celestial / evolution gear is part of the body, capped small.
  if (j.soulbound && (j.soulbound.grade === 'celestial' || j.evolution > 0)) chance += 0.05;
  return Math.max(0.05, Math.min(0.92, chance));
}
const realmName = j => `${REALMS[j.realm]} · Stage ${j.stage}`;
function spendEnergy(j, n) { if (j.energy < n) return false; j.energy -= n; return true; }
function quest(u, key, n = 1) { const j = ensureJ(u); j.quests[key] = (Number.isFinite(j.quests[key]) ? j.quests[key] : 0) + n; j.passXp = (Number.isFinite(j.passXp) ? j.passXp : 0) + n * 10; }
const ACH = [ ['first_blood','Win a duel/contract', j => j.duels >= 1], ['foundation','Reach Foundation Establishment', j => j.realm >= 2],
  ['golden','Forge a Golden Core', j => j.realm >= 3], ['rich','Hold 500 spirit stones', j => j.stones >= 500],
  ['sect_elder','Earn 1000 sect contribution', j => j.contribution >= 1000], ['heir','Finish Season 1 story', j => !!j.flags.heir || !!j.flags.free] ];

const C = [];
// Deed-receipt narration: sect/path/profession/region lists, info
// and choose receipts narrate, but core jianghu deed receipts
// (cultivate, explore, sect errand, rest, forge/alchemy/profession
// work…) were bare — no 🎙️ line, no 🎨 art door. Composed once in
// the cmd wrapper: explicit deed commands narrate on success,
// read-only hubs/subs and refusals/usage/help stay clean.
// Zero-token, bounded, art rides the inspected .imagine door.
const J_DEED = new Set(['cultivate', 'breakthrough', 'sect', 'skills',
  'story', 'explore', 'mercenary', 'forge', 'alchemy', 'profession',
  'duel', 'pass', 'mines', 'wheel', 'blackjack', 'hit', 'stand',
  'vrmmo', 'auction', 'cores', 'cook', 'aura', 'servant', 'refine',
  'hiddenquest', 'system', 'transform', 'evolve', 'systemshop',
  'awaken', 'trial', 'ability', 'cells', 'crystalshop', 'shadow',
  'family', 'form', 'soulforge', 'quest', 'shift', 'scene',
  'worktable', 'decision', 'consolidate', 'rest', 'bodytrain',
  'bodybreakthrough', 'blessing', 'favor']);
const J_BARE_DEED = new Set(['cultivate', 'explore', 'breakthrough',
  'rest', 'awaken', 'transform', 'evolve', 'hit', 'stand',
  'consolidate', 'bodytrain', 'bodybreakthrough', 'blessing']);
const J_READ_SUBS = new Set(['list', 'rules', 'ledger', 'library',
  'rank', 'report', 'panel', 'status', 'view', 'show', 'check',
  'help', 'board', 'top', 'info', 'mine', 'owned']);
const jDeedOk = (name, sub, text) => {
  if (!J_DEED.has(name)) return false;
  if (!sub && !J_BARE_DEED.has(name)) return false;
  if (sub && J_READ_SUBS.has(sub)) return false;
  const t = String(text || '');
  if (t.startsWith('┌─') || t.includes('🎙️')) return false;
  if (/nothing done|nothing changed|Unknown “|Extra “|Usage:|⚠️/.test(t)) return false;
  const head = t.replace(/^[^A-Za-z₦]+/, '').slice(0, 140);
  if (/^(Need|No |Not |Already|Choose|Pick|Cannot|Can't|Refused|Invalid|Missing|Join|Out of|Mahayana|Promotion quest|Enlightenment gate|First\b)/.test(head))
    return false;
  if (/\balready\b[^.\n]{0,60}(\.|$)/i.test(head)) return false;
  if (/\b(costs?|needs?|requires?)\b[^.\n]{0,80}\((have|you) /i.test(head)) return false;
  if (/\bfirst[:.]/i.test(head)) return false;
  return true;
};
const jReceiptLore = (name, desc, sub, u = null, delta = null) => {
  // Audit: narration from the committed state, not a command hash.
  // Realm/stage/sect/stones/energy in the line are the player's real
  // post-action state; the deed word only names what they did.
  const deed = String(sub || name).replace(/[^a-z0-9-]/gi, '').slice(0, 30) || name;
  const topic = String(desc || name).split(':')[0].toLowerCase().slice(0, 60);
  const j = u?.jianghu || {};
  const where = j.sect ? `the ${String(j.sect).slice(0, 24)} halls` : 'the Galaxy roads';
  const standing = `realm ${j.realm || 0} stage ${j.stage || 1}, ${j.stones || 0} stones, energy ${j.energy ?? '—'}`;
  const deltaLine = delta && (delta.wallet || delta.stones)
    ? ` (${delta.wallet ? `${delta.wallet > 0 ? '+' : ''}₦${delta.wallet.toLocaleString()} wallet` : ''}${delta.wallet && delta.stones ? ', ' : ''}${delta.stones ? `${delta.stones > 0 ? '+' : ''}${delta.stones} stones` : ''})` : '';
  const tales = [
    `At ${where} the clerks enter this ${deed} beside your name${deltaLine} — ${standing}.`,
    `Word of the ${deed} travels from ${where}; your standing now: ${standing}.`,
    `The ${topic} ledger closes on this ${deed} — ${standing}, and the road remembers.`,
    `Lanterns sway over ${where}: ${deed} done, ${standing}.`];
  let h = 0; for (const c of name + deed + standing) h = (h * 31 + c.codePointAt(0)) >>> 0;
  return { story: tales[h % tales.length].slice(0, 200),
    art: `.imagine photorealistic wuxia cultivator, ${deed} scene, ${topic}, misty jianghu mountains, cinematic light`.slice(0, 200) };
};
const cmd = (name, category, desc, run, aliases = [], opts = {}) =>
  C.push({ name, category, desc, usage: `.${name}`, aliases, ownerOnly:!!opts.ownerOnly, groupOnly:!!opts.groupOnly, adminOnly:!!opts.adminOnly,
    run: ctx => {
      // Ledger choke point (audit): every Galaxy wallet/stone
      // mutation gets a double-entry ledger line + committed
      // event, measured as the handler's actual delta — handlers
      // cannot forget, and no balance changes unrecorded here.
      const before = { wallet: ctx.u?.wallet || 0,
        stones: ctx.u?.jianghu?.stones || 0 };
      const settle = out => {
        try {
          const dw = Math.round((ctx.u?.wallet || 0) - before.wallet);
          const ds = Math.round((ctx.u?.jianghu?.stones || 0) - before.stones);
          if (dw && ctx.peace?.db) {
            recordLedger(ctx.peace.db, { kind: dw > 0 ? 'galaxy-earn' : 'galaxy-spend',
              from: dw > 0 ? 'treasury:galaxy' : ctx.from,
              to: dw > 0 ? ctx.from : 'treasury:galaxy',
              amount: Math.abs(dw), detail: `.${name}`,
              legs: [{ account: 'treasury:galaxy', delta: -dw },
                     { account: ctx.from, delta: dw }] });
            recordEvent(ctx.peace.db, { type: `galaxy.${name}`,
              from: ctx.from, amount: dw, detail: name,
              costs: dw < 0 ? [`wallet ${dw}`] : [],
              effects: dw > 0 ? [`wallet +${dw}`] : [] });
          }
          if (out && typeof out === 'object')
            out._delta = { wallet: dw, stones: ds };
        } catch {}
        return out;
      };
      const raw = run(ctx);
      const out = raw && typeof raw.then === 'function'
        ? raw.then(settle) : settle(raw);
      if (out && typeof out.then === 'function') return out;
      const sub = ((ctx.args || [])[0] || '').toLowerCase();
      if (out && typeof out.text === 'string' && !out.media && !out.list
        && !out.nativeCard && jDeedOk(name, sub, out.text)) {
        const lore = jReceiptLore(name, desc, sub, ctx.u, out._delta);
        const buttons = Array.isArray(out.buttons) ? [...out.buttons] : [];
        if (!buttons.some(b => b && typeof b === 'object'
          && b.label === '🎨 Photoreal art'))
          buttons.splice(Math.min(2, buttons.length), 0,
            { label: '🎨 Photoreal art', id: lore.art });
        // Own runtime-composed deed card, same pipeline; 🎨 kept.
        const deed = String(sub || name).replace(/[^a-z0-9-]/gi, '')
          .slice(0, 30) || name;
        const carded = attachComposed(
          { ...out, text: out.text + `\n🎙️ ${lore.story}`, buttons },
          `jianghu|${name}|${deed}`, `✨ ${deed}`,
          String(desc || name).split(':')[0].slice(0, 60));
        if (!out.exactButtons) delete carded.exactButtons;
        return carded;
      }
      return out;
    } });

// ── Hub / character ──────────────────────────────────────────────────────
cmd('galaxy', 'jianghu', 'Galaxy hub: story, sects, contracts, forge', ctx => {
  const j = ensureJ(ctx.u);
  // Scene-delta-door: the hub opens on where you stand and what
  // pushes back — bounty, bottleneck, empty energy, or the road
  // itself — then gate distance, negatives as invitation, and a
  // committing door that follows state. Directory stays below.
  const need = qiNeed(j), full = j.qi >= need, major = j.stage >= 9;
  const region = REGIONS[j.region] || REGIONS.qinghe;
  const sect = j.sect && SECTS[j.sect] ? SECTS[j.sect] : null;
  const lowEnergy = j.energy < 10;
  const scene = j.bounty > 0
    ? `⚠️ *Wanted.* A price of ${fmt(j.bounty)} sits on your head, and bounty hunters read the board too — every road out of ${region.name} (danger ${'💀'.repeat(region.danger)}) is watched. Safer ground or richer work: choose before they do.`
    : full
      ? (major
        ? `⚡ *Bottleneck full and waiting.* Your qi has nowhere left to go in ${region.name} — the next named realm is one promotion quest away.`
        : `⚡ *Bottleneck full and ready.* In ${region.name} the gate stands open; nothing between you and Stage ${j.stage + 1} but the crossing.`)
      : lowEnergy
        ? `🪫 *Running on fumes in ${region.name}.* ⚡ ${j.energy} energy — ${10 - j.energy} more energy before you can cultivate (regen 1/2min). The world does not pause, but story and contracts still answer.`
        : `🌌 *${region.name}.* ${region.desc} Danger ${'💀'.repeat(region.danger)} · loot ${region.loot} — the road is open, and it is watching what you become.`;
  const gate = full
    ? (major
      ? `Qi ${j.qi}/${need} full — .trial start, claim it, then .breakthrough. Overflow keeps banking meanwhile.`
      : `Qi ${j.qi}/${need} full — .breakthrough crosses now, no quest stands here.`)
    : `🌊 Qi ${j.qi}/${need} — ${need - j.qi} qi to the ${major ? 'major realm gate (promotion quest at full qi)' : `Stage ${j.stage + 1} gate`}.`;
  const sectLine = sect
    ? `${sect.icon} ${sect.name} (contribution ${j.contribution}) — your banner, your backing: ${sect.bonus}.`
    : `🍃 No sect — a lone wanderer, owing nobody and backed by nobody. A sect brings bonuses and brothers; .sect shows who is recruiting.`;
  const gearLine = j.weapon
    ? `Weapon ${j.weapon.name} (+${j.weapon.power}) in hand.`
    : `Bare hands — empty hands in a duel are a vulnerability; .forge can fix that.`;
  const door = j.bounty > 0 && j.region !== 'qinghe' ? '.travel qinghe'
    : full ? (major ? '.trial start' : '.breakthrough')
    : lowEnergy ? '.story' : '.cultivate';
  const second = !sect ? '.sect' : !j.weapon ? '.forge' : '.contracts';
  const third = door === '.story' ? '.contracts' : '.story';
  const rows = [...new Map([
    [door, { id: door, title: door === '.breakthrough' ? '⚡ Breakthrough'
      : door === '.trial start' ? '⚖️ Promotion quest'
      : door === '.travel qinghe' ? '🐎 Safer ground'
      : door === '.story' ? '📖 Story' : '🧘 Cultivate',
      description: full ? 'Cross the gate your qi has earned'
        : j.bounty > 0 ? 'Leave watched roads behind'
        : lowEnergy ? 'Chapters while energy returns'
        : `${need - j.qi} qi to the gate` }],
    ['.story', { id: '.story', title: '📖 Story', description: 'Chapters, choices, legend' }],
    ['.contracts', { id: '.contracts', title: '📋 Contracts', description: 'Paid work, named danger' }],
    ['.sect', { id: '.sect', title: '🏯 Sects',
      description: sect ? 'Your sect and its errands' : 'Join a banner — bonuses and backing' }],
    ['.forge', { id: '.forge', title: '⚒️ Forge',
      description: j.weapon ? 'Improve your weapon' : 'Bare hands need a blade' }],
    ['.explore', { id: '.explore', title: '🗺️ Explore', description: `Roam ${region.name} (12 energy)` }],
    ['.cultivator', { id: '.cultivator', title: '🧘 Cultivator', description: 'Your full profile and gate' }],
  ]).values()];
  return R(`🌌 *GALAXY — the living world*\n${scene}\n` +
    `${ctx.u.name} · ${realmName(j)} · Power ${jPower(ctx.u)}\n${gate}` +
    `${j.bankedQi ? ` · 🏦 banked ${j.bankedQi} (tempering +${Math.round(tempering(j)*100)}%)` : ''}\n` +
    `${sectLine}\n${gearLine}\n` +
    `🪨 ${j.stones} spirit stones · ⚡ ${j.energy} energy · Reputation ${j.rep} · Chaos ${j.chaos}\n\n` +
    `📖 .story — Season 1 chapters & choices\n🧘 .cultivate · .breakthrough · .sect · .skills\n` +
    `🗺️ .travel <region> · .explore · .contracts · .mercenary\n⚒️ .forge · .alchemy · .profession · .duel @user\n` +
    `🏯 .sectexam · .missionhall · .enlighten · .meritvault · .soulhunt · .hunger/.moon · .ladders\n⚒️ .crafts — jobs/workplaces/mastery/orders · 🎟️ .pass — free season rewards (VIP dormant) · 🎰 .arcade · 🌍 .worldmode · 🧬 .awaken · ⚖️ .trial · ☯️ .decision · 🫀 .constitution`,
    [door, second, third],
    { list: { title: '🌌 Galaxy doors', sections: [
      { title: 'Select — applied at once', rows } ] } });
}, ['jianghu', 'wuxia']);
cmd('cultivator', 'jianghu', 'Your cultivation profile', ctx => {
  const j = ensureJ(ctx.u); const sync = dualSync(j);
  const ach = ACH.filter(([, , f]) => f(j)).map(([, d]) => d);
  // Scene-delta-door: the hub is a moment in a journey, not a field
  // dump — gate distance first, negatives as invitation/vulnerability,
  // and the committing door follows state (breakthrough at full qi).
  const need = qiNeed(j), full = j.qi >= need, major = j.stage >= 9;
  const gate = full
    ? (major
      ? `⚡ *Bottleneck full and waiting.* Qi ${j.qi}/${need} — the next named realm is one promotion quest away: .trial start, claim it, then .breakthrough. Overflow keeps banking meanwhile.`
      : `⚡ *Bottleneck full and ready.* Qi ${j.qi}/${need} — no quest stands here; .breakthrough crosses to Stage ${j.stage + 1} now.`)
    : `🌊 Qi ${j.qi}/${need} — ${need - j.qi} qi to the ${major ? 'major realm gate (promotion quest at full qi)' : `Stage ${j.stage + 1} gate`}. Cultivate, explore, or take a contract to close it.`;
  const sectLine = j.sect
    ? `Sect ${SECTS[j.sect].name} (contribution ${j.contribution}) — your banner, your backing.`
    : `🍃 No sect — a lone wanderer, owing nobody and backed by nobody. A sect brings bonuses and brothers; .sect shows who is recruiting.`;
  const gearLine = `Weapon ${j.weapon ? `${j.weapon.name} (+${j.weapon.power})` : 'bare hands — empty hands in a duel are a vulnerability, .forge can fix that'} · Armour ${j.armor ? `${j.armor.name} (+${j.armor.power})` : 'cloth — one good hit lands unsoftened'}`;
  const door = full ? (major ? '.trial start' : '.breakthrough') : '.cultivate';
  const second = !j.sect ? '.sect' : !j.weapon ? '.forge' : '.skills';
  return R(`🧘 *${ctx.u.name}* — ${realmName(j)}\n${gate}\nPower ${jPower(ctx.u)} · Stones ${j.stones}${sync?'\n'+sync:''}\n${trackLines(j,qiNeed,realmName)}\n` +
    `${sectLine}\n${gearLine}\n` +
    `Skills ${Object.entries(j.skills).map(([id, lv]) => `${SKILLS[id]?.name} Lv${lv}`).join(', ')}\n` +
    `Profession ${j.profession || 'none — .profession to take a trade'} · Rep ${j.rep} · Chaos ${j.chaos}\n🏆 ${ach.join(' · ') || 'No achievements yet — .story begins the legend'}`,
    [door, second, '.story'],
    { list: { title: '🧘 Cultivator doors', sections: [
      { title: 'Select — applied at once', rows: [
        { id: door, title: full ? (major ? '⚖️ Promotion quest' : '⚡ Breakthrough') : '🧘 Cultivate',
          description: full ? 'Cross the gate your qi has earned' : `${need - j.qi} qi to the gate` },
        { id: '.sect', title: '🏯 Sects',
          description: j.sect ? 'Your sect and its errands' : 'Join a banner — bonuses and backing' },
        { id: '.forge', title: '⚒️ Forge',
          description: j.weapon ? 'Improve your weapon' : 'Bare hands need a blade' },
        { id: '.skills', title: '📜 Skills', description: 'Train what makes you dangerous' },
        { id: '.story', title: '📖 Story', description: 'Chapters, choices, legend' },
        { id: '.galaxy', title: '🌌 Galaxy hub', description: 'The whole living world' } ] } ] } });
}, ['dao']);

// ── Cultivation ──────────────────────────────────────────────────────────
cmd('cultivate', 'jianghu', 'Meditate for qi (10 energy)', ctx => {
  const j = ensureJ(ctx.u);
  if (!spendEnergy(j, 10)) return energyGate(ctx.u, j, 10, 'Cultivate');
  const sectBonus = (j.sect === 'lotus' ? 1.1 : 1) * (j.talent?.mult || 1);
  const qiMod = worldMods(ensureWorld(ctx.peace)).qi;
  const mode = groupMode(ctx.peace, ctx.chat);
  const coeff = coefficientFor(mode, 'cultivation');
  const gain = applyCoefficient(Math.round((18 + j.realm * 14 + (j.skills.breath || 0) * 4) * sectBonus * qiMod * (0.8 + ctx.peace.rng() * 0.7)), mode, 'cultivation');
  const c = ensureCultivation(j); let bodyShare = 0, qiGain = gain;
  if (c.cultType === 'dual') { const sp = dualSplit(gain);
    qiGain = sp.primary; bodyShare = sp.secondary; c.bodyExp += bodyShare; }
  const banked = gainQi(ctx.u, qiGain); quest(ctx.u, 'cultivate'); temper(j,{strain:-2,daoHeart:1}); const echo = tickConsequences(j, ctx.u);
  const sync = dualSync(j);
  const ready = j.qi >= qiNeed(j); const major = j.stage >= 9;
  return R(`🧘 Qi circulates through your meridians.${qiMod > 1 ? ` (season qi +${Math.round((qiMod-1)*100)}%)` : ''}${coeff < 1 ? ` (Blend ×${coeff} — both roads, one character)` : ''} +${qiGain} qi (${j.qi}/${qiNeed(j)})${banked ? ` · ${banked} banked (body tempering +${Math.round(tempering(j)*100)}%)` : ''}${bodyShare ? `\n☯️ Dual: +${bodyShare} body exp too (${c.bodyExp}) — one budget split, neither track is carried.` : ''}${sync?'\n'+sync:''}${ready ? (major ? '\n⚡ *Major bottleneck!* Crossing to the next named realm needs the promotion quest: .trial start, claim, then .breakthrough. Overflow keeps banking.' : '\n⚡ *Bottleneck reached!* Minor stage — NO quest needed. Just .breakthrough.') : `\nNext: ${major?'major realm (quest at Stage 9)':`Stage ${j.stage+1}, minor, no quest`} · ${Math.max(0,qiNeed(j)-j.qi)} qi to go.`}${echo.length ? '\n' + echo.join('\n') : ''}`,
    ready ? (major?['.trial start','.breakthrough']:['.breakthrough']) : ['.cultivate', '.explore', '.contracts']);
}, ['meditate', 'qi']);
cmd('breakthrough', 'jianghu', 'Face the bottleneck (quest only at major realm, Stage 9)', ctx => {
  const j = ensureJ(ctx.u);
  if (j.qi < qiNeed(j)) {
    const need = qiNeed(j), missing = need - j.qi, doors = [];
    const target = j.stage >= 9 ? `${REALMS[j.realm + 1] || 'next realm'} · Stage 1` : `${REALMS[j.realm]} · Stage ${j.stage + 1}`;
    if (j.cores > 0) doors.push({ label: `🔮 Absorb ${j.cores} cores (+${j.cores * 15} qi)`, id: '.cores absorb',
      why: j.cores * 15 >= missing ? `closes the ${missing} qi gap · +${j.cores * 8} system XP too`
        : `lands qi ${j.qi + j.cores * 15}/${need} · ${missing - j.cores * 15} qi still owed` });
    if (j.energy >= 10) doors.push({ label: '🧘 Cultivate (10 energy)', id: '.cultivate',
      why: `${missing} qi to the gate · overflow banks, never lost` });
    if (j.energy >= 12) doors.push({ label: '⚔️ Explore for qi + cores', id: '.explore',
      why: '12 energy · victory pays qi and monster cores' });
    if (!doors.length) doors.push({ label: '🛌 Rest & recover energy', id: '.rest',
      why: `energy ${Math.floor(j.energy)} — cultivate wants 10` });
    if (doors.length < 3 && (j.mats?.herbs || 0) >= 2) doors.push({ label: '🍲 Cook stew (+20 qi)', id: '.cook',
      why: `2 herbs held · lands qi ${Math.min(need, j.qi + 20)}/${need}` });
    return doorReply(
      `⚡ *Bottleneck not full* — qi ${j.qi}/${need}, ${missing} more qi to face ` +
      `${target}${j.bankedQi ? ` · banked ${j.bankedQi} qi tempers meanwhile` : ''}. ` +
      `${j.stage >= 9 ? 'Major crossing: promotion quest gates it once full.' : 'Minor stage: no quest, fill and cross.'} ` +
      `Chance when full rides body, pill and tempering — gear adds nothing. Fill now:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
      `\nThen .breakthrough.`, doors, 'Fill qi — applied at once');
  }
  if (j.realm >= REALMS.length - 1 && j.stage >= 9) return doorReply(
    `👑 *${REALMS[j.realm]} · Stage 9 — the named road ends here.* No higher realm ` +
    `stands in the ledger; banked qi ${j.bankedQi || 0} still tempers the body. ` +
    `Power now is for sect, story and the living world:\n` +
    `• Contracts — paid danger at your grade\n• Story — Season 1 chapters\n• Cultivator — your full card`,
    [{ label: '📋 Contracts', id: '.contracts', why: 'paid danger at your grade' },
     { label: '📖 Story', id: '.story', why: 'Season 1 chapters & choices' },
     { label: '🧘 Cultivator card', id: '.cultivator', why: 'realm, qi, power, doors' }],
    'Peak — applied at once');
  const major = j.stage >= 9;
  const promo = j.promotion?.gate === 'realm' && j.promotion.realm === j.realm && j.promotion.stage === j.stage;
  const trialReady = j.trial && (!j.trial.gate || j.trial.gate === 'realm') && j.trial.forRealm === j.realm
    && (j.trial.forStage === undefined || j.trial.forStage === j.stage) && trialDone(j);
  if (major && !promo && !trialReady)
    return doorReply(
      `⚖️ *Major realm — promotion quest first.* Qi ${j.qi}/${qiNeed(j)} full, ` +
      `Stage 9 → ${REALMS[j.realm + 1] || 'next realm'} is a named-realm crossing, ` +
      `the only kind a quest gates. Minor stages never need one. Difficulty scales ` +
      `with your level; overflow qi banks and tempers your body ` +
      `(+${Math.round(tempering(j) * 100)}% body power) meanwhile:\n` +
      `• Trial start — earn the promotion, then breakthrough\n` +
      `• Cultivate — overflow banks as tempering\n• Contracts — paid danger meanwhile`,
      [{ label: '⚖️ Trial start', id: '.trial start', why: 'earn the promotion, then .breakthrough' },
       { label: '🧘 Cultivate (bank overflow)', id: '.cultivate', why: 'overflow tempers the body' },
       { label: '📋 Contracts', id: '.contracts', why: 'paid danger meanwhile' }],
      'Major gate — applied at once');
  if (major && j.realm >= 1 && (j.novel?.enlightenment || 0) < 40)
    return doorReply(
      `🪷 *Enlightenment gate.* Qi ${j.qi}/${qiNeed(j)} full, but comprehension is ` +
      `${(j.novel?.enlightenment || 0)}%/40% — ${40 - (j.novel?.enlightenment || 0)}% more ` +
      `before ${REALMS[j.realm + 1] || 'the next realm'} opens. The bar stays full; ` +
      `overflow banks meanwhile:\n• Enlighten — sit with the tablet\n` +
      `• Cultivate — overflow banks as tempering`,
      [{ label: '🪷 Enlighten', id: '.enlighten', why: `${40 - (j.novel?.enlightenment || 0)}% comprehension owed` },
       { label: '🧘 Cultivate (bank overflow)', id: '.cultivate', why: 'overflow tempers the body' }],
      'Enlightenment — applied at once');
  if (major && j.novel) j.novel.enlightenment = 0;
  j.promotion = null; if (trialReady) { j.trial = null; j.trialsDone++; }
  const pillUsed = j.pills > 0;
  const chance = Math.max(0.05, Math.min(0.95, breakthroughChance(ctx.u, major) + breakthroughBonus(j))); // body only; gear = 0; foundation/strain/demon count
  if (pillUsed) j.pills--;
  if (j.novel) j.novel.pillBonus = 0; // graded pill burns on the attempt, win or lose
  if (ctx.peace.rng() < chance) {
    const fromRealm = realmName(j);
    if (major) { j.realm++; j.stage = 1; j.shadowPts += 2; j.crystals += j.realm; } else j.stage++;
    j.qi = 0;
    const released = Math.min(j.bankedQi || 0, qiNeed(j));
    j.qi = released; j.bankedQi -= released;
    temper(j,{foundation:5,daoHeart:2,strain:-20}); ensureConstitution(j).heartDemon = Math.max(0, ensureConstitution(j).heartDemon - 5);
    const stones = 10 + j.realm * 15; j.stones += stones; const sync = dualSync(j);
    ctx.peace.gain(ctx.u, 200 + j.realm * 100); quest(ctx.u, 'breakthrough', 3);
    recordEvent(ctx.peace.db, { type: 'cultivation.breakthrough', from: ctx.from, detail: `${fromRealm} -> ${realmName(j)}` });
    return breakthroughReply({ name: ctx.u.name, sect: j.sect, from: fromRealm, to: realmName(j),
      qi: j.qi, stones, level: ctx.u.level, major,
      caption: `⚡🌩️ *BREAKTHROUGH!* ${major ? 'Tribulation lightning splits the sky — and you split it back.' : 'Meridians widen like rivers in spring.'}\n` +
        `${fromRealm} → *${realmName(j)}* · Body ${bodyPower(ctx.u)} · Combat ${jPower(ctx.u)} · +${stones} spirit stones${pillUsed ? ' (pill consumed)' : ''}` +
        `${released ? `\n🏦 Banked qi released: +${released} (${j.qi}/${qiNeed(j)})${j.bankedQi ? ` · ${j.bankedQi} still banked for the next gate` : ''}` : ''}${major?'':'\nMinor stage — no quest was needed.'}${sync?'\n'+sync:''}\n${trackLines(j,qiNeed,realmName)}`,
      buttons: ['.cultivate', '.story', '.contracts'] });
  }
  temper(j,{foundation:-3,daoHeart:-2}); stress(j, major?18:10, 'failed tribulation'); const stuckNow = maybeStick(j, ctx.peace.rng);
  const lost = Math.round(j.stones * 0.1); j.stones -= lost;
  j.qi = Math.floor(qiNeed(j) / 2); // scattered, not erased; banked tempering is body, it stays
  return R(`🌩️ Tribulation wins this round.${stuckNow ? ` 🧱 *STUCK BOTTLENECK* at this gate — earn insight (${ensureCultivation(j).insight}/${stuckNow.need}) via .decision/.consolidate, or receive favor.` : ''} Qi scattered to ${j.qi}/${qiNeed(j)}, -${lost} stones — but banked qi (${j.bankedQi}) and body tempering (+${Math.round(tempering(j)*100)}%) remain. ${major?'The major promotion quest must be earned again: .trial start.':'Minor stage: no quest to re-earn — refill qi and retry .breakthrough.'} Train the body (.skills/.sysstats), brew a pill (.alchemy). Gear will not carry you through this gate.`,
    ['.trial start', '.cultivate', '.alchemy']);
});

// ── Sects ────────────────────────────────────────────────────────────────
cmd('sect', 'jianghu', 'Sects: list / join / leave / errands', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  // Choose-door coherence: bogus subs fell through to the list
  // unnamed, bogus ids usage-refused unnamed, extra words were
  // ignored while joining/leaving, and inherited keys
  // (constructor/__proto__) passed SECTS[id] and joined an
  // undefined sect. Name the word, nothing done.
  if (sub && !['join', 'leave', 'errand'].includes(sub) && !Object.hasOwn(SECTS, sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .sect [join <id>|<id> info|leave|errand]`);
  if (Object.hasOwn(SECTS, sub)) {
    if ((ctx.args[1] || '').toLowerCase() !== 'info' || ctx.args.length > 2)
      return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40) || sub}” — nothing done. Usage: .sect ${sub} info · .sect join ${sub}`);
    const s = SECTS[sub], mine = j.sect === sub;
    const infoDoors = mine
      ? [{ label: '📜 Sect errand (+contribution)', id: '.sect errand', why: `15 energy · contribution ${j.contribution}` },
         { label: '🎨 Photoreal art', id: sectArtDoorOf(sub) },
         { label: '🏯 All sects', id: '.sect' }]
      : [{ label: `${s.icon} Join ${s.name}`, id: `.sect join ${sub}`, why: j.sect ? `leaves ${SECTS[j.sect].name}, contribution ${j.contribution} reset` : 'free · errands earn contribution' },
         { label: '🎨 Photoreal art', id: sectArtDoorOf(sub) },
         { label: '🏯 All sects', id: '.sect' }];
    const infoOut = doorReply(`${s.icon} *${s.name}*${mine ? ` · yours, contribution ${j.contribution}` : j.sect ? ` · yours is ${SECTS[j.sect].name} (contribution ${j.contribution}, reset if you switch)` : ' · no sect yet — joining is free'}\n🎙️ ${sectLoreOf(sub)[0]}\n${s.desc}\nBonus: ${s.bonus}. Errands (15 energy) pay 20–59 contribution, 5–19 stones, +15 qi; ranks at 150/500/1000 contribution:\n` +
      infoDoors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why || ''}`).join('\n'), infoDoors, 'Sect — applied at once');
    return attachLore(infoOut, 'sect', sub, `${s.icon} ${s.name}`);
  }
  if (sub && ctx.args.length > (sub === 'join' ? 2 : 1))
    return R(`⚠️ Extra “${ctx.args.slice(sub === 'join' ? 2 : 1).join(' ').slice(0, 40)}” — nothing done. Usage: .sect ${sub}${sub === 'join' ? ' <id>' : ''}`);
  if (sub === 'join') {
    const id = (ctx.args[1] || '').toLowerCase();
    if (id && !Object.hasOwn(SECTS, id))
      return R(`⚠️ Unknown “${String(ctx.args[1]).slice(0, 40)}” — nothing done. Usage: .sect join <${Object.keys(SECTS).join('|')}>`);
    if (!id) { const jd = Object.keys(SECTS).slice(0, 3).map(k =>
        ({ label: `${SECTS[k].icon} Join ${SECTS[k].name}`, id: `.sect join ${k}`, why: SECTS[k].bonus }));
      const jo = doorReply(`🏯 *Joining wants a banner* — joining is free, bonus applies at once, errands (15 energy) earn contribution toward ranks at 150/500/1000. Pick one (all eight on .sect):\n` +
        jd.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), jd, 'Join a sect — applied at once');
      jo.list.sections[0].rows = Object.entries(SECTS).filter(([k]) => k !== j.sect)
        .map(([k, v]) => ({ id: `.sect join ${k}`, title: `${v.icon} Join ${v.name}`, description: `Bonus: ${v.bonus}` }));
      return jo; }
    if (j.sect === id) { const ad = [
        { label: '📜 Sect errand (+contribution)', id: '.sect errand', why: `15 energy · contribution ${j.contribution}` },
        { label: '🏯 All sects', id: '.sect', why: 'switching resets contribution' }];
      return doorReply(`${SECTS[id].icon} *${SECTS[id].name}* is already yours — nothing changed, contribution ${j.contribution} kept. Bonus: ${SECTS[id].bonus}. Errands pay 20–59 contribution toward the next rank:\n` +
        ad.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), ad, 'Sect — applied at once'); }
    const prevSect = j.sect, prevContrib = j.contribution;
    j.sect = id; j.contribution = 0; quest(ctx.u, 'sect');
    const joinDoors = [
      { label: '📜 Sect errand (+contribution)', id: '.sect errand', why: '15 energy · 20–59 contribution' },
      { label: '⚔️ Skills', id: '.skills', why: 'grow under the banner' },
      { label: '🏯 All sects', id: '.sect', why: 'switching resets contribution' }];
    const joined = momentReply({ kicker: 'SECT JOINED', title: SECTS[id].name, name: ctx.u.name, sect: id,
      lines: [SECTS[id].bonus, SECTS[id].desc],
      caption: `${SECTS[id].icon} You kneel before the ${SECTS[id].name} banner${prevSect ? ` — left ${SECTS[prevSect].name} behind, its ${prevContrib} contribution reset to 0` : ''}. Bonus: ${SECTS[id].bonus}. Contribution 0, first rank at 150.\n🎙️ ${sectLoreOf(id)[0]}\nErrands earn contribution: .sect errand`,
      buttons: joinDoors });
    joined.list = { title: 'Sect — applied at once', sections: [{ title: 'Select — applied at once',
      rows: joinDoors.map(d => ({ id: d.id, title: d.label, description: d.why })) }] };
    joined.exactButtons = true;
    return joined;
  }
  if (sub === 'leave') { const old = j.sect, lostContrib = j.contribution;
    j.sect = null; j.contribution = 0;
    const ld = [{ label: '🏯 All sects — join free', id: '.sect', why: 'bonus applies at once' },
      { label: '🧭 Galaxy', id: '.galaxy', why: 'the lone road meanwhile' }];
    return doorReply(old
      ? `🍃 You leave ${SECTS[old].name}. The gate closes softly — ${lostContrib} contribution reset to 0, its bonus (${SECTS[old].bonus}) no longer yours. Joining another banner is free:\n` +
        ld.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n')
      : `🍃 *No sect to leave* — you belong to no sect, contribution 0, nothing reset. A banner is free and its bonus applies at once; errands earn contribution toward ranks at 150/500/1000:\n` +
        ld.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), ld, 'Sect — applied at once'); }
  if (sub === 'errand') {
    if (!j.sect) { const ed = Object.keys(SECTS).slice(0, 3).map(k =>
        ({ label: `${SECTS[k].icon} Join ${SECTS[k].name}`, id: `.sect join ${k}`, why: SECTS[k].bonus }));
      const eo = doorReply(`📜 *Errands want a banner* — you belong to no sect, so no errand was run and no energy spent. Joining is free; errands (15 energy) pay 20–59 contribution, 5–19 stones, +15 qi:\n` +
        ed.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), ed, 'Join a sect — applied at once');
      eo.list.sections[0].rows = Object.entries(SECTS)
        .map(([k, v]) => ({ id: `.sect join ${k}`, title: `${v.icon} Join ${v.name}`, description: `Bonus: ${v.bonus}` }));
      return eo; }
    if (!spendEnergy(j, 15)) return energyGate(ctx.u, j, 15, 'Sect errand');
    const jobs = ['Deliver sealed letters across rooftops','Guard the herb garden from spirit rabbits','Copy manuals until your wrist files a complaint','Escort a junior disciple who talks. Constantly.'];
    const job = jobs[Math.floor(ctx.peace.rng() * jobs.length)];
    const contrib = 20 + Math.floor(ctx.peace.rng() * 40), stones = 5 + Math.floor(ctx.peace.rng() * 15);
    j.contribution += contrib; j.stones += stones; gainQi(ctx.u, 15); quest(ctx.u, 'errand');
    const rank = j.contribution >= 1000 ? 'Elder' : j.contribution >= 500 ? 'Inner Disciple' : j.contribution >= 150 ? 'Outer Disciple' : 'Servant Disciple';
    const nextRank = j.contribution >= 1000 ? 'peak rank' : `${(j.contribution >= 500 ? 1000 : j.contribution >= 150 ? 500 : 150) - j.contribution} contribution to ${j.contribution >= 500 ? 'Elder' : j.contribution >= 150 ? 'Inner Disciple' : 'Outer Disciple'}`;
    const errDoors = [];
    if (j.energy >= 15) errDoors.push({ label: '📜 Another errand', id: '.sect errand', why: `15 energy · ${nextRank}` });
    if (j.energy >= 10) errDoors.push({ label: '🧘 Cultivate', id: '.cultivate', why: '10 energy · qi toward the gate' });
    errDoors.push({ label: '🎨 Photoreal art', id: `.imagine photorealistic wuxia cultivator, errand scene, sects, misty jianghu mountains, cinematic light`, why: SECTS[j.sect].name });
    return doorReply(`${SECTS[j.sect].icon} *Sect errand:* ${job}\n+${contrib} contribution (now ${j.contribution}, rank: ${rank} — ${nextRank}) · +${stones} stones (now ${j.stones}) · +15 qi (${j.qi}/${qiNeed(j)}) · energy ${Math.floor(j.energy)} left:\n` +
      errDoors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n') + `\n🎙️ ${sectLoreOf(j.sect)[0]}`, errDoors, 'Sect errand — applied at once');
  }
  const sectRank = !j.sect ? '' : j.contribution >= 1000 ? 'Elder' : j.contribution >= 500 ? 'Inner Disciple' : j.contribution >= 150 ? 'Outer Disciple' : 'Servant Disciple';
  const sectNext = !j.sect ? '' : j.contribution >= 1000 ? 'peak rank' : `${(j.contribution >= 500 ? 1000 : j.contribution >= 150 ? 500 : 150) - j.contribution} contribution to the next rank`;
  const listDoors = j.sect
    ? [{ label: '📜 Sect errand (+contribution)', id: '.sect errand', why: `15 energy · ${sectNext}` },
       { label: '🍃 Leave sect', id: '.sect leave', why: `${j.contribution} contribution reset` }]
    : [{ label: '🗡️ Join Azure Sword Sect', id: '.sect join azure', why: SECTS.azure.bonus },
       { label: '🌑 Join Shadow Veil Court', id: '.sect join shadow', why: SECTS.shadow.bonus }];
  const out = doorReply('🏯 *SECTS OF THE GALAXY* — joining is free, bonus applies at once; errands (15 energy) pay 20–59 contribution, 5–19 stones, +15 qi, ranks at 150/500/1000 contribution. ' +
    (j.sect ? `Yours: ${SECTS[j.sect].name} · contribution ${j.contribution} (${sectRank}, ${sectNext}); switching banners resets contribution to 0.` : 'Yours: none — a lone wanderer, no banner bonus, no errands until you join.') + '\n' +
    Object.entries(SECTS).map(([id, s]) =>
    `${s.icon} *${s.name}*${j.sect === id ? ' · yours' : ''} (.sect ${id} info · .sect join ${id})\n   🎙️ ${sectLoreOf(id)[0]}\n   ${s.desc} Bonus: ${s.bonus}`).join('\n') +
    '\n' + listDoors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'),
    listDoors, '🏯 Sects — join applied at once');
  out.list.sections[0].rows = Object.entries(SECTS).map(([id, s]) => j.sect === id
    ? { id: '.sect errand', title: `📜 Errand for ${s.name} · yours`, description: `15 energy · contribution ${j.contribution} · ${sectNext}` }
    : { id: `.sect join ${id}`, title: `${s.icon} Join ${s.name}`, description: `Bonus: ${s.bonus}${j.sect ? ` · switching resets ${j.contribution} contribution` : ''}` });
  return out;
}, ['sects']);

// ── Skills ───────────────────────────────────────────────────────────────
cmd('skills', 'jianghu', 'Martial arts, inner ways, mystic skills', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase(), id = (ctx.args[1] || '').toLowerCase();
  // Choose-door coherence: bogus subs fell through to the library
  // unnamed, bogus ids usage-refused unnamed, extra words were
  // ignored while wallet spent, and inherited keys (constructor)
  // passed SKILLS[id] and burned the wallet into NaN.
  if (sub && !['learn', 'train'].includes(sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .skills [learn|train <id>]`);
  if (sub && ctx.args.length > 2)
    return R(`⚠️ Extra “${ctx.args.slice(2).join(' ').slice(0, 40)}” — nothing done. Usage: .skills ${sub} <id>`);
  if (sub === 'learn' || sub === 'train') {
    if (id && !Object.hasOwn(SKILLS, id))
      return R(`⚠️ Unknown “${String(ctx.args[1]).slice(0, 40)}” — nothing done. Usage: .skills learn <${Object.keys(SKILLS).join('|')}>`);
    const s = SKILLS[id]; if (!s) return R('Usage: .skills learn <' + Object.keys(SKILLS).join('|') + '>');
    const lv = j.skills[id] || 0;
    const cost = lv === 0 ? s.cost : Math.round(s.cost * 0.6 * lv) + 20000;
    if (ctx.u.wallet < cost) return cashGate(ctx.u, j, cost,
      `${s.name}${lv ? ' Lv' + (lv + 1) : ''}`, `.skills ${sub} ${id}`,
      `${s.desc} Power +${s.power} rides every duel.`);
    ctx.u.wallet -= cost; j.skills[id] = lv + 1; quest(ctx.u, 'skill');
    return R(`⚔️ *${s.name}* ${lv ? '→ Lv' + (lv + 1) : 'learned'} (${s.kind}). Power now ${jPower(ctx.u)}.`, ['.skills', '.duel', '.contracts']);
  }
  const rows = Object.entries(SKILLS).map(([sid, s]) =>
    `${j.skills[sid] ? '✅' : '▫️'} ${sid} — ${s.name} [${s.kind}${s.weapon ? '/' + s.weapon : ''}] pow ${s.power}${j.skills[sid] ? ' Lv' + j.skills[sid] : ''} · ${s.cost ? fmt(s.cost) : 'free'}\n   ${s.desc}`);
  const open = Object.entries(SKILLS).filter(([sid, sk]) => !j.skills[sid] && sk.cost <= ctx.u.wallet)
    .sort((a, b) => a[1].cost - b[1].cost)[0];
  const doors = open ? [{ label: `📜 Learn ${open[1].name}${open[1].cost ? ' (' + fmt(open[1].cost) + ')' : ' (free)'}`,
      id: `.skills learn ${open[0]}`, why: `power +${open[1].power} · ${open[1].desc}` }]
    : [{ label: '📋 Contract board (earn the fee)', id: '.contracts',
      why: 'contracts pay ₦120,000–₦1,200,000' }];
  doors.push({ label: '🌌 Galaxy', id: '.galaxy', why: 'cultivator, sect, roads' });
  return doorReply(`📜 *MARTIAL LIBRARY* — learn/train: .skills learn <id>\n${rows.join('\n')}` +
    (open ? '' : `\nWallet ${fmt(ctx.u.wallet)} — no unlearned form is affordable yet; earn first, no dead learn door.`),
    doors, 'Martial library — applied at once');
}, ['skill', 'martial']);

// ── Story game ───────────────────────────────────────────────────────────
// Scene-delta37: story/duel/pass walls exact — choice
// consequences previewed, landing totals named, finale farm
// closed, duel roll/stake math, pass xp distance/reward.
// Zero-token, no reference wording.
const fxWhy = (j, fx = {}) => {
  const bits = [];
  if (fx.qi) bits.push(`+${fx.qi} qi`);
  if (fx.stones) bits.push(fx.stones > 0 ? `+${fx.stones} stones`
    : `pays ${Math.min(j.stones, -fx.stones)} of ${-fx.stones} stones (you hold ${j.stones})`);
  if (fx.rep) bits.push(`rep ${fx.rep > 0 ? '+' : ''}${fx.rep}`);
  if (fx.chaos) bits.push(`chaos +${fx.chaos} · bounty on you +${fmt(fx.chaos * 50000)}`);
  if (fx.loot) bits.push(`+${fmt(fx.loot)} loot`);
  if (fx.heat) bits.push(`heat +${fx.heat}`);
  if (fx.gangRep) bits.push(`gang rep +${fx.gangRep} if you ride with a gang`);
  if (fx.injury) bits.push(`injury +${fx.injury} · energy -${fx.injury * 10}`);
  if (fx.item) bits.push(`item: ${fx.item}`);
  if (fx.flag) bits.push('a lasting mark on your road');
  return bits.join(' · ') || 'the road itself';
};
const chapterReply = (ctx, j, headline = '') => {
  const node = storyNode(j.story);
  const idx = STORY.indexOf(node) + 1;
  const out = R(`${headline}📖 *${node.title}* (chapter ${idx}/${STORY.length})\n${node.text}\n\n` +
    node.choices.map((c, i) => `${i + 1}. ${c.label} — ${fxWhy(j, c.fx)}`).join('\n') +
    `\n\nEach choice pays +10 season-pass xp. Tap, react 1️⃣-${['1️⃣','2️⃣','3️⃣','4️⃣','5️⃣','6️⃣'][node.choices.length-1] || node.choices.length}, or .story <1-${node.choices.length}> · .story restart begins again (marks wiped)`,
    node.choices.map((_, i) => `.story ${i + 1}`),
    { choices: node.choices.map((c, i) => ({ label: c.label.slice(0, 40), cmd: `.story ${i + 1}` })),
      choiceOwner: ctx.from, exactButtons: true,
      list: { title: '📖 Story — choice applied at once', sections: [{ title: 'Select — applied at once',
        rows: [...node.choices.map((c, i) => ({ id: `.story ${i + 1}`, title: `${i + 1}. ${c.label}`,
          description: fxWhy(j, c.fx) })),
          { id: '.story restart', title: '↩️ Restart Season 1', description: 'chapter 1 again · every mark wiped' }] }] } });
  return out;
};
cmd('story', 'jianghu', 'Story game: chapters & choices', ctx => {
  const j = ensureJ(ctx.u);
  if (ctx.args.length > 1)
    return chapterReply(ctx, j, `⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done, chapter unchanged:\n`);
  if ((ctx.args[0] || '').toLowerCase() === 'restart') {
    const marks = Object.keys(j.flags || {}).length;
    j.story = 'prologue'; j.flags = {};
    return chapterReply(ctx, j, `📖 *Story restarted* — back to Chapter 1, ${marks} mark${marks === 1 ? '' : 's'} wiped, nothing else touched (qi/stones/wallet kept):\n`);
  }
  const node = storyNode(j.story);
  if (ctx.args[0] && !/^[1-9]\d*$/.test(ctx.args[0]))
    return chapterReply(ctx, j, `⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. The chapter stands:\n`);
  const pickN = parseInt(ctx.args[0]);
  if (!pickN) return chapterReply(ctx, j);
  const choice = node.choices[pickN - 1];
  if (!choice)
    return chapterReply(ctx, j, `⚠️ Pick 1-${node.choices.length} — nothing done, chapter unchanged:\n`);
  if (node.id === 'end1' && j.flags.winds) {
    const doors = [
      ...(j.energy >= 10 ? [{ label: '🧘 Cultivate', id: '.cultivate', why: '10 energy · qi toward Foundation Establishment, Season 2 gate' }]
        : [{ label: '😴 Rest (recover energy)', id: '.rest', why: `${Math.floor(j.energy)} energy left` }]),
      ...(j.energy >= 20 ? [{ label: '📋 Escort contract', id: '.mercenary escort', why: '20 energy · pay ₦120,000, rep +2' }] : []),
      { label: '🌌 Galaxy', id: '.galaxy', why: 'cultivator, sect, roads' }];
    return doorReply(`🌬️ *The winds already know your name* — Season 1 is finished, so facing them again pays nothing more (no qi, no pass xp farmed). Season 2 opens at Foundation Establishment; grow toward it:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\\w]+/, '')} — ${d.why}`).join('\n'),
      doors, 'Season 1 done — doors that work now');
  }
  const fx = choice.fx || {}, gains = [];
  if (fx.qi) { const banked = gainQi(ctx.u, fx.qi);
    gains.push(`+${fx.qi} qi (${Math.round(j.qi)}/${qiNeed(j)}${banked ? ` · ${banked} banked past the gate` : ''})`); }
  if (fx.stones) { const paid = fx.stones < 0 ? -Math.min(j.stones, -fx.stones) : fx.stones;
    j.stones = Math.max(0, j.stones + fx.stones);
    gains.push(`${paid > 0 ? '+' : ''}${paid} stones (now ${j.stones})`); }
  if (fx.rep) { j.rep += fx.rep; gains.push(`rep ${fx.rep > 0 ? '+' : ''}${fx.rep} (now ${j.rep})`); }
  if (fx.chaos) { j.chaos += fx.chaos; j.bounty += fx.chaos * 50000;
    gains.push(`chaos +${fx.chaos} (now ${j.chaos}) · bounty on you +${fmt(fx.chaos * 50000)} (now ${fmt(j.bounty)})`); }
  if (fx.flag) j.flags[fx.flag] = true;
  if (node.id === 'end1') j.flags.winds = true;
  if (fx.loot) { ctx.u.wallet += fx.loot; gains.push(`+${fmt(fx.loot)} loot (wallet ${fmt(ctx.u.wallet)})`); }
  if (fx.heat) { const g = Object.values(ctx.peace.db.gangs || {}).find(x => x.members?.includes(ctx.from));
    const box = g || ctx.u; box.heat = Math.min(100, (box.heat || 0) + fx.heat);
    gains.push(`🔥 ${g ? 'gang' : 'your'} heat ${box.heat}/100`); }
  if (fx.gangRep) { const g = Object.values(ctx.peace.db.gangs || {}).find(x => x.members?.includes(ctx.from));
    if (g) { g.rep = (g.rep || 0) + fx.gangRep; g.territoryPts = (g.territoryPts || 0) + fx.gangRep;
      gains.push(`🏴 ${g.name} rep +${fx.gangRep} (now ${g.rep})`); } else gains.push('🏴 gang rep waiting — join a gang (.gang)'); }
  if (fx.injury) { j.injury = (j.injury || 0) + fx.injury; j.energy = Math.max(0, j.energy - fx.injury * 10);
    gains.push(`🩹 injury +${fx.injury} (now ${j.injury}) · energy ${Math.floor(j.energy)}/100`); }
  if (fx.item) { ctx.u.items[fx.item] = (ctx.u.items[fx.item] || 0) + 1; gains.push(`🎒 item: ${fx.item} (held ${ctx.u.items[fx.item]})`); }
  j.story = choice.next; quest(ctx.u, 'story'); ctx.peace.gain(ctx.u, 60);
  const next = storyNode(j.story);
  const passLv = 1 + Math.floor(j.passXp / 100);
  const lore = jReceiptLore('story', 'Story game: chapters & choices', node.id, ctx.u);
  const doors = [
    { label: `📖 ${next.title}`, id: '.story', why: `${next.choices.length} choice${next.choices.length === 1 ? '' : 's'} · +10 pass xp each` },
    ...(j.energy >= 10 ? [{ label: '🧘 Cultivate', id: '.cultivate', why: '10 energy · qi toward the gate' }]
      : [{ label: '😴 Rest (recover energy)', id: '.rest', why: `${Math.floor(j.energy)} energy left` }]),
    { label: '🎨 Photoreal art', id: lore.art, why: 'the chapter, painted' }];
  return doorReply(`📖 ${choice.out}\n${gains.length ? '✨ ' + gains.join(' · ') + '\n' : ''}` +
    `🎟️ Season pass +10 xp (now ${j.passXp} · Lv${passLv}, ${passLv * 100 - j.passXp} xp to Lv${passLv + 1}) · energy ${Math.floor(j.energy)} left.\n` +
    `➡️ Next: *${next.title}* — ${next.choices.length} choice${next.choices.length === 1 ? '' : 's'} waiting:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\\w]+/, '')} — ${d.why}`).join('\n') + `\n🎙️ ${lore.story}`,
    doors, 'Story — doors that work now');
}, ['chapter']);

// ── Open world ───────────────────────────────────────────────────────────
// Scene-delta35: region/travel walls exact — travel cost and
// energy in hand, roaming loot/ambush why per danger, rows
// select-and-apply, no dead travel-to-here (it burned 5 energy)
// or dead explore door. Zero-token, no reference wording.
const regionWhy = r => `roaming (12 energy) finds ${r.danger}–${r.danger * 4} ${r.loot === 'stones' ? 'spirit stones' : r.loot}; ambush foe ~${Math.round((30 + r.danger * 45) * 0.7)}–${Math.round((30 + r.danger * 45) * 1.5)}, victory +${r.danger * 6} stones, +${r.danger} cores, +${fmt(r.danger * 25000)}`;
const regionRows = j => Object.entries(REGIONS).map(([rid, r]) => j.region === rid
  ? { id: '.explore', title: `🗺️ Explore ${r.name} · you are here`, description: `12 energy · ${regionWhy(r)}` }
  : { id: `.travel ${rid}`, title: `🐎 Travel to ${r.name}`, description: `5 energy · danger ${r.danger} · loot ${r.loot} · ${regionLoreOf(rid)[0]}` });
cmd('travel', 'jianghu', 'Travel the open world', ctx => {
  const j = ensureJ(ctx.u), id = (ctx.args[0] || '').toLowerCase();
  if (id && !Object.hasOwn(REGIONS, id)) {
    const ud = [{ label: '🗺️ All regions', id: '.travel', why: `you are in ${REGIONS[j.region].name} · travel 5 energy` },
      ...(j.energy >= 12 ? [{ label: `🗺️ Explore ${REGIONS[j.region].name}`, id: '.explore', why: '12 energy · loot where you stand' }] : []),
      { label: '📋 Contract board', id: '.contracts', why: 'work without moving' }];
    const uo = doorReply(`⚠️ Unknown region “${id.slice(0, 40)}” — you stayed put in ${REGIONS[j.region].name}, no energy spent. Travel costs 5 energy (you have ${Math.floor(j.energy)}); pick a real road:\n` +
      ud.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), ud, 'Regions — travel applied at once');
    uo.list.sections[0].rows = regionRows(j);
    return uo;
  }
  if (Object.hasOwn(REGIONS, id) && (ctx.args[1] || '').toLowerCase() === 'info') {
    if (ctx.args.length > 2)
      return R(`⚠️ Extra “${ctx.args.slice(2).join(' ').slice(0, 40)}” — you stayed put. Usage: .travel ${id} info`);
    const r = REGIONS[id], here = j.region === id, canGo = !here && j.energy >= 5;
    const doors = [
      ...(here && j.energy >= 12 ? [{ label: `🗺️ Explore ${r.name}`, id: '.explore', why: `12 energy · ${regionWhy(r)}` }] : []),
      ...(canGo ? [{ label: `🐎 Travel to ${r.name}`, id: `.travel ${id}`, why: `5 energy · you have ${Math.floor(j.energy)} · danger ${r.danger}, loot ${r.loot}` }] : []),
      ...(!here && j.energy < 5 ? [{ label: '😴 Rest (recover energy)', id: '.rest', why: `${5 - Math.floor(j.energy)} more energy to travel` }] : []),
      { label: '🎨 Photoreal art', id: regionArtDoorOf(id) },
      { label: '🗺️ All regions', id: '.travel', why: 'every road, 5 energy each' }];
    const infoOut = doorReply(`🗺️ *${r.name}*${here ? ' · you are here' : ` · you are in ${REGIONS[j.region].name}`} (danger ${'💀'.repeat(r.danger)} · loot ${r.loot})\n🎙️ ${regionLoreOf(id)[0]}\n${r.desc}\n${here ? 'No travel needed — the road under your feet is this one.' : `Travel costs 5 energy; you have ${Math.floor(j.energy)}${j.energy < 5 ? ` — ${5 - Math.floor(j.energy)} more before the road opens` : ''}.`} Here, ${regionWhy(r)}:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why || ''}`).join('\n'), doors, 'Region — applied at once');
    return attachLore(infoOut, 'region', id, `🗺️ ${r.name}`);
  }
  if (ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — you stayed put. Usage: .travel <id> · .travel <id> info`);
  if (!Object.hasOwn(REGIONS, id)) {
    const here = REGIONS[j.region];
    const doors = [
      ...(j.energy >= 12 ? [{ label: `🗺️ Explore ${here.name}`, id: '.explore', why: `12 energy · ${regionWhy(here)}` }] : []),
      { label: '📋 Contract board', id: '.contracts', why: 'paid work, danger priced per contract' },
      { label: '🌌 Galaxy', id: '.galaxy', why: 'cultivator, sect, roads' }];
    const out = doorReply('🗺️ *REGIONS* — travel costs 5 energy a road (you have ' + Math.floor(j.energy) + '), roaming a region costs 12 and pays its loot; danger raises both loot and ambush foe. ' +
      `You are in ${here.name} (danger ${here.danger} · loot ${here.loot}).\n` +
      Object.entries(REGIONS).map(([rid, r]) =>
        `${rid} — ${r.name}${j.region === rid ? ' · you are here' : ''} (danger ${'💀'.repeat(r.danger)} · loot ${r.loot}) (.travel ${rid} info${j.region === rid ? '' : ` · .travel ${rid}`})\n   🎙️ ${regionLoreOf(rid)[0]}\n   ${r.desc} Roaming: ${regionWhy(r)}.`).join('\n') +
      '\n' + doors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'),
      doors, '🗺️ Regions — travel applied at once');
    out.list.sections[0].rows = regionRows(j);
    return out;
  }
  if (j.region === id) {
    const r = REGIONS[id];
    const doors = [
      ...(j.energy >= 12 ? [{ label: `🗺️ Explore ${r.name}`, id: '.explore', why: `12 energy · ${regionWhy(r)}` }] : []),
      { label: '📋 Contract board', id: '.contracts', why: 'paid work where you stand' },
      { label: '🗺️ All regions', id: '.travel', why: 'a different road, 5 energy' }];
    const ao = doorReply(`🐎 *Already in ${r.name}* — you are here, so no road was walked and no energy spent (you have ${Math.floor(j.energy)}). Danger ${'💀'.repeat(r.danger)} · loot ${r.loot}; ${regionWhy(r)}:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), doors, 'Region — applied at once');
    ao.list.sections[0].rows = regionRows(j);
    return ao;
  }
  if (!spendEnergy(j, 5)) return energyGate(ctx.u, j, 5, 'Travel');
  j.region = id;
  const r = REGIONS[id];
  const doors = [
    ...(j.energy >= 12 ? [{ label: `🗺️ Explore ${r.name}`, id: '.explore', why: `12 energy · ${regionWhy(r)}` }] : []),
    { label: '📋 Contract board', id: '.contracts', why: 'paid work in the new ground' },
    ...(j.energy >= 10 ? [{ label: '🧘 Cultivate', id: '.cultivate', why: '10 energy · qi toward the gate' }]
      : [{ label: '😴 Rest (recover energy)', id: '.rest', why: `${Math.floor(j.energy)} energy left` }])];
  const moved = doorReply(`🐎 Windstride to *${r.name}*. ${r.desc}\n🎙️ ${regionLoreOf(id)[0]}\nDanger ${'💀'.repeat(r.danger)} · loot ${r.loot} — ${regionWhy(r)}. Energy ${Math.floor(j.energy)} left:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), doors, 'Region — applied at once');
  return attachLore(moved, 'region', id, `🗺️ ${r.name}`);
}, ['map', 'regions']);
// Scene-delta36: contracts/mercenary/explore walls exact —
// cost and energy in hand, foe range, pay/rep/chaos/bounty
// consequence, failure cap, landing totals, no dead doors.
// Zero-token, no reference wording.
const workDoors = (ctx, j, extra = []) => {
  const r = REGIONS[j.region], doors = [...extra];
  if (j.energy >= 12) doors.push({ label: `🗺️ Explore ${r.name}`, id: '.explore', why: `12 energy · ${regionWhy(r)}` });
  if (j.energy >= 20) doors.push({ label: '📋 Escort contract', id: '.mercenary escort', why: '20 energy · pay ₦120,000, rep +2' });
  doors.push({ label: '📋 Contract board', id: '.contracts', why: 'every contract priced, 20 energy to take one' });
  if (j.energy >= 10) doors.push({ label: '🧘 Cultivate', id: '.cultivate', why: '10 energy · qi toward the gate' });
  else doors.push({ label: '😴 Rest (recover energy)', id: '.rest', why: `${Math.floor(j.energy)} energy left · regen 1/2min` });
  return doors;
};
const qiLanding = (j, gain, banked) => gain
  ? `qi ${Math.round(j.qi)}/${qiNeed(j)}${banked ? ` (+${banked} banked past the gate)` : ''}`
  : `qi ${Math.round(j.qi)}/${qiNeed(j)} (weak prey teaches nothing — hunt at your realm: .huntlaw)`;
cmd('explore', 'jianghu', 'Roam your region: encounters & loot', ctx => {
  const j = ensureJ(ctx.u), r = REGIONS[j.region];
  if (!spendEnergy(j, 12)) return energyGate(ctx.u, j, 12, 'Explore');
  quest(ctx.u, 'explore');
  const roll = ctx.peace.rng();
  if (roll < 0.35) { // combat encounter
    const foe = Math.round((30 + r.danger * 45) * (0.7 + ctx.peace.rng() * 0.8));
    const mine = jPower(ctx.u) * (0.75 + ctx.peace.rng() * 0.6);
    if (mine > foe) { const stones = r.danger * 6, cash = r.danger * 25000;
      const qiGain = expYield(j, r.danger - 1, r.danger * 8); // weak prey: no EXP after breakthrough
      j.stones += stones; ctx.u.wallet += cash; const banked = gainQi(ctx.u, qiGain); j.duels++; j.cores += r.danger;
      const lore = jReceiptLore('explore', 'Roam your region: encounters & loot', '', ctx.u);
      const doors = workDoors(ctx, j, [{ label: '🎨 Photoreal art', id: lore.art, why: 'the road, painted' }]);
      return doorReply(`⚔️ Ambush in ${r.name}! Your power ${jPower(ctx.u)} vs ${foe} — *victory* by ${Math.round(mine) - foe} on the roll. +${stones} stones (now ${j.stones}), +${r.danger} monster cores (now ${j.cores}), +${fmt(cash)} (wallet ${fmt(ctx.u.wallet)}), +${qiGain} qi — ${qiLanding(j, qiGain, banked)}. Energy ${Math.floor(j.energy)} left:\n` +
        doors.slice(0, 3).map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n') + `\n🎙️ ${lore.story}`, doors, 'Explore — applied at once');
    }
    j.deaths++;
    const roll = ctx.peace.rng(); // death odds: 70% nothing, 20% qi, 8% stage, 2% cripple+cure quest
    let fate = 'You wake in Qinghe with nothing lost but pride.';
    if (roll >= 0.98) { (j.novel ??= {}).crippled = true; fate = '⚠️ Constitution crippled — cure quest: .deathodds cure (10 herbs + 50 stones).'; }
    else if (roll >= 0.90) { if (j.stage > 1) j.stage--; fate = `Stage loss — now ${realmName(j)}.`; }
    else if (roll >= 0.70) { const qiLost = Math.round(j.qi * 0.25); j.qi -= qiLost; fate = `Qi scattered -${qiLost}, qi now ${Math.round(j.qi)}/${qiNeed(j)}.`; }
    j.energy = Math.max(0, j.energy - 20);
    const lore = jReceiptLore('explore', 'Roam your region: encounters & loot', '', ctx.u);
    const doors = workDoors(ctx, j, [
      { label: '🎨 Photoreal art', id: lore.art, why: 'the road, painted' },
      { label: '🎲 Death odds + cure', id: '.deathodds', why: '70% nothing · 20% qi · 8% stage · 2% cripple' },
      { label: '🌱 Legacy heir', id: '.reincarnate', why: 'the line passes to your heir' }]);
    return doorReply(`💀 *DEATH* in ${r.name} (foe ${foe} vs yours ${jPower(ctx.u)}, short by ${foe - Math.round(mine)} on the roll). ${fate} Deaths: ${j.deaths}. The road took 12 energy and death took 20 more — energy ${Math.floor(j.energy)} left:\n` +
      doors.slice(0, 3).map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n') + `\n🎙️ ${lore.story}`, doors, 'Death — doors that work now');
  }
  const wMods = worldMods(ensureWorld(ctx.peace));
  const wanderer = j.sect === 'wanderer' ? 1.2 : 1;
  const territory = j.sect && territoryHeld(ensureWorld(ctx.peace), j.sect).includes(j.region) ? 1.1 : 1;
  const lootMult = wanderer * wMods.loot * territory;
  const amt = Math.max(1, Math.round(r.danger * (1 + ctx.peace.rng() * 3) * lootMult));
  if (r.loot === 'stones') j.stones += amt; else j.mats[r.loot] += amt;
  const banked = gainQi(ctx.u, 10);
  const bonus = [wMods.loot > 1 ? `season loot +${Math.round((wMods.loot-1)*100)}%` : '',
    wanderer > 1 ? 'wanderer loot +20%' : '', territory > 1 ? 'sect territory loot +10%' : ''].filter(Boolean).join(' · ');
  const held = r.loot === 'stones' ? `stones now ${j.stones}` : `${r.loot} now ${j.mats[r.loot]}`;
  const lore = jReceiptLore('explore', 'Roam your region: encounters & loot', '', ctx.u);
  const doors = workDoors(ctx, j, [
    { label: '🎨 Photoreal art', id: lore.art, why: 'the road, painted' },
    ...(j.mats.ore >= 3 + j.realm * 2 && ctx.u.wallet >= 50000 + j.realm * 60000
      ? [{ label: '⚒️ Forge a weapon', id: '.forge weapon', why: `${3 + j.realm * 2} ore + ${fmt(50000 + j.realm * 60000)} · ore ${j.mats.ore} in hand` }] : []),
    ...(j.mats.herbs >= 4 ? [{ label: '⚗️ Brew a pill', id: '.alchemy brew', why: `4 herbs · herbs ${j.mats.herbs} in hand` }] : [])]);
  return doorReply(`🌿 Roaming ${r.name}${bonus ? ` (${bonus})` : ''}: found +${amt} ${r.loot === 'stones' ? 'spirit stones' : r.loot} (${held}), +10 qi — ${qiLanding(j, 10, banked)}. Mats: ore ${j.mats.ore} · herbs ${j.mats.herbs}. Energy ${Math.floor(j.energy)} left:\n` +
    doors.slice(0, 3).map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n') + `\n🎙️ ${lore.story}`, doors, 'Explore — applied at once');
}, ['roam']);

// ── Mercenary ────────────────────────────────────────────────────────────
const contractPay = (ctx, j, c) => Math.round(c.pay * worldMods(ensureWorld(ctx.peace)).contract *
  (j.sect === 'shadow' && c.rep < 0 ? 1.2 : 1)); // VIP never buys power/pay
const contractWhy = (ctx, j, c) => {
  const mod = worldMods(ensureWorld(ctx.peace)).contract;
  const qi = expYield(j, c.danger - 1, c.danger * 12);
  return `foe ~${Math.round(c.danger * 70 * 0.7)}–${Math.round(c.danger * 70 * 1.6)} vs your power ${jPower(ctx.u)} · ` +
    `pay ${fmt(contractPay(ctx, j, c))}${mod !== 1 ? ` (season contracts ${mod > 1 ? '+' : ''}${Math.round((mod-1)*100)}%)` : ''}` +
    `${j.sect === 'shadow' && c.rep < 0 ? ' (shadow bounty pay +20%)' : ''} · +${qi} qi${qi ? '' : ' (weak prey — no EXP)'} · ` +
    `${c.rep ? `rep ${c.rep > 0 ? '+' : ''}${c.rep}` : 'rep +0'}${c.rep < 0 ? ' · chaos +2 · bounty on you +₦100,000' : ''} · ` +
    `failure costs up to ₦40,000 in bribes and bandages`;
};
const contractRows = (ctx, j) => j.energy >= 20
  ? CONTRACTS.map(c => ({ id: `.mercenary ${c.id}`, title: `📋 ${c.name}`,
      description: `20 energy · ${contractWhy(ctx, j, c)}` }))
  : [{ id: '.rest', title: '😴 Rest (recover energy)', description: `${Math.floor(j.energy)} energy — ${20 - Math.floor(j.energy)} more before a contract opens` },
     ...(j.energy >= 12 ? [{ id: '.explore', title: `🗺️ Explore ${REGIONS[j.region].name}`, description: '12 energy · loot where you stand' }] : []),
     { id: '.galaxy', title: '🌌 Galaxy', description: 'cultivator, sect, roads' }];
const boardReply = (ctx, j, headline) => {
  const canTake = j.energy >= 20;
  const doors = canTake
    ? CONTRACTS.slice(0, 3).map(c => ({ label: `📋 ${c.name}`, id: `.mercenary ${c.id}`, why: `20 energy · ${contractWhy(ctx, j, c)}` }))
    : workDoors(ctx, j).filter(d => !d.id.startsWith('.mercenary'));
  const out = doorReply(`${headline}📋 *MERCENARY BOARD* — taking one costs 20 energy (you have ${Math.floor(j.energy)}${canTake ? '' : ` — ${20 - Math.floor(j.energy)} more before the board opens`}); failure costs up to ₦40,000. Your power ${jPower(ctx.u)} · rep ${j.rep} · chaos ${j.chaos}${j.bounty ? ` · bounty on you ${fmt(j.bounty)}` : ''}\n` +
    CONTRACTS.map(c => `${c.id} — ${c.name} · danger ${'💀'.repeat(c.danger)} · ${contractWhy(ctx, j, c)}`).join('\n') +
    '\n' + doors.slice(0, 3).map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'),
    doors, 'Contracts — take applied at once');
  out.list.sections[0].rows = contractRows(ctx, j);
  return out;
};
cmd('contracts', 'jianghu', 'Mercenary contract board', ctx => boardReply(ctx, ensureJ(ctx.u), ''), ['board', 'bounty']);
cmd('mercenary', 'jianghu', 'Take a mercenary contract', ctx => {
  const j = ensureJ(ctx.u), c = CONTRACTS.find(x => x.id === (ctx.args[0] || '').toLowerCase());
  if (ctx.args.length > 1)
    return boardReply(ctx, j, `⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done, no energy spent. Pick one contract:\n`);
  if (!c && ctx.args[0])
    return boardReply(ctx, j, `⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done, no energy spent. The board:\n`);
  if (!c) return boardReply(ctx, j, 'Pick a contract — each row takes it at once:\n');
  if (!spendEnergy(j, 20)) return energyGate(ctx.u, j, 20, 'Mercenary contract');
  const foe = Math.round(c.danger * 70 * (0.7 + ctx.peace.rng() * 0.9));
  const mine = jPower(ctx.u) * (0.7 + ctx.peace.rng() * 0.7);
  quest(ctx.u, 'contract');
  if (mine > foe) {
    const mod = worldMods(ensureWorld(ctx.peace)).contract;
    const pay = contractPay(ctx, j, c);
    const qiGain = expYield(j, c.danger - 1, c.danger * 12); // weak prey: no EXP after breakthrough
    ctx.u.wallet += pay; j.rep += c.rep; const banked = gainQi(ctx.u, qiGain); j.duels++;
    if (c.rep < 0) { j.chaos += 2; j.bounty += 100000; }
    ctx.peace.gain(ctx.u, 100);
    const lore = jReceiptLore('mercenary', 'Take a mercenary contract', c.id, ctx.u);
    const doors = workDoors(ctx, j, [{ label: '🎨 Photoreal art', id: lore.art, why: 'the contract, painted' }]);
    return doorReply(`⚔️ *Contract complete:* ${c.name}\nPower ${jPower(ctx.u)} vs ${foe} — won by ${Math.round(mine) - foe} on the roll. Pay ${fmt(pay)}${mod > 1 ? ` (season contracts +${Math.round((mod-1)*100)}%)` : ''}${j.sect === 'shadow' && c.rep < 0 ? ' (shadow bounty pay +20%)' : ''} — wallet ${fmt(ctx.u.wallet)} · +${qiGain} qi, ${qiLanding(j, qiGain, banked)} · rep ${c.rep > 0 ? '+' : ''}${c.rep} (now ${j.rep})${c.rep < 0 ? ` · chaos +2 (now ${j.chaos}) · bounty on you +₦100,000 (now ${fmt(j.bounty)})` : j.bounty ? ` · ⚠️ bounty on you ${fmt(j.bounty)}` : ''}. Energy ${Math.floor(j.energy)} left:\n` +
      doors.slice(0, 3).map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n') + `\n🎙️ ${lore.story}`, doors, 'Contract — doors that work now');
  }
  const lost = Math.min(ctx.u.wallet, 40000); ctx.u.wallet -= lost;
  const lore = jReceiptLore('mercenary', 'Take a mercenary contract', c.id, ctx.u);
  const doors = workDoors(ctx, j, [
    { label: '🎨 Photoreal art', id: lore.art, why: 'the contract, painted' },
    { label: '🥋 Skills', id: '.skills', why: 'learn/train power before the next contract' }]);
  return doorReply(`💀 Contract failed: ${c.name} (foe ${foe} vs your ${jPower(ctx.u)} — short by ${foe - Math.round(mine)} on the roll). -${fmt(lost)} in bribes and bandages — wallet ${fmt(ctx.u.wallet)} left. Energy ${Math.floor(j.energy)} left; grow power, then take a contract your roll can carry:\n` +
    doors.slice(0, 3).map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n') + `\n🎙️ ${lore.story}`, doors, 'Contract failed — doors that work now');
}, ['contract', 'merc']);

// ── Forging & alchemy ────────────────────────────────────────────────────
cmd('forge', 'jianghu', 'Forge weapons & armour; celestial grade is body-crafted', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  // Profession-door coherence: bogus subs fell through to the forge
  // list unnamed, a bogus celestial kind silently forged a weapon
  // (spending ore/cores/stones), and extra words were ignored
  // while forging.
  if (sub && !['weapon', 'armor', 'armour', 'celestial'].includes(sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .forge [weapon|armor|celestial weapon|armor]`);
  if (sub && ctx.args.length > (sub === 'celestial' ? 2 : 1))
    return R(`⚠️ Extra “${ctx.args.slice(sub === 'celestial' ? 2 : 1).join(' ').slice(0, 40)}” — nothing done. Usage: .forge ${sub}${sub === 'celestial' ? ' [weapon|armor]' : ''}`);
  if (sub === 'celestial' && ctx.args[1] && !['weapon', 'armor', 'armour'].includes(ctx.args[1].toLowerCase()))
    return R(`⚠️ Unknown “${String(ctx.args[1]).slice(0, 40)}” — nothing done. Usage: .forge celestial [weapon|armor]`);
  if (sub === 'celestial') {
    const kind = (ctx.args[1] || 'weapon').toLowerCase() === 'armor' || (ctx.args[1] || '').toLowerCase() === 'armour' ? 'armor' : 'weapon';
    if (j.mats.ore < 12 || j.cores < 30 || j.stones < 100)
      return forgeGate(j, ctx.u, { icon: '🌌', title: `Celestial ${kind}`,
        why: 'your body crafts it — current gear gives no help here, and a failed attempt scatters the materials.',
        ore: 12, cores: 30, stones: 100, retry: `.forge celestial ${kind}` });
    j.mats.ore -= 12; j.cores -= 30; j.stones -= 100;
    const a = attributes(ctx.u);
    const chance = Math.min(0.9, 0.35 + a.wil * 0.006 + a.int * 0.005 + a.luck * 0.004
      + (j.profession === 'blacksmith' ? 0.15 : 0) + (j.sect === 'thunder' ? 0.1 : 0) + j.realm * 0.02);
    quest(ctx.u, 'forge');
    if (ctx.peace.rng() >= chance)
      return R(`🌌💥 Celestial forging fails at ${Math.round(chance*100)}% — materials scattered, body tempered by the attempt. Grow WIL/INT/LUK, blacksmith profession, Thunder Forge sect.`, ['.forge celestial weapon', '.attrs']);
    const item = { name: kind === 'weapon' ? 'Celestial Starfall Blade' : 'Celestial Starfall Armour', power: 220 + j.realm * 90, tier: 6, grade: 'celestial' };
    j[kind] = item;
    return R(`🌌⚒️ *CELESTIAL ${kind.toUpperCase()} FORGED* — ${item.name} (+${item.power}). Soul-bind it (.soulforge bind) and it grows with your body, even aiding breakthrough.`, ['.soulforge bind', '.duel']);
  }
  if (sub === 'weapon' || sub === 'armor' || sub === 'armour') {
    const kind = sub === 'weapon' ? 'weapon' : 'armor';
    const oreNeed = 3 + j.realm * 2, cost = 50000 + j.realm * 60000;
    if (j.mats.ore < oreNeed || ctx.u.wallet < cost)
      return forgeGate(j, ctx.u, { icon: '⚒️', title: `Forge ${kind}`,
        why: `the smith wants ore in hand and the fee paid before the hammer falls.`,
        ore: oreNeed, fee: cost, retry: `.forge ${kind}` });
    j.mats.ore -= oreNeed; ctx.u.wallet -= cost;
    let tier = 1 + Math.floor(ctx.peace.rng() * 3) + (j.profession === 'blacksmith' ? 1 : 0);
    if (j.sect === 'thunder' && ctx.peace.rng() < 0.35) tier++;
    const names = kind === 'weapon' ? ['Iron Sword','Jade-Edge Blade','Thunder Spear','Dragonbone Mo Blade','Heaven-Splitting Sword']
                                     : ['Cloth Robe','Ironweave Vest','Jade Scale Armour','Dragonhide Coat','Heaven Silk Armour'];
    const item = { name: names[Math.min(tier, names.length - 1)], power: Math.round((25 + j.realm * 35) * (0.8 + tier * 0.35)), tier };
    j[kind] = item; quest(ctx.u, 'forge');
    return R(`⚒️🔥 The forge roars… *${item.name}* (tier ${tier}, +${item.power} power) is yours. Total power ${jPower(ctx.u)}.`, ['.forge', '.duel', '.contracts']);
  }
  return R(`⚒️ *THUNDER FORGE*\nOre ${j.mats.ore} · herbs ${j.mats.herbs} · stones ${j.stones}\n` +
    `Weapon: ${j.weapon ? j.weapon.name + ' +' + j.weapon.power : 'none'} · Armour: ${j.armor ? j.armor.name + ' +' + j.armor.power : 'none'}\n` +
    `.forge weapon · .forge armor (ore ${3 + j.realm * 2} + ${fmt(50000 + j.realm * 60000)}) · .forge celestial weapon|armor (12 ore·30 cores·100 stones, body-crafted)\nGather ore: .travel desert → .explore`, ['.forge weapon', '.forge armor', '.explore']);
}, ['smith', 'craft']);
cmd('alchemy', 'jianghu', 'Brew breakthrough pills from herbs', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub && sub !== 'brew')
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .alchemy [brew]`);
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .alchemy brew`);
  if (sub === 'brew') {
    if (j.mats.herbs < 4) return herbGate(j, 4, 'Breakthrough pill', '.alchemy brew');
    j.mats.herbs -= 4;
    const ok = ctx.peace.rng() < (j.profession === 'alchemist' ? 0.9 : 0.7);
    if (!ok) return R('💥 The furnace coughs black smoke. Herbs lost. Alchemists fail less (.profession alchemist).', ['.alchemy brew']);
    j.pills++; quest(ctx.u, 'alchemy');
    return R(`🧪 *Breakthrough Pill* brewed (have ${j.pills}). +15% on your next .breakthrough, auto-used.`, ['.breakthrough', '.alchemy brew']);
  }
  if (j.mats.herbs < 4) return herbGate(j, 4, 'Breakthrough pill', '.alchemy brew');
  return doorReply(`🧪 *ALCHEMY* — herbs ${j.mats.herbs} · pills ${j.pills}\n` +
    `.alchemy brew (4 herbs) → pill boosts breakthrough by 15%, auto-used. ` +
    `The furnace ${j.profession === 'alchemist' ? 'obeys you (90% success)' : 'fails 30% of brews — alchemists fail less'}.`,
    [{ label: '🧪 Brew breakthrough pill (4 herbs)', id: '.alchemy brew',
       why: `lands ${j.pills + 1} pills · +15% next breakthrough` },
     { label: '🌿 Explore for herbs', id: '.explore', why: 'roam your region · 12 energy' }],
    'Alchemy — applied at once');
}, ['pill', 'elixir']);

// ── Professions ──────────────────────────────────────────────────────────
export const PROFS = { healer:'Heal for pay, +rep', scholar:'Sell knowledge, +qi', merchant:'Trade routes, +cash', assassin:'Dark contracts, +chaos', blacksmith:'Forge tier +1', alchemist:'Brew success 90%', arraymaster:'Formations, +stones', beastmaster:'Tame beasts, +cores', talisman:'Talismans, +cash', chef:'Spirit food, +energy', miner:'Mining, +ore/crystals', herbalist:'Gathering, +herbs/cells' };
export const PROF_LORE = {
  healer: ['Steady hands, silver needles, no questions — the caravan guard lives, the ledger smiles.', 'photorealistic ancient healer with silver needles treating wounded caravan guard, warm lantern light'],
  scholar: ['He sells answers by the scroll and keeps the dangerous ones priced in qi.', 'photorealistic scholar in ancient library lecturing sect juniors, scrolls and candlelight'],
  merchant: ['Caravan bells, ghost-market credit — wars pause politely when his prices move.', 'photorealistic merchant lord with caravan and gold scales at desert market dawn'],
  assassin: ['A name, a price, a shadow that was never there — dark contracts close themselves.', 'photorealistic assassin in black silk on moonlit rooftop above ancient capital, noir'],
  blacksmith: ['Every hammerfall answers the sky; his blades are born already remembering lightning.', 'photorealistic blacksmith hammering glowing sword in forge, sparks and storm light'],
  alchemist: ['Nine failures, one golden pill — the furnace coughs, the heavens take notes.', 'photorealistic alchemist tending glowing furnace with herbs and golden pills, mystical smoke'],
  arraymaster: ['Stones placed like stars, flags like punctuation — the mountain itself obeys grammar.', 'photorealistic array master placing glowing formation stones on mountain peak, energy lines'],
  beastmaster: ['Cores in his pouch, a tiger at his heel — the wild walks beside him by choice.', 'photorealistic beastmaster beside giant white tiger in misty bamboo forest, cinematic'],
  talisman: ['Yellow paper, cinnabar ink, one breath held — ghosts read his handwriting and leave.', 'photorealistic talisman master painting glowing yellow talismans, cinnabar ink, temple light'],
  chef: ['Spirit rice, dragon pepper, broth that fixes meridians — dinner is also medicine.', 'photorealistic spirit chef tossing flaming wok in ancient kitchen, steam and herbs'],
  miner: ['Pick, lamp, stubbornness — the mountain pays out only to those who knock properly.', 'photorealistic miner with lamp finding glowing crystals in deep ancient mine'],
  herbalist: ['She knows which leaf heals, which leaf lies, and which leaf negotiates.', 'photorealistic herbalist gathering glowing spirit herbs in misty mountain garden at dawn'],
};
export const profLoreOf = id => { const k = String(id || '').toLowerCase();
  return Object.hasOwn(PROF_LORE, k) ? PROF_LORE[k] : null; };
export const profArtDoorOf = id => { const l = profLoreOf(id);
  return l ? `.imagine ${l[1]}`.slice(0, 200) : null; };
// Scene-delta35: profession walls exact — work yield at your
// level, prof xp distance to next level, rows select-and-apply,
// no dead work/re-choose doors, work landing totals named.
const profLv = j => 1 + Math.floor((j.profXp || 0) / 100);
const profNext = j => `${profLv(j) * 100 - (j.profXp || 0)} prof xp to Lv${profLv(j) + 1} (each work +20 xp)`;
const profYield = (id, lv) => ({
  merchant: `work (15 energy) pays ${fmt(60000 * lv)} caravan profit`,
  scholar: `work (15 energy) pays +${40 * lv} qi lecturing juniors`,
  healer: `work (15 energy) pays ${fmt(45000 * lv)} and rep +1`,
  assassin: `work (15 energy) pays ${fmt(90000 * lv)}, chaos +1, bounty +${fmt(40000)} on your head`,
  blacksmith: 'work (15 energy) keeps +2 ore as fee; forging tier +1 rides every forge',
  alchemist: 'work (15 energy) gathers +2 herbs; brews succeed 90% instead of 70%',
  arraymaster: `work (15 energy) pays +${8 * lv} stones from a gathering array`,
  beastmaster: `work (15 energy) pays +${3 * lv} monster cores from a beast hunt`,
  talisman: `work (15 energy) pays ${fmt(55000 * lv)} selling talismans`,
  chef: 'work (15 energy) cooks a spirit feast: +20 energy back (net +5, capped at 100) and +1 food',
  miner: 'work (15 energy) mines +3 ore, 40% chance +1 crystal',
  herbalist: 'work (15 energy) gathers +3 herbs, 30% chance +1 mutant cell',
}[id] || 'work (15 energy) gathers +2 herbs');
const profRows = j => ['miner','herbalist','merchant','assassin','arraymaster','beastmaster','healer','scholar','blacksmith','alchemist']
  .map(id => j.profession === id
    ? (j.energy >= 15
      ? { id: '.profession work', title: `🧭 Work as ${id} · yours`, description: `${profYield(id, profLv(j))} · ${profNext(j)}` }
      : { id: `.profession ${id} info`, title: `🧭 ${id} · yours`, description: `${profYield(id, profLv(j))} · ${15 - Math.floor(j.energy)} more energy to work` })
    : { id: `.profession ${id}`, title: `🧭 Become ${id}`, description: `${PROFS[id]} · ${profYield(id, profLv(j))}` });
cmd('profession', 'jianghu', 'Professions: healer/scholar/merchant/assassin/blacksmith/alchemist', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  // Profession-door coherence: bogus ids fell through to the list
  // unnamed, inherited keys (constructor/__proto__) passed
  // PROFS[sub] and bound an undefined profession, and extra words
  // were ignored while choosing/working.
  if (sub && sub !== 'work' && !Object.hasOwn(PROFS, sub)) {
    const ud = [{ label: '🧭 All professions', id: '.profession', why: j.profession ? `yours: ${j.profession} Lv${profLv(j)}` : 'no trade yet — choosing is free' },
      ...(j.profession && j.energy >= 15 ? [{ label: `🧭 Work as ${j.profession}`, id: '.profession work', why: profYield(j.profession, profLv(j)) }] : [])];
    const uo = doorReply(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done, ${j.profession ? `you remain a ${j.profession}` : 'no trade bound'}. Choosing a trade is free; work costs 15 energy and pays by level (you are Lv${profLv(j)}, ${profNext(j)}):\n` +
      ud.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), ud, 'Professions — applied at once');
    uo.list.sections[0].rows = profRows(j);
    return uo;
  }
  if (Object.hasOwn(PROFS, sub) && (ctx.args[1] || '').toLowerCase() === 'info') {
    if (ctx.args.length > 2)
      return R(`⚠️ Extra “${ctx.args.slice(2).join(' ').slice(0, 40)}” — nothing done. Usage: .profession ${sub} info`);
    const mine = j.profession === sub;
    const doors = [
      ...(mine && j.energy >= 15 ? [{ label: `🧭 Work as ${sub}`, id: '.profession work', why: `${profYield(sub, profLv(j))} · ${profNext(j)}` }] : []),
      ...(mine && j.energy < 15 ? [{ label: '😴 Rest (recover energy)', id: '.rest', why: `${15 - Math.floor(j.energy)} more energy to work` }] : []),
      ...(!mine ? [{ label: `🧭 Become ${sub}`, id: `.profession ${sub}`, why: j.profession ? `free switch from ${j.profession}; prof xp ${j.profXp || 0} kept` : 'free · work pays at once' }] : []),
      { label: '🎨 Photoreal art', id: profArtDoorOf(sub) },
      { label: '🧭 All professions', id: '.profession', why: 'every trade, work 15 energy' }];
    const infoOut = doorReply(`🧭 *${sub}*${mine ? ` · yours, Lv${profLv(j)}` : j.profession ? ` · yours is ${j.profession} Lv${profLv(j)}` : ' · no trade yet'} — ${PROFS[sub]}\n🎙️ ${profLoreOf(sub)[0]}\nAt Lv${profLv(j)}, ${profYield(sub, profLv(j))}. ${profNext(j)}${mine ? '' : '; switching is free and prof xp is kept'}:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why || ''}`).join('\n'), doors, 'Profession — applied at once');
    return attachLore(infoOut, 'prof', sub, `🧭 ${sub}`);
  }
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .profession ${sub}`);
  if (Object.hasOwn(PROFS, sub)) {
    if (j.profession === sub) {
      const doors = [
        ...(j.energy >= 15 ? [{ label: `🧭 Work as ${sub}`, id: '.profession work', why: `${profYield(sub, profLv(j))} · ${profNext(j)}` }]
          : [{ label: '😴 Rest (recover energy)', id: '.rest', why: `${15 - Math.floor(j.energy)} more energy to work` }]),
        { label: '🧭 All professions', id: '.profession', why: 'switching is free, prof xp kept' }];
      const ao = doorReply(`🧭 *${sub}* is already yours — nothing changed, Lv${profLv(j)} kept (${profNext(j)}). At your level, ${profYield(sub, profLv(j))}:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), doors, 'Profession — applied at once');
      ao.list.sections[0].rows = profRows(j);
      return ao;
    }
    const prev = j.profession;
    j.profession = sub;
    const doors = [
      ...(j.energy >= 15 ? [{ label: `🧭 Work as ${sub}`, id: '.profession work', why: profYield(sub, profLv(j)) }]
        : [{ label: '😴 Rest (recover energy)', id: '.rest', why: `${15 - Math.floor(j.energy)} more energy to work` }]),
      { label: '🧭 All professions', id: '.profession', why: 'switching is free, prof xp kept' }];
    const chosen = doorReply(`🧭 Profession: *${sub}* — ${PROFS[sub]}.${prev ? ` Left ${prev} behind; prof xp ${j.profXp || 0} kept, so you start at Lv${profLv(j)}.` : ` You start at Lv${profLv(j)}.`}\n🎙️ ${profLoreOf(sub)[0]}\n${profNext(j)}. At your level, ${profYield(sub, profLv(j))}:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), doors, 'Profession — applied at once');
    return attachLore(chosen, 'prof', sub, `🧭 ${sub}`);
  }
  if (sub === 'work') {
    if (!j.profession) {
      const nd = [{ label: '🧭 Become merchant', id: '.profession merchant', why: profYield('merchant', profLv(j)) },
        { label: '🧭 Become miner', id: '.profession miner', why: profYield('miner', profLv(j)) },
        { label: '🧭 All professions', id: '.profession', why: 'twelve trades, choosing free' }];
      const no = doorReply(`🧭 *Work wants a trade* — you have no profession, so no work was done and no energy spent. Choosing is free; work costs 15 energy, pays by level, +20 prof xp a shift (${profNext(j)}):\n` +
        nd.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), nd, 'Professions — applied at once');
      no.list.sections[0].rows = profRows(j);
      return no;
    }
    if (!spendEnergy(j, 15)) return energyGate(ctx.u, j, 15, 'Profession work');
    j.profXp += 20; quest(ctx.u, 'profession');
    // Junk work/mastery internal'd here too (next69):
    // workloops ensureWork owns the full shape; this door
    // only needs a plain mastery record to credit.
    if (!_plain(j.work)) j.work = { mastery:{}, board:null, commissions:null, activeShift:null, activeCommission:null, log:[], earned:0 };
    if (!_plain(j.work.mastery)) j.work.mastery = {};
    if (!_plain(j.work.mastery[j.profession]))
      j.work.mastery[j.profession] = { xp:0, rank:0, shifts:0, earned:0, best:'-', streak:0 };
    const wm = j.work.mastery[j.profession];
    wm.xp = _num(wm.xp, 0, 0, 10000000) + 20;
    wm.shifts = _num(wm.shifts, 0, 0, 1000000) + 1;
    const lv = 1 + Math.floor(j.profXp / 100);
    let out = '';
    if (j.profession === 'merchant') { const c = 60000 * lv; ctx.u.wallet += c; out = `Caravan profits +${fmt(c)}`; }
    else if (j.profession === 'scholar') { gainQi(ctx.u, 40 * lv); out = `Lectured sect juniors. +${40 * lv} qi`; }
    else if (j.profession === 'healer') { const c = 45000 * lv; ctx.u.wallet += c; j.rep += 1; out = `Healed a caravan guard. +${fmt(c)}, rep +1`; }
    else if (j.profession === 'assassin') { const c = 90000 * lv; ctx.u.wallet += c; j.chaos += 1; j.bounty += 40000; out = `A name erased. +${fmt(c)}, chaos +1, bounty +${fmt(40000)} (now ${fmt(j.bounty)} on your head)`; }
    else if (j.profession === 'blacksmith') { j.mats.ore += 2; out = 'Forged for clients. +2 ore kept as fee'; }
    else if (j.profession === 'arraymaster') { j.stones += 8*lv; out = `Set a gathering array. +${8*lv} stones`; }
    else if (j.profession === 'beastmaster') { j.cores += 3*lv; out = `Beast hunt. +${3*lv} monster cores`; }
    else if (j.profession === 'talisman') { const c=55000*lv; ctx.u.wallet+=c; out=`Sold talismans +${fmt(c)}`; }
    else if (j.profession === 'chef') { const before = j.energy; j.energy=Math.min(100,j.energy+20); j.food++; out=`Spirit feast. +${Math.floor(j.energy - before)} energy landed of +20 (cap 100), +1 food`; }
    else if (j.profession === 'miner') { j.mats.ore+=3; if(ctx.peace.rng()<0.4){j.crystals++; out='Mined +3 ore, +1 crystal';} else out='Mined +3 ore'; }
    else if (j.profession === 'herbalist') { j.mats.herbs+=3; if(ctx.peace.rng()<0.3){j.cells++; out='Gathered +3 herbs, +1 mutant cell';} else out='Gathered +3 herbs'; }
    else { j.mats.herbs += 2; out = 'Gathered for the furnace. +2 herbs'; }
    const doors = [
      ...(j.energy >= 15 ? [{ label: `🧭 Work again (${j.profession})`, id: '.profession work', why: `${profYield(j.profession, lv)} · ${profNext(j)}` }]
        : [{ label: '😴 Rest (recover energy)', id: '.rest', why: `${15 - Math.floor(j.energy)} more energy to work again` }]),
      { label: '⚒️ Jobs board', id: '.jobs', why: 'shifts with choices and events' },
      { label: '🏆 Mastery ledger', id: '.mastery', why: `${j.profession} shifts ${wm.shifts}` }];
    const wo = doorReply(`🧭 *${j.profession}* Lv${lv}: ${out}.\nWallet ${fmt(ctx.u.wallet)} · stones ${j.stones} · cores ${j.cores} · ore ${j.mats.ore} · herbs ${j.mats.herbs} · crystals ${j.crystals} · cells ${j.cells} · rep ${j.rep} · chaos ${j.chaos} · energy ${Math.floor(j.energy)} left. ${profNext(j)}:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), doors, 'Profession work — applied at once');
    wo.list.sections[0].rows = profRows(j);
    return wo;
  }
  const doors = [
    ...(j.profession && j.energy >= 15 ? [{ label: `🧭 Work as ${j.profession}`, id: '.profession work', why: `${profYield(j.profession, profLv(j))} · ${profNext(j)}` }] : []),
    ...(!j.profession ? [{ label: '🧭 Become merchant', id: '.profession merchant', why: profYield('merchant', profLv(j)) },
      { label: '🧭 Become miner', id: '.profession miner', why: profYield('miner', profLv(j)) }] : []),
    { label: '🌌 Galaxy', id: '.galaxy', why: 'cultivator, sect, roads' }];
  const out = doorReply('🧭 *PROFESSIONS* — choosing a trade is free, switching keeps prof xp; work costs 15 energy, pays by level, +20 prof xp a shift. ' +
    (j.profession ? `Yours: ${j.profession} Lv${profLv(j)} (${profNext(j)}).` : `Yours: none — no trade, no work pay until you choose (Lv${profLv(j)}, ${profNext(j)}).`) + '\n' +
    Object.entries(PROFS).map(([id, d]) => `${id}${j.profession === id ? ' · yours' : ''} — ${d} (.profession ${id} info · .profession ${id})\n   🎙️ ${profLoreOf(id)[0]}\n   At Lv${profLv(j)}, ${profYield(id, profLv(j))}.`).join('\n') +
    '\nlist-menu shows first 10 rows (WhatsApp cap); talisman (.profession talisman) and chef (.profession chef) choose by command above.\n' +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'),
    doors, '🧭 Professions — applied at once');
  out.list.sections[0].rows = profRows(j);
  return out;
}, ['job2', 'prof']);

// ── PvP duel ─────────────────────────────────────────────────────────────
const duelWall = (ctx, j, headline) => {
  const doors = [
    ...(j.energy >= 20 ? [{ label: '📋 Escort contract', id: '.mercenary escort', why: '20 energy · pay ₦120,000, rep +2' }] : []),
    { label: '📋 Contract board', id: '.contracts', why: 'paid danger, no rival needed' },
    { label: '🧘 Cultivator card', id: '.cultivator', why: `your power ${jPower(ctx.u)} · realm, qi, doors` }];
  return doorReply(`${headline}⚔️ *DUEL* — tag a cultivator who has played: .duel @user (or reply to their message with .duel). It costs 15 energy (you have ${Math.floor(j.energy)}${j.energy < 15 ? ` — ${15 - Math.floor(j.energy)} more before a duel opens` : ''}); both roll power ×0.7–1.4, winner takes 5% of the loser's wallet (max ₦200,000) and +1 rep. Your power ${jPower(ctx.u)} · wallet ${fmt(ctx.u.wallet)} · rep ${j.rep}:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Duel — doors that work now');
};
cmd('duel', 'jianghu', 'Duel another cultivator @user', ctx => {
  const j = ensureJ(ctx.u);
  if (ctx.args.length > 1)
    return duelWall(ctx, j, `⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing fought, no energy or stake spent:\n`);
  if (ctx.mentions[0] === ctx.from)
    return duelWall(ctx, j, '⚔️ You cannot duel yourself — nothing fought, no energy or stake spent:\n');
  if (ctx.botJid && ctx.mentions[0] === ctx.botJid)
    return duelWall(ctx, j, '⚔️ Peace itself cannot be dueled — nothing fought, no energy or stake spent:\n');
  const t = ctx.mentions[0] ? existingOperative(ctx.peace, ctx.mentions[0]) : null;
  if (ctx.mentions[0] && !t)
    return duelWall(ctx, j, '⚔️ That cultivator has no account yet — they have not played, so nothing was done. Their own first command creates their account:\n');
  if (!t) return duelWall(ctx, j, '');
  const tj = ensureJ(t);
  if (!spendEnergy(j, 15)) return energyGate(ctx.u, j, 15, 'Duel');
  const myPow = jPower(ctx.u), theirPow = jPower(t);
  const a = myPow * (0.7 + ctx.peace.rng() * 0.7), b = theirPow * (0.7 + ctx.peace.rng() * 0.7);
  j.duels++; tj.duels++; quest(ctx.u, 'duel');
  const [winner, loser] = a > b ? [ctx.u, t] : [t, ctx.u];
  const rawStake = Math.round(loser.wallet * 0.05);
  const stake = Math.min(200000, rawStake);
  loser.wallet -= stake; winner.wallet += stake;
  const wj = ensureJ(winner); wj.rep += 1;
  const lore = jReceiptLore('duel', 'Duel another cultivator @user', '', ctx.u);
  const doors = [
    ...(j.energy >= 20 ? [{ label: '📋 Escort contract', id: '.mercenary escort', why: '20 energy · pay ₦120,000, rep +2' }] : []),
    ...(j.energy >= 10 ? [{ label: '🧘 Cultivate', id: '.cultivate', why: '10 energy · qi toward the gate' }]
      : [{ label: '😴 Rest (recover energy)', id: '.rest', why: `${Math.floor(j.energy)} energy left` }]),
    { label: '🎨 Photoreal art', id: lore.art, why: 'the duel, painted' }];
  return doorReply(`⚔️ *DUEL* ${ctx.u.name} (${realmName(j)}, pow ${myPow}, roll ${Math.round(a)}) vs ${t.name} (${realmName(tj)}, pow ${theirPow}, roll ${Math.round(b)}) — ${winner === ctx.u ? 'won' : 'lost'} by ${Math.abs(Math.round(a) - Math.round(b))} on the roll.\n` +
    `🏆 *${winner.name}* takes ${fmt(stake)} (5% of ${loser.name}'s wallet${rawStake > 200000 ? ', capped at ₦200,000' : ''}) and +1 rep (now ${wj.rep}). ` +
    `Wallets: ${ctx.u.name} ${fmt(ctx.u.wallet)} · ${t.name} ${fmt(t.wallet)}. Energy ${Math.floor(j.energy)} left; tag ${t.name} again (.duel @${t.name}, 15 energy) for a rematch:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\\w]+/, '')} — ${d.why}`).join('\n') + `\n🎙️ ${lore.story}`,
    doors, 'Duel — doors that work now');
}, ['pvp', 'challenge']);

// ── Season pass & VIP ────────────────────────────────────────────────────
const passReward = (fromLv, toLv) => {
  let stones = 0, cash = 0;
  for (let lv = fromLv + 1; lv <= toLv; lv++) { stones += lv * 5; cash += lv * 20000; }
  return { stones, cash };
};
const passReply = (ctx, j, headline = '') => {
  const level = 1 + Math.floor(j.passXp / 100);
  const toNext = level * 100 - j.passXp;
  const wait = passReward(j.passClaimed, level);
  const nextR = passReward(level, level + 1);
  const q = Object.entries(j.quests).map(([k, v]) => `${k} ×${v}`).join(' · ') || 'none yet';
  const doors = [
    ...(j.passClaimed < level ? [{ label: `🎟️ Claim +${wait.stones} stones + ${fmt(wait.cash)}`, id: '.pass claim',
      why: `free rewards to Lv${level}, applied at once` }] : []),
    { label: '📖 Story', id: '.story', why: '+10 pass xp a choice' },
    ...(j.energy >= 20 ? [{ label: '📋 Escort contract', id: '.mercenary escort', why: '20 energy · +10 pass xp' }]
      : [{ label: '🌌 Galaxy', id: '.galaxy', why: 'cultivator, sect, roads' }])];
  return doorReply(`${headline}🎟️ *SEASON 1 PASS (free)* Lv${level} · xp ${j.passXp} · ${toNext} xp to Lv${level + 1} (next reward +${nextR.stones} stones, +${fmt(nextR.cash)}) · claimed to Lv${j.passClaimed}` +
    `${j.passClaimed < level ? `\n💰 Waiting now: +${wait.stones} stones and +${fmt(wait.cash)} — .pass claim takes it.` : '\nNothing waiting — every earned level is claimed.'}` +
    `\nQuests done: ${q} (each quest pays +10 pass xp) · stones ${j.stones} · wallet ${fmt(ctx.u.wallet)} · 👑 VIP dormant, not for sale (status/convenience later, never power):\n` +
    doors.map(d => `• ${d.label.replace(/^[^\\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Season pass — applied at once');
};
cmd('pass', 'jianghu', 'Free season pass & quests (VIP dormant)', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const level = 1 + Math.floor(j.passXp / 100);
  if (['claim', 'vip', 'chest', 'status'].includes(sub) && ctx.args.length > 1)
    return passReply(ctx, j, `⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing claimed:\n`);
  if (sub === 'claim') {
    if (j.passClaimed >= level)
      return passReply(ctx, j, `🎟️ Nothing to claim yet — Lv${level} is fully claimed:\n`);
    const { stones, cash } = passReward(j.passClaimed, level);
    const fromLv = j.passClaimed;
    j.passClaimed = level; j.stones += stones; ctx.u.wallet += cash;
    return passReply(ctx, j, `🎟️ *Pass rewards claimed* Lv${fromLv + 1}–${level}: +${stones} stones (now ${j.stones}), +${fmt(cash)} (wallet ${fmt(ctx.u.wallet)}):\n`);
  }
  if (sub === 'vip' || sub === 'chest')
    return passReply(ctx, j, '👑 VIP is dormant — not for sale, nothing spent. Play, love the world first; VIP comes later as status/convenience, never power. The free pass meanwhile:\n');
  if (sub && sub !== 'status')
    return passReply(ctx, j, `⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. The free season pass:\n`);
  return passReply(ctx, j);
}, ['vip', 'seasonpass']);

// ── Arcade ───────────────────────────────────────────────────────────────
// Scene-delta38: every arcade wall names exact odds, wallet
// landing and net; doors only bet what the wallet can cover
// (never a dead fixed ₦10,000), earn doors when it cannot.
const ARCADE_MIN = 100;
const WHEEL_SEG = [[0,'💀 Bust'],[0,'💀 Bust'],[0.5,'Half back'],[0.5,'Half back'],[1,'Money back'],[1.5,'Nice'],[2,'Double'],[5,'JACKPOT slice']]; // EV 0.94x — house edge, no mint
const WHEEL_ODDS = 'wheel: bust 2 of 8 · half back 2 of 8 · money back, 1.5×, 2×, 5× jackpot 1 of 8 each — expected return 0.94× (94%)';
const BJ_ODDS = 'blackjack: natural pays 2.5× total, win 2×, push returns the bet, dealer stands on 17';
const netText = (win, bet) => win > bet ? `profit +${fmt(win - bet)}`
  : win < bet ? `lost -${fmt(bet - win)}` : 'bet returned, net ₦0';
const affordBet = ctx => Math.min(10000, Math.floor(ctx.u.wallet) || 0);
const earnDoors = ctx => {
  const j = ensureJ(ctx.u), doors = [];
  if (j.energy >= 20) doors.push({ label: '📋 Escort contract (pay ₦120,000)', id: '.mercenary escort', why: 'danger 2 · 20 energy · victory pays' });
  if (j.energy >= 12) doors.push({ label: '⚔️ Hunt (victory pays)', id: '.explore', why: '12 energy · loot by region danger' });
  if (!doors.length) doors.push({ label: '🛌 Rest & recover', id: '.rest', why: `energy ${Math.floor(j.energy)} — contracts/hunts need 12–20` });
  doors.push({ label: '🎰 Arcade hub', id: '.arcade', why: 'odds and live games' });
  return doors;
};
const betDoors = (ctx, only) => {
  const bet = affordBet(ctx);
  if (bet < ARCADE_MIN) return earnDoors(ctx);
  const all = [
    { label: `💣 Mines ${fmt(bet)}`, id: `.mines ${bet}`, why: '3 bombs in 25 · first pick 12% bomb risk · cash out anytime' },
    { label: `🎡 Wheel ${fmt(bet)}`, id: `.wheel ${bet}`, why: 'expected return 0.94× · jackpot slice 5× (1 of 8)' },
    { label: `🃏 Blackjack ${fmt(bet)}`, id: `.blackjack ${bet}`, why: 'natural 2.5× · win 2× · push returns bet' }];
  return only ? all.filter(d => d.id.startsWith('.' + only + ' ')) : all;
};
// Bet wall: under-minimum and short-wallet name exact missing
// and only doors that work now; nothing is bet.
const betWall = (ctx, name, bet, usage, why) => {
  const wallet = Math.floor(ctx.u.wallet) || 0;
  if (bet >= ARCADE_MIN && wallet < bet)
    return cashGate(ctx.u, ensureJ(ctx.u), bet, `A ${fmt(bet)} ${name} bet`,
      `.${name} ${bet}`, `${why}. Nothing bet.`);
  const doors = betDoors(ctx, name);
  return doorReply(
    `🎰 *${name} bet wall* — minimum bet ${fmt(ARCADE_MIN)}, wallet ${fmt(wallet)}` +
    (bet > 0 && bet < ARCADE_MIN ? `; your ${fmt(bet)} sits ${fmt(ARCADE_MIN - bet)} under the minimum` : '') +
    (wallet < ARCADE_MIN ? `; ${fmt(ARCADE_MIN - wallet)} more reaches the minimum` : '') +
    `. ${why}. Nothing bet. Usage: ${usage}:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Arcade — applied at once');
};
const validMines = g => g && Number.isFinite(g.bet) && Array.isArray(g.bombs) && Array.isArray(g.picked);
const validBj = g => g && Number.isFinite(g.bet) && Array.isArray(g.hand) && Array.isArray(g.dealer);
const minesBoard = game => Array.from({ length: 25 }, (_, i) => game.picked.includes(i + 1) ? '💎' : '⬜')
  .reduce((rows, c, i) => (i % 5 === 0 ? [...rows, c] : [...rows.slice(0, -1), rows.at(-1) + c]), []).join('\n');
const minesCash = game => Math.round(game.bet * (Number.isFinite(game.mult) ? game.mult : 1));
const minesRisk = game => {
  const left = 25 - game.picked.length;
  return left > 0 ? `${game.bombs.length} of ${left} (${Math.round(game.bombs.length / left * 1000) / 10}%)` : 'none';
};
const minesState = game =>
  `bet ${fmt(game.bet)} · ${game.picked.length} pick(s) · ${game.bombs.length} bombs hidden · ` +
  `cash out now ${fmt(minesCash(game))} (${game.mult}×, ${netText(minesCash(game), game.bet)}) · next pick bomb risk ${minesRisk(game)}`;
const minesDoors = game => [
  { label: `💰 Cash out ${fmt(minesCash(game))}`, id: '.mines cashout', why: `${game.mult}× · ${netText(minesCash(game), game.bet)}` },
  { label: '🎰 Arcade hub', id: '.arcade', why: 'odds and live games' }];
cmd('arcade', 'arcade', 'Arcade hub: mines, wheel, blackjack', ctx => {
  const tr = trailing(ctx, 0, 'done', '.arcade'); if (tr) return tr;
  const g = ctx.peace.db.games?.[ctx.chat] || {};
  const mines = g['mines:' + ctx.from], bj = g['bj:' + ctx.from];
  const live = [];
  if (validMines(mines)) live.push(`💣 Live mines: ${minesState(mines)}`);
  if (validBj(bj)) live.push(`🃏 Live blackjack: bet ${fmt(bj.bet)} · you ${bj.hand.join(' ')} (${handVal(bj.hand)}) vs dealer shows ${bj.dealer[0]}`);
  const doors = validMines(mines) ? minesDoors(mines)
    : validBj(bj) ? [{ label: '🃏 Hit', id: '.hit', why: `you ${handVal(bj.hand)}, ${21 - handVal(bj.hand)} to 21` },
        { label: '✋ Stand', id: '.stand', why: `dealer shows ${bj.dealer[0]}, stands on 17` }]
    : betDoors(ctx);
  return doorReply(
    `🎰 *PEACE ARCADE* — wallet ${fmt(ctx.u.wallet)} · minimum bet ${fmt(ARCADE_MIN)}\n` +
    `💣 Mines: 25 tiles, 1–20 bombs, multiplier climbs per safe pick, cash out anytime (.mines <bet> [mines])\n` +
    `🎡 ${WHEEL_ODDS} (.wheel <bet>)\n🃏 ${BJ_ODDS} (.blackjack <bet>, then .hit/.stand)\n` +
    `🎲 .dice · .slots <bet> · .ttt · .trivia` +
    (live.length ? `\n${live.join('\n')}` : '') +
    `\nDoors bet only what your wallet covers:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Arcade — applied at once');
}, ['casino']);
cmd('mines', 'arcade', 'Mines: bet, pick tiles, cash out', ctx => {
  const g = ctx.peace.db.games[ctx.chat] ??= {};
  const key = 'mines:' + ctx.from, sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'pick' || sub === 'cashout') {
    const tr = trailing(ctx, sub === 'pick' ? 2 : 1, sub === 'pick' ? 'played' : 'cashed', sub === 'pick' ? '.mines pick <1-25>' : '.mines cashout'); if (tr) return tr;
    const game = g[key];
    if (!validMines(game)) {
      const doors = betDoors(ctx, 'mines');
      return doorReply(`💣 *No live mines game* — nothing ${sub === 'pick' ? 'picked' : 'cashed'}. Wallet ${fmt(ctx.u.wallet)}, minimum bet ${fmt(ARCADE_MIN)}; 3 bombs in 25 is a 12% first-pick bomb risk, cash out anytime:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'), doors, 'Mines — applied at once');
    }
    if (sub === 'cashout') {
      const win = minesCash(game); ctx.u.wallet += win; delete g[key];
      const doors = betDoors(ctx);
      return doorReply(`💰 *Cashed out ${fmt(win)}* (${game.mult}× on ${fmt(game.bet)}, ${netText(win, game.bet)}). Wallet ${fmt(ctx.u.wallet)}:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'), doors, 'Arcade — applied at once');
    }
    // Arcade-door coherence: partial tiles (1abc/1.9/01/+1) acted
    // as tile 1 and could boom a live game.
    if (!/^[1-9]\d*$/.test(ctx.args[1] || '')) {
      const doors = minesDoors(game);
      return doorReply(`⚠️ Unknown “${String(ctx.args[1] ?? '').slice(0, 40)}” — nothing picked. Live game: ${minesState(game)}. Usage: .mines pick <1-25>:\n${minesBoard(game)}`, doors, 'Mines — applied at once');
    }
    const tile = parseInt(ctx.args[1]);
    if (!(tile >= 1 && tile <= 25) || game.picked.includes(tile)) {
      const doors = minesDoors(game);
      return doorReply(`💣 *Pick a fresh tile 1-25* — tile ${tile} is ${game.picked.includes(tile) ? 'already picked' : 'off the board'}, nothing picked. Live game: ${minesState(game)}:\n${minesBoard(game)}`, doors, 'Mines — applied at once');
    }
    if (game.bombs.includes(tile)) { delete g[key];
      const doors = betDoors(ctx);
      return doorReply(`💥 *BOOM on tile ${tile}* — lost -${fmt(game.bet)}, bombs were ${game.bombs.join(', ')}. Wallet ${fmt(ctx.u.wallet)}:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'), doors, 'Arcade — applied at once'); }
    game.picked.push(tile);
    const safe = 25 - game.bombs.length, board = minesBoard(game);
    if (game.picked.length === safe) {
      // Board cleared: the old formula divided by (safe - picked)
      // = 0 here — mult Infinity, cashout ₦∞, wallet ∞. Pay the
      // finite completion multiplier and close the game.
      game.mult = Math.round(game.mult * (game.bombs.length + 1) * 0.97 * 100) / 100;
      const win = Math.round(game.bet * game.mult);
      ctx.u.wallet += win; delete g[key];
      const doors = betDoors(ctx);
      return doorReply(`💎 *Board cleared!* Every safe tile picked · paid ${fmt(win)} (${game.mult}× on ${fmt(game.bet)}, ${netText(win, game.bet)}). Wallet ${fmt(ctx.u.wallet)}:\n${board}\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'), doors, 'Arcade — applied at once');
    }
    game.mult = Math.round(game.mult * (safe - game.picked.length + 1) / (safe - game.picked.length) * 0.97 * 100) / 100 || 1;
    const doors = minesDoors(game);
    return doorReply(`💎 *Safe!* Tile ${tile} held. Live game: ${minesState(game)}.\n${board}\nPick another tile (.mines pick <n>) at that bomb risk, or take the cash:`, doors, 'Mines — applied at once');
  }
  const tr = trailing(ctx, 2, 'bet', '.mines <bet> [mines 1-20]'); if (tr) return tr;
  if (ctx.args[0] && !/^\d+$/.test(ctx.args[0])) {
    const doors = betDoors(ctx, 'mines');
    return doorReply(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing bet. Wallet ${fmt(ctx.u.wallet)}, minimum ${fmt(ARCADE_MIN)}; 3 bombs in 25 is a 12% first-pick bomb risk. Usage: .mines <bet> [mines 1-20] · .mines pick <1-25> · .mines cashout:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'), doors, 'Mines — applied at once');
  }
  const bet = /^\d+$/.test(ctx.args[0] || '') ? parseInt(ctx.args[0]) : 0;
  if (ctx.args[1] !== undefined && !/^\d+$/.test(ctx.args[1])) {
    const doors = betDoors(ctx, 'mines');
    return doorReply(`⚠️ Usage: .mines <bet> [mines 1-20] — '${String(ctx.args[1]).slice(0, 40)}' is not a mine count. Nothing bet, wallet ${fmt(ctx.u.wallet)}:`, doors, 'Mines — applied at once');
  }
  const mines = ctx.args[1] === undefined ? 3 : parseInt(ctx.args[1]);
  if (mines < 1 || mines > 20) {
    const doors = betDoors(ctx, 'mines');
    return doorReply(`⚠️ Usage: .mines <bet> [mines 1-20] — ${mines} is outside 1-20. Nothing bet, wallet ${fmt(ctx.u.wallet)}; more bombs climb the multiplier faster and raise every pick's bomb risk:`, doors, 'Mines — applied at once');
  }
  if (validMines(g[key])) {
    const doors = minesDoors(g[key]);
    return doorReply(`💣 *Mines game already live* — nothing bet. Live game: ${minesState(g[key])}. Finish it first:\n${minesBoard(g[key])}`, doors, 'Mines — applied at once');
  }
  if (bet < ARCADE_MIN || ctx.u.wallet < bet)
    return betWall(ctx, 'mines', bet, '.mines <bet> [mines 1-20]',
      `${mines} bombs in 25 tiles is a ${Math.round(mines / 25 * 1000) / 10}% first-pick bomb risk; the multiplier climbs per safe pick and cashing out now returns the bet`);
  ctx.u.wallet -= bet;
  const tiles = Array.from({ length: 25 }, (_, i) => i + 1);
  for (let i = tiles.length - 1; i > 0; i--) { const k = Math.floor(ctx.peace.rng() * (i + 1)); [tiles[i], tiles[k]] = [tiles[k], tiles[i]]; }
  const bombs = new Set(tiles.slice(0, mines));
  g[key] = { bet, bombs: [...bombs], picked: [], mult: 1 };
  const doors = minesDoors(g[key]);
  return doorReply(`💣 *Mines started:* bet ${fmt(bet)}, ${mines} bombs in 25 tiles (${25 - mines} safe). Wallet left ${fmt(ctx.u.wallet)}. First pick bomb risk ${minesRisk(g[key])}; cash out now returns ${fmt(bet)} (1×), each safe pick climbs the multiplier.\nPick: .mines pick <1-25> · cash out anytime:`, doors, 'Mines — applied at once');
});
cmd('wheel', 'arcade', 'Fortune wheel', ctx => {
  const tr = trailing(ctx, 1, 'played', '.wheel <bet>'); if (tr) return tr;
  if (ctx.args[0] && !/^\d+$/.test(ctx.args[0])) {
    const doors = betDoors(ctx, 'wheel');
    return doorReply(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing bet. Wallet ${fmt(ctx.u.wallet)}, minimum ${fmt(ARCADE_MIN)}; ${WHEEL_ODDS}. Usage: .wheel <bet>:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'), doors, 'Wheel — applied at once');
  }
  const bet = /^\d+$/.test(ctx.args[0] || '') ? parseInt(ctx.args[0]) : 0;
  if (bet < ARCADE_MIN || ctx.u.wallet < bet)
    return betWall(ctx, 'wheel', bet, '.wheel <bet>', WHEEL_ODDS);
  ctx.u.wallet -= bet;
  const [mult, label] = WHEEL_SEG[Math.floor(ctx.peace.rng() * WHEEL_SEG.length)];
  const win = Math.round(bet * mult); ctx.u.wallet += win;
  const doors = betDoors(ctx);
  return doorReply(`🎡 *Wheel spins… ${label}* ${mult}× on ${fmt(bet)} → paid ${fmt(win)} (${netText(win, bet)}). Wallet ${fmt(ctx.u.wallet)}. The wheel returns 0.94× on average — the house edge is the price of the jackpot slice:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'), doors, 'Arcade — applied at once');
});
const cardVal = c => c === 'A' ? 11 : 'KQJ'.includes(c) ? 10 : parseInt(c);
const handVal = h => { let v = h.reduce((s, c) => s + cardVal(c), 0), aces = h.filter(c => c === 'A').length;
  while (v > 21 && aces--) v -= 10; return v; };
function drawCard(ctx) { return ['A','2','3','4','5','6','7','8','9','10','J','Q','K'][Math.floor(ctx.peace.rng() * 13)]; }
const bjDoors = game => {
  const v = handVal(game.hand);
  const bust = ['A','2','3','4','5','6','7','8','9','10','J','Q','K']
    .filter(c => handVal([...game.hand, c]) > 21).length;
  return [{ label: '🃏 Hit', id: '.hit', why: `you ${v}, ${21 - v} to 21 · ${bust} of 13 ranks bust you` },
    { label: '✋ Stand', id: '.stand', why: `dealer shows ${game.dealer[0]} and stands on 17 · win pays 2×` }];
};
const bjState = game => `bet ${fmt(game.bet)} · you ${game.hand.join(' ')} (${handVal(game.hand)}, ${21 - handVal(game.hand)} to 21) vs dealer shows ${game.dealer[0]}`;
const bjNoLive = ctx => {
  const doors = betDoors(ctx, 'blackjack');
  return doorReply(`🃏 *No blackjack game* — nothing played. Wallet ${fmt(ctx.u.wallet)}, minimum bet ${fmt(ARCADE_MIN)}; ${BJ_ODDS}:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'), doors, 'Blackjack — applied at once');
};
const bjDone = (ctx, head, win, bet) => {
  const doors = betDoors(ctx);
  return doorReply(`${head} Wallet ${fmt(ctx.u.wallet)}:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'), doors, 'Arcade — applied at once');
};
cmd('blackjack', 'arcade', 'Blackjack vs the house', ctx => {
  const tr = trailing(ctx, 1, 'bet', '.blackjack <bet>'); if (tr) return tr;
  if (ctx.args[0] && !/^\d+$/.test(ctx.args[0])) {
    const doors = betDoors(ctx, 'blackjack');
    return doorReply(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing bet. Wallet ${fmt(ctx.u.wallet)}, minimum ${fmt(ARCADE_MIN)}; ${BJ_ODDS}. Usage: .blackjack <bet>:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'), doors, 'Blackjack — applied at once');
  }
  const g = ctx.peace.db.games[ctx.chat] ??= {}, key = 'bj:' + ctx.from;
  const bet = /^\d+$/.test(ctx.args[0] || '') ? parseInt(ctx.args[0]) : 0;
  if (validBj(g[key])) {
    const doors = bjDoors(g[key]);
    return doorReply(`🃏 *Blackjack already live* — nothing bet. Live game: ${bjState(g[key])}. Finish it first:`, doors, 'Blackjack — applied at once');
  }
  if (bet < ARCADE_MIN || ctx.u.wallet < bet)
    return betWall(ctx, 'blackjack', bet, '.blackjack <bet>', BJ_ODDS);
  ctx.u.wallet -= bet;
  g[key] = { bet, hand: [drawCard(ctx), drawCard(ctx)], dealer: [drawCard(ctx), drawCard(ctx)] };
  const v = handVal(g[key].hand);
  if (v === 21) { const win = Math.round(bet * 2.5); ctx.u.wallet += win; const hand = g[key].hand.join(' '); delete g[key];
    return bjDone(ctx, `🃏 *BLACKJACK!* ${hand} — paid ${fmt(win)} (2.5× on ${fmt(bet)}, ${netText(win, bet)}).`, win, bet); }
  const doors = bjDoors(g[key]);
  return doorReply(`🃏 *You: ${g[key].hand.join(' ')} (${v}, ${21 - v} to 21)* · dealer shows ${g[key].dealer[0]} · bet ${fmt(bet)}, wallet left ${fmt(ctx.u.wallet)}. Win pays 2×, push returns the bet:`, doors, 'Blackjack — applied at once');
}, ['bj']);
cmd('hit', 'arcade', 'Blackjack: take a card', ctx => {
  const tr = trailing(ctx, 0, 'played', '.hit'); if (tr) return tr;
  const g = ctx.peace.db.games[ctx.chat] ??= {}, key = 'bj:' + ctx.from, game = g[key];
  if (!validBj(game)) return bjNoLive(ctx);
  game.hand.push(drawCard(ctx));
  const v = handVal(game.hand);
  if (v > 21) { const bet = game.bet, hand = game.hand.join(' '); delete g[key];
    return bjDone(ctx, `🃏 ${hand} (${v}) — *bust*, lost -${fmt(bet)}.`, 0, bet); }
  const doors = bjDoors(game);
  return doorReply(`🃏 *You: ${game.hand.join(' ')} (${v}, ${21 - v} to 21)* · dealer shows ${game.dealer[0]} · bet ${fmt(game.bet)} still riding, win pays ${fmt(game.bet * 2)}:`, doors, 'Blackjack — applied at once');
});
cmd('stand', 'arcade', 'Blackjack: stand', ctx => {
  const tr = trailing(ctx, 0, 'played', '.stand'); if (tr) return tr;
  const g = ctx.peace.db.games[ctx.chat] ??= {}, key = 'bj:' + ctx.from, game = g[key];
  if (!validBj(game)) return bjNoLive(ctx);
  while (handVal(game.dealer) < 17) game.dealer.push(drawCard(ctx));
  const v = handVal(game.hand), d = handVal(game.dealer), bet = game.bet;
  const you = game.hand.join(' '), dealer = game.dealer.join(' '); delete g[key];
  if (d > 21 || v > d) { const win = bet * 2; ctx.u.wallet += win;
    return bjDone(ctx, `🃏 You ${you} (${v}) vs dealer ${dealer} (${d}) — *win ${fmt(win)}* (2× on ${fmt(bet)}, ${netText(win, bet)}).`, win, bet); }
  if (v === d) { ctx.u.wallet += bet;
    return bjDone(ctx, `🃏 *Push at ${v}* — you ${you} vs dealer ${dealer}. Bet ${fmt(bet)} returned, net ₦0.`, bet, bet); }
  return bjDone(ctx, `🃏 You ${you} (${v}) vs dealer ${dealer} (${d}) — *house wins*, lost -${fmt(bet)}.`, 0, bet);
});

// ── Cultivation Online pack: dual world, auction, cores, servants ───────
cmd('vrmmo', 'jianghu', 'Dual world: login/logout VR cultivation world', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub && !['login', 'logout'].includes(sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .vrmmo [login|logout]`);
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .vrmmo ${sub}`);
  const gain = Math.max(0, Math.min(30, 100 - Math.floor(j.energy)));
  if (sub === 'login') {
    if (j.world === 'vr') {
      const doors = [{ label: '🏛️ Auction house', id: '.auction', why: 'lots open at ₦800,000' },
        { label: '🕶️ Logout to real world', id: '.vrmmo logout', why: 'power carried over' }];
      return doorReply(
        `🕶️ *Already in the VR cultivation world* — login energy was ` +
        `already claimed, no second +30. Energy ${Math.floor(j.energy)}/100; ` +
        `VR doors now:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
        doors, 'VR world — applied at once');
    }
    const before = Math.floor(j.energy);
    j.world = 'vr'; j.energy = Math.min(100, j.energy + 30);
    const doors = [{ label: '🌌 Galaxy hub', id: '.galaxy', why: 'sects, realms, next gate' },
      { label: '🏛️ Auction house', id: '.auction', why: 'lots open at ₦800,000' },
      { label: '🕶️ Logout', id: '.vrmmo logout', why: 'back to real world' }];
    return doorReply(
      `🕶️ *LOGIN — Galaxy.* Body sleeps, soul cultivates. Energy ` +
      `${before} → ${Math.floor(j.energy)}/100 (+${gain} energy of the +30 login grant). ` +
      `Real-world wealth and VR power feed each other:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors, 'VR world — applied at once');
  }
  if (sub === 'logout') {
    if (j.world !== 'vr') {
      const doors = [{ label: `🕶️ Login (+${gain} energy)`, id: '.vrmmo login',
        why: `energy ${Math.floor(j.energy)} → ${Math.floor(j.energy) + gain}/100` }];
      return doorReply(
        `🕶️ *Already in the real world* — no VR session to leave. ` +
        `Realm ${realmName(j)}, power ${jPower(ctx.u)} rides with you; login grants +${gain} energy now:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
        doors, 'Dual world — applied at once');
    }
    j.world = 'real';
    const doors = [{ label: `🕶️ Login again (+${gain} energy)`, id: '.vrmmo login',
        why: `energy ${Math.floor(j.energy)} → ${Math.floor(j.energy) + gain}/100` },
      { label: '🏆 Wealth leaderboard', id: '.forbes', why: 'real-world rank' }];
    return doorReply(
      `🕶️ *Logout — real world.* Realm ${realmName(j)}, power ${jPower(ctx.u)} ` +
      `carried over, energy ${Math.floor(j.energy)}/100. The line blurs every day:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors, 'Dual world — applied at once');
  }
  const inVr = j.world === 'vr';
  const doors = inVr
    ? [{ label: '🏛️ Auction house', id: '.auction', why: 'lots open at ₦800,000' },
       { label: '🌌 Galaxy hub', id: '.galaxy', why: 'sects, realms, next gate' },
       { label: '🕶️ Logout to real world', id: '.vrmmo logout', why: 'power carried over' }]
    : [{ label: `🕶️ Login (+${gain} energy)`, id: '.vrmmo login',
         why: `energy ${Math.floor(j.energy)} → ${Math.floor(j.energy) + gain}/100` },
       { label: '🏆 Wealth leaderboard', id: '.forbes', why: 'real-world rank' }];
  return doorReply(
    `🕶️ *DUAL WORLD* — you are in the *${inVr ? 'VR cultivation world' : 'real world'}*, ` +
    `energy ${Math.floor(j.energy)}/100, realm ${realmName(j)}, power ${jPower(ctx.u)}. ` +
    (inVr ? 'VR holds sects, auctions, monster cores and hidden quests.'
      : `Login lands +${gain} energy (of the +30 grant, capped at 100) and opens VR auctions/cores.`) +
    `\n` + doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Dual world — applied at once');
}, ['login', 'dualworld']);
const AUCTION = [
  { id:'manual', name:'Heaven-Tier Sword Manual', base:800000, why:'+300 qi on the hammer', fx:(j,u)=>{gainQi(u,300);} },
  { id:'core', name:'Nascent Soul Monster Core', base:1500000, why:'+50 monster cores', fx:j=>{j.cores+=50;} },
  { id:'treasure', name:'Refining Treasure: Starfall Hammer', base:2500000, why:'+20 ore for the forge', fx:j=>{j.mats.ore+=20;} },
  { id:'servant', name:'Golden Core Servant Contract', base:4000000, why:'power 220 servant signs', fx:j=>{j.servants.push({name:'Auction Servant',power:220,level:1});} },
];
cmd('auction', 'jianghu', 'Auction house + VIP room bidding', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'bid') {
    const tr = trailing(ctx, 3, 'bid', '.auction bid <id> <amount>'); if (tr) return tr;
    const item = AUCTION.find(a => a.id === (ctx.args[1] || '').toLowerCase());
    if (!item && ctx.args[1])
      return R(`⚠️ Unknown “${String(ctx.args[1]).slice(0, 40)}” — nothing bid. Usage: .auction bid <${AUCTION.map(a=>a.id).join('|')}> <amount>`);
    if (!item || !/^[1-9]\d{0,14}$/.test(ctx.args[2] || ''))
      return R(`Usage: .auction bid <${AUCTION.map(a=>a.id).join('|')}> <amount> — “${String(ctx.args[2] ?? '').slice(0, 40)}” is not an amount. Nothing bid.`);
    const bid = parseInt(ctx.args[2]);
    const rival = Math.round(item.base * (1.1 + ctx.peace.rng() * 0.9));
    if (bid < item.base) return cashGate(ctx.u, j, item.base,
      `Opening bid on ${item.name}`, `.auction bid ${item.id} ${item.base}`,
      `Your ${fmt(bid)} sits ${fmt(item.base - bid)} under the opening; the lot pays ${item.why}.`);
    if (ctx.u.wallet < bid) return cashGate(ctx.u, j, bid,
      `Your bid on ${item.name}`, `.auction bid ${item.id} ${bid}`,
      `The lot pays ${item.why}; a bid only leaves the wallet on the hammer.`);
    if (bid <= rival) {
      const next = rival + 1;
      if (ctx.u.wallet < next) return cashGate(ctx.u, j, next,
        `Outbidding the masked elder on ${item.name}`, `.auction bid ${item.id} ${next}`,
        `The elder holds ${fmt(rival)}; ${fmt(next)} takes the lot (${item.why}).`);
      const doors = [{ label: `🔨 Bid ${fmt(next)}`, id: `.auction bid ${item.id} ${next}`,
          why: `${fmt(next - bid)} more than your ${fmt(bid)} · ${item.why}` },
        { label: '🏛️ Auction floor', id: '.auction', why: 'other lots, exact openings' }];
      return doorReply(
        `🔨 *Outbid on ${item.name}* — a masked elder bids ${fmt(rival)}, ` +
        `${fmt(rival - bid)} over your ${fmt(bid)}. Bid ${fmt(next)} ` +
        `(${fmt(next - bid)} more) and the hammer falls for ${item.why}; wallet ${fmt(ctx.u.wallet)} covers it:
` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
        doors, 'Outbid — applied at once');
    }
    ctx.u.wallet -= bid; item.fx(j, ctx.u); quest(ctx.u, 'auction');
    return R(`🔨 *SOLD* — ${item.name} for ${fmt(bid)}. Wealth rank check: .forbes`, ['.forbes', '.galaxy']);
  }
  if (sub) return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing bid. Usage: .auction · .auction bid <id> <amount>`);
  const wallet = Math.max(0, Math.floor(ctx.u.wallet) || 0);
  const doors = [];
  for (const a of AUCTION) if (wallet >= a.base) doors.push(
    { label: `🔨 Bid ${a.id} opening ${fmt(a.base)}`, id: `.auction bid ${a.id} ${a.base}`,
      why: `${a.why} · elders bid 1.1–2× opening` });
  if (!doors.length) {
    const r = REGIONS[j.region] || REGIONS.qinghe;
    if (j.energy >= 20) doors.push({ label: '📋 Escort contract (pay ₦120,000)', id: '.mercenary escort',
      why: 'danger 2 · 20 energy · victory pays' });
    if (j.energy >= 12) doors.push({ label: `⚔️ Hunt ${r.name} (+${fmt(r.danger * 25000)})`, id: '.explore',
      why: `victory pays +${fmt(r.danger * 25000)} · 12 energy` });
    if (!doors.length) doors.push({ label: '📋 Contract board', id: '.contracts',
      why: 'contracts pay ₦120,000–₦1,200,000' });
  }
  const cheapest = AUCTION[0];
  return doorReply(
    `🏛️ *AUCTION HOUSE* — floor open, wallet ${fmt(wallet)}` +
    (wallet < cheapest.base ? `, ${fmt(cheapest.base - wallet)} more to the cheapest opening` : ', opening bids in hand') +
    `; masked elders answer 1.1–2× opening, so the hammer wants more than the floor:\n` +
    AUCTION.map(a => `• ${a.id} — ${a.name} · opens ${fmt(a.base)} · ${a.why}` +
      (wallet < a.base ? ` · ${fmt(a.base - wallet)} more` : ' · ready')).join('\n') +
    `\n` + doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Auction — applied at once');
}, ['bid']);
cmd('cores', 'jianghu', 'Monster cores: absorb for qi/system XP', ctx => {
  const j = ensureJ(ctx.u);
  if ((ctx.args[0] || '').toLowerCase() === 'absorb') {
    const tr = trailing(ctx, 2, 'absorbed', '.cores absorb [n]'); if (tr) return tr;
    if (ctx.args[1] !== undefined && !/^[1-9]\d{0,9}$/.test(ctx.args[1]))
      return R(`⚠️ “${String(ctx.args[1]).slice(0, 40)}” is not a count — nothing absorbed. Usage: .cores absorb [n]`);
    const n = Math.min(j.cores, ctx.args[1] === undefined ? j.cores : parseInt(ctx.args[1]));
    if (n <= 0) return coreGate(j, 1, 'Absorbing a monster core (+15 qi, +8 system XP each)', '.cores absorb');
    j.cores -= n; gainQi(ctx.u, n * 15); sysGain(ctx, n * 8);
    return R(`🔮 Absorbed ${n} monster cores: +${n * 15} qi, +${n * 8} system XP. Cores left ${j.cores}.`, ['.cultivate', '.system']);
  }
  if (ctx.args.length) return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing absorbed. Usage: .cores · .cores absorb [n]`);
  if (j.cores <= 0) return coreGate(j, 1, 'Absorbing a monster core (+15 qi, +8 system XP each)', '.cores absorb');
  const r = REGIONS[j.region] || REGIONS.qinghe, doors = [
    { label: `🔮 Absorb all ${j.cores} cores (+${j.cores * 15} qi)`, id: '.cores absorb',
      why: `+${j.cores * 15} qi · +${j.cores * 8} system XP` }];
  if (j.energy >= 12) doors.push({ label: `⚔️ Hunt ${r.name} (+${r.danger} cores)`, id: '.explore',
    why: `victory pays +${r.danger} cores · 12 energy` });
  const gear = j.weapon || j.armor;
  if (gear) { const rc = 15 + (gear.refine || 0) * 10;
    doors.push(j.cores >= rc
      ? { label: `🔥 Refine ${gear.name} (${rc} cores)`, id: `.refine ${j.weapon ? 'weapon' : 'armor'}`,
          why: `+${gear.refine || 0} → +${(gear.refine || 0) + 1} gamble · power ×1.18 on success` }
      : { label: '🧬 Evolution stone (+10 cores)', id: '.systemshop evolutionstone',
          why: `refining ${gear.name} wants ${rc} cores, ${rc - j.cores} more · 20 stones` }); }
  return doorReply(
    `🔮 *Monster cores ${j.cores}* — each absorbs for +15 qi and +8 system XP, ` +
    `so the pouch in hand is worth +${j.cores * 15} qi. Cores also feed refining ` +
    `(15 cores first, +10 a level) and evolution; hunt victories refill them:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Monster cores — applied at once');
}, ['core']);
cmd('cook', 'jianghu', 'Cook spirit food for buffs', ctx => {
  const j = ensureJ(ctx.u);
  if (j.mats.herbs < 2) {
    const price = 8000 * (2 - j.mats.herbs);
    if (ctx.u.wallet >= price) { ctx.u.wallet -= price; j.mats.herbs = 2; }
    else return herbGate(j, 2, 'Spirit beast stew', '.cook',
      `Stew gives +25 energy, +20 qi and mends 1 injury; buying the ` +
      `missing herbs instead wants ${fmt(price)} ` +
      `(${fmt(price - ctx.u.wallet)} more cash).`);
  }
  j.mats.herbs -= 2; j.food++; quest(ctx.u, 'cook'); j.energy = Math.min(maxEnergy(j), j.energy + 25); gainQi(ctx.u, 20); j.injury = Math.max(0,(j.injury||0)-1);
  return R(`🍲 Spirit beast stew (meal #${j.food}): +25 energy, +20 qi. Cultivators who cook, live longer.`, ['.explore', '.cultivate']);
}, ['cooking', 'food']);
cmd('aura', 'jianghu', 'Sword aura training', ctx => {
  const j = ensureJ(ctx.u);
  if (!j.skills.flowing && !j.skills.nameless) {
    const stones = Math.max(0, Math.floor(j.stones) || 0), doors = [
      { label: '⚔️ Learn Flowing Sword Form (free)', id: '.skills learn flowing',
        why: 'power +18 · water over stone, combo opener' }];
    if (stones < 20 && j.sect && j.energy >= 15) doors.push(
      { label: '🏯 Sect errand (+5–19 stones)', id: '.sect errand',
        why: `${SECTS[j.sect]?.name || 'your sect'} · 15 energy` });
    doors.push({ label: '📜 Martial library', id: '.skills',
      why: 'Nameless Spear Thrust ₦80,000 also opens aura' });
    return doorReply(
      `⚔️✨ *Sword aura* — no sword/spear form rides your hand yet, and aura ` +
      `sharpens a form, never bare hands. Flowing Sword Form is free; ` +
      `training then wants 20 stones (have ${stones}` +
      (stones < 20 ? `, ${20 - stones} more` : ', ready') +
      `) for +12 power a level. Learn the form now:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
      `\nThen .aura.`, doors, 'Open sword aura — applied at once');
  }
  if (j.stones < 20) return stoneGate(j, 20, 'Sword aura training', '.aura');
  j.stones -= 20; j.aura++; quest(ctx.u, 'aura');
  return R(`⚔️✨ Sword aura Lv${j.aura} — blades hum when you pass. Power ${jPower(ctx.u)}.`, ['.aura', '.duel']);
}, ['swordaura']);
cmd('servant', 'jianghu', 'Servants: hire, train, list', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub && !['hire', 'train'].includes(sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .servant [hire|train]`);
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .servant ${sub}`);
  if (sub === 'hire') {
    const cost = 300000 + j.servants.length * 200000;
    if (ctx.u.wallet < cost) {
      const doors = [{ label: '📋 Mercenary contracts', id: '.contracts',
        why: `danger work pays ${fmt(120000)}–${fmt(1200000)}` }];
      const r = REGIONS[j.region] || REGIONS.qinghe;
      if (j.energy >= 12) doors.push({ label: `⚔️ Hunt ${r.name} (+${fmt(r.danger * 25000)})`, id: '.explore',
        why: 'victory pays cash · 12 energy' });
      return doorReply(
        `🧎 *Servant contract ${fmt(cost)}* — wallet ${fmt(ctx.u.wallet)}, ${fmt(cost - ctx.u.wallet)} short. ` +
        `The ${j.servants.length ? `${j.servants.length + 1}th` : 'first'} contract prices loyalty, not labour; earn now:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
        `\nThen .servant hire.`, doors, 'Earn cash — applied at once');
    }
    ctx.u.wallet -= cost;
    const names = ['Little Xue','Old Bao','A-Lan','Stone','Mei','Kofi','Zara'];
    const sv = { name: names[Math.floor(ctx.peace.rng() * names.length)], power: 40 + Math.floor(ctx.peace.rng() * 60), level: 1 };
    j.servants.push(sv);
    return R(`🧎 *${sv.name}* signs the servant contract (power ${sv.power}). Servants add to your power and gather while you cultivate. Train: .servant train`, ['.servant train', '.galaxy']);
  }
  if (sub === 'train') {
    if (!j.servants.length) {
      const cost = 300000;
      if (ctx.u.wallet < cost) return cashGate(ctx.u, j, cost,
        'First servant contract', '.servant hire',
        'No servants to train yet — a servant adds power and gathers while you cultivate.');
      return doorReply(
        `🧎 *No servants to train yet* — the first contract wants ` +
        `${fmt(cost)}, wallet ${fmt(ctx.u.wallet)} covers it. A servant ` +
        `adds power and gathers while you cultivate; hire first:\n` +
        `• Hire servant (${fmt(cost)}) — then .servant train (10 stones)`,
        [{ label: `🧎 Hire servant (${fmt(cost)})`, id: '.servant hire',
           why: 'power +40–99 · gathers while you cultivate' }],
        'Hire — applied at once');
    }
    if (j.stones < 10) return stoneGate(j, 10, 'Servant training', '.servant train');
    j.stones -= 10;
    for (const sv of j.servants) { sv.level++; sv.power += 15; }
    return R(`🧎 Servants trained: ${j.servants.map(s=>`${s.name} Lv${s.level} pow${s.power}`).join(', ')}. Your power ${jPower(ctx.u)}.`, ['.servant']);
  }
  const hireCost = 300000 + j.servants.length * 200000, doors = [];
  if (ctx.u.wallet >= hireCost) doors.push(
    { label: `🧎 Hire servant (${fmt(hireCost)})`, id: '.servant hire',
      why: 'power +40–99 · gathers while you cultivate' });
  else doors.push({ label: '📋 Mercenary contracts', id: '.contracts',
    why: `hire wants ${fmt(hireCost - ctx.u.wallet)} more · danger work pays ${fmt(120000)}–${fmt(1200000)}` });
  if (j.servants.length && j.stones >= 10) doors.push(
    { label: '🧎 Train servants (10 stones)', id: '.servant train',
      why: 'every servant +1 level, +15 power' });
  else if (j.servants.length && j.sect && j.energy >= 15) doors.push(
    { label: '🏯 Sect errand (+5–19 stones)', id: '.sect errand',
      why: `training wants 10 stones, ${10 - Math.floor(j.stones)} more · 15 energy` });
  return doorReply(
    `🧎 *SERVANTS* (${j.servants.length})\n` +
    `${j.servants.map(sv=>`${sv.name} · Lv${sv.level} · power ${sv.power}`).join('\n') || 'None yet — no servant power rides with you.'}\n` +
    `Next contract ${fmt(hireCost)} (wallet ${fmt(ctx.u.wallet)}` +
    `${ctx.u.wallet >= hireCost ? ', ready' : `, ${fmt(hireCost - ctx.u.wallet)} more`})` +
    `${j.servants.length ? ` · training wants 10 stones (have ${Math.floor(j.stones)}${j.stones >= 10 ? ', ready' : `, ${10 - Math.floor(j.stones)} more`})` : ''}:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Servants — applied at once');
}, ['servants']);
cmd('refine', 'jianghu', 'Refine treasures: enhance weapon/armour', ctx => {
  const sub = (ctx.args[0] || 'weapon').toLowerCase();
  if (!['weapon', 'armor', 'armour'].includes(sub) || ctx.args.length > 1)
    return R(`⚠️ Unknown “${ctx.args.join(' ').slice(0, 40)}” — nothing refined, no cores spent. Usage: .refine [weapon|armor]`);
  const j = ensureJ(ctx.u), kind = sub === 'weapon' ? 'weapon' : 'armor';
  const item = j[kind];
  if (!item) {
    const oreNeed = 3 + j.realm * 2, fee = 50000 + j.realm * 60000;
    const other = kind === 'weapon' ? j.armor : j.weapon;
    const otherKind = kind === 'weapon' ? 'armor' : 'weapon';
    if (j.mats.ore >= oreNeed && ctx.u.wallet >= fee) {
      const doors = [{ label: `⚒️ Forge ${kind} (${oreNeed} ore + ${fmt(fee)})`, id: `.forge ${kind}`,
        why: `then refine it for 15 monster cores · power ×1.18 a level` }];
      if (other) doors.push({ label: `🔥 Refine ${other.name}`, id: `.refine ${otherKind}`,
        why: `${15 + (other.refine || 0) * 10} monster cores · have ${j.cores}` });
      return doorReply(
        `🔥 *No ${kind} to refine* — refining sharpens a forged ${kind} ` +
        `(15 monster cores first, +10 a level, power ×1.18 on success, ` +
        `cores lost on a crack). The forge price is in hand: ${oreNeed} ore ` +
        `and ${fmt(fee)}${other ? `; your ${other.name} can refine meanwhile` : ''}:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
        `\nThen .refine ${kind}.`, doors, 'Forge first — applied at once');
    }
    return forgeGate(j, ctx.u, { icon: '🔥', title: `No ${kind} to refine`,
      why: `refining sharpens a forged ${kind} for 15 monster cores first ` +
        `(+10 a level, power ×1.18 on success) — forge one first, the smith ` +
        `wants ore in hand and the fee paid before the hammer falls.`,
      ore: oreNeed, fee, retry: `.forge ${kind} then .refine ${kind}` });
  }
  const cost = 15 + (item.refine || 0) * 10;
  if (j.cores < cost) return coreGate(j, cost, `Refining ${item.name}`, `.refine ${kind}`);
  j.cores -= cost;
  const ok = ctx.peace.rng() < Math.max(0.05, 0.9 * Math.pow(0.5, item.refine || 0)); // refining gamble: success roughly halves each level
  if (!ok) return R(`💥 Refining failed — ${item.name} cracks but holds. Cores lost. Refine +${item.refine || 0}.`, ['.refine ' + kind]);
  item.refine = (item.refine || 0) + 1; item.power = Math.round(item.power * 1.18);
  return R(`🔥 *${item.name} +${item.refine}* refined with monster cores. Power +${item.power}. Total ${jPower(ctx.u)}.`, ['.refine ' + kind, '.duel']);
}, ['enhance', 'treasure']);
cmd('hiddenquest', 'jianghu', 'Hidden quests discovered by play', ctx => {
  const j = ensureJ(ctx.u);
  const found = [];
  if (j.deaths >= 1 && !j.hidden.phoenix) { j.hidden.phoenix = true; gainQi(ctx.u, 150); found.push('🐦‍🔥 Phoenix Rebirth (die once): +150 qi'); }
  if (j.chaos >= 5 && !j.hidden.demon) { j.hidden.demon = true; j.stones += 50; found.push('😈 Demon Path (chaos 5): +50 stones, Blood Sect respects you'); }
  if (j.food >= 3 && !j.hidden.chef) { j.hidden.chef = true; j.mats.herbs += 10; found.push('🍲 Spirit Chef (cook 3): +10 herbs'); }
  if (j.servants.length >= 2 && !j.hidden.house) { j.hidden.house = true; ctx.u.wallet += 200000; found.push('🏯 House Founder (2 servants): +₦200,000'); }
  if (found.length) return R(`🗝️ *HIDDEN QUEST COMPLETE*\n${found.join('\n')}`,
    ['.galaxy', '.story']);
  const chase = [], doors = [];
  if (!j.hidden.chef) { chase.push(`• Spirit Chef — stews cooked ${Math.min(j.food, 3)}/3, ${3 - j.food} more (+10 herbs)`);
    if (j.mats.herbs >= 2 || ctx.u.wallet >= 8000 * (2 - j.mats.herbs))
      doors.push({ label: '🍲 Cook spirit stew', id: '.cook',
        why: `stew ${j.food + 1}/3 · +25 energy, +20 qi` }); }
  if (!j.hidden.house) { const hire = 300000 + j.servants.length * 200000;
    chase.push(`• House Founder — servants ${j.servants.length}/2, ${2 - j.servants.length} more (+₦200,000)`);
    doors.push(ctx.u.wallet >= hire
      ? { label: `🧎 Hire servant (${fmt(hire)})`, id: '.servant hire',
          why: `servant ${j.servants.length + 1}/2 toward the house` }
      : { label: '📋 Mercenary contracts', id: '.contracts',
          why: `next servant wants ${fmt(hire - ctx.u.wallet)} more · danger work pays` }); }
  if (!j.hidden.demon) { chase.push(`• Demon Path — chaos ${Math.min(j.chaos, 5)}/5, ${5 - j.chaos} more (+50 stones)`);
    doors.push({ label: '📋 Dark contracts (chaos +2)', id: '.contracts',
      why: 'rep-negative work raises chaos and bounty together' }); }
  if (!j.hidden.phoenix) chase.push(`• Phoenix Rebirth — deaths ${Math.min(j.deaths, 1)}/1 (+150 qi when the road takes you)`);
  if (!doors.length) doors.push({ label: '🌌 Galaxy roads', id: '.galaxy',
    why: 'the remaining trigger is lived, not bought' });
  return doorReply(
    `🗝️ *HIDDEN QUESTS* — discovered: ${Object.keys(j.hidden).join(', ') || 'none yet'}. ` +
    `The world is already counting how you play; nearest doors:\n` +
    chase.join('\n') + `\nChase now:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Hidden quests — applied at once');
}, ['hidden']);

// ── System novels pack: vampire / werewolf / dragon / warlock ───────────
export const SYSTEMS = {
  vampire: { name:'Vampire System', icon:'🧛', resource:'blood', desc:'Blood bank, shadow skills, evolve through vampire tiers.',
    skills:['Blood Swipe','Shadow Cloak','Blood Bank','Night Lord Form'], evolutions:['Fledgling','Vampire Noble','Blood Prince','Night Sovereign'] },
  werewolf:{ name:'Werewolf System', icon:'🐺', resource:'rage', desc:'Pack bonds, moon transformation, alpha evolution.',
    skills:['Claw Rend','Pack Howl','Moon Skin','Alpha Form'], evolutions:['Cub','Pack Hunter','Alpha','Moon King'] },
  dragon:  { name:'Dragon System', icon:'🐉', resource:'mana', desc:'Dragon bloodline, scales, breath, ancient evolution.',
    skills:['Dragon Claw','Scale Guard','Fire Breath','True Dragon Form'], evolutions:['Hatchling','Young Dragon','Ancient Dragon','Dragon God'] },
  warlock: { name:'Blood Warlock System', icon:'🔮', resource:'blood', desc:'Blood magic, curses, soul contracts, warlock evolution.',
    skills:['Blood Bolt','Curse Mark','Soul Drain','Warlock Ascension'], evolutions:['Acolyte','Warlock','Blood Archmage','Soul Sovereign'] },
};
function sysGain(ctx, xp) {
  const j = ensureJ(ctx.u);
  const room = Math.max(0, j.sysLevel * 100 - j.sysXp);
  const fill = Math.min(room, xp);
  j.sysXp += fill;
  j.bankedSysXp = (j.bankedSysXp || 0) + (xp - fill); // overflow banks, never auto-promotes
  return xp - fill;
}
cmd('system', 'jianghu', 'Choose your System path + status', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  // Choose-door coherence: bogus subs fell through to status
  // unnamed, bogus ids usage-refused unnamed, extra words were
  // ignored while binding/promoting, and inherited keys
  // (constructor) passed SYSTEMS[id] and bound an undefined system.
  if (sub && !['choose', 'promote'].includes(sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .system [choose <id>|promote]`);
  if (sub && ctx.args.length > (sub === 'choose' ? 2 : 1))
    return R(`⚠️ Extra “${ctx.args.slice(sub === 'choose' ? 2 : 1).join(' ').slice(0, 40)}” — nothing done. Usage: .system ${sub}${sub === 'choose' ? ' <id>' : ''}`);
  if (sub === 'promote') {
    if (!j.system) return systemGate('Promotion');
    if (j.sysXp < j.sysLevel * 100) {
      const cap = j.sysLevel * 100, missing = cap - j.sysXp, doors = [];
      if (j.cores > 0) doors.push({ label: `🔮 Absorb ${j.cores} cores (+${j.cores * 8} XP)`, id: '.cores absorb',
        why: j.cores * 8 >= missing ? `closes the ${missing} XP gap · +${j.cores * 15} qi too`
          : `lands XP ${j.sysXp + j.cores * 8}/${cap} · ${missing - j.cores * 8} XP still owed` });
      if (j.stones >= 15) doors.push({ label: '🧪 XP potion (+150 XP)', id: '.systemshop xppotion',
        why: `15 stones · ${missing} XP owed to Lv${j.sysLevel + 1}` });
      doors.push({ label: '🖥️ Daily quests (+XP)', id: '.dailyquest',
        why: 'up to 130 XP a day on claim' });
      return doorReply(
        `🖥️ *${SYSTEMS[j.system].name} Lv${j.sysLevel}* — XP ${j.sysXp}/${cap}, ` +
        `${missing} more XP to the cap, then promotion to Lv${j.sysLevel + 1} pays ` +
        `+3 stat points${j.sysLevel % 10 === 9 ? ' after the major promotion quest' : ' (minor level, no quest)'}. ` +
        `Overflow banks once full, never lost. Earn XP now:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
        `\nThen .system promote.`, doors.slice(0, 3), 'Earn system XP — applied at once');
    }
    const promo = j.promotion?.gate === 'system' && j.promotion.level === j.sysLevel;
    const trialReady = j.trial?.gate === 'system' && j.trial.level === j.sysLevel && trialDone(j);
    const sysMajor = j.sysLevel % 10 === 9; // Lv9->10, 19->20: major only
    if (sysMajor && !promo && !trialReady)
      return doorReply(
        `⚖️ *Major level — promotion quest first.* XP ${j.sysXp}/${j.sysLevel * 100} full, ` +
        `Lv${j.sysLevel} → Lv${j.sysLevel + 1} crosses a decade, the only kind a quest gates; ` +
        `promotion then pays +3 stat points. Banked XP (${j.bankedSysXp || 0}) keeps ` +
        `tempering meanwhile:\n• Trial start — earn the promotion, then promote\n` +
        `• Daily quests — XP banks past the cap`,
        [{ label: '⚖️ Trial start', id: '.trial start', why: 'earn the promotion, then .system promote' },
         { label: '🖥️ Daily quests (+XP)', id: '.dailyquest', why: 'XP banks past the cap' }],
        'Major level — applied at once');
  j.promotion = null; if (trialReady) { j.trial = null; j.trialsDone++; }
    j.sysLevel++; j.statPoints += 3; j.sysXp = 0;
    const released = Math.min(j.bankedSysXp || 0, j.sysLevel * 100);
    j.sysXp = released; j.bankedSysXp -= released;
    return R(`${SYSTEMS[j.system].icon}⬆️ *[SYSTEM PROMOTION — Lv${j.sysLevel}]* +3 stat points. Banked XP released: ${released} (${j.sysXp}/${j.sysLevel * 100})${j.bankedSysXp ? ` · ${j.bankedSysXp} still banked` : ''}.`, ['.system', '.sysstats']);
  }
  if (sub === 'choose') {
    const id = (ctx.args[1] || '').toLowerCase();
    if (id && !Object.hasOwn(SYSTEMS, id))
      return R(`⚠️ Unknown “${String(ctx.args[1]).slice(0, 40)}” — nothing done. Usage: .system choose <${Object.keys(SYSTEMS).join('|')}>`);
    if (!id) return R('Usage: .system choose <' + Object.keys(SYSTEMS).join('|') + '>');
    if (j.system && j.system !== id) return doorReply(
      `🖥️ *${SYSTEMS[j.system].name} is bound* — systems do not switch, not for stones, not for pleading. ` +
      `The road left is forward: evolve the bloodline, promote at the cap, feed it daily quests. ` +
      `Lv${j.sysLevel} · evolution ${SYSTEMS[j.system].evolutions[j.evolution]}.`,
      [{ label: '🧬 Evolve bloodline', id: '.evolve', why: 'the bound system grows, it does not trade' },
       { label: '🖥️ Daily quests (+XP)', id: '.dailyquest', why: 'finished quests claim system XP' },
       { label: '🖥️ System status', id: '.system', why: 'level, skills, evolution' }],
      'Grow the bound system — applied at once');
    if (j.system === id) {
      const s0 = SYSTEMS[id], cap0 = j.sysLevel * 100;
      return doorReply(
        `${s0.icon} *${s0.name} is already bound* — nothing re-bound, nothing reset. ` +
        `Lv${j.sysLevel} · XP ${j.sysXp}/${cap0}` +
        `${j.sysXp >= cap0 ? ', cap full, promotion pays +3 stat points' : `, ${cap0 - j.sysXp} XP to the cap, then promotion pays +3 stat points`}. ` +
        `Evolution ${s0.evolutions[j.evolution]} · ${s0.resource} ${j.blood}/100` +
        `${j.blood >= 30 ? ' — transform is paid for' : `, transform wants ${30 - j.blood} more ${s0.resource}`}. Grow it:\n` +
        `• Daily quests — finished quests claim system XP\n` +
        `• System status — level, skills, evolution`,
        [{ label: '🖥️ Daily quests (+XP)', id: '.dailyquest', why: 'finished quests claim system XP' },
         { label: '🖥️ System status', id: '.system', why: `Lv${j.sysLevel} · XP ${j.sysXp}/${cap0}` },
         ...(j.blood >= 30 ? [{ label: '🔥 Transform (power ×1.5)', id: '.transform', why: `${s0.resource} ${j.blood}/100 · wants 30` }]
           : [{ label: '🛒 System shop', id: '.systemshop', why: `${s0.resource} ${j.blood}/100 · transform wants 30` }])],
        'Grow the bound system — applied at once');
    }
    j.system = id;
    const s1 = SYSTEMS[id], cap1 = j.sysLevel * 100;
    const unlocked1 = s1.skills.filter((_, i) => j.sysLevel >= i * 3 + 1);
    const nextSkill1 = s1.skills.find((_, i) => j.sysLevel < i * 3 + 1);
    const evoNext1 = j.evolution < 3
      ? `${s1.evolutions[j.evolution]} now, ${s1.evolutions[j.evolution + 1]} at Lv${[5, 10, 15][j.evolution]} + ${[25, 50, 75][j.evolution]} cores`
      : `${s1.evolutions[3]} — final evolution`;
    const doors1 = [{ label: '🖥️ Daily quests (+XP)', id: '.dailyquest',
      why: `${Math.max(0, cap1 - j.sysXp)} XP to cap · up to 130 XP a day on claim` }];
    if (j.blood >= 30) doors1.push({ label: '🔥 Transform (power ×1.5)', id: '.transform',
      why: `${s1.resource} ${j.blood}/100 · wants 30, burns 30 + 20 hunger` });
    else doors1.push({ label: '🛒 System shop — blood pack', id: '.systemshop',
      why: `${s1.resource} ${j.blood}/100 · transform wants ${30 - j.blood} more` });
    doors1.push({ label: '📊 System stats', id: '.sysstats',
      why: `${j.statPoints} stat points · cap ${statCapFor(j)} per stat` });
    return doorReply(
      `${s1.icon} *[SYSTEM ACTIVATED: ${s1.name}]* — bound once, no switch after.\n` +
      `${s1.desc} Lv${j.sysLevel} · XP ${j.sysXp}/${cap1}, ` +
      `${Math.max(0, cap1 - j.sysXp)} XP to the cap, then promotion pays +3 stat points. ` +
      `Evolution: ${evoNext1}. Skills unlocked: ${unlocked1.join(', ')}` +
      `${nextSkill1 ? `; ${nextSkill1} at Lv${s1.skills.indexOf(nextSkill1) * 3 + 1}` : ''}. ` +
      `${s1.resource} ${j.blood}/100${j.blood >= 30 ? ' — transform (power ×1.5, 30 minutes) is paid for' : `, transform wants ${30 - j.blood} more ${s1.resource}`}. Start:\n` +
      doors1.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors1, 'System activated — applied at once');
  }
  if (!j.system) {
    const doors2 = Object.entries(SYSTEMS).map(([id, sys]) => ({
      label: `${sys.icon} Bind ${sys.name}`, id: `.system choose ${id}`,
      why: `${sys.resource} · ${sys.evolutions[0]} → ${sys.evolutions[3]} · ${sys.desc}` }));
    return doorReply(
      `🖥️ *[SYSTEM]* Choose your path — one binding, four destinies, no switch after. ` +
      `Each rides its resource (${j.blood}/100 held; transform wants 30 for power ×1.5), ` +
      `levels on daily-quest XP (+3 stat points a promotion) and evolves in four tiers:\n` +
      doors2.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors2, 'Bind a system — applied at once');
  }
  const s = SYSTEMS[j.system];
  const unlocked = s.skills.filter((_, i) => j.sysLevel >= i * 3 + 1);
  const cap = j.sysLevel * 100, missing = Math.max(0, cap - j.sysXp), doors = [];
  if (missing === 0) doors.push(j.sysLevel % 10 === 9
    ? { label: '⚖️ Trial start (major quest)', id: '.trial start', why: `Lv${j.sysLevel} → Lv${j.sysLevel + 1} crosses a decade` }
    : { label: `⬆️ Promote to Lv${j.sysLevel + 1} (+3 points)`, id: '.system promote', why: 'XP cap full · minor level, no quest' });
  else doors.push({ label: '🖥️ Daily quests (+XP)', id: '.dailyquest',
    why: `${missing} XP to cap · promote pays +3 points` });
  if (j.statPoints > 0) doors.push({ label: `📊 Spend ${j.statPoints} stat points`, id: '.sysstats',
    why: `cap ${statCapFor(j)} per stat · points held` });
  if (j.blood >= 30) doors.push({ label: '🔥 Transform (power ×1.5)', id: '.transform',
    why: `${s.resource} ${j.blood}/100 · wants 30` });
  else doors.push({ label: '🛒 System shop', id: '.systemshop',
    why: `${s.resource} ${j.blood}/100 · transform wants 30` });
  return doorReply(
    `${s.icon} *[${s.name}]* Lv${j.sysLevel} · XP ${j.sysXp}/${cap}` +
    `${missing ? ` — ${missing} XP to the cap, promote then pays +3 stat points` : ' — cap full'}\n` +
    `Evolution: ${s.evolutions[j.evolution]} · ${s.resource} ${j.blood}/100` +
    `${j.bankedSysXp ? ` · 🏦 banked XP ${j.bankedSysXp} (tempering +${Math.round(tempering(j) * 100)}%)` : ''}\n` +
    `STR ${j.stats.str} AGI ${j.stats.agi} VIT ${j.stats.vit} INT ${j.stats.int} · stat points ${j.statPoints}\n` +
    `Skills unlocked: ${unlocked.join(', ')}${liveUntil(j.transformUntil) ? '\n🔥 TRANSFORMED (power ×1.5)' : ''}\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'System — applied at once');
}, ['sys']);
cmd('sysstats', 'jianghu', 'System stats + allocate points', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  // Value-door coherence: bogus subs/stats were status/usage-refused
  // unnamed, extra words were ignored while a point spent, and
  // inherited keys (constructor/__proto__) passed `in j.stats` and
  // burned a point into NaN. Name the word, nothing done.
  if (sub && sub !== 'add')
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .sysstats [add <stat>]`);
  if (sub === 'add') {
    const stat = (ctx.args[1] || '').toLowerCase();
    if (ctx.args.length > 2)
      return R(`⚠️ Extra “${ctx.args.slice(2).join(' ').slice(0, 40)}” — nothing done. Usage: .sysstats add <stat>`);
    if (stat && !['str', 'agi', 'vit', 'int', 'luck', 'per', 'cha', 'wil'].includes(stat))
      return R(`⚠️ Unknown “${String(ctx.args[1]).slice(0, 40)}” — nothing done. Usage: .sysstats add str|agi|vit|int|luck|per|cha|wil`);
    if (!stat) return R('Usage: .sysstats add str|agi|vit|int|luck|per|cha|wil');
    if (j.statPoints <= 0) {
      const needXp = Math.max(0, j.sysLevel * 100 - j.sysXp);
      const doors = [];
      if (j.energy >= 10) doors.push({ label: '🧘 Cultivate (qi + quest)', id: '.cultivate',
        why: '10 energy · daily quest 30 XP on claim' });
      if (j.cores > 0) doors.push({ label: `🔮 Absorb ${j.cores} cores (+${j.cores * 8} XP)`, id: '.cores absorb',
        why: `+${j.cores * 15} qi too` });
      doors.push({ label: '🖥️ Daily quests', id: '.dailyquest',
        why: 'up to 130 XP a day on claim' });
      return doorReply(
        `📊 *0 stat points* — ${stat.toUpperCase()} ${j.stats[stat]} cannot rise yet. ` +
        `System Lv${j.sysLevel} XP ${j.sysXp}/${j.sysLevel * 100}, ${needXp} XP to the cap, ` +
        `then .system promote pays +3 stat points. Earn XP now:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
        `\nThen .sysstats add ${stat}.`, doors, 'Earn stat points — applied at once');
    }
    if (j.stats[stat] >= statCapFor(j)) {
      const cap = statCapFor(j);
      const nextCap = j.evolution < 3 ? [25, 50, 80, 120][j.evolution + 1] + (j.realm || 0) * 5 : cap + 5;
      const doors = [];
      for (const st of ['str','agi','vit','int','luck','per','cha','wil'])
        if (st !== stat && j.stats[st] < cap && doors.length < 2)
          doors.push({ label: `📊 ${st.toUpperCase()} ${j.stats[st]} → ${j.stats[st] + 1}`,
            id: `.sysstats add ${st}`, why: `${j.statPoints} points held · cap ${cap}` });
      doors.push({ label: '🧬 Evolve (widen vessel)', id: '.evolve',
        why: j.evolution < 3 ? `cap ${cap} → ${nextCap} at next evolution` : `final evolution · realm breakthrough raises cap to ${nextCap}` });
      return doorReply(
        `🧬 *${stat.toUpperCase()} ${j.stats[stat]}/${cap} — vessel full, capped at ${cap}.* Points cannot pour ` +
        `past the evolution cap; your ${j.statPoints} stat points stay held, none spent. ` +
        `Next vessel cap is ${nextCap} (${j.evolution < 3 ? 'next evolution' : 'next realm'}); ` +
        `gear never raises it. Spend or widen:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
        doors, 'Vessel capped — applied at once');
    }
    j.statPoints--; j.stats[stat]++;
    return R(`📊 ${stat.toUpperCase()} → ${j.stats[stat]}. Points left ${j.statPoints}. Power ${jPower(ctx.u)}.`, ['.sysstats']);
  }
  const cap = statCapFor(j), doors = [];
  if (j.statPoints > 0) for (const st of ['str','agi','vit','int','luck','per','cha','wil'])
    if (j.stats[st] < cap) doors.push({ label: `📊 ${st.toUpperCase()} ${j.stats[st]} → ${j.stats[st] + 1}`,
      id: `.sysstats add ${st}`, why: `${j.statPoints} point${j.statPoints === 1 ? '' : 's'} held · cap ${cap}` });
  const allCapped = ['str','agi','vit','int','luck','per','cha','wil'].every(st => j.stats[st] >= cap);
  if (!doors.length && allCapped && j.statPoints > 0) {
    doors.push({ label: '🧬 Evolve (widen vessel)', id: '.evolve',
      why: `every stat capped at ${cap} · ${j.statPoints} points banked` });
    doors.push({ label: '🧬 Stat caps ledger', id: '.statcap', why: `cap ${cap} · evolution widens it` });
  }
  if (!doors.length) doors.push({ label: '🖥️ Daily quests (+XP)', id: '.dailyquest',
    why: `${Math.max(0, j.sysLevel * 100 - j.sysXp)} XP to cap · promote pays +3 points` });
  doors.push({ label: '🖥️ System', id: '.system', why: `Lv${j.sysLevel} · XP ${j.sysXp}/${j.sysLevel * 100}` });
  return doorReply(
    `📊 *System stats* — STR ${j.stats.str} · AGI ${j.stats.agi} · VIT ${j.stats.vit} · INT ${j.stats.int} · ` +
    `LUK ${j.stats.luck} · PER ${j.stats.per} · CHA ${j.stats.cha} · WIL ${j.stats.wil} (cap ${cap})\n` +
    `Stat points: ${j.statPoints}` +
    (allCapped && j.statPoints > 0 ? ` — every stat capped at ${cap}, points banked until the vessel widens:`
      : j.statPoints > 0 ? ' — spend one now:' : ` — ${Math.max(0, j.sysLevel * 100 - j.sysXp)} XP to the cap, promote pays +3:`) +
    `\n` + doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Stats — applied at once');
});
cmd('dailyquest', 'jianghu', 'System daily quests', ctx => {
  const j = ensureJ(ctx.u);
  const today = new Date().toISOString().slice(0, 10);
  if (j.dailyDay !== today) { j.dailyDay = today; j.daily = {}; }
  const quests = [['cultivate','Cultivate once',30],['explore','Explore once',30],['contract','Finish a contract/duel',50],['cook','Cook or brew',20]];
  let sub = (ctx.args[0] || '').toLowerCase(); if (sub === 'galaxy') sub = 'cultivation';
  if (ctx.args.length > 1 || (sub && sub !== 'claim'))
    return R(`⚠️ Unknown “${ctx.args.join(' ').slice(0, 40)}” — nothing claimed. Usage: .dailyquest [claim]`);
  if (sub === 'claim') {
    let xp = 0; const claimableKeys = [];
    for (const [key, , reward] of quests) if ((j.quests[key] || 0) > 0 && !j.daily[key]) { j.daily[key] = true; xp += reward; claimableKeys.push(key); }
    if (!xp) {
      const doors = [];
      const open = quests.filter(([key]) => !j.daily[key]);
      if (open.some(([k]) => k === 'cultivate') && j.energy >= 10)
        doors.push({ label: '🧘 Cultivate once (30 XP)', id: '.cultivate', why: '10 energy · then claim' });
      if (open.some(([k]) => k === 'explore') && j.energy >= 12)
        doors.push({ label: '⚔️ Explore once (30 XP)', id: '.explore', why: '12 energy · then claim' });
      if (open.some(([k]) => k === 'cook'))
        doors.push({ label: '🍲 Cook or brew (20 XP)', id: '.cook', why: '2 herbs or buy-out · then claim' });
      if (open.some(([k]) => k === 'contract'))
        doors.push({ label: '📋 Contract board (50 XP)', id: '.contracts', why: 'finish one · then claim' });
      if (!doors.length) doors.push({ label: '🛌 Rest & recover', id: '.rest',
        why: `energy ${Math.floor(j.energy)} — quests need 10–12` });
      const claimed = quests.filter(([key]) => j.daily[key]).length;
      return doorReply(
        `🖥️ *Nothing to claim yet* — ${claimed}/${quests.length} daily quests claimed, ` +
        `none finished waiting. Open quests pay ` +
        open.map(([, label, reward]) => `${label} ${reward} XP`).join(' · ') +
        `; claim also refills +20 blood. Finish one now:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
        `\nThen .dailyquest claim.`, doors, 'Daily quests — applied at once');
    }
    const claimedNames = quests.filter(([key]) => j.daily[key] &&
      claimableKeys.includes(key)).map(([, label, reward]) => `${label} +${reward}`);
    const bloodBefore = j.blood;
    recordEvent(ctx.peace.db, { type: 'quest.complete', from: ctx.from, amount: xp, detail: claimableKeys.join(',') });
    const bankedNow = sysGain(ctx, xp);
    j.blood = Math.min(100, j.blood + 20);
    const capQ = j.sysLevel * 100, toCapQ = Math.max(0, capQ - j.sysXp);
    const doorsQ = [];
    if (toCapQ === 0) doorsQ.push(j.sysLevel % 10 === 9
      ? { label: '⚖️ Trial start (major quest)', id: '.trial start', why: `Lv${j.sysLevel} → Lv${j.sysLevel + 1} crosses a decade` }
      : { label: `⬆️ Promote to Lv${j.sysLevel + 1} (+3 points)`, id: '.system promote', why: 'XP cap full · minor level, no quest' });
    else doorsQ.push({ label: '🖥️ Daily quests (+XP)', id: '.dailyquest',
      why: `${toCapQ} XP to cap · tomorrow pays up to 130` });
    if (j.statPoints > 0) doorsQ.push({ label: `📊 Spend ${j.statPoints} stat points`, id: '.sysstats',
      why: `cap ${statCapFor(j)} per stat · points held` });
    if (j.blood >= 30 && j.system) doorsQ.push({ label: '🔥 Transform (power ×1.5)', id: '.transform',
      why: `${SYSTEMS[j.system].resource} ${j.blood}/100 · wants 30` });
    else doorsQ.push({ label: '🖥️ System status', id: '.system',
      why: `Lv${j.sysLevel} · XP ${j.sysXp}/${capQ}` });
    return doorReply(
      `🖥️ *[Daily quests complete]* ${claimedNames.join(' · ')} — +${xp} system XP. ` +
      `Lv${j.sysLevel} XP ${j.sysXp}/${capQ}` +
      `${toCapQ ? `, ${toCapQ} XP to the cap, then promotion pays +3 stat points` : ', cap full — promotion pays +3 stat points'}` +
      `${bankedNow ? `; ${bankedNow} XP banked past the cap, released on promotion` : ''}. ` +
      `Blood ${bloodBefore} → ${j.blood}/100 (+20 claim refill${j.blood - bloodBefore < 20 ? `, ${20 - (j.blood - bloodBefore)} wasted at the cap` : ''}). ` +
      `Stat points ${j.statPoints}. Next:\n` +
      doorsQ.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doorsQ, 'Daily quests claimed — applied at once');
  }
  const claimable = quests.filter(([key]) => (j.quests[key] || 0) > 0 && !j.daily[key]);
  const doors = [];
  if (claimable.length) doors.push({
    label: `🖥️ Claim ${claimable.reduce((n, [, , r]) => n + r, 0)} XP`,
    id: '.dailyquest claim', why: `${claimable.length} finished waiting · +20 blood` });
  else {
    if (!j.daily.cultivate && j.energy >= 10) doors.push(
      { label: '🧘 Cultivate once (30 XP)', id: '.cultivate', why: '10 energy · then claim' });
    if (!j.daily.explore && j.energy >= 12) doors.push(
      { label: '⚔️ Explore once (30 XP)', id: '.explore', why: '12 energy · then claim' });
    if (!j.daily.cook) doors.push(
      { label: '🍲 Cook or brew (20 XP)', id: '.cook', why: '2 herbs or buy-out · then claim' });
    if (!doors.length) doors.push({ label: '🛌 Rest & recover', id: '.rest',
      why: `energy ${Math.floor(j.energy)} — quests need 10–12` });
  }
  return doorReply(
    '🖥️ *[DAILY QUESTS]*\n' + quests.map(([key, label, reward]) =>
      `${j.daily[key] ? '✅ claimed' : ((j.quests[key] || 0) > 0 ? '🎁 ready' : '▫️ open')} ${label} — ${reward} XP`).join('\n') +
    (claimable.length ? `\n${claimable.reduce((n, [, , r]) => n + r, 0)} XP waiting, claim refills +20 blood:`
      : '\nNone finished waiting — finish one, then claim (+20 blood):') +
    '\n' + doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Daily quests — applied at once');
}, ['dailyquests']);
// Blood/rage/mana gate (scenedelta15): blood does not tick back, so a
// flat "Need N (have X)." was a wall with a lying refill list (cores/
// cook restore qi/energy, not blood). Name the exact missing and only
// refill doors that work for this player right now, priced, with the
// landing total; progress doors when none is in hand yet.
function bloodGate(j, need, action, resource, retry) {
  const have = Math.max(0, Math.floor(j.blood) || 0);
  const missing = need - have, doors = [];
  const lands = gain => Math.min(100, have + gain);
  if (j.stones >= 5) doors.push({ label: '🩸 Blood pack (+50)', id: '.systemshop bloodpack',
    why: `5 stones · lands ${lands(50)}/100` });
  if (j.cells >= 1) doors.push({ label: '🧬 Absorb a cell (+30)', id: '.cells absorb',
    why: `${j.cells} cells held · lands ${lands(30)}/100` });
  const claimable = ['cultivate', 'explore', 'contract', 'cook']
    .some(k => (j.quests?.[k] || 0) > 0 && !j.daily?.[k]);
  if (claimable) doors.push({ label: '🖥️ Claim daily quests (+20)', id: '.dailyquest claim',
    why: `finished quest waiting · lands ${lands(20)}/100` });
  if ((j.novel?.meat || 0) > 0) doors.push({ label: '🥩 Eat meat (+20)', id: '.hunger eat',
    why: `${j.novel.meat} meat held · lands ${lands(20)}/100` });
  if (!doors.length) {
    doors.push({ label: '🖥️ Daily quests (+20 on claim)', id: '.dailyquest',
      why: 'finish one, then claim refills blood' });
    doors.push({ label: '🛒 System shop — blood pack', id: '.systemshop',
      why: `pack is 5 stones (+50), you hold ${j.stones}` });
  }
  return doorReply(
    `🩸 *${resource} ${have}/100* — ${action} wants ${need} crystals, ${missing} more ${resource}. ` +
    `${resource[0].toUpperCase() + resource.slice(1)} does not tick back on its own; refill now:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
    `\nThen ${retry} — the form holds its shape for no one half-fed.`,
    doors, 'Refill blood — applied at once');
}

// Core/stone/wallet gates (scenedelta16): flat "needs N (have X)."
// walls named no missing count and no door that works for this
// player now. Name the exact shortfall and only earn/refill doors
// whose price/energy/sect the player already meets, priced, with
// the landing total; progress doors when none is in hand yet.
// Exported scenedelta17: novel stones/cores walls ride the same gates.
export function coreGate(j, need, action, retry) {
  const have = Math.max(0, Math.floor(j.cores) || 0), missing = need - have, doors = [];
  if (j.stones >= 20) { const packs = Math.ceil(missing / 10);
    doors.push({ label: '🧬 Evolution stone (+10 cores)', id: '.systemshop evolutionstone',
      why: `20 stones · lands ${have + 10} cores${packs > 1 ? ` · ${packs} stones (${packs * 20} stones) close it` : ''}` }); }
  const r = REGIONS[j.region] || REGIONS.qinghe;
  if (j.energy >= 12) doors.push({ label: `⚔️ Hunt ${r.name} (+${r.danger} cores)`, id: '.explore',
    why: `victory pays +${r.danger} cores · 12 energy` });
  if (j.profession === 'beastmaster' && j.energy >= 15) { const lv = 1 + Math.floor((j.profXp || 0) / 100);
    doors.push({ label: `🐗 Beast hunt (+${3 * lv} cores)`, id: '.profession work',
      why: `beastmaster Lv${lv} · 15 energy` }); }
  if (!doors.length) doors.push({ label: '🛌 Rest & recover', id: '.rest',
    why: `energy ${Math.floor(j.energy)}/12 to hunt cores` });
  return doorReply(
    `🔮 *Monster cores ${have}* — ${action} wants ${need} crystals, ${missing} more. ` +
    `Cores do not tick back; hunt or trade now:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
    `\nThen ${retry}.`, doors, 'Earn cores — applied at once');
}
export function stoneGate(j, need, action, retry) {
  const have = Math.max(0, Math.floor(j.stones) || 0), missing = need - have, doors = [];
  if (j.sect && j.energy >= 15) doors.push({ label: '🏯 Sect errand (+5–19 stones)', id: '.sect errand',
    why: `${SECTS[j.sect]?.name || 'your sect'} · 15 energy` });
  const r = REGIONS[j.region] || REGIONS.qinghe;
  if (j.energy >= 12) doors.push({ label: `⚔️ Hunt ${r.name} (+${r.danger * 6} stones)`, id: '.explore',
    why: `victory pays +${r.danger * 6} stones${r.loot === 'stones' ? ' · roaming finds more' : ''} · 12 energy` });
  if (j.profession === 'arraymaster' && j.energy >= 15) { const lv = 1 + Math.floor((j.profXp || 0) / 100);
    doors.push({ label: `🧭 Gathering array (+${8 * lv} stones)`, id: '.profession work',
      why: `arraymaster Lv${lv} · 15 energy` }); }
  if (!j.sect) doors.push({ label: '🏯 Join a sect (errands pay stones)', id: '.sect',
    why: 'errands pay +5–19 stones a run' });
  if (!doors.length) doors.push({ label: '🛌 Rest & recover', id: '.rest',
    why: `energy ${Math.floor(j.energy)} — errands/hunts need 12–15` });
  return doorReply(
    `💎 *Spirit stones ${have}* — ${action} wants ${need} crystals, ${missing} more. ` +
    `Stones do not tick back; earn now:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
    `\nThen ${retry}.`, doors, 'Earn stones — applied at once');
}
// Forge multi-resource gate (scenedelta23): celestial/normal forge
// walls named a flat have-list, never which parts were short or a
// door that works now. Name every short part exact, only gather/
// earn doors whose energy/region/sect/price the player meets.
export function forgeGate(j, u, o) {
  const ore = Math.max(0, Math.floor(j.mats?.ore) || 0);
  const cores = Math.max(0, Math.floor(j.cores) || 0);
  const stones = Math.max(0, Math.floor(j.stones) || 0);
  const wallet = Math.max(0, Math.floor(u?.wallet) || 0);
  const lines = [], doors = [];
  const r = REGIONS[j.region] || REGIONS.qinghe;
  if (o.ore) lines.push(ore >= o.ore ? `• Ore ${ore}/${o.ore} — ready`
    : `• Ore ${ore}/${o.ore} — ${o.ore - ore} more ore`);
  if (o.cores) lines.push(cores >= o.cores ? `• Monster cores ${cores}/${o.cores} — ready`
    : `• Monster cores ${cores}/${o.cores} — ${o.cores - cores} more monster cores`);
  if (o.stones) lines.push(stones >= o.stones ? `• Spirit stones ${stones}/${o.stones} — ready`
    : `• Spirit stones ${stones}/${o.stones} — ${o.stones - stones} more stones`);
  if (o.fee) lines.push(wallet >= o.fee ? `• Forge fee ${fmt(wallet)}/${fmt(o.fee)} — ready`
    : `• Forge fee ${fmt(wallet)}/${fmt(o.fee)} — ${fmt(o.fee - wallet)} more`);
  if (o.ore && ore < o.ore) {
    if (r.loot === 'ore' && j.energy >= 12) doors.push({ label: `⛏️ Roam ${r.name} for ore`, id: '.explore',
      why: `ore country · roaming finds +${r.danger}–${r.danger * 4} ore · 12 energy` });
    else if (j.energy >= 5) doors.push({ label: '🐎 Travel Hexi Desert (ore country)', id: '.travel desert',
      why: '5 energy · then .explore roams +4–16 ore' });
  }
  if (o.cores && cores < o.cores) {
    if (stones >= (o.stones || 0) + 20) { const packs = Math.ceil((o.cores - cores) / 10);
      doors.push({ label: '🧬 Evolution stone (+10 cores)', id: '.systemshop evolutionstone',
        why: `20 stones · lands ${cores + 10} cores${packs > 1 ? ` · ${packs} stones close it` : ''}` }); }
    if (j.energy >= 12) doors.push({ label: `⚔️ Hunt ${r.name} (+${r.danger} cores)`, id: '.explore',
      why: `victory pays +${r.danger} cores · 12 energy` });
  }
  if (o.stones && stones < o.stones) {
    if (j.sect && j.energy >= 15) doors.push({ label: '🏯 Sect errand (+5–19 stones)', id: '.sect errand',
      why: `${SECTS[j.sect]?.name || 'your sect'} · 15 energy` });
    else if (j.energy >= 12) doors.push({ label: `⚔️ Hunt ${r.name} (+${r.danger * 6} stones)`, id: '.explore',
      why: `victory pays +${r.danger * 6} stones · 12 energy` });
    else if (!j.sect) doors.push({ label: '🏯 Join a sect (errands pay stones)', id: '.sect',
      why: 'errands pay +5–19 stones a run' });
  }
  if (o.fee && wallet < o.fee) {
    if (j.energy >= 20) doors.push({ label: '📋 Escort contract (pay ₦120,000)', id: '.mercenary escort',
      why: 'danger 2 · 20 energy · victory pays the fee and more' });
    else doors.push({ label: '📋 Contract board', id: '.contracts',
      why: 'contracts pay ₦120,000–₦1,200,000' });
  }
  if (!doors.length) doors.push({ label: '🛌 Rest & recover', id: '.rest',
    why: `energy ${Math.floor(j.energy)} — gathering needs 5–20` });
  return doorReply(
    `${o.icon} *${o.title}* — ${o.why}\n` + lines.join('\n') +
    `\nGather now:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
    `\nThen ${o.retry}.`, doors, 'Gather — applied at once');
}
// Cash/herb gates (scenedelta24): skills cash + alchemy herbs walls
// named a flat have-list, never the exact missing or a door that
// works now. Only earn/gather doors whose energy/region/job the
// player meets; victory/roam yields named, never promised.
export function cashGate(u, j, cost, action, retry, why) {
  const wallet = Math.max(0, Math.floor(u?.wallet) || 0), missing = cost - wallet, doors = [];
  const r = REGIONS[j.region] || REGIONS.qinghe;
  if (j.energy >= 20) doors.push({ label: '📋 Escort contract (pay ₦120,000)', id: '.mercenary escort',
    why: 'danger 2 · 20 energy · victory pays' });
  if (j.energy >= 12) doors.push({ label: `⚔️ Hunt ${r.name} (+${fmt(r.danger * 25000)})`, id: '.explore',
    why: `victory pays +${fmt(r.danger * 25000)} · 12 energy` });
  if (!doors.length) { doors.push({ label: '🛌 Rest & recover', id: '.rest',
      why: `energy ${Math.floor(j.energy)} — contracts/hunts need 12–20` });
    doors.push({ label: '📋 Contract board', id: '.contracts',
      why: 'contracts pay ₦120,000–₦1,200,000' }); }
  return doorReply(
    `💰 *Wallet ${fmt(wallet)}* — ${action} wants ${fmt(cost)}, ${fmt(missing)} more. ` +
    `${why} Cash does not tick back; earn now:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
    `\nThen ${retry}.`, doors, 'Earn cash — applied at once');
}
export function herbGate(j, need, action, retry, why) {
  const herbs = Math.max(0, Math.floor(j.mats?.herbs) || 0), missing = need - herbs, doors = [];
  const r = REGIONS[j.region] || REGIONS.qinghe;
  if (j.job === 'herbpicker' && j.energy >= 12) doors.push({ label: '🌿 Herb Gatherer shift (+4 herbs)', id: '.shift',
    why: `12 energy · lands ${herbs + 4} herbs` });
  if (j.profession === 'herbalist' && j.energy >= 15) doors.push({ label: '🧭 Herbalist work (+3 herbs)', id: '.profession work',
    why: `15 energy · lands ${herbs + 3} herbs` });
  if (r.loot === 'herbs' && j.energy >= 12) doors.push({ label: `🌿 Roam ${r.name} for herbs`, id: '.explore',
    why: `herb country · roaming finds +${r.danger}–${r.danger * 4} herbs · 12 energy` });
  else if (j.energy >= 5) doors.push({ label: '🐎 Travel Bamboo Sea (herb country)', id: '.travel bamboo',
    why: '5 energy · then .explore roams +2–8 herbs' });
  if (!doors.length) doors.push({ label: '🛌 Rest & recover', id: '.rest',
    why: `energy ${Math.floor(j.energy)} — gathering needs 5–15` });
  return doorReply(
    `🌿 *Herbs ${herbs}* — ${action} wants ${need} herbs, ${missing} more herbs. ` +
    `${why || 'A breakthrough pill lifts the next .breakthrough by 15% and is auto-used.'} ` +
    `herbs do not tick back, gather now:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
    `\nThen ${retry}.`, doors, 'Gather herbs — applied at once');
}
// No-system gate (scenedelta25): transform/evolve/promote printed a
// flat choose-first line with no cost, no why, no commit door.
export function systemGate(action) {
  const doors = Object.entries(SYSTEMS).map(([id, sys]) => ({
    label: `${sys.icon} Bind ${sys.name}`, id: `.system choose ${id}`,
    why: `${sys.desc} Resource: ${sys.resource}.` }));
  return doorReply(
    `🖥️ *No system bound* — ${action} rides a bound system, and none ` +
    `rides you yet. Binding is one choice, no switch after; ` +
    `transformation then wants 30 of its resource for power ×1.5 ` +
    `(30 minutes), evolution rewrites the bloodline in tiers. Choose:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Bind a system — applied at once');
}
cmd('transform', 'jianghu', 'Transform: vampire/werewolf/dragon/warlock form', ctx => {
  const j = ensureJ(ctx.u);
  if (!j.system) return systemGate('Transformation');
  const activeUntil = liveUntil(j.transformUntil);
  if (activeUntil) {
    const leftMs = activeUntil - Date.now();
    const left = leftMs >= 60000 ? `${Math.floor(leftMs / 60000)}m ${Math.floor(leftMs % 60000 / 1000)}s` : `${Math.ceil(leftMs / 1000)}s`;
    const doors = [{ label: '📋 Mercenary contracts', id: '.contracts', why: 'spend the ×1.5 window on danger work' }];
    if (j.energy >= 12) doors.push({ label: '🧭 Explore (12 energy)', id: '.explore', why: 'roads pay more while the form holds' });
    doors.push({ label: '🖥️ System status', id: '.system', why: `${SYSTEMS[j.system].resource} ${j.blood}/100 · form still burning` });
    return doorReply(
      `🔥 *${SYSTEMS[j.system].skills[3]} still holds* — ${left} remaining at power ×1.5 ` +
      `(now ${jPower(ctx.u)}). Re-transforming would burn another 30 ${SYSTEMS[j.system].resource}` +
      `${j.novel ? ' and 20 hunger' : ''} for the same form, so nothing was spent. ` +
      `${SYSTEMS[j.system].resource} ${j.blood}/100${j.novel ? ` · hunger ${Math.floor(j.novel.hunger)}/100` : ''}. Spend the window:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors, 'Form holds — applied at once');
  }
  if (j.blood < 30) return bloodGate(j, 30, 'Transformation', SYSTEMS[j.system].resource, '.transform');
  if (j.novel && j.novel.hunger < 20) {
    const hunger = Math.floor(j.novel.hunger), doors = [];
    if ((j.novel.meat || 0) > 0) doors.push({ label: '🥩 Eat meat (+35 hunger)', id: '.hunger eat',
      why: `${j.novel.meat} meat held · lands ${Math.min(100, hunger + 35)}/100` });
    else doors.push({ label: '🥩 Buy meat (1 portion)', id: '.hunger buy 1',
      why: `${fmt(30000)} · then .hunger eat lands ${Math.min(100, hunger + 35)}/100` });
    doors.push({ label: '🐺 Hunger ledger', id: '.hunger', why: 'meat, moon, decay' });
    return doorReply(
      `🐺 *Hunger ${hunger}/100* — transformation wants 20, ${20 - hunger} more. ` +
      `The form burns 20 hunger; starving, it will not hold. Feed first:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
      `\nThen .transform.`, doors, 'Feed — applied at once');
  }
  if (j.novel) j.novel.hunger = Math.max(0, j.novel.hunger - 20);
  j.blood -= 30; j.transformUntil = Date.now() + 30 * 60000;
  const form = SYSTEMS[j.system].skills[3];
  const doors = [{ label: '📋 Mercenary contracts', id: '.contracts', why: 'danger work while power ×1.5 holds' }];
  if (j.energy >= 12) doors.push({ label: '🧭 Explore (12 energy)', id: '.explore', why: 'loot roads while the form burns' });
  doors.push({ label: '🖥️ System status', id: '.system', why: `${SYSTEMS[j.system].resource} ${j.blood}/100 left` });
  return doorReply(
    `${SYSTEMS[j.system].icon}🔥 *${form}!* Power ×1.5 for 30 minutes — now ${jPower(ctx.u)}. ` +
    `Burned 30 ${SYSTEMS[j.system].resource}${j.novel ? ' and 20 hunger' : ''}: ` +
    `${SYSTEMS[j.system].resource} ${j.blood}/100${j.novel ? ` · hunger ${Math.floor(j.novel.hunger)}/100` : ''}. ` +
    `The form fades in 30m; spend it:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Transformed — applied at once');
}, ['transform2']);
cmd('evolve', 'jianghu', 'Evolve your system bloodline', ctx => {
  const j = ensureJ(ctx.u);
  if (!j.system) return systemGate('Evolution');
  const s = SYSTEMS[j.system];
  if (j.evolution >= s.evolutions.length - 1) {
    const doors = [];
    if (!liveUntil(j.transformUntil) && j.blood >= 30 && !(j.novel && j.novel.hunger < 20))
      doors.push({ label: '🔥 Transform (power ×1.5)', id: '.transform', why: `${s.resource} ${j.blood}/100 · wants 30` });
    if (j.statPoints > 0) doors.push({ label: `📊 Spend ${j.statPoints} stat points`, id: '.sysstats', why: `vessel cap ${statCapFor(j)} per stat` });
    doors.push({ label: '🖥️ System status', id: '.system', why: `Lv${j.sysLevel} · XP ${j.sysXp}/${j.sysLevel * 100}` });
    doors.push({ label: '🖥️ Daily quests (+XP)', id: '.dailyquest', why: 'promotion still pays +3 points a level' });
    return doorReply(
      `👑 *Final evolution: ${s.evolutions[j.evolution]}* — the bloodline has no further tier to buy. ` +
      `Vessel cap is ${statCapFor(j)} per stat (120 final + ${(j.realm || 0) * 5} realm); ` +
      `realm breakthrough is the only road that widens it further, +5 a realm. ` +
      `Cores ${j.cores} still feed absorb (+15 qi/+8 XP each). Grow sideways:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors.slice(0, 3), 'Final evolution — applied at once');
  }
  const needLevel = (j.evolution + 1) * 5, needCores = (j.evolution + 1) * 25;
  if (j.sysLevel < needLevel || j.cores < needCores) {
    if (j.sysLevel >= needLevel) return coreGate(j, needCores, `Evolution to ${s.evolutions[j.evolution + 1]}`, '.evolve');
    // XP still owed to Lv<needLevel>: cap room per level + banked XP.
    let xpOwed = Math.max(0, j.sysLevel * 100 - j.sysXp);
    for (let lv = j.sysLevel + 1; lv < needLevel; lv++) xpOwed += lv * 100;
    xpOwed = Math.max(0, xpOwed - (j.bankedSysXp || 0));
    const doors = [];
    if (j.sysXp >= j.sysLevel * 100) doors.push({ label: `⬆️ Promote to Lv${j.sysLevel + 1}`, id: '.system promote',
      why: 'XP cap full · banked XP releases' });
    if (j.stones >= 15) doors.push({ label: '🧪 XP potion (+150 system XP)', id: '.systemshop xppotion',
      why: `15 stones · ${xpOwed} XP still owed to Lv${needLevel}` });
    doors.push({ label: '🖥️ Daily quests (+XP)', id: '.dailyquest', why: 'finished quests claim system XP' });
    const coreLine = j.cores < needCores ? ` Cores ${j.cores}/${needCores} — ${needCores - j.cores} more after that.` : ` Cores ${j.cores}/${needCores} ready.`;
    return doorReply(
      `🧬 *Evolution to ${s.evolutions[j.evolution + 1]}* — system Lv${j.sysLevel} wants Lv${needLevel}, ${xpOwed} XP more.${coreLine}\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n') +
      `\nThen .evolve — the bloodline rewrites only fed.`, doors, 'Climb — applied at once');
  }
  const capBefore = statCapFor(j);
  j.cores -= needCores; j.evolution++;
  const doors = [];
  if (!liveUntil(j.transformUntil) && j.blood >= 30 && !(j.novel && j.novel.hunger < 20))
    doors.push({ label: '🔥 Transform (power ×1.5)', id: '.transform', why: `${s.resource} ${j.blood}/100 · wants 30` });
  if (j.statPoints > 0) doors.push({ label: `📊 Spend ${j.statPoints} stat points`, id: '.sysstats', why: `new vessel cap ${statCapFor(j)}` });
  doors.push({ label: '🖥️ Daily quests (+XP)', id: '.dailyquest', why: 'system XP feeds the next tier' });
  doors.push({ label: '🖥️ System status', id: '.system', why: `Lv${j.sysLevel} · evolution ${s.evolutions[j.evolution]}` });
  const next = j.evolution < s.evolutions.length - 1
    ? ` Next tier ${s.evolutions[j.evolution + 1]} wants Lv${(j.evolution + 1) * 5} + ${(j.evolution + 1) * 25} cores ` +
      `(you Lv${j.sysLevel}, ${j.cores} cores — ${Math.max(0, (j.evolution + 1) * 25 - j.cores)} cores more).`
    : ' That was the final tier; realm breakthrough alone widens the vessel further.';
  return doorReply(
    `${s.icon}🧬 *EVOLUTION — ${s.evolutions[j.evolution]}!* Bloodline rewritten for ${needCores} cores; ` +
    `${j.cores} cores left. Vessel cap ${capBefore} → ${statCapFor(j)} per stat, power ${jPower(ctx.u)}.${next}\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors.slice(0, 3), 'Evolved — applied at once');
}, ['evolution']);
cmd('systemshop', 'jianghu', 'System shop: buy with cores/stones', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const items = { bloodpack:['Blood/Energy Pack (+50)', 5, () => { j.blood = Math.min(100, j.blood + 50); }],
    statpoint:['Stat Point +1', 10, () => { j.statPoints++; }],
    xppotion:['XP Potion (+150 system XP)', 15, ctx2 => sysGain(ctx2, 150)],
    evolutionstone:['Evolution Stone (+10 cores)', 20, () => { j.cores += 10; }] };
  // Choose-door coherence: bogus ids fell through to the shop list
  // unnamed, extra words were ignored while stones spent, and
  // inherited keys (constructor) passed items[sub] and threw.
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .systemshop <id>`);
  if (sub && !Object.hasOwn(items, sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .systemshop <${Object.keys(items).join('|')}>`);
  const shopWhy = id => id === 'bloodpack'
    ? `${j.system ? SYSTEMS[j.system].resource : 'blood'} ${j.blood}/100 → ${Math.min(100, j.blood + 50)}/100${j.blood > 50 ? ` · ${j.blood - 50} of the +50 wasted at the cap` : ''}`
    : id === 'statpoint' ? `stat points ${j.statPoints} → ${j.statPoints + 1} · vessel cap ${statCapFor(j)}`
    : id === 'xppotion' ? `XP ${j.sysXp}/${j.sysLevel * 100} · +150, overflow banks`
    : `cores ${j.cores} → ${j.cores + 10} · absorb/evolve fuel`;
  if (Object.hasOwn(items, sub)) {
    const [label, cost, fx] = items[sub];
    if (j.stones < cost) return stoneGate(j, cost, label, `.systemshop ${sub}`);
    j.stones -= cost; fx(ctx);
    const landed = sub === 'bloodpack' ? `${j.system ? SYSTEMS[j.system].resource : 'blood'} ${j.blood}/100`
      : sub === 'statpoint' ? `stat points ${j.statPoints}`
      : sub === 'xppotion' ? `XP ${j.sysXp}/${j.sysLevel * 100}${j.bankedSysXp ? ` · ${j.bankedSysXp} banked` : ''}`
      : `cores ${j.cores}`;
    const doors = [];
    if (sub === 'xppotion' && j.sysXp >= j.sysLevel * 100 && j.sysLevel % 10 !== 9)
      doors.push({ label: `⬆️ Promote to Lv${j.sysLevel + 1} (+3 points)`, id: '.system promote', why: 'XP cap full · banked XP releases' });
    if (sub === 'statpoint') doors.push({ label: '📊 Spend stat point', id: '.sysstats', why: `${j.statPoints} held · cap ${statCapFor(j)}` });
    if (sub === 'bloodpack' && j.system && !liveUntil(j.transformUntil) && j.blood >= 30 && !(j.novel && j.novel.hunger < 20))
      doors.push({ label: '🔥 Transform (power ×1.5)', id: '.transform', why: `${SYSTEMS[j.system].resource} ${j.blood}/100 · wants 30` });
    if (sub === 'evolutionstone' && j.cores > 0)
      doors.push({ label: `🔮 Absorb ${j.cores} cores`, id: '.cores absorb', why: `+${j.cores * 15} qi · +${j.cores * 8} XP` });
    for (const [id, [l, c]] of Object.entries(items))
      if (id !== sub && j.stones >= c && doors.length < 3)
        doors.push({ label: `🛒 ${l} (${c} stones)`, id: `.systemshop ${id}`, why: shopWhy(id) });
    if (!doors.length) doors.push({ label: '🖥️ System status', id: '.system', why: `Lv${j.sysLevel} · ${j.stones} stones left` });
    return doorReply(
      `🛒 *[System Shop]* ${label} bought for ${cost} stones — ${landed}; ${j.stones} stones left.\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors.slice(0, 3), 'Bought — applied at once');
  }
  const doors = [];
  for (const [id, [label, cost]] of Object.entries(items))
    if (j.stones >= cost) doors.push({ label: `🛒 ${label} (${cost} stones)`, id: `.systemshop ${id}`, why: shopWhy(id) });
  if (!doors.length) {
    if (j.sect && j.energy >= 15) doors.push({ label: '🏯 Sect errand (+5–19 stones)', id: '.sect errand', why: '15 energy · cheapest pack wants 5 stones' });
    else if (!j.sect) doors.push({ label: '🏯 Join a sect (errands pay stones)', id: '.sect', why: 'errands pay +5–19 stones a run' });
    if (j.energy >= 12) doors.push({ label: '🧭 Explore (12 energy)', id: '.explore', why: 'stone country pays the road' });
    if (!doors.length) doors.push({ label: '🛌 Rest & recover', id: '.rest', why: `energy ${Math.floor(j.energy)} — earning needs 12–15` });
  }
  return doorReply(
    `🛒 *[SYSTEM SHOP]* — ${j.stones} stones in hand. Select-and-apply, only what you can pay for is offered:\n` +
    Object.entries(items).map(([id, [label, cost]]) =>
      `• ${id} — ${label} · ${cost} stones${j.stones >= cost ? ` · ${shopWhy(id)}` : ` · ${cost - j.stones} more stones`}`).join('\n') +
    `\n` + doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'System shop — applied at once');
}, ['syshop']);


// ── World mode / awakening / paths / trials ─────────────────────────────
cmd('worldmode', 'group', 'Admin: group world mode real|galaxy|blend', ctx => {
  const g = ctx.peace.db.groups[ctx.chat] ??= {};
  let sub = (ctx.args[0] || '').toLowerCase(); if (sub === 'galaxy') sub = 'cultivation';
  if (ctx.args.length > (sub === 'preview' ? 2 : 1))
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — world mode unchanged. Usage: .worldmode real|galaxy|blend`);
  if (sub && sub !== 'preview' && !WORLD_MODES[sub])
    return R(`⚠️ Unknown mode *${sub.slice(0, 40)}* — world mode unchanged. Usage: .worldmode real|galaxy|blend`);
  if (sub === 'preview') { const want = (ctx.args[1] || '').toLowerCase() === 'galaxy' ? 'cultivation' : (ctx.args[1] || '').toLowerCase();
    if (!WORLD_MODES[want]) return R('🌍 Preview which? .worldmode preview real|galaxy|blend — nothing changed.');
    return R(`🌍 *Preview ${WORLD_MODES[want]}* (not applied)\n${modePreview(want)}`); }
  if (WORLD_MODES[sub]) { g.worldMode = sub;
    return R(`🌍 Group world mode: *${WORLD_MODES[sub]}*\n${sub==='real'?'Galaxy locked here; real-world economy/gang/crime/clash open in any region/country.':sub==='cultivation'?'Crime/clash locked here; Galaxy open.':'Both worlds open on one character/wallet — shared ledger, heat and net worth, no double-dip.'}`); }
  return R(`🌍 *WORLD MODE* — this group: ${WORLD_MODES[groupMode(ctx.peace, ctx.chat)]}\nAdmin set: .worldmode real|galaxy|blend\nReal = universal real world (any region/country; Lagos is home field, not the limit) · Galaxy = sects/realms/cultivation · Blend = both on one character/wallet/ledger (default). Preview: .worldmode preview real|galaxy|blend — switching never resets anything`,
    ['.worldmode blend','.worldmode real','.worldmode galaxy']);
}, ['gmode'], { groupOnly:true, adminOnly:true });

export const PATHS = {
  cultivator:'🧘 Cultivator — qi, realms, sects', swordsman:'🗡️ Swordsman — sword aura, duels',
  vampire:'🧛 Vampire — blood, shadow tree', werewolf:'🐺 Werewolf — pack, moon forms',
  dragon:'🐉 Dragon — bloodline, beast weapons', warlock:'🔮 Blood Warlock — curses, soul forge',
  healer:'🪷 Healer — mercy, pills', merchant:'💰 Merchant — auctions, caravans',
  assassin:'🌑 Assassin — bounty, chaos', beastmaster:'🐾 Beastmaster — cores, companions',
};
export const PATH_LORE = {
  cultivator: ['Sit still, breathe deep, outlive mountains — the slow road that ends above the clouds.', 'photorealistic cultivator meditating on mountain peak above sea of clouds, dawn light'],
  swordsman: ['One blade, one promise. Every duel is a sentence he intends to finish.', 'photorealistic lone swordsman duelling at dawn in bamboo forest, cinematic motion'],
  vampire: ['Old blood, older manners. The night opens its doors and he already owns the keys.', 'photorealistic elegant vampire noble in dark palace, moonlight through tall windows'],
  werewolf: ['The moon calls and the pack answers — fur, fury and family in one heartbeat.', 'photorealistic werewolf pack running under full moon in pine forest, cinematic'],
  dragon: ['Scales under skin, thunder in the blood — empires negotiate, dragons decide.', 'photorealistic dragon-bloodline warrior with scaled arm, storm sky, epic cinematic'],
  warlock: ['He signs contracts in his own blood and always reads the fine print twice.', 'photorealistic blood warlock casting crimson curse circle in dark ritual chamber'],
  healer: ['Mercy with steady hands — she has talked more ghosts out of bodies than priests have.', 'photorealistic healer cultivator with glowing green qi healing wounded warrior, warm light'],
  merchant: ['Caravans, ledgers, ghost-market credit — wars pause when his prices move.', 'photorealistic wealthy merchant lord in silk robes, caravan and gold scales, market dawn'],
  assassin: ['A name, a price, a shadow that was never there — the ledger closes itself.', 'photorealistic assassin in black on moonlit rooftop overlooking ancient capital, noir'],
  beastmaster: ['Cores in his pouch, a tiger at his heel — the wild walks beside him by choice.', 'photorealistic beastmaster cultivator beside giant white tiger, misty mountain forest'],
};
export const pathLoreOf = id => { const k = String(id || '').toLowerCase();
  return Object.hasOwn(PATH_LORE, k) ? PATH_LORE[k] : null; };
export const pathArtDoorOf = id => { const l = pathLoreOf(id);
  return l ? `.imagine ${l[1]}`.slice(0, 200) : null; };
const TALENTS = [ ['Mortal',1,0.45],['Spirit Root',1.1,0.30],['Heavenly Root',1.25,0.15],['Mutant Cell',1.4,0.07],['Ancient Bloodline',1.6,0.03] ];
cmd('awaken', 'jianghu', 'Random awakening: talent grade rolled once', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0]||'').toLowerCase();
  // Profession-door coherence: a bogus word rolled the awakening
  // (or showed the talent) unnamed, and extra words were ignored
  // while rerolling for 50 stones.
  if (sub && sub !== 'reroll')
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .awaken [reroll]`);
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .awaken reroll`);
  const talentOdds = name => { const i = TALENTS.findIndex(t => t[0] === name);
    return i < 0 ? null : { own: Math.round(TALENTS[i][2] * 100),
      better: Math.round(TALENTS.slice(i + 1).reduce((n, t) => n + t[2], 0) * 100) }; };
  if (j.talent && sub !== 'reroll') {
    const o = talentOdds(j.talent.name), doorsA = [];
    if (j.stones >= 50) doorsA.push({ label: '🎲 Reroll fate (50 stones)', id: '.awaken reroll',
      why: `${j.stones} stones held · ${o ? `${o.better}% rolls better, ${100 - o.better}% same or worse` : 'fate re-rolled'}` });
    else {
      if (j.sect && j.energy >= 15) doorsA.push({ label: '🏯 Sect errand (+5–19 stones)', id: '.sect errand',
        why: `reroll wants ${50 - j.stones} more stones · 15 energy` });
      if (j.energy >= 12) doorsA.push({ label: '⚔️ Hunt for stones', id: '.explore',
        why: `reroll wants ${50 - j.stones} more stones · 12 energy` });
      if (!doorsA.length) doorsA.push({ label: '🛌 Rest & recover', id: '.rest',
        why: `energy ${Math.floor(j.energy)} — errands/hunts need 12–15` });
    }
    doorsA.push(j.path
      ? { label: '🧘 Cultivate', id: '.cultivate', why: `talent ×${j.talent.mult} on every qi gain` }
      : { label: '🧭 Choose your path', id: '.path', why: 'talent rides the path you pick' });
    return doorReply(
      `🧬 Awakened talent: *${j.talent.name}* (cultivation ×${j.talent.mult}` +
      `${j.talent.mult > 1 ? `, +${Math.round((j.talent.mult - 1) * 100)}% qi on cultivate` : ', no qi bonus — the mortal road'}` +
      `${o ? `; a ${o.own}% roll, ${o.better}% of fates roll better` : ''}). ` +
      `Rerolling fate wants 50 stones — you hold ${j.stones}` +
      `${j.stones >= 50 ? ', the price is in hand' : `, ${50 - j.stones} more`}, and the new roll replaces this talent whole.\n` +
      doorsA.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doorsA, 'Awakened talent — applied at once');
  }
  const rerolling = !!j.talent, oldTalent = j.talent?.name;
  if (j.talent) { if (j.stones < 50)
      return stoneGate(j, 50, `Rerolling fate past ${j.talent.name}`, '.awaken reroll');
    j.stones -= 50; }
  let roll = ctx.peace.rng(), picked = TALENTS[0];
  for (const t of TALENTS) { if (roll < t[2]) { picked = t; break; } roll -= t[2]; }
  j.talent = { name: picked[0], mult: picked[1] };
  if (picked[0] === 'Mutant Cell') j.cells += 5;
  if (picked[0] === 'Ancient Bloodline') j.crystals += 3;
  const blessed = rollBlessing(j, ctx.peace.rng);
  const o2 = talentOdds(picked[0]), doorsB = [];
  doorsB.push(j.path
    ? { label: '🧘 Cultivate', id: '.cultivate', why: `talent ×${picked[1]} on every qi gain` }
    : { label: '🧭 Choose your path', id: '.path', why: 'talent rides the path you pick' });
  if (picked[0] === 'Mutant Cell') doorsB.push({ label: '🧬 Absorb cells', id: '.cells absorb',
    why: `${j.cells} cells held · permanent stats` });
  if (j.stones >= 50) doorsB.push({ label: '🎲 Reroll fate (50 stones)', id: '.awaken reroll',
    why: `${j.stones} stones held · ${o2.better}% rolls better` });
  else if (j.sect && j.energy >= 15) doorsB.push({ label: '🏯 Sect errand (+5–19 stones)', id: '.sect errand',
    why: `reroll wants ${50 - j.stones} more stones · 15 energy` });
  return doorReply(
    `🧬⚡ *AWAKENING — ${picked[0]}!*${rerolling ? ` ${oldTalent} is gone, fate re-rolled for 50 stones (${j.stones} stones left).` : ''}` +
    `${blessed ? '\n🌟 *HEAVEN-BLESSED!* Born exception — no stuck gates, heaven favours your breakthroughs.' : ''} ` +
    `Cultivation speed ×${picked[1]}${picked[1] > 1 ? ` (+${Math.round((picked[1] - 1) * 100)}% qi on cultivate)` : ' (no qi bonus — the mortal road)'} — ` +
    `a ${o2.own}% roll; ${o2.better}% of fates roll better, rerolling wants 50 stones (you hold ${j.stones}).` +
    `${picked[0] === 'Mutant Cell' ? ` +5 mutant cells (${j.cells} held).` : ''}` +
    `${picked[0] === 'Ancient Bloodline' ? ` +3 crystals (${j.crystals} held).` : ''}\n` +
    doorsB.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doorsB, 'Awakening — applied at once');
}, ['awakening','talent']);
cmd('path', 'jianghu', 'Choose your class/path', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0]||'').toLowerCase();
  // Scene-delta34: path walls were flat — no attribute bonus named,
  // re-choose offered as a dead door, switch distance only on info,
  // unknown/no-id bare Usage. Bonus exact, only doors that commit.
  const bonus = id => Object.entries(PATH_ATTRS[id] || {})
    .map(([k, v]) => `${k.toUpperCase()} +${v}`).join(' · ');
  const pathRows = () => Object.entries(PATHS).map(([id, d]) =>
    j.path === id
      ? { id: '.attrs', title: `${d} · yours`, description: `Bonus ${bonus(id)} · switching away wants 100 stones` }
      : j.path && j.stones < 100
        ? { id: `.path ${id} info`, title: d, description: `Bonus ${bonus(id)} · switch wants 100 stones, ${100 - j.stones} more` }
        : { id: `.path choose ${id}`, title: `Choose ${d}`, description: `Bonus ${bonus(id)}${j.path ? ' · switch 100 stones' : ' · first path free'}` });
  const listOut = head => {
    const doors = j.path
      ? [{ label: '📊 Attributes', id: '.attrs', why: `bonus ${bonus(j.path)} riding you` },
         { label: '🧬 Awaken / talent', id: '.awaken', why: j.talent ? `${j.talent.name} ×${j.talent.mult}` : 'no talent rolled yet' }]
      : [{ label: '🧘 Choose Cultivator', id: '.path choose cultivator', why: `free · bonus ${bonus('cultivator')}` },
         { label: '🧛 Choose Vampire', id: '.path choose vampire', why: `free · bonus ${bonus('vampire')}` }];
    const out = doorReply(head + '\n' + Object.entries(PATHS).map(([id, d]) =>
      `${d}${j.path === id ? ' · yours' : ''} — bonus ${bonus(id)}\n   🎙️ ${pathLoreOf(id)[0]}`).join('\n') +
      '\n' + doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors, '🧭 Paths — choose applied at once');
    out.list.sections[0].rows = pathRows();
    return out;
  };
  if (sub && sub !== 'choose' && !Object.hasOwn(PATHS, sub))
    return listOut(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. ` +
      `First path is free, switching wants 100 stones (you hold ${j.stones}); every bonus applies at once:`);
  if (Object.hasOwn(PATHS, sub) && (ctx.args[1] || '').toLowerCase() === 'info') {
    if (ctx.args.length > 2)
      return R(`⚠️ Extra “${ctx.args.slice(2).join(' ').slice(0, 40)}” — nothing done. Usage: .path ${sub} info`);
    const mine = j.path === sub, switching = j.path && !mine;
    const short = switching && j.stones < 100;
    const doors = mine
      ? [{ label: '📊 Attributes', id: '.attrs', why: `bonus ${bonus(sub)} riding you` },
         { label: '🎨 Photoreal art', id: pathArtDoorOf(sub) },
         { label: '🧭 All paths', id: '.path', why: 'switching wants 100 stones' }]
      : short
        ? [(j.sect && j.energy >= 15
            ? { label: '🏯 Sect errand (+5–19 stones)', id: '.sect errand', why: `15 energy · switch wants ${100 - j.stones} more stones` }
            : { label: '⚔️ Hunt for stones', id: '.explore', why: `12 energy · switch wants ${100 - j.stones} more stones` }),
           { label: '🎨 Photoreal art', id: pathArtDoorOf(sub) },
           { label: '🧭 All paths', id: '.path' }]
        : [{ label: `🧭 Choose ${sub}`, id: `.path choose ${sub}`,
             why: switching ? `100 stones · lands ${j.stones - 100} stones` : 'first path free' },
           { label: '🎨 Photoreal art', id: pathArtDoorOf(sub) },
           { label: '🧭 All paths', id: '.path' }];
    const out = doorReply(`🧭 *${PATHS[sub]}*${mine ? ' · yours' : ''} — bonus ${bonus(sub)} on every check that reads it.\n🎙️ ${pathLoreOf(sub)[0]}` +
      (mine ? `\nAlready walking it; re-choosing changes nothing and burns nothing.`
        : switching ? `\nSwitching from ${PATHS[j.path]} (bonus ${bonus(j.path)}) wants 100 stones — ${short ? `${100 - j.stones} more (you hold ${j.stones})` : `you hold ${j.stones}, lands ${j.stones - 100} stones`}.`
        : `\nFirst path is free; switching later wants 100 stones.`) +
      '\n' + doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why || ''}`).join('\n'),
      doors, 'Path — applied at once');
    return attachLore(out, 'path', sub, `🧭 ${PATHS[sub]}`);
  }
  if (sub && ctx.args.length > (sub === 'choose' ? 2 : 1))
    return R(`⚠️ Extra “${ctx.args.slice(sub === 'choose' ? 2 : 1).join(' ').slice(0, 40)}” — nothing done. Usage: .path ${sub}${sub === 'choose' ? ' <id>' : ''}`);
  if (sub === 'choose' || Object.hasOwn(PATHS, sub)) {
    const id = Object.hasOwn(PATHS, sub) ? sub : (ctx.args[1]||'').toLowerCase();
    if (id && !Object.hasOwn(PATHS, id))
      return listOut(`⚠️ Unknown “${String(ctx.args[1]).slice(0, 40)}” — nothing done. Pick a road that exists:`);
    if (!id) return listOut(`🧭 *Choosing wants a road* — first path free, bonus applies at once, switching later wants 100 stones (you hold ${j.stones}):`);
    if (j.path === id) {
      const doors = [{ label: '📊 Attributes', id: '.attrs', why: `bonus ${bonus(id)} riding you` },
        { label: '🧭 All paths', id: '.path', why: 'switching wants 100 stones' }];
      return doorReply(`🧭 *${PATHS[id]}* is already yours — nothing changed, no stones burned (you hold ${j.stones}). Bonus ${bonus(id)} rides every check:\n` +
        doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
        doors, 'Path — applied at once');
    }
    if (j.path && j.stones < 100)
      return stoneGate(j, 100, `Switching ${PATHS[j.path]} → ${PATHS[id]}`, `.path choose ${id}`);
    const prev = j.path;
    if (prev) j.stones -= 100;
    j.path = id;
    if (SYSTEMS[id]) j.system = id;
    const doors = [];
    if (!j.talent) doors.push({ label: '🧬 Awaken talent', id: '.awaken', why: 'talent rides the path you picked' });
    doors.push({ label: '📊 Attributes', id: '.attrs', why: `bonus ${bonus(id)} now riding you` },
      { label: '⚔️ Ability book', id: '.ability', why: 'grow the road' });
    const out = doorReply(`🧭 Path chosen: *${PATHS[id]}* — bonus ${bonus(id)} applies at once` +
      `${prev ? `, left ${PATHS[prev]} for 100 stones (${j.stones} stones left)` : ', first path free'}` +
      `${j.talent ? ` · talent ${j.talent.name} ×${j.talent.mult}` : ' · no talent yet'}.\n🎙️ ${pathLoreOf(id)[0]}\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors, 'Path — applied at once');
    return attachLore(out, 'path', id, `🧭 ${PATHS[id]}`);
  }
  return listOut(`🧭 *PATHS / CLASSES* — yours: ${j.path ? `${PATHS[j.path]} (bonus ${bonus(j.path)})` : 'none yet — no bonus rides you'}. ` +
    `${j.path ? `Switching wants 100 stones (you hold ${j.stones}${j.stones < 100 ? `, ${100 - j.stones} more` : `, lands ${j.stones - 100}`}).` : 'First path is free.'} ` +
    `Talent: ${j.talent ? `${j.talent.name} ×${j.talent.mult}` : 'unawakened — .awaken rolls it'}:`);
}, ['class','classes']);
// Level trials: difficulty scales with total level; gate major breakthroughs.
export const totalLevel = j => j.realm * 9 + j.stage + j.sysLevel;
const TRIAL_KINDS = [ ['cultivate','Cultivate'],['explore','Explore/hunt'],['contract','Contracts/duels'],['errand','Sect errands'],['forge','Forge/brew/work'] ];
export function trialDone(j) { if (!j.trial) return false;
  return (j.quests[j.trial.kind]||0) - j.trial.at >= j.trial.need; }
export function trialText(j) { const t=j.trial; if(!t) return 'no trial';
  return `${t.rank}-rank trial Lv${t.level}: ${t.label} ×${t.need} (${Math.min(t.need,(j.quests[t.kind]||0)-t.at)}/${t.need})`; }
cmd('trial', 'jianghu', 'Major promotion quest only: Stage 9 realm / Lv9-10 crossings', ctx => {
  const sub = (ctx.args[0]||'').toLowerCase();
  if (ctx.args.length > 1 || (sub && !['start', 'claim'].includes(sub)))
    return R(`⚠️ Unknown “${ctx.args.join(' ').slice(0, 40)}” — no trial started or claimed. Usage: .trial · .trial start · .trial claim`);
  const j = ensureJ(ctx.u);
  if (sub === 'start' || (!sub && !j.trial)) { // claim with no trial must not start one
    if (j.promotion) return R(`⚖️ Promotion already earned (${j.promotion.gate}). Spend it: ${j.promotion.gate === 'system' ? '.system promote' : '.breakthrough'}`);
    const level = totalLevel(j);
    const sysCapped = j.system && j.sysXp >= j.sysLevel * 100;
    const cBody = ensureCultivation(j);
    const bodyMajorReady = cBody.bodyStage >= 9;
    const gate = sysCapped && j.sysLevel % 10 === 9 && j.qi < qiNeed(j) ? 'system'
      : (j.stage >= 9 ? 'realm' : (bodyMajorReady ? 'body' : null));
    if (!gate) return R(`⚖️ *No promotion quest needed right now.* Quests gate ONLY major crossings — qi Stage 9 → next named realm, body Stage 9 → next body realm, system Lv9→10/19→20.\n${trackLines(j,qiNeed,realmName)}\nMinor stages: fill qi/exp, then .breakthrough / .bodybreakthrough directly.`, ['.cultivate','.bodytrain','.cultivator']);
    const [kind,label] = TRIAL_KINDS[Math.floor(ctx.peace.rng()*TRIAL_KINDS.length)];
    const at = attributes(ctx.u);
    const major = true; // trials now only start for major gates
    const need = major
      ? Math.max(1, Math.min(30, 2 + Math.floor(level/3) - Math.floor(at.luck/25) - Math.floor(at.wil/30)))
      : Math.max(1, Math.min(8, 1 + Math.floor(level/6) - Math.floor(at.luck/40) - Math.floor(at.wil/50)));
    const rank = level>=60?'SSS':level>=45?'SS':level>=32?'S':level>=22?'A':level>=14?'B':level>=7?'C':'D';
    j.trial = { kind, label, need, at: j.quests[kind]||0, level: gate === 'system' ? j.sysLevel : level, rank, forRealm: gate==='body'?cBody.bodyRealm:j.realm, forStage: j.stage, gate };
    return R(`⚖️ *${rank}-RANK MAJOR PROMOTION QUEST* (${gate === 'system' ? `System Lv${j.sysLevel} → Lv${j.sysLevel + 1}` : gate==='body' ? 'Body Stage 9 → next body realm' : `${realmName(j)} → ${REALMS[j.realm+1]||'next realm'}`})\n${label} ×${need}. Only major crossings are quest-gated; qi/exp earned meanwhile banks and tempers the body.\nProgress: .trial · then ${gate === 'system' ? '.system promote' : gate==='body' ? '.bodybreakthrough' : '.breakthrough'}.`,
      ['.cultivate','.explore','.contracts']);
  }
  if (sub === 'claim') {
    if (!trialDone(j)) return R(`⚖️ ${trialText(j)} — not done.`);
    const t=j.trial; j.trial=null; j.trialsDone++;
    j.promotion = t.gate === 'system' ? { gate:'system', level:t.level } : { gate:t.gate||'realm', realm:t.forRealm, stage:t.forStage ?? j.stage };
    let stones=10+t.level, crystals=Math.floor(t.level/10); const pts=1+Math.floor(t.level/15);
    const critTrial = ctx.peace.rng() < attributes(ctx.u).crit; if (critTrial) { stones*=2; crystals+=1; } j.stones+=stones; j.crystals+=crystals; j.shadowPts+=pts; j.cells+= t.level>=20?1:0;
    return R(`⚖️🏆 *Trial complete (${t.rank})!* +${stones} stones · +${crystals} crystals · +${pts} shadow points${t.level>=20?' · +1 mutant cell':''}. Promotion unlocked: ${t.gate === 'system' ? '.system promote' : t.gate==='body' ? '.bodybreakthrough' : '.breakthrough'}.`,
      [t.gate === 'system' ? '.system promote' : t.gate==='body' ? '.bodybreakthrough' : '.breakthrough','.shadow']);
  }
  return R(`⚖️ ${trialText(j)}${trialDone(j)?'\n✅ Done — .trial claim':''}`, ['.trial claim','.trial start']);
}, ['leveltask','levelup','promotion']);

// ── Novel systems: abilities, books, cells, crystal shop, shadow, family ─
export const ABILITIES = {
  shadow:{name:'Shadow Ability',icon:'🌑'}, blood:{name:'Blood Ability',icon:'🩸'},
  earth:{name:'Earth Ability',icon:'🪨'}, lightning:{name:'Lightning Ability',icon:'⚡'},
  fire:{name:'Fire Ability',icon:'🔥'}, ice:{name:'Ice Ability',icon:'❄️'},
  transformation:{name:'Transformation Ability',icon:'🐺'}, dragon:{name:'Dragon Ability',icon:'🐉'},
};
cmd('ability', 'jianghu', 'Abilities Lv1-8, sublevels, books & originals', ctx => {
  const j=ensureJ(ctx.u), sub=(ctx.args[0]||'').toLowerCase(), id=(ctx.args[1]||'').toLowerCase();
  // Value-door coherence: bogus subs fell through to the list unnamed,
  // bogus ids usage-refused unnamed (train even advised buying the
  // bogus book), extra words were ignored while stones/books spent,
  // and inherited keys (constructor) passed ABILITIES[id] and spent
  // stones into undefined/NaN state. Name the word, nothing done.
  if (sub && !['book', 'original', 'train'].includes(sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .ability [book|original|train <id>]`);
  if (sub && ctx.args.length > 2)
    return R(`⚠️ Extra “${ctx.args.slice(2).join(' ').slice(0, 40)}” — nothing done. Usage: .ability ${sub} <id>`);
  if (sub && id && !Object.hasOwn(ABILITIES, id))
    return R(`⚠️ Unknown “${String(ctx.args[1]).slice(0, 40)}” — nothing done. Usage: .ability ${sub} <${Object.keys(ABILITIES).join('|')}>`);
  if (sub==='book' || sub==='original') {
    if (!id) return R('Usage: .ability book|original <'+Object.keys(ABILITIES).join('|')+'>');
    const original = sub==='original';
    const cost = original?200:40; // stones; originals teach deeper, books cap sublevel gain
    if (j.stones<cost) return stoneGate(j, cost,
      `${original ? 'Original (3 books, teaches deeper)' : 'Ability book'} — ${ABILITIES[id].name}`,
      `.ability ${sub} ${id}`);
    j.stones-=cost; j.books[id]=(j.books[id]||0)+(original?3:1);
    j.abilities[id] ??= {level:1,sub:1};
    const bd=[{label:`📘 Train ${id} now`,id:`.ability train ${id}`,why:`${j.books[id]} books held · one sublevel each`},
      {label:'📚 All abilities',id:'.ability',why:`power ${jPower(ctx.u)} · levels and books`}];
    return doorReply(`${ABILITIES[id].icon} ${original?'📕 *ORIGINAL*':'📘 Ability book'} — ${ABILITIES[id].name} Lv${j.abilities[id].level}.${j.abilities[id].sub} (power +${j.abilities[id].level*20+j.abilities[id].sub*3}). Paid ${cost} stones, ${j.stones} left; books held ${j.books[id]}. Train now:\n`+
      bd.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),bd,'Abilities — applied at once');
  }
  if (sub==='train') {
    if (!id) return R('Usage: .ability train <'+Object.keys(ABILITIES).join('|')+'>');
    const a=j.abilities[id];
    if (!a || (j.books[id]||0)<=0) {
      const head = !a ? `Learn first — ${ABILITIES[id].name} is not yours yet.`
        : `No ${id} books left — ${ABILITIES[id].name} Lv${a.level}.${a.sub} waits on the next page.`;
      if (j.stones < 40) { const g = stoneGate(j, 40,
        `Ability book — ${ABILITIES[id].name}`, `.ability book ${id}`);
        g.text = `${head}\n` + g.text; return g; }
      return doorReply(`${head}\nA book is 40 stones and you hold ${j.stones} — buy it and train.`,
        [{ label: `📘 Buy ${id} book (40 stones)`, id: `.ability book ${id}`,
           why: `lands ${j.stones - 40} stones · then .ability train ${id}` },
         { label: `📕 Original (200 stones, 3 books)`, id: `.ability original ${id}`,
           why: j.stones >= 200 ? 'teaches deeper' : `${200 - j.stones} more stones` },
         { label: '📚 All abilities', id: '.ability', why: 'levels and books held' }]
          .filter(d => d.id !== `.ability original ${id}` || j.stones >= 200),
        'Books — applied at once');
    }
    if (a.level>=8 && a.sub>=8) { const md=[{label:'📚 All abilities',id:'.ability',why:'train another line'},
        {label:'🌑 Shadow tree',id:'.shadow',why:`${j.shadowPts} points held`}];
      return doorReply(`${ABILITIES[id].icon} *${ABILITIES[id].name} MAX Lv8.8* — already at the ceiling, nothing spent; your ${j.books[id]} book(s) stay in hand. Power +${8*20+8*3} from this line, total ${jPower(ctx.u)}:\n`+
        md.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),md,'Abilities — applied at once'); }
    j.books[id]--; a.sub++; let levelled=false;
    if (a.sub>8) { a.level++; a.sub=1; j.shadowPts++; levelled=true; }
    const qiBefore=j.qi, banked=gainQi(ctx.u, a.level*10);
    const td=[];
    if ((j.books[id]||0)>0) td.push({label:`📘 Train ${id} again`,id:`.ability train ${id}`,why:`${j.books[id]} books left · next sublevel`});
    else if (j.stones>=40) td.push({label:`📘 Buy ${id} book (40 stones)`,id:`.ability book ${id}`,why:`lands ${j.stones-40} stones`});
    if (levelled) td.push({label:'🌑 Shadow tree (+1 point)',id:'.shadow',why:`${j.shadowPts} points held · +15 power a level`});
    td.push({label:'📚 All abilities',id:'.ability',why:'levels, books, power'});
    return doorReply(`${ABILITIES[id].icon} *${ABILITIES[id].name} Lv${a.level}.${a.sub}*${levelled?' — level up, +1 shadow point':''} (power +${a.level*20+a.sub*3} from this line). Books left ${j.books[id]}. Qi ${qiBefore} → ${j.qi}${banked?` (+${banked} banked past the cap)`:''}. Power ${jPower(ctx.u)}:\n`+
      td.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),td.slice(0,3),'Abilities — applied at once');
  }
  const trainable=Object.keys(ABILITIES).filter(aid=>(j.books[aid]||0)>0&&j.abilities[aid]&&!(j.abilities[aid].level>=8&&j.abilities[aid].sub>=8));
  const ad=[];
  if (trainable.length) ad.push({label:`📘 Train ${trainable[0]}`,id:`.ability train ${trainable[0]}`,why:`${j.books[trainable[0]]} books held · sublevel up`});
  if (j.stones>=40) { const un=Object.keys(ABILITIES).find(aid=>!j.abilities[aid])||'shadow';
    ad.push({label:`📘 Buy ${un} book (40 stones)`,id:`.ability book ${un}`,why:`lands ${j.stones-40} stones · then train`}); }
  else ad.push({label:'🏯 Sect errand / hunt for stones',id:j.sect&&j.energy>=15?'.sect errand':'.explore',why:`book is 40 stones, ${40-j.stones} more`});
  ad.push({label:'🌑 Shadow tree',id:'.shadow',why:`${j.shadowPts} points · level-ups pay +1`});
  return doorReply(`📚 *ABILITIES* (Lv1-8 · sublevels .1-.8) — every level is +20 power, every sublevel +3; a book (40 stones) trains one sublevel, an original (200) teaches 3 books deep, level-ups pay +1 shadow point. Stones ${j.stones}${j.stones<40?`, ${40-j.stones} more to a book`:''}:\n`+Object.entries(ABILITIES).map(([aid,a])=>{
    const cur=j.abilities[aid]; return `• ${a.icon} ${aid} — ${a.name}${cur?` Lv${cur.level}.${cur.sub} (power +${cur.level*20+cur.sub*3})`:' not learned yet'} · books ${j.books[aid]||0}${(j.books[aid]||0)>0?' · .ability train '+aid:j.stones>=40?' · .ability book '+aid:''}`;}).join('\n')+
    `\n`+ad.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),ad,'Abilities — applied at once');
}, ['abilities']);

// Crystal gate (scenedelta31): flat "Need N (have X)" named no
// missing count and lying earn list. Crystals only from miner work
// (40%), trial crits, Ancient awakening. Exact missing, only doors
// that work now.
function crystalDoors(j){
  const d=[];
  if(j.profession==='miner'&&j.energy>=15)d.push({label:'⛏️ Mine (40% +1 crystal)',id:'.profession work',why:'miner · 15 energy · +3 ore either way'});
  d.push({label:'⚖️ Trial (crit pays +1 crystal)',id:'.trial',why:'crit doubles stones and drops a crystal'});
  if(j.crystals>=2)d.push({label:'🧬 Buy mutant cell (2 crystals)',id:'.crystalshop cell',why:`${j.crystals} held · lands ${j.crystals-2}`});
  if(!j.talent)d.push({label:'🌟 Awaken (Ancient +3 crystals)',id:'.awaken',why:'3% Ancient roll · Mutant pays cells instead'});
  else if(j.profession!=='miner')d.push({label:'⛏️ Professions — miner pays crystals',id:'.profession',why:'miner work: 40% +1 crystal a shift'});
  return d.slice(0,3);
}
function crystalGate(j,need,label,retry){
  const have=Math.max(0,Math.floor(j.crystals)||0),missing=need-have,doors=crystalDoors(j);
  return doorReply(`💎 *Crystals ${have}* — ${label} wants ${need} crystals, ${missing} more. `+
   `Crystals do not tick back; mine or trial now:\n`+
   doors.map(d=>`• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n')+
   `\nThen ${retry} — nothing spent.`,doors,'Earn crystals — applied at once');
}
cmd('cells', 'jianghu', 'Mutant cells: absorb for stats/power', ctx => {
  const j=ensureJ(ctx.u), sub=(ctx.args[0]||'').toLowerCase();
  if (sub && sub !== 'absorb')
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .cells [absorb]`);
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .cells absorb`);
  const earnDoors=()=>{
    const d=[];
    if(j.crystals>=2)d.push({label:'🧬 Buy mutant cell (2 crystals)',id:'.crystalshop cell',why:`${j.crystals} crystals · lands ${j.crystals-2}`});
    if(j.profession==='herbalist'&&j.energy>=15)d.push({label:'🌿 Herbalist work (30% +1 cell)',id:'.profession work',why:'15 energy · +3 herbs either way'});
    if(!j.talent)d.push({label:'🌟 Awaken (Mutant +5 cells)',id:'.awaken',why:'7% Mutant roll'});
    d.push({label:'⚖️ Trial Lv20+ (+1 cell)',id:'.trial',why:'high trials drop a cell'});
    if(j.crystals<2)d.push({label:'💎 Crystal shop (cell is 2)',id:'.crystalshop',why:`${2-j.crystals} more crystals to a cell`});
    return d.slice(0,3);};
  if (sub==='absorb') {
    if (j.cells<=0){const d=earnDoors();return doorReply(
      `🧬 *Mutant cells 0* — nothing to absorb, nothing spent. One cell is permanent STR+2 VIT+2 and +30 blood; earn one now:\n`+
      d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n')+
      `\nThen .cells absorb.`,d,'Earn a cell — applied at once');}
    const before=j.blood;j.cells--; j.stats.str+=2; j.stats.vit+=2; j.blood=Math.min(100,j.blood+30);
    const waste=30-(j.blood-before),d=[];
    if(j.cells>=1)d.push({label:'🧬 Absorb another cell',id:'.cells absorb',why:`${j.cells} left · STR+2 VIT+2 again`});
    d.push({label:'🖥️ System status',id:'.system',why:`power ${jPower(ctx.u)} · stats permanent`});
    d.push({label:'💎 Crystal shop',id:'.crystalshop',why:`${j.crystals} crystals held`});
    return doorReply(`🧬 *Mutant cell absorbed* — permanent STR+2 VIT+2 (now STR ${j.stats.str} VIT ${j.stats.vit}), blood ${before} → ${j.blood}/100 (+30${waste?`, ${waste} wasted at the cap`:''}). Cells left ${j.cells}. Power ${jPower(ctx.u)}:\n`+
      d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Cells — applied at once');
  }
  const d=j.cells>=1?[{label:'🧬 Absorb a cell (+30 blood)',id:'.cells absorb',why:`${j.cells} held · permanent STR+2 VIT+2`},
    {label:'💎 Crystal shop',id:'.crystalshop',why:`${j.crystals} crystals · cell is 2`},
    {label:'🖥️ System status',id:'.system',why:`power ${jPower(ctx.u)}`}]:earnDoors();
  return doorReply(`🧬 *Mutant cells ${j.cells}* · crystals ${j.crystals}. Each absorb is permanent STR+2 VIT+2 and +30 blood (cap 100) — stats never fade, cells do not tick back. ${j.cells>=1?'Absorb now:':`A cell from the shop is 2 crystals, ${Math.max(0,2-j.crystals)} more; earn one:`}\n`+
    d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Cells — applied at once');
}, ['mutant','cell']);
cmd('crystalshop', 'jianghu', 'Crystal shop: auto-creates items from crystals', ctx => {
  const j=ensureJ(ctx.u), sub=(ctx.args[0]||'').toLowerCase();
  const items={ cell:['Mutant Cell',2,()=>j.cells++], book:['Random Ability Book',2,()=>{const ids=Object.keys(ABILITIES);const id=ids[Math.floor(ctx.peace.rng()*ids.length)];j.books[id]=(j.books[id]||0)+1;j.abilities[id]??={level:1,sub:1};return id;}],
    beastweapon:['Beast Weapon (tier by crystals)',5,()=>{const tier=1+Math.floor(ctx.peace.rng()*5);j.weapon={name:`Beast Weapon T${tier}`,power:60*tier+j.realm*30,tier,beast:true};return 'T'+tier;}],
    shadowpt:['Shadow Point',3,()=>j.shadowPts++], pill:['Breakthrough Pill',2,()=>j.pills++] };
  // Choose-door coherence: bogus ids fell through to the shop list
  // unnamed, extra words were ignored while crystals spent, and
  // inherited keys (constructor) passed items[sub] and threw.
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .crystalshop <id>`);
  if (sub && !Object.hasOwn(items, sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .crystalshop <${Object.keys(items).join('|')}>`);
  const why={cell:'permanent STR+2 VIT+2 +30 blood on absorb',book:'train an ability sublevel',beastweapon:'tier 1-5 weapon, power scales with realm',shadowpt:'one shadow-tree level',pill:'+15% breakthrough, auto-used'};
  if (Object.hasOwn(items, sub)) { const [label,cost,fx]=items[sub];
    if (j.crystals<cost) return crystalGate(j,cost,`${label} (${why[sub]})`,`.crystalshop ${sub}`);
    j.crystals-=cost; const extra=fx();
    const d=[];
    if(sub==='cell')d.push({label:'🧬 Absorb the cell',id:'.cells absorb',why:`${j.cells} held · permanent STR+2 VIT+2`});
    else if(sub==='book'&&extra)d.push({label:`📘 Train ${extra}`,id:`.ability train ${extra}`,why:'book in hand · sublevel up'});
    else if(sub==='beastweapon')d.push({label:'🔥 Soul-forge bind (20 cores)',id:'.soulforge',why:`${j.cores} cores · Soul Strike`});
    else if(sub==='shadowpt')d.push({label:'🌑 Shadow tree',id:'.shadow',why:`${j.shadowPts} points held`});
    else if(sub==='pill')d.push({label:'⚡ Breakthrough',id:'.breakthrough',why:`${j.pills} pills · +15% auto-used`});
    d.push({label:'💎 Crystal shop',id:'.crystalshop',why:`${j.crystals} crystals left`});
    return doorReply(`💎 *[Crystal Shop auto-created]* ${label}${extra?' · '+extra:''} — ${why[sub]}. Paid ${cost} crystals, ${j.crystals} left. Power ${jPower(ctx.u)}:\n`+
      d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Crystal shop — applied at once');
  }
  const afford=Object.entries(items).filter(([, [,c]])=>j.crystals>=c);
  const d=afford.length?afford.slice(0,3).map(([id,[l,c]])=>({label:`💎 ${l} (${c} crystals)`,id:`.crystalshop ${id}`,why:`${why[id]} · lands ${j.crystals-c}`})):crystalDoors(j);
  return doorReply(`💎 *CRYSTAL SHOP* — the system auto-creates from crystals (${j.crystals} held). Crystals come from miner work (40%), trial crits, Ancient awakening:\n`+
    Object.entries(items).map(([id,[l,c]])=>`• ${l} — ${c} crystals${j.crystals>=c?` in hand (.crystalshop ${id})`:` , ${c-j.crystals} more`} · ${why[id]}`).join('\n')+
    `\n`+d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Crystal shop — applied at once');
}, ['crystals']);
const SHADOW_TREE={ cloak:'Shadow Cloak (hide power)', step:'Shadow Step (crit)', drain:'Shadow Drain (lifesteal)', domain:'Shadow Domain (aura)', ash:'Shadow Ash Form' };
cmd('shadow', 'jianghu', 'Shadow skill tree (points from trials/abilities)', ctx => {
  const j=ensureJ(ctx.u), sub=(ctx.args[0]||'').toLowerCase();
  // Choose-door coherence: bogus ids fell through to the tree
  // unnamed, extra words were ignored while a point spent, and
  // inherited keys (constructor/__proto__) passed SHADOW_TREE[sub]
  // and burned a point into NaN state.
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .shadow <id>`);
  if (sub && !Object.hasOwn(SHADOW_TREE, sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .shadow <${Object.keys(SHADOW_TREE).join('|')}>`);
  const earnDoors=()=>{ const d=[];
    const trainable=Object.keys(ABILITIES).find(aid=>(j.books[aid]||0)>0&&j.abilities[aid]&&j.abilities[aid].sub>=8&&j.abilities[aid].level<8);
    if (trainable) d.push({label:`📘 Train ${trainable} (level-up +1 point)`,id:`.ability train ${trainable}`,why:'sublevel .8 · next book levels it'});
    if (j.crystals>=3) d.push({label:'💎 Buy shadow point (3 crystals)',id:'.crystalshop shadowpt',why:`${j.crystals} crystals · lands ${j.crystals-3}`});
    d.push({label:'📚 Abilities (level-ups pay points)',id:'.ability',why:'every ability level-up +1 shadow point'});
    d.push({label:'⚖️ Trial claim pays points',id:'.trial',why:'major promotion trials pay 1+ shadow points'});
    return d.slice(0,3); };
  if (Object.hasOwn(SHADOW_TREE, sub)) { if(j.shadowPts<=0) { const d=earnDoors();
      return doorReply(`🌑 *Shadow points 0* — ${SHADOW_TREE[sub]} wants 1 point, nothing spent. Points come from trial claims, ability level-ups (+1), major breakthroughs (+2), or 3 crystals in the crystal shop; earn one now:\n`+
        d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n')+`\nThen .shadow ${sub}.`,d,'Earn shadow points — applied at once'); }
    j.shadowPts--; j.shadow[sub]=(j.shadow[sub]||0)+1;
    const d=[];
    if (j.shadowPts>0) d.push({label:'🌑 Spend another point',id:'.shadow',why:`${j.shadowPts} left · +15 power a level`});
    if (sub==='ash') d.push({label:'🌑 Shadow Ash Form (×2.0)',id:'.form shadowash',why:'ash held · 40 blood'});
    d.push(...earnDoors());
    return doorReply(`🌑 *${SHADOW_TREE[sub]} Lv${j.shadow[sub]}* — +15 power from this level (tree total +${Object.values(j.shadow).reduce((a,x)=>a+x*15,0)}). Shadow points left ${j.shadowPts}. Power ${jPower(ctx.u)}${sub==='ash'?' · Shadow Ash Form unlocked (×2.0, 40 blood)':''}:\n`+
      d.slice(0,3).map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d.slice(0,3),'Shadow tree — applied at once'); }
  const sd=j.shadowPts>0?Object.keys(SHADOW_TREE).slice(0,2).map(id=>({label:`🌑 ${SHADOW_TREE[id]} Lv${(j.shadow[id]||0)+1}`,id:`.shadow ${id}`,why:`1 point · +15 power${id==='ash'?' · unlocks form ×2.0':''}`}))
    .concat([{label:'📚 Abilities',id:'.ability',why:'level-ups pay +1 point'}]):earnDoors();
  return doorReply(`🌑 *SHADOW SKILL TREE* — points ${j.shadowPts}. Every level is +15 power; ash unlocks Shadow Ash Form (×2.0). Points: trial claims, ability level-ups (+1), major breakthroughs (+2), crystal shop (3 crystals):\n`+
    Object.entries(SHADOW_TREE).map(([id,d])=>`• ${d} Lv${j.shadow[id]||0}${j.shadowPts>0?' · .shadow '+id+' (1 point)':''}`).join('\n')+
    `\n`+sd.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),sd,'Shadow tree — applied at once');
}, ['shadowtree']);
cmd('family', 'jianghu', 'Families & knights: found, join, swear', ctx => {
  const j=ensureJ(ctx.u);
  // .knight alias carries no sub word; the mention is the target.
  const sub=ctx.cmd==='knight' ? 'knight' : (ctx.args[0]||'').toLowerCase();
  // Profession-door coherence: bogus subs fell through to the
  // family card unnamed and extra words were ignored while
  // knighting. Found/join names stay free text. The knight
  // mention token itself is the target, not an extra word —
  // counting it made the door unreachable.
  if (sub && !['found','join','knight'].includes(sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .family [found <name>|join <name>|knight @user]`);
  if (sub==='knight') {
    const rest=ctx.args.slice(ctx.cmd==='knight' ? 0 : 1);
    // One @token is the mention rendering; anything else is extra.
    const extra=rest.filter((a,i) => !(i===0 && a.startsWith('@') && ctx.mentions.length));
    if (extra.length)
      return R(`⚠️ Extra “${extra.join(' ').slice(0, 40)}” — nothing done. Usage: .family knight @user`);
  }
  if (sub==='found') { const name=ctx.args.slice(1).join(' ')||ctx.u.name+' Family';
    if (j.family===name) { const d=[{label:'🏯 Family card',id:'.family',why:`rep ${j.rep} · yours already`},
        {label:'🧭 Galaxy',id:'.galaxy',why:'raise the name'}];
      return doorReply(`🏯 *${name}* is already yours — nothing spent, no second founding fee. Rep ${j.rep}. Knights swear with .family knight @user, members join free:\n`+
        d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Family — applied at once'); }
    if (ctx.u.wallet<1000000) return cashGate(ctx.u,j,1000000,`Founding *${name}*`,`.family found ${name}`,
      'Founding pays rep +3 and a name knights swear to; joining a family is free meanwhile.');
    const prev=j.family; ctx.u.wallet-=1000000; j.family=name; j.rep+=3;
    const d=[{label:'🏯 Family card',id:'.family',why:`rep ${j.rep} · knights and members`},
      {label:'🧭 Galaxy',id:'.galaxy',why:'raise the name'}];
    return doorReply(`🏯 *${name}* founded${prev?` — you left ${prev} behind`:''}. Paid ₦1,000,000, wallet ${fmt(ctx.u.wallet)} left; rep +3 (now ${j.rep}). Knights swear to you: .family knight @user · members .family join ${name} (free):\n`+
      d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Family — applied at once'); }
  if (sub==='join') { const prev=j.family, name=ctx.args.slice(1).join(' ')||'Free Family';
    const d=[{label:'🏯 Family card',id:'.family',why:`rep ${j.rep}`},
      {label:'🧭 Galaxy',id:'.galaxy',why:'raise the name'}];
    if (prev===name) return doorReply(`🏯 Already of *${name}* — nothing changed, joining is free. Rep ${j.rep}:\n`+
      d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Family — applied at once');
    j.family=name;
    return doorReply(`🏯 Joined *${name}*${prev?` — left ${prev} behind`:''}. Joining is free; founding your own is ₦1,000,000 for rep +3. Family honour is now yours to raise or ruin:\n`+
      d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Family — applied at once'); }
  if (sub==='knight') {
    if (ctx.mentions[0]===ctx.from)
      return R('⚔️ You cannot knight yourself — nothing done. Name another cultivator: .family knight @user');
    if (ctx.botJid && ctx.mentions[0]===ctx.botJid)
      return R('⚔️ Peace itself cannot be knighted — nothing done. Name another cultivator: .family knight @user');
    const t=ctx.mentions[0]?existingOperative(ctx.peace,ctx.mentions[0]):null;
    if(ctx.mentions[0]&&!t) return R('⚔️ That cultivator has no account yet — they have not played, so nothing was done. Their own first command creates their account.');
    if(!t) { const d=[{label:'🏯 Family card',id:'.family',why:j.family?`of ${j.family}`:'found or join first'},
        {label:'🧭 Galaxy',id:'.galaxy',why:'find a cultivator to swear'}];
      return doorReply(`⚔️ *Knighting wants a name* — tag them: .family knight @user (or reply aiming at them). They gain rep +2, you rep +1, once per oath; nothing done yet:\n`+
        d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Family — applied at once'); }
    const tj=ensureJ(t);
    // Rep pays on the oath changing hands, not per repeat tap.
    const prevLord=tj.knightOf;
    const fresh=prevLord!==ctx.u.name;
    tj.knightOf=ctx.u.name; if (fresh) { tj.rep+=2; j.rep+=1; }
    const d=[{label:'🏯 Family card',id:'.family',why:`rep ${j.rep}`},
      {label:'🧭 Galaxy',id:'.galaxy',why:'the oath at work'}];
    return doorReply(`⚔️ *${t.name}* kneels — knight of ${ctx.u.name}${j.family?` of ${j.family}`:''}.${fresh?`${prevLord?` The oath leaves ${prevLord} behind.`:' Their first oath.'} Rep +2 theirs (now ${tj.rep}) / +1 yours (now ${j.rep}), once per oath.`:` Already sworn to you — no rep paid twice (theirs ${tj.rep}, yours ${j.rep}).`}\n`+
      d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Family — applied at once'); }
  const fd=[];
  if (ctx.u.wallet>=1000000) fd.push({label:'🏯 Found a family (₦1,000,000)',id:`.family found ${ctx.u.name} Family`,why:`rep +3 · lands ${fmt(ctx.u.wallet-1000000)}`});
  else fd.push({label:'📋 Contracts — earn the founding fee',id:'.contracts',why:`${fmt(1000000-ctx.u.wallet)} more to ₦1,000,000`});
  if (!j.family) fd.push({label:'🏯 Join Free Family (free)',id:'.family join Free Family',why:'a name now, founding later'});
  fd.push({label:'🧭 Galaxy',id:'.galaxy',why:`rep ${j.rep}`});
  return doorReply(`🏯 *FAMILY* — ${j.family?`yours: *${j.family}*`:'no family yet — a lone name, no banner'}${j.knightOf?` · knight of ${j.knightOf} (that oath paid rep +2 when sworn; a new lord pays it again)`:' · knight of nobody yet — an oath sworn to you pays rep +2, knighting another pays you rep +1'}. Rep ${j.rep}. Founding is ₦1,000,000 (rep +3, knights swear to you; wallet ${fmt(ctx.u.wallet)}${ctx.u.wallet<1000000?`, ${fmt(1000000-ctx.u.wallet)} more`:''}), joining is free, knighting pays rep +2/+1 once per oath:\n`+
    fd.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n')+
    `\n.family found <name> · .family join <name> · .family knight @user`,fd,'Family — applied at once');
}, ['knight']);
cmd('form', 'jianghu', 'Transformation forms: True Alpha / Golden / Shadow Ash', ctx => {
  const j=ensureJ(ctx.u), sub=(ctx.args[0]||'').toLowerCase();
  const forms={ alpha:['🐺 True Alpha',()=>j.system==='werewolf'||j.path==='werewolf',1.8],
    golden:['✨ Golden Form',()=>j.realm>=3||j.evolution>=2,1.7],
    shadowash:['🌑 Shadow Ash Form',()=>(j.shadow.ash||0)>=1,2.0] };
  // Choose-door coherence: bogus ids fell through to the forms list
  // unnamed, extra words were ignored while blood spent, and
  // inherited keys (constructor) passed forms[sub] and threw.
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .form <id>`);
  if (sub && !Object.hasOwn(forms, sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .form <${Object.keys(forms).join('|')}>`);
  if (Object.hasOwn(forms, sub)) { const [label,ok,mult]=forms[sub];
    if(!ok()) {
      const clean = label.replace(/^[^\w]+/, '');
      if (sub === 'alpha') return doorReply(
        `🐺 *${clean} locked* — the form answers only werewolf blood. Yours: system ${j.system || 'none'}, path ${j.path || 'none'}. ` +
        `Bind the werewolf system (one binding, no switching) or walk the werewolf path, then .form alpha.`,
        [{ label: '🐺 Werewolf system', id: '.system choose werewolf', why: 'binds once · rage, moon, alpha evolution' },
         { label: '🌕 Moon & hunger', id: '.moon', why: 'full-moon form while you climb' }],
        'Unlock — applied at once');
      if (sub === 'golden') return doorReply(
        `✨ *${clean} locked* — wants Golden Core realm (realm 3) or evolution 2. ` +
        `Yours: ${REALMS[j.realm]} (realm ${j.realm}), evolution ${j.evolution}/2. Climb either road:\n` +
        `• Cultivate — qi toward the next gate\n• Evolve — bloodline tier toward 2`,
        [{ label: '🧘 Cultivate', id: '.cultivate', why: `qi ${j.qi}/${qiNeed(j)} toward ${REALMS[j.realm + 1] || 'the peak'}` },
         { label: '🧬 Evolve', id: '.evolve', why: `evolution ${j.evolution}/2` }],
        'Climb — applied at once');
      return doorReply(
        `🌑 *${clean} locked* — wants shadow ash held. Yours: ${j.shadow.ash || 0}. ` +
        `Earn ash down the shadow tree, then .form shadowash.`,
        [{ label: '🌑 Shadow tree', id: '.shadow', why: 'cloak, step, drain, domain, ash' }],
        'Unlock — applied at once');
    }
    const activeForm = liveUntil(j.transformUntil);
    if (activeForm && j.form === label) {
      const leftMsF = activeForm - Date.now();
      const leftF = leftMsF >= 60000 ? `${Math.floor(leftMsF / 60000)}m ${Math.floor(leftMsF % 60000 / 1000)}s` : `${Math.ceil(leftMsF / 1000)}s`;
      return doorReply(
        `${label} *still holds* — ${leftF} remaining at form ×${mult} (power ${jPower(ctx.u)}). ` +
        `Re-forming would burn another 40 blood for the same shape, so nothing was spent; ` +
        `blood ${j.blood}/100 stays in the vein. Spend the window:\n` +
        `• Mercenary contracts — danger work while the form holds\n` +
        `• Forms ledger — every form, its price and lock`,
        [{ label: '📋 Mercenary contracts', id: '.contracts', why: `spend the ×${mult} window on danger work` },
         { label: '🔥 Forms ledger', id: '.form', why: 'price, locks and remaining time' }],
        'Form holds — applied at once');
    }
    if(j.blood<40) return bloodGate(j, 40, label.replace(/^[^\w]+/, ''), 'blood/energy', `.form ${sub}`);
    j.blood-=40; j.form=label; j.transformUntil=Date.now()+30*60000;
    const doorsF = [{ label: '📋 Mercenary contracts', id: '.contracts',
      why: `form ×${mult} for 30 minutes · danger work pays` }];
    if (j.energy >= 12) doorsF.push({ label: '🧭 Explore (12 energy)', id: '.explore',
      why: 'roads pay more while the form holds' });
    doorsF.push({ label: '🔥 Forms ledger', id: '.form', why: `blood ${j.blood}/100 · re-form wants 40` });
    return doorReply(
      `${label} *AWAKENED* — power surges to ${jPower(ctx.u)} (form ×${mult} in duels/contracts ` +
      `while transformed, 30 minutes, then the shape fades). 40 blood burned, blood ${j.blood}/100 left` +
      `${j.blood >= 40 ? ' — another form is paid for when this fades' : `, ${40 - j.blood} more blood to re-form`}. Hunt now:\n` +
      doorsF.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doorsF, 'Form awakened — applied at once'); }
  const formRows = [
    ['alpha', '🐺 True Alpha', 1.8, j.system === 'werewolf' || j.path === 'werewolf',
      `werewolf blood (yours: system ${j.system || 'none'}, path ${j.path || 'none'})`,
      { label: '🐺 Werewolf path', id: '.path werewolf info', why: 'walk the pack road to True Alpha' }],
    ['golden', '✨ Golden Form', 1.7, j.realm >= 3 || j.evolution >= 2,
      `Golden Core realm or evolution 2 (yours: realm ${j.realm}, evolution ${j.evolution}/2)`,
      { label: '🧘 Cultivate', id: '.cultivate', why: `qi ${j.qi}/${qiNeed(j)} toward the next gate` }],
    ['shadowash', '🌑 Shadow Ash Form', 2.0, (j.shadow.ash || 0) >= 1,
      `shadow ash held (yours: ${j.shadow.ash || 0})`,
      { label: '🌑 Shadow tree', id: '.shadow', why: 'cloak, step, drain, domain, ash' }],
  ];
  const activeList = liveUntil(j.transformUntil);
  const doorsL = [];
  for (const [id, label, mult, ok] of formRows)
    if (ok && j.blood >= 40 && !(activeList && j.form === label))
      doorsL.push({ label: `${label} (×${mult})`, id: `.form ${id}`,
        why: `40 blood · blood ${j.blood}/100 · 30 minutes` });
  for (const [, , , ok, , unlock] of formRows)
    if (!ok && doorsL.length < 3 && !doorsL.some(d => d.id === unlock.id)) doorsL.push(unlock);
  if (!doorsL.length) doorsL.push({ label: '🛒 System shop — blood pack', id: '.systemshop',
    why: `blood ${j.blood}/100 · a form wants 40` });
  return doorReply(
    `🔥 *FORMS* — current: ${j.form || 'base'}` +
    `${activeList && j.form ? `, ${Math.max(1, Math.ceil((activeList - Date.now()) / 60000))}m remaining` : ''}. ` +
    `Every form burns 40 blood for 30 minutes (blood ${j.blood}/100 held):\n` +
    formRows.map(([id, label, mult, ok, lock]) =>
      `• ${label} ×${mult} — ${ok ? (j.blood >= 40 ? `unlocked, 40 blood in hand (.form ${id})` : `unlocked, ${40 - j.blood} more blood`) : `locked: ${lock}`}`).join('\n') +
    `\n` + doorsL.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doorsL, 'Forms — applied at once');
}, ['forms']);
cmd('soulforge', 'jianghu', 'Soul-bound forge: bind weapon, active skill', ctx => {
  const j=ensureJ(ctx.u), sub=(ctx.args[0]||'').toLowerCase();
  if (sub && !['bind','strike'].includes(sub))
    return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .soulforge [bind|strike]`);
  if (sub && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .soulforge ${sub}`);
  const weaponDoors=()=>{
    const d=[{label:'⚒️ Forge a weapon',id:'.forge weapon',why:'ore + fee · then bind for 20 cores'}];
    if(j.crystals>=5)d.push({label:'💎 Beast weapon (5 crystals)',id:'.crystalshop beastweapon',why:`${j.crystals} held · tier 1-5`});
    else d.push({label:'💎 Crystal shop — beast weapon is 5',id:'.crystalshop',why:`${5-j.crystals} more crystals`});
    d.push({label:'⚔️ Hunt for cores',id:'.explore',why:`${j.cores}/20 cores for the bind`});
    return d;};
  if (sub==='bind') {
    if(j.soulbound){const d=[{label:'⚔️ Soul Strike (15 energy)',id:'.soulforge strike',why:`${j.soulbound.name} · +30 qi`},
      {label:'📋 Contracts',id:'.contracts',why:'put the bound blade to work'}];
      return doorReply(`🔥 *${j.soulbound.name} is already soul-bound* — Soul Strike unlocked, nothing re-burned, cores ${j.cores} untouched:\n`+
       d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Soul forge — applied at once');}
    if(!j.weapon){const d=weaponDoors();return doorReply(
      `🔥 *Soul forge* — no weapon to bind, nothing spent. Binding costs 20 cores (${j.cores} held) and unlocks Soul Strike (15 energy, +30 qi). Get a blade first:\n`+
      d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n')+
      `\nThen .soulforge bind.`,d,'Get a weapon — applied at once');}
    if(j.cores<20) return coreGate(j, 20, `Soul-binding ${j.weapon.name}`, '.soulforge bind');
    j.cores-=20; j.soulbound={name:j.weapon.name,power:Math.round(j.weapon.power*0.5),grade:j.weapon.grade||'mortal',skill:'Soul Strike'};
    const d=[{label:'⚔️ Soul Strike (15 energy)',id:'.soulforge strike',why:'+30 qi · damage scales with power'},
      {label:'📋 Contracts',id:'.contracts',why:'earn with the bound blade'}];
    return doorReply(`🔥⚔️ *${j.weapon.name} soul-bound* — paid 20 cores, ${j.cores} left. The soul echo carries half its power (${j.soulbound.power}) and unlocks Soul Strike. Power ${jPower(ctx.u)}:\n`+
      d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Soul forge — applied at once'); }
  if (sub==='strike') {
    if(!j.soulbound){const d=j.weapon&&j.cores>=20?[{label:'🔥 Bind weapon (20 cores)',id:'.soulforge bind',why:`${j.weapon.name} · ${j.cores} cores held`}]:weaponDoors();
      return doorReply(`⚔️ *No soul-bound weapon* — Soul Strike (15 energy, +30 qi) needs a bind first (20 cores, ${j.cores} held${j.weapon?`, ${j.weapon.name} in hand`:', no weapon yet'}), nothing spent:\n`+
       d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n')+
       `\nThen .soulforge strike.`,d,'Soul forge — applied at once');}
    if(!spendEnergy(j,15)) return energyGate(ctx.u, j, 15, 'Soul Strike');
    const dmg=Math.round(jPower(ctx.u)*(0.8+ctx.peace.rng()*0.8)); gainQi(ctx.u, 30);
    const d=[{label:'⚔️ Soul Strike again (15 energy)',id:'.soulforge strike',why:`energy ${Math.floor(j.energy)} left`},
      {label:'📋 Contracts',id:'.contracts',why:'earn while qi settles'}].filter(x=>x.id!=='.soulforge strike'||j.energy>=15);
    return doorReply(`⚔️💥 *SOUL STRIKE* — ${j.soulbound.name} screams through the air for ${dmg} damage. +30 qi, energy ${Math.floor(j.energy)} left:\n`+
      d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Soul forge — applied at once'); }
  const d=j.soulbound?[{label:'⚔️ Soul Strike (15 energy)',id:'.soulforge strike',why:`${j.soulbound.name} · +30 qi`},
      {label:'📋 Contracts',id:'.contracts',why:'work for the bound blade'}]
    :(j.weapon&&j.cores>=20?[{label:'🔥 Bind weapon (20 cores)',id:'.soulforge bind',why:`${j.weapon.name} · lands ${j.cores-20} cores`},
      {label:'⚔️ Hunt cores',id:'.explore',why:`${j.cores} cores held`}]:weaponDoors());
  return doorReply(`🔥 *SOUL FORGE* — bound: ${j.soulbound?j.soulbound.name+' (Soul Strike, echo power '+j.soulbound.power+')':'none yet'}. Binding a weapon costs 20 cores (${j.cores} held${j.weapon?`, ${j.weapon.name} in hand${j.cores<20?`, ${20-j.cores} more cores`:''}`:', no weapon yet'}) and unlocks Soul Strike (15 energy, +30 qi, damage scales with power):\n`+
    d.map(x=>`• ${x.label.replace(/^[^\w]+/,'')} — ${x.why}`).join('\n'),d,'Soul forge — applied at once');
}, ['soulbound']);

// ── Attribute system + generated quests/trials ───────────────────────────
// Eight attributes decide everything: STR AGI VIT INT LUK PER CHA WIL.
// Derived: power, crit, dodge, loot, social, gear score. Quest difficulty
// is generated around the player's power; outcome rolls against a chance
// built from power ratio, weighted attribute checks, path/sect affinity,
// reputation alignment, equipment, injury and luck (crit/partial bands).
const PATH_ATTRS = { cultivator:{wil:6,int:4}, swordsman:{agi:6,str:4}, vampire:{cha:5,agi:5},
  werewolf:{str:6,vit:5}, dragon:{str:5,vit:5,wil:4}, warlock:{int:7,wil:4}, healer:{int:5,cha:5},
  merchant:{cha:7,luck:4}, assassin:{agi:7,per:5}, beastmaster:{per:6,cha:4} };
export function attributes(u) {
  const j = ensureJ(u), st = j.stats;
  const a = { str:st.str, agi:st.agi, vit:st.vit, int:st.int, luck:st.luck, per:st.per, cha:st.cha, wil:st.wil };
  for (const k of Object.keys(a)) a[k] += j.realm * 2 + Math.floor(j.stage / 3) + j.evolution * 3;
  if (j.path && PATH_ATTRS[j.path]) for (const [k,v] of Object.entries(PATH_ATTRS[j.path])) a[k] += v;
  if (j.talent) a.luck += Math.round((j.talent.mult - 1) * 20);
  if (j.sect === 'shadow' || j.sect === 'blood') a.agi += 4;
  if (j.sect === 'lotus') { a.cha += 4; a.int += 3; }
  if (j.profession === 'merchant') a.cha += 5;
  if (j.profession === 'assassin') a.per += 5;
  a.luck += Math.min(15, Math.floor(j.questStreak / 3));
  const gear = (j.weapon ? j.weapon.power + (j.weapon.tier||1)*10 + (j.weapon.refine||0)*8 : 0)
    + (j.armor ? j.armor.power + (j.armor.tier||1)*8 + (j.armor.refine||0)*6 : 0)
    + (j.soulbound ? j.soulbound.power : 0);
  const injuryPenalty = Math.min(0.5, (j.injury||0) * 0.05);
  const power = Math.round((jPower(u) + a.str*3 + a.agi*2 + a.vit*2 + a.int*2 + a.wil*2) * (1 - injuryPenalty) * constitutionPowerMult(j));
  return { ...a, gear, power, body: bodyPower(u), bankedQi: j.bankedQi || 0, bankedSysXp: j.bankedSysXp || 0, tempering: tempering(j), level: totalLevel(j), realm: j.realm,
    crit: Math.min(0.45, 0.03 + a.luck/400 + a.agi/600 + (j.sect==='shadow'||j.sect==='blood'?0.06:0)),
    dodge: Math.min(0.4, a.agi/500 + a.per/700),
    loot: 1 + a.luck/200 + a.per/300 + (j.sect==='wanderer'?0.2:0),
    social: a.cha + Math.max(-20, Math.min(40, j.rep)),
    hp: 100 + a.vit*12 + j.realm*80, injury: j.injury||0 };
}
const QUEST_TYPES = [
  { id:'hunt', icon:'🐗', name:'Hunt {foe} in {region}', checks:{str:3,agi:2,per:2}, paths:['werewolf','dragon','beastmaster'], rep:1 },
  { id:'escort', icon:'🛡️', name:'Escort a caravan through {region}', checks:{vit:3,per:2,cha:1}, paths:['cultivator','merchant'], rep:2 },
  { id:'assassinate', icon:'🌑', name:'Silence a marked target in {region}', checks:{agi:3,per:3,luck:1}, paths:['assassin','vampire','warlock'], rep:-3 },
  { id:'investigate', icon:'🔍', name:'Investigate disappearances in {region}', checks:{int:3,per:3,cha:1}, paths:['scholar','cultivator','merchant'], rep:2 },
  { id:'forgeorder', icon:'⚒️', name:'Forge a masterwork for a sect elder', checks:{str:2,int:2,wil:3}, paths:['dragon','cultivator'], rep:2 },
  { id:'heal', icon:'🪷', name:'Heal a poisoned village near {region}', checks:{int:3,cha:2,wil:2}, paths:['healer','cultivator'], rep:3 },
  { id:'trade', icon:'💰', name:'Run a risky trade route to {region}', checks:{cha:3,luck:2,per:2}, paths:['merchant'], rep:1 },
  { id:'ritual', icon:'🔮', name:'Break a cursed array in {region}', checks:{int:3,wil:3,luck:1}, paths:['warlock','cultivator','vampire'], rep:1 },
  { id:'duelquest', icon:'⚔️', name:'Champion a house duel in {region}', checks:{str:2,agi:3,wil:2}, paths:['swordsman','werewolf'], rep:2 },
  { id:'tomb', icon:'🏺', name:'Loot a sealed tomb under {region}', checks:{per:3,luck:3,agi:1}, paths:['assassin','beastmaster','dragon'], rep:0 },
  { id:'beasttame', icon:'🐾', name:'Tame a spirit beast in {region}', checks:{cha:2,wil:3,vit:2}, paths:['beastmaster','werewolf'], rep:1 },
  { id:'bloodrite', icon:'🩸', name:'Complete a blood rite in {region}', checks:{vit:3,wil:2,int:2}, paths:['vampire','warlock'], rep:-2 },
];
const FOES = ['Ironhide Boar King','Ghost-Market Enforcer','Rogue Sect Disciple','Spirit Serpent','Bandit Warlord','Cursed Array Guardian','Moon-Scarred Alpha','Jade Tomb Warden'];
const RANKS = ['D','C','B','A','S','SS','SSS'];
export function questBoard(u, rng = Math.random) {
  const j = ensureJ(u), a = attributes(u);
  const mults = [0.5, 0.75, 1.0, 1.35, 1.85];
  const region = REGIONS[j.region] || REGIONS.qinghe;
  return mults.map((mult, i) => {
    const t = QUEST_TYPES[Math.floor(rng() * QUEST_TYPES.length)];
    const foe = Math.max(20, Math.round(a.power * mult * (0.85 + rng() * 0.3) + region.danger * 12));
    const rankIdx = Math.min(RANKS.length - 1, i + Math.floor(j.realm / 3));
    const rewardCash = Math.round((30000 + foe * 220) * mult);
    return { id: `${t.id}-${Date.now()}-${i}`, type: t.id, icon: t.icon,
      title: t.name.replace('{foe}', FOES[Math.floor(rng()*FOES.length)]).replace('{region}', region.name),
      checks: Object.entries(t.checks).map(([attr, w]) => ({ attr, w })),
      paths: t.paths, repFx: t.rep, foe, mult, rank: RANKS[rankIdx],
      energy: 10 + i * 5, region: j.region,
      reward: { cash: rewardCash, stones: Math.round(5 + mult * 12 + j.realm * 3),
        qi: Math.round(20 + foe / 8), cores: Math.round(mult * 4), xp: Math.round(25 + mult * 45) } };
  });
}
export function questChance(u, q) {
  const j = ensureJ(u), a = attributes(u);
  const expected = 10 + j.realm * 7 + j.sysLevel * 1.5;
  let wsum = 0, score = 0;
  for (const c of q.checks) { score += a[c.attr] * c.w; wsum += c.w; }
  const checkEdge = (score / wsum - expected) / 60;
  let chance = 0.60 + Math.log(Math.max(0.05, a.power / q.foe)) * 0.34 + checkEdge;
  if (j.path && q.paths.includes(j.path)) chance += 0.08;
  if (j.profession && q.paths.includes(j.profession)) chance += 0.04;
  if ((q.repFx > 0 && j.rep > 10) || (q.repFx < 0 && j.chaos > 5)) chance += 0.04;
  if (q.repFx < 0 && j.rep > 25) chance -= 0.05;
  chance += (q.type === 'forgeorder' ? 0 : Math.min(0.06, a.gear / 8000)) + a.luck / 2500 - (j.injury||0) * 0.03;
  return Math.max(0.05, Math.min(0.97, chance));
}
export function resolveQuest(u, q, roll) {
  const j = ensureJ(u), a = attributes(u), chance = questChance(u, q);
  const critBand = Math.min(0.2, a.crit * 0.5);
  let outcome, lines = [];
  if (roll < critBand) outcome = 'critical';
  else if (roll < chance) outcome = 'success';
  else if (roll < chance + 0.18) outcome = 'partial';
  else outcome = 'failure';
  if (outcome === 'critical' || outcome === 'success') {
    const m = outcome === 'critical' ? 2 : 1;
    const cash = Math.round(q.reward.cash * m * a.loot), stones = q.reward.stones * m;
    u.wallet += cash; j.stones += stones; gainQi(u, q.reward.qi * m); j.cores += q.reward.cores * m;
    j.rep += q.repFx; if (q.repFx < 0) { j.chaos += 2; j.bounty += 60000; }
    j.questStreak++; j.questsDone++; j.injury = Math.max(0, (j.injury||0) - 1);
    lines.push(`+${fmt(cash)} · +${stones} stones · +${q.reward.qi*m} qi · +${q.reward.cores*m} cores · rep ${q.repFx>=0?'+':''}${q.repFx} · streak ${j.questStreak}`);
    if (outcome === 'critical') { j.crystals++; lines.push('💎 Luck struck: +1 crystal, double rewards.'); }
  } else if (outcome === 'partial') {
    const cash = Math.round(q.reward.cash * 0.4);
    u.wallet += cash; gainQi(u, Math.round(q.reward.qi / 2)); j.questStreak = 0; j.questsDone++;
    j.injury = (j.injury||0) + 1;
    lines.push(`Done, barely. +${fmt(cash)} · +${Math.round(q.reward.qi/2)} qi · 🤕 injury +1 (power -5% until healed: .cook/.profession healer/rest)`);
  } else {
    const lost = Math.min(u.wallet, Math.round(q.reward.cash * 0.25));
    u.wallet -= lost; j.questStreak = 0; j.questsFailed++;
    j.injury = (j.injury||0) + 2; j.rep -= 1;
    if (q.mult >= 1.8 && roll > 0.97) { j.deaths++; const qiLost = Math.round(j.qi * 0.2); j.qi -= qiLost;
      lines.push(`💀 DEATH PENALTY on an over-ranked quest: -${qiLost} qi, respawn Qinghe.`); j.region = 'qinghe'; }
    lines.push(`- ${fmt(lost)} in bribes/bandages · 🤕 injury +2 · rep -1. Train attributes (.sysstats), gear (.forge/.refine), pick lower rank.`);
  }
  // Decisions in combat stress/temper the body; killing types move karma.
  if (outcome === 'failure') lines.push(...stress(j, Math.round(6 + q.mult * 6), 'quest failure'));
  else if (outcome === 'partial') lines.push(...stress(j, 6, 'barely survived'));
  else temper(j, { foundation: 1, strain: -2 });
  if (['assassinate','bloodrite'].includes(q.type) && outcome !== 'failure') temper(j, { karma: -3 });
  if (['heal','escort'].includes(q.type) && outcome !== 'failure') temper(j, { karma: 3, daoHeart: 1 });
  lines.push(...tickConsequences(j, u));
  quest(u, 'quest'); quest(u, q.type);
  j.questLog.unshift({ title: q.title, rank: q.rank, outcome, chance: Math.round(chance*100), at: Date.now() });
  j.questLog = j.questLog.slice(0, 20);
  return { outcome, chance, lines };
}
cmd('attrs', 'jianghu', 'Attribute sheet: STR AGI VIT INT LUK PER CHA WIL + derived', ctx => {
  const a = attributes(ctx.u), j = ensureJ(ctx.u);
  // Scene-delta34: sheet was a flat receipt — no strongest/weakest,
  // stat points held unnamed, injury cost unpriced, doors state-blind.
  const names = { str:'STR', agi:'AGI', vit:'VIT', int:'INT', luck:'LUK', per:'PER', cha:'CHA', wil:'WIL' };
  const ranked = Object.keys(names).map(k => [k, a[k]]).sort((x, y) => y[1] - x[1]);
  const [topK, topV] = ranked[0], [lowK, lowV] = ranked[ranked.length - 1];
  const pts = Math.max(0, Math.floor(j.statPoints) || 0);
  const doors = [];
  if (pts > 0) doors.push({ label: `📊 Spend point on ${names[lowK]}`, id: `.sysstats add ${lowK}`,
    why: `${pts} stat points held · weakest ${names[lowK]} ${lowV} → ${lowV + 1}` });
  if (a.injury) doors.push({ label: '🍲 Cook & heal', id: '.cook',
    why: `injury ${a.injury} cuts combat power ${Math.min(50, a.injury * 5)}%` });
  if (!j.path) doors.push({ label: '🧭 Choose your path', id: '.path', why: 'path bonus rides every check' });
  else if (!j.talent) doors.push({ label: '🧬 Awaken talent', id: '.awaken', why: 'talent multiplies qi gains' });
  doors.push({ label: '📜 Quest board', id: '.quests', why: `checks read these numbers · combat ${a.power}` });
  const out = doorReply(`📊 *ATTRIBUTES — ${ctx.u.name}* — strongest ${names[topK]} ${topV}, weakest ${names[lowK]} ${lowV}; checks roll against exactly these numbers.\n` +
    `${realmName(j)} · Level ${a.level} · 🧍 Body ${a.body} · ⚔️ Combat ${a.power} · ❤️ HP ${a.hp}\n` +
    `💪 STR ${a.str} · 🏃 AGI ${a.agi} · 🛡️ VIT ${a.vit} · 🧠 INT ${a.int}\n🍀 LUK ${a.luck} · 👁️ PER ${a.per} · 🗣️ CHA ${a.cha} · 🔥 WIL ${a.wil}\n` +
    `🎯 Crit ${Math.round(a.crit*100)}% · 💨 Dodge ${Math.round(a.dodge*100)}% · 🎁 Loot ×${a.loot.toFixed(2)} · 🤝 Social ${a.social} · ⚙️ Gear ${a.gear} (combat only)` +
    `${a.bankedQi || a.bankedSysXp ? `\n🏦 Banked ${a.bankedQi} qi · ${a.bankedSysXp} XP — body tempering +${Math.round(a.tempering*100)}% while promotion quest gates the level` : ''}` +
    `${a.injury ? `\n🤕 Injury ${a.injury} — combat power cut ${Math.min(50, a.injury * 5)}% until healed (.cook, healer, rest).` : ''}\n` +
    `Path ${j.path || 'none'} · Talent ${j.talent?.name || 'unawakened'} · Rep ${j.rep} · Chaos ${j.chaos} · Quest streak ${j.questStreak} · ${pts} stat points held${pts ? ' — spend them, they lift nothing in the pouch' : ' — promotion grants +3'}\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Attributes — applied at once');
  if (pts > 0) out.list.sections[0].rows = Object.keys(names).map(k =>
    ({ id: `.sysstats add ${k}`, title: `📊 ${names[k]} ${a[k]} → ${a[k] + 1}`,
       description: `${pts} stat points held${k === lowK ? ' · weakest' : k === topK ? ' · strongest' : ''}` }));
  return out;
}, ['attributes','power','sheet']);
cmd('quests', 'jianghu', 'Generated quest board scaled to your power/attributes', ctx => {
  const j = ensureJ(ctx.u);
  if (j.activeQuest) { const q = j.activeQuest;
    const ad = [];
    if (j.energy >= q.energy) ad.push({ label: '📜 Attempt active quest', id: '.quest attempt', why: `${q.energy} energy · success ~${Math.round(questChance(ctx.u, q) * 100)}%` });
    ad.push({ label: '📜 Abandon (rep -1)', id: '.quest abandon', why: 'frees the board' },
      { label: '📊 Attributes', id: '.attrs', why: 'checks decide the roll' });
    return doorReply(`📜 *QUEST ALREADY ACTIVE* [${q.rank}] ${q.icon} ${q.title} — the board waits until this one is attempted or abandoned (rep -1). Foe power ${q.foe} vs yours ${attributes(ctx.u).power}, success ~${Math.round(questChance(ctx.u, q) * 100)}%, attempt costs ${q.energy} energy (you have ${Math.floor(j.energy)}), reward ${fmt(q.reward.cash)} + ${q.reward.stones} stones + ${q.reward.qi} qi + ${q.reward.cores} cores + ${q.reward.xp} XP, rep ${q.repFx >= 0 ? '+' : ''}${q.repFx}:\n` +
      ad.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), ad, 'Quest — applied at once'); }
  j.board = questBoard(ctx.u, ctx.peace.rng);
  const best = j.board.reduce((bi, q, i) => questChance(ctx.u, q) > questChance(ctx.u, j.board[bi]) ? i : bi, 0);
  const bd = [{ label: `📜 Accept quest ${best + 1} (best odds)`, id: `.quest accept ${best + 1}`, why: `success ~${Math.round(questChance(ctx.u, j.board[best]) * 100)}% · ${j.board[best].energy} energy to attempt` },
    { label: '📊 Attributes', id: '.attrs', why: 'checks decide the roll' },
    { label: '📜 Quest log', id: '.quest log', why: `done ${j.questsDone} · failed ${j.questsFailed}` }];
  const out = doorReply(`📜 *QUEST BOARD* — generated for your power ${attributes(ctx.u).power} in ${REGIONS[j.region].name}, energy ${Math.floor(j.energy)} in hand. Harder ranks pay more and wound deeper; failure costs bribes, injury +2, rep -1:\n` +
    j.board.map((q,i)=>`${i+1}. ${q.icon} [${q.rank}] ${q.title}\n   Foe power ${q.foe} · success ~${Math.round(questChance(ctx.u,q)*100)}% · checks ${q.checks.map(c=>c.attr.toUpperCase()+'×'+c.w).join(' ')} · ⚡${q.energy} · reward ${fmt(q.reward.cash)} + ${q.reward.stones} stones + ${q.reward.qi} qi + ${q.reward.cores} cores + ${q.reward.xp} XP · rep ${q.repFx >= 0 ? '+' : ''}${q.repFx}`).join('\n') +
    '\n' + bd.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), bd, 'Quest board — accept applied at once');
  out.list.sections[0].rows = j.board.map((q, i) =>
    ({ id: `.quest accept ${i + 1}`, title: `${i + 1}. [${q.rank}] ${q.title}`.slice(0, 80),
       description: `success ~${Math.round(questChance(ctx.u, q) * 100)}% · ⚡${q.energy} · ${fmt(q.reward.cash)} + ${q.reward.stones} stones + ${q.reward.qi} qi` }));
  return out;
}, ['questboard','missions']);
cmd('quest', 'jianghu', 'Quest: accept/attempt/abandon/log', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0]||'').toLowerCase();
  if ((sub && !['accept','attempt','go','abandon','log'].includes(sub)) ||
      (sub !== 'accept' && ctx.args.length > 1) || ctx.args.length > 2 ||
      (sub === 'accept' && !/^[1-5]$/.test(ctx.args[1] || '')))
    return R(`⚠️ Unknown “${ctx.args.join(' ').slice(0, 40)}” — nothing accepted or changed. Usage: .quest [accept <1-5>|attempt|abandon|log]`);
  if (sub === 'accept') {
    if (j.activeQuest) { const q = j.activeQuest;
      const ad = [];
      if (j.energy >= q.energy) ad.push({ label: '📜 Attempt active quest', id: '.quest attempt', why: `${q.energy} energy · success ~${Math.round(questChance(ctx.u, q) * 100)}%` });
      ad.push({ label: '📜 Abandon (rep -1)', id: '.quest abandon', why: 'frees the board' },
        { label: '📊 Attributes', id: '.attrs', why: 'checks decide the roll' });
      return doorReply(`📜 *Active quest first* [${q.rank}] ${q.icon} ${q.title} — nothing new accepted. Attempt costs ${q.energy} energy (you have ${Math.floor(j.energy)}), success ~${Math.round(questChance(ctx.u, q) * 100)}%, reward ${fmt(q.reward.cash)} + ${q.reward.stones} stones + ${q.reward.qi} qi + ${q.reward.cores} cores + ${q.reward.xp} XP; abandoning costs rep -1:\n` +
        ad.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), ad, 'Quest — applied at once'); }
    if (!j.board) j.board = questBoard(ctx.u, ctx.peace.rng);
    const q = j.board[(parseInt(ctx.args[1])||1)-1];
    if (!q) return R('Pick 1-5 from .quests');
    j.activeQuest = q;
    const qd = [];
    if (j.energy >= q.energy) qd.push({ label: '📜 Attempt now', id: '.quest attempt', why: `${q.energy} energy · success ~${Math.round(questChance(ctx.u, q) * 100)}%` });
    qd.push({ label: '📊 Attributes', id: '.attrs', why: 'checks decide the roll' },
      { label: '📜 Abandon (rep -1)', id: '.quest abandon', why: 'frees the board' });
    return doorReply(`📜 *QUEST ACCEPTED [${q.rank}]* ${q.icon} ${q.title}\nFoe power ${q.foe} vs your power ${attributes(ctx.u).power} · success ~${Math.round(questChance(ctx.u,q)*100)}% · checks ${q.checks.map(c=>c.attr.toUpperCase()+'×'+c.w).join(' ')}. Attempt costs ${q.energy} energy (you have ${Math.floor(j.energy)}${j.energy < q.energy ? `, ${q.energy - Math.floor(j.energy)} short — rest or eat first` : ''}); reward ${fmt(q.reward.cash)} + ${q.reward.stones} stones + ${q.reward.qi} qi + ${q.reward.cores} cores + ${q.reward.xp} XP, rep ${q.repFx >= 0 ? '+' : ''}${q.repFx}; failure costs bribes, injury +2, rep -1:\n` +
      qd.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), qd, 'Quest — applied at once');
  }
  if (sub === 'attempt' || sub === 'go') {
    const q = j.activeQuest;
    if (!q) { const nd = [{ label: '📜 Quest board', id: '.quests', why: 'five ranks, scaled to your power' },
        { label: '📊 Attributes', id: '.attrs', why: 'checks decide the roll' }];
      return doorReply(`📜 *No active quest* — nothing attempted, no energy spent. The board scales five ranks to your power ${attributes(ctx.u).power}; harder pays more and wounds deeper:\n` +
        nd.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), nd, 'Quest — applied at once'); }
    if (!spendEnergy(j, q.energy)) return energyGate(ctx.u, j, q.energy, 'Quest attempt');
    j.activeQuest = null;
    const res = resolveQuest(ctx.u, q, ctx.peace.rng());
    sysGain(ctx, res.outcome==='failure' ? 5 : q.reward.xp);
    const head = { critical:'🌟 *CRITICAL SUCCESS*', success:'✅ *QUEST SUCCESS*', partial:'⚠️ *PARTIAL SUCCESS*', failure:'💀 *QUEST FAILED*' }[res.outcome];
    const rd = [{ label: '📜 Quest board', id: '.quests', why: 'next five ranks' },
      { label: '📊 Attributes', id: '.attrs', why: `power ${attributes(ctx.u).power}` }];
    if (j.energy >= 10) rd.push({ label: '🧘 Cultivate', id: '.cultivate', why: '10 energy · qi toward the gate' });
    return doorReply(`${head} [${q.rank}] ${q.icon} ${q.title}\nChance was ${Math.round(res.chance*100)}% (body/attributes/path/rep${q.type === 'forgeorder' ? '' : '/combat gear'}/luck). Energy ${Math.floor(j.energy)} left · wallet ${fmt(ctx.u.wallet)} · stones ${j.stones} · rep ${j.rep} · done ${j.questsDone} · failed ${j.questsFailed} · streak ${j.questStreak}:\n${res.lines.join('\n')}\n` +
      rd.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), rd, 'Quest — applied at once');
  }
  if (sub === 'abandon') { const q = j.activeQuest;
    const bd = [{ label: '📜 Quest board', id: '.quests', why: 'five ranks, scaled to your power' },
      { label: '📜 Quest log', id: '.quest log', why: `done ${j.questsDone} · failed ${j.questsFailed}` }];
    if (!q) return doorReply(`📜 *No active quest to abandon* — rep ${j.rep} untouched, nothing spent. The board scales five ranks to your power ${attributes(ctx.u).power}:\n` +
      bd.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), bd, 'Quest — applied at once');
    j.activeQuest = null; j.rep -= 1;
    return doorReply(`📜 *Abandoned* [${q.rank}] ${q.icon} ${q.title} — rep -1 (now ${j.rep}), its reward (${fmt(q.reward.cash)} + ${q.reward.stones} stones + ${q.reward.qi} qi) forfeit, board free again:\n` +
      bd.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), bd, 'Quest — applied at once'); }
  if (sub === 'log') { const ld2 = [{ label: '📜 Quest board', id: '.quests', why: j.activeQuest ? 'active quest first' : 'five ranks, scaled to your power' },
      { label: '📊 Attributes', id: '.attrs', why: `power ${attributes(ctx.u).power}` }];
    return doorReply(`📜 *QUEST LOG* — done ${j.questsDone} · failed ${j.questsFailed} · streak ${j.questStreak} · rep ${j.rep}${j.activeQuest ? ` · active: [${j.activeQuest.rank}] ${j.activeQuest.title}` : ' · no active quest'}\n` +
      (j.questLog.map(e=>`${e.outcome==='failure'?'💀':e.outcome==='critical'?'🌟':'✅'} [${e.rank}] ${e.title} (${e.chance}%)`).join('\n') || 'No quests yet — the board is waiting.') + '\n' +
      ld2.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), ld2, 'Quest — applied at once'); }
  const q0 = j.activeQuest;
  const sd = [];
  if (q0 && j.energy >= q0.energy) sd.push({ label: '📜 Attempt active quest', id: '.quest attempt', why: `${q0.energy} energy · success ~${Math.round(questChance(ctx.u, q0) * 100)}%` });
  if (!q0) sd.push({ label: '📜 Quest board', id: '.quests', why: 'five ranks, scaled to your power' });
  sd.push({ label: '📜 Quest log', id: '.quest log', why: `done ${j.questsDone} · failed ${j.questsFailed} · streak ${j.questStreak}` },
    { label: '📊 Attributes', id: '.attrs', why: `power ${attributes(ctx.u).power}` });
  return doorReply(q0
    ? `📜 *Active quest* [${q0.rank}] ${q0.icon} ${q0.title} — foe power ${q0.foe} vs yours ${attributes(ctx.u).power}, success ~${Math.round(questChance(ctx.u, q0) * 100)}%, attempt costs ${q0.energy} energy (you have ${Math.floor(j.energy)}), reward ${fmt(q0.reward.cash)} + ${q0.reward.stones} stones + ${q0.reward.qi} qi + ${q0.reward.cores} cores + ${q0.reward.xp} XP, rep ${q0.repFx >= 0 ? '+' : ''}${q0.repFx}; abandoning costs rep -1:\n` +
      sd.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n')
    : `📜 *No active quest* — done ${j.questsDone} · failed ${j.questsFailed} · streak ${j.questStreak} · rep ${j.rep}, energy ${Math.floor(j.energy)} in hand. The board scales five ranks to your power ${attributes(ctx.u).power}:\n` +
      sd.map(d => `• ${d.label.replace(/^[^\w]+/,'')} — ${d.why}`).join('\n'), sd, 'Quest — applied at once');
}, ['mission']);


// ── Cultivation jobs, work loops, Unicode scenes, work table ────────────
// Text game, visual soul: every station renders a Unicode scene card in the
// reply (mine face, forge fire, meditation pool), and mastery is shown as a
// Forbes-style table. Jobs are the cultivation world's working life —
// apprentice shifts that feed the same mats/stones/qi economy as forging,
// alchemy and quests, with mastery ranks and a promotion exam per rank.
export const SCENES = {
  mine: ['⛏️        🪨  ✨','   ╱▔▔▔╲  💎','  │ ⛏️🧍 │ ⛏️','  │▓▓▓▓▓▓│','   ╲____╱  🛒'],
  forge: ['      🔥  ✨','   ╔══════╗','   ║ 🔥🔥 ║ ⚒️','   ║ 🧍🔨 ║','   ╚══╦═══╝  🗡️'],
  cultivate: ['      ☯️','   🪷  🧘  🪷','  〜〜〜〜〜〜','   🌊 qi 🌊','  🕯️      🕯️'],
  herbs: ['  🌿  🪷  🌿',' 🌿 🧺🧍 🌿','  🌿  🌸  🌿',' 〜〜〜〜〜〜'],
  array: ['   ✦─✦─✦','  ╱ ☯️  ╲',' ✦  🧍📜  ✦','  ╲  ✦  ╱','   ✦─✦─✦'],
  beast: ['   🐺  ✨','  🐾 🧍 🍖','   🌲🌲🌲','  〜〜〜〜〜'],
  caravan: ['  🐎—🛒—🐎','   🧍🗡️  📦','  〜〜〜〜〜','   🌄    🏯'],
  kitchen: ['   🍲  ♨️','  🔥 🧍🥄','  🥬 🍖 🍚','   ══════'],
  talisman: ['  📜✨ 📜✨','   🧍🖌️','  🟨 🟨 🟨','   🕯️  🕯️'],
  farm: ['  🌾 🌾 🌾',' 🌾 🧍🌱 🌾','  〜〜〜〜〜','   ☀️    💧'],
  courier: ['  🏯    🏯','   🧍💨📦','  〜〜〜〜〜','   🌉  🌊'],
  auction: ['   🏛️ 🔨','  💎 🧍 📜','  👥 👥 👥','   ══════'],
};
export const sceneCard = (id, title) =>
  '```\n╔══════════════╗\n' + (SCENES[id] || SCENES.cultivate).map(l => '║ ' + l).join('\n') +
  '\n╚══════════════╝\n```' + (title ? `\n*${title}*` : '');
export const JOBS = {
  minehand:   { name:'Spirit Minehand', icon:'⛏️', scene:'mine', prof:'miner', attrs:['str','vit'], energy:15, pay:40000, yield:{ore:3}, desc:'Swing the pick where spirit veins glow. Ore feeds the forge.' },
  smith:      { name:'Forge Apprentice', icon:'⚒️', scene:'forge', prof:'blacksmith', attrs:['str','wil'], energy:15, pay:55000, yield:{ore:1,stones:3}, desc:'Hammer other men\'s steel until your own arm is the anvil.' },
  herbpicker: { name:'Herb Gatherer', icon:'🌿', scene:'herbs', prof:'herbalist', attrs:['per','agi'], energy:12, pay:35000, yield:{herbs:4}, desc:'Dawn dew, cliff flowers, sect gardens. Herbs feed alchemy.' },
  pilltender: { name:'Pill Furnace Tender', icon:'🧪', scene:'forge', prof:'alchemist', attrs:['int','wil'], energy:15, pay:60000, yield:{herbs:1,qi:25}, desc:'Mind the furnace fire. One blink, one explosion, one lesson.' },
  arrayscribe:{ name:'Array Scribe', icon:'📜', scene:'array', prof:'arraymaster', attrs:['int','per'], energy:12, pay:50000, yield:{stones:6}, desc:'Draw formation lines that drink qi and pay rent in stones.' },
  beastkeeper:{ name:'Beast Keeper', icon:'🐺', scene:'beast', prof:'beastmaster', attrs:['cha','vit'], energy:15, pay:45000, yield:{cores:2}, desc:'Feed spirit beasts. Earn their trust, harvest their cores.' },
  guard:      { name:'Caravan Guard', icon:'🛡️', scene:'caravan', prof:null, attrs:['str','per'], energy:18, pay:80000, yield:{qi:20}, desc:'Walk the trade roads. Bandits are just overtime.' },
  cook:       { name:'Sect Kitchen Hand', icon:'🍲', scene:'kitchen', prof:'chef', attrs:['vit','cha'], energy:12, pay:38000, yield:{food:1,energy:15}, desc:'Spirit beast stew for three hundred disciples. Respect.' },
  talisman:   { name:'Talisman Printer', icon:'🟨', scene:'talisman', prof:'talisman', attrs:['int','agi'], energy:12, pay:52000, yield:{stones:4}, desc:'Brush, cinnabar, yellow paper. Every stroke a small spell.' },
  farmer:     { name:'Spirit Farmer', icon:'🌾', scene:'farm', prof:null, attrs:['vit','wil'], energy:14, pay:36000, yield:{herbs:2,qi:15}, desc:'Spirit rice under a spirit sun. Slow money, deep roots.' },
  courier:    { name:'Sect Courier', icon:'🐎', scene:'courier', prof:null, attrs:['agi','per'], energy:14, pay:48000, yield:{stones:3,qi:10}, desc:'Sealed letters, rooftop routes, no questions asked.' },
  auctionhand:{ name:'Auction Runner', icon:'🏛️', scene:'auction', prof:'merchant', attrs:['cha','luck'], energy:12, pay:65000, yield:{stones:5}, desc:'Carry treasures past masked elders. Tips in spirit stones.' },
};
export const JOB_RANKS = ['Apprentice','Journeyman','Craftsman','Master','Grandmaster'];
export const jobRank = xp => Math.min(JOB_RANKS.length - 1, Math.floor(Math.sqrt((xp || 0) / 100)));
const jobXpNeed = rank => (rank + 1) * (rank + 1) * 100;
function jobTable(rows) { // Forbes-style table, WhatsApp-monospace safe
  const head = '```\n┌────┬──────────────────┬────────────┬───────┐\n│ #  │ NAME             │ RANK       │ SHIFT │\n├────┼──────────────────┼────────────┼───────┤';
  const body = rows.map((r, i) =>
    `│ ${String(i + 1).padEnd(2)} │ ${String(r[0]).slice(0, 16).padEnd(16)} │ ${String(r[1]).slice(0, 10).padEnd(10)} │ ${String(r[2]).padStart(5)} │`).join('\n');
  return head + '\n' + body + '\n└────┴──────────────────┴────────────┴───────┘\n```';
}
// .jobs board+stations merged in workloops.js (one handler, both systems)
cmd('shift', 'jianghu', 'Work a shift at your cultivation job', ctx => {
  const j = ensureJ(ctx.u);
  // Scene-delta34: no-job was a flat line, success hid energy/wallet
  // landing and mastery distance, .shift door offered when energy
  // could not pay it again.
  if (!j.job || !Object.hasOwn(JOBS, j.job)) {
    const doors = Object.entries(JOBS).slice(0, 3).map(([id, job]) =>
      ({ label: `${job.icon} ${job.name}`, id: `.jobs ${id}`,
         why: `${job.energy} energy · pay ${fmt(job.pay)} · ${Object.entries(job.yield).map(([k, v]) => `+${v} ${k}`).join(' ')}` }));
    const out = doorReply(`⚒️ *No job yet* — no shift was worked and no energy spent. A trade pays cash plus mats every shift and mastery raises both; pick one (all twelve on .jobs):\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors, 'Jobs — applied at once');
    out.list.sections[0].rows = Object.entries(JOBS).map(([id, job]) =>
      ({ id: `.jobs ${id}`, title: `${job.icon} ${job.name}`,
         description: `${job.energy} energy · pay ${fmt(job.pay)} · ${job.desc}` }));
    return out;
  }
  const job = JOBS[j.job];
  if (!spendEnergy(j, job.energy)) return energyGate(ctx.u, j, job.energy, 'Work shift');
  const a = attributes(ctx.u);
  const rankBefore = jobRank(j.jobs[j.job] || 0);
  const attrEdge = job.attrs.reduce((sum, k) => sum + a[k], 0) / job.attrs.length;
  const profBonus = job.prof && j.profession === job.prof ? 1.3 : 1;
  const mult = (1 + rankBefore * 0.35) * profBonus * (0.85 + attrEdge / 120) * (0.85 + ctx.peace.rng() * 0.5);
  const pay = Math.round(job.pay * mult);
  ctx.u.wallet += pay; j.shifts++;
  const gains = [`+${fmt(pay)} (wallet ${fmt(ctx.u.wallet)})`];
  for (const [k, v] of Object.entries(job.yield)) {
    const amt = Math.max(1, Math.round(v * (1 + rankBefore * 0.5)));
    if (k === 'ore') j.mats.ore += amt;
    else if (k === 'herbs') j.mats.herbs += amt;
    else if (k === 'stones') j.stones += amt;
    else if (k === 'cores') j.cores += amt;
    else if (k === 'qi') gainQi(ctx.u, amt);
    else if (k === 'food') j.food += amt;
    else if (k === 'energy') j.energy = Math.min(100, j.energy + amt);
    const held = k === 'ore' || k === 'herbs' ? j.mats[k] : k === 'qi' ? j.qi : j[k];
    gains.push(`+${amt} ${k} (now ${held})`);
  }
  const xpGain = Math.round(14 * profBonus + attrEdge / 4);
  j.jobs[j.job] = (j.jobs[j.job] || 0) + xpGain;
  quest(ctx.u, 'profession'); quest(ctx.u, 'forge');
  const rankAfter = jobRank(j.jobs[j.job]);
  const promoted = rankAfter > rankBefore;
  const next = rankAfter < JOB_RANKS.length - 1
    ? `${jobXpNeed(rankAfter) - j.jobs[j.job]} xp to ${JOB_RANKS[rankAfter + 1]} (promotion at ${jobXpNeed(rankAfter)} xp)`
    : 'peak rank';
  const doors = [];
  if (j.energy >= job.energy) doors.push({ label: `⚒️ Another shift (${job.energy} energy)`, id: '.shift',
    why: `energy ${Math.floor(j.energy)} · ${next}` });
  else doors.push({ label: '🛌 Rest & recover', id: '.rest',
    why: `energy ${Math.floor(j.energy)}/${job.energy} for another shift` });
  doors.push({ label: '🏆 Work table', id: '.worktable', why: `${j.shifts} shifts worked` },
    { label: '⚒️ All jobs', id: '.jobs', why: 'switching trades keeps mastery' });
  return doorReply(`${sceneCard(job.scene)}\n${job.icon} *Shift done — ${job.name}* (${JOB_RANKS[rankAfter]}) · energy ${Math.floor(j.energy)} left\n` +
    `${gains.join(' · ')} · mastery +${xpGain} xp (now ${j.jobs[j.job]} xp — ${next})` +
    `${profBonus > 1 ? '\n🧭 Profession synergy ×1.3 — your trade and your job are one road.' : ''}` +
    `${promoted ? `\n🏆 *PROMOTION EXAM PASSED — ${JOB_RANKS[rankAfter]} ${job.name}!* Pay and yields rise with rank.` : ''}\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Shift — applied at once');
}, ['workshift']);
cmd('scene', 'jianghu', 'Unicode scene cards: mine, forge, cultivate, herbs…', ctx => {
  const j = ensureJ(ctx.u);
  const id = (ctx.args[0] || '').toLowerCase();
  const names = { mine:'Spirit Mine', forge:'Thunder Forge', cultivate:'Meditation Pool', herbs:'Herb Garden', array:'Array Hall', beast:'Beast Pens', caravan:'Trade Road', kitchen:'Sect Kitchen', talisman:'Talisman Workshop', farm:'Spirit Fields', courier:'Courier Route', auction:'Auction House' };
  // Scene-delta34: list was a flat id string, card offered a dead
  // .shift and an irrelevant .forge; station job/energy/pay unnamed.
  const stationJob = sid => Object.entries(JOBS).find(([, job]) => job.scene === sid);
  const listOut = head => {
    const doors = ['forge', 'mine', 'cultivate'].map(k =>
      ({ label: `🎨 ${names[k]}`, id: `.scene ${k}`, why: stationJob(k) ? `${stationJob(k)[1].name} works here` : 'cultivate here' }));
    const out = doorReply(head + '\n' + Object.keys(SCENES).map(k =>
      `• ${names[k]} (.scene ${k})${stationJob(k) ? ` — ${stationJob(k)[1].icon} ${stationJob(k)[1].name}, ${stationJob(k)[1].energy} energy a shift` : ' — 🧘 cultivate, 10 energy'}`).join('\n') +
      '\n' + doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
      doors, '🎨 Scenes — applied at once');
    out.list.sections[0].rows = Object.keys(SCENES).map(k =>
      ({ id: `.scene ${k}`, title: `🎨 ${names[k]}`,
         description: stationJob(k) ? `${stationJob(k)[1].name} · ${stationJob(k)[1].energy} energy · pay ${fmt(stationJob(k)[1].pay)}` : 'Meditation pool · cultivate 10 energy' }));
    return out;
  };
  if (id && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing shown. Usage: .scene <id>`);
  if (id && !Object.hasOwn(SCENES, id))
    return listOut(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing shown. Every station has a face; pick one that exists:`);
  if (!id) return listOut('🎨 *SCENES* — every job and station in the Galaxy has a face, and the work that happens there:');
  const st = stationJob(id), doors = [];
  if (st) {
    const [jobId, job] = st;
    if (j.job === jobId && j.energy >= job.energy)
      doors.push({ label: `⚒️ Work a shift (${job.energy} energy)`, id: '.shift',
        why: `${job.name} · pay ${fmt(job.pay)} · energy ${Math.floor(j.energy)}` });
    else if (j.job === jobId)
      doors.push({ label: '🛌 Rest & recover', id: '.rest',
        why: `energy ${Math.floor(j.energy)}/${job.energy} for a ${job.name} shift` });
    else
      doors.push({ label: `${job.icon} Take the ${job.name} job`, id: `.jobs ${jobId}`,
        why: `${job.energy} energy a shift · pay ${fmt(job.pay)} · ${job.desc}` });
  } else if (j.energy >= 10) {
    doors.push({ label: '🧘 Cultivate (10 energy)', id: '.cultivate', why: `energy ${Math.floor(j.energy)} · qi toward the gate` });
  } else {
    doors.push({ label: '🛌 Rest & recover', id: '.rest', why: `energy ${Math.floor(j.energy)}/10 to cultivate` });
  }
  doors.push({ label: '🎨 All scenes', id: '.scene', why: 'every station' },
    { label: '⚒️ All jobs', id: '.jobs', why: 'twelve trades' });
  return doorReply(`${sceneCard(id, names[id])}\n` +
    (st ? `${st[1].icon} *${st[1].name}* works here — ${st[1].energy} energy a shift, pay ${fmt(st[1].pay)}, yield ${Object.entries(st[1].yield).map(([k, v]) => `+${v} ${k}`).join(' ')}. ${st[1].desc}` +
      `${j.job === st[0] ? ` Your trade; energy ${Math.floor(j.energy)}.` : j.job && JOBS[j.job] ? ` Your trade is ${JOBS[j.job].name}.` : ' You hold no job yet.'}`
      : `🧘 The pool where qi gathers — cultivate for 10 energy (you hold ${Math.floor(j.energy)}).`) +
    '\n' + doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Scene — applied at once');
}, ['look', 'view']);
cmd('worktable', 'jianghu', 'Forbes-style mastery table: your jobs + group workers', ctx => {
  const j = ensureJ(ctx.u);
  const mine = Object.entries(JOBS).filter(([id]) => (j.jobs[id] || 0) > 0)
    .sort((x, y) => (j.jobs[y[0]] || 0) - (j.jobs[x[0]] || 0))
    .map(([id, job]) => [job.name, JOB_RANKS[jobRank(j.jobs[id])], j.jobs[id]]);
  const workers = Object.values(ctx.peace.db.users || {})
    .map(u => ({ name: u.name || 'cultivator', shifts: u.jianghu?.shifts || 0,
      best: Math.max(0, ...Object.values(u.jianghu?.jobs || {})) }))
    .filter(w => w.shifts > 0).sort((x, y) => y.best - x.best).slice(0, 10)
    .map(w => [w.name, JOB_RANKS[jobRank(w.best)], w.shifts]);
  // Scene-delta34: table named no next-rank distance and offered a
  // dead .shift without a job or the energy to pay it.
  const job = j.job && JOBS[j.job] ? JOBS[j.job] : null;
  const rank = job ? jobRank(j.jobs[j.job] || 0) : 0;
  const next = !job ? 'no trade held yet'
    : rank < JOB_RANKS.length - 1
      ? `${jobXpNeed(rank) - (j.jobs[j.job] || 0)} xp to ${JOB_RANKS[rank + 1]} ${job.name}`
      : `peak rank ${job.name}`;
  const doors = [];
  if (job && j.energy >= job.energy) doors.push({ label: `⚒️ Work a shift (${job.energy} energy)`, id: '.shift',
    why: `${job.name} · ${next}` });
  else if (job) doors.push({ label: '🛌 Rest & recover', id: '.rest',
    why: `energy ${Math.floor(j.energy)}/${job.energy} for a shift · ${next}` });
  else doors.push({ label: '⚒️ Pick a trade', id: '.jobs', why: 'twelve trades pay cash + mats' });
  doors.push({ label: '🌌 Galaxy', id: '.galaxy', why: 'the living world' });
  const out = doorReply(`🏆 *WORK TABLE — mastery of the Galaxy* — ${next}; mastery raises pay and yields every rank.\nYour trades (${j.shifts} shifts):\n` +
    (mine.length ? jobTable(mine) : 'No shifts yet — pick a trade and work it.') +
    `\nGroup workers by best mastery:\n` + (workers.length ? jobTable(workers) : 'Nobody has worked a shift yet. Be first.') +
    '\n' + doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.why}`).join('\n'),
    doors, 'Work table — applied at once');
  if (!job) out.list.sections[0].rows = Object.entries(JOBS).map(([id, jb]) =>
    ({ id: `.jobs ${id}`, title: `${jb.icon} ${jb.name}`,
       description: `${jb.energy} energy · pay ${fmt(jb.pay)} · ${jb.desc}` }));
  return out;
}, ['jobtable']);


registerConstitution(cmd, R, ensureJ, fmt, qiNeed);
registerCultivation(cmd, R, ensureJ, fmt, qiNeed, realmName);

export const JIANGHU_COMMANDS = C;
