// Peace-xmd Galaxy — decision & body-constitution system.
// Original mechanics, genre-standard shapes: physique/foundation quality,
// meridian strain, heart demon, dao heart, karma, delayed consequences.
// Decisions are not flavour: they stress or temper the body, move karma and
// reputation, and some consequences only mature actions later. A rushed
// foundation breaks easier; a consolidated one carries breakthroughs.
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
import { maxEnergy, energyGate } from './energy.js';
import { existingOperative } from './geography.js';
import { recordEvent } from './smdpack.js';

export const PHYSIQUES = {
  vampire:   { name:'Bloodmoon Physique', desc:'Blood answers before thought. Hunger is a clock, not a mood.' },
  werewolf:  { name:'Moonbone Physique', desc:'Bone and instinct. Anger is fuel with no brake pedal.' },
  dragon:    { name:'Dragonbone Physique', desc:'Scales under skin. Evolution hurts; that is how you know it worked.' },
  warlock:   { name:'Soulflame Physique', desc:'Soul burns brighter than the body built to hold it.' },
  cultivator:{ name:'Clear Meridian Physique', desc:'Qi runs clean. Slow rivers carve the deepest beds.' },
  swordsman: { name:'Swordbone Physique', desc:'Joints like drawn blades. Stillness is a stance.' },
  healer:    { name:'Verdant Physique', desc:'Life qi pools in the palms. Others heal near you.' },
  merchant:  { name:'Golden Abacus Physique', desc:'Fortune circulates like qi. Debts remember.' },
  assassin:  { name:'Shadowvein Physique', desc:'Pulse slows on command. So does conscience, if fed.' },
  beastmaster:{ name:'Beastheart Physique', desc:'Beasts read your heartbeat and answer it.' },
  none:      { name:'Mortal Physique', desc:'Unremarkable clay. Clay, fired right, outlasts jade.' },
};
const gradeOf = j => {
  const m = j.talent?.mult || 1;
  return m >= 1.5 ? 'Heaven-grade' : m >= 1.3 ? 'Earth-grade' : m >= 1.15 ? 'Profound-grade' : 'Mortal-grade';
};

export function ensureConstitution(j) {
  j.constitution ??= { foundation: 50, strain: 0, heartDemon: 0, daoHeart: 50,
    karma: 0, soul: 50, decisions: [], pending: [], clock: 0, dilemma: null, restedDay: '' };
  const c = j.constitution;
  c.cultType ??= 'qi'; c.bodyRealm ??= 0; c.bodyStage ??= 1; c.bodyExp ??= 0; c.stuck ??= null; c.insight ??= 0; c.blessed ??= false; c.favor ??= null;
  c.foundation ??= 50; c.strain ??= 0; c.heartDemon ??= 0; c.daoHeart ??= 50;
  c.karma ??= 0; c.soul ??= 50; c.decisions ??= []; c.pending ??= []; c.clock ??= 0;
  return c;
}
export const physiqueOf = j => PHYSIQUES[j.path] || PHYSIQUES.none;

// Stress the body. Past 70 strain the heart demon feeds; dao heart resists.
export function stress(j, amount, reason = '') {
  const c = ensureConstitution(j);
  c.strain = clamp(c.strain + amount, 0, 100);
  const lines = [];
  if (amount > 0 && c.strain >= 70) {
    const feed = Math.max(1, Math.round((c.strain - 60) / 10) - Math.floor(c.daoHeart / 40));
    if (feed > 0) { c.heartDemon = clamp(c.heartDemon + feed, 0, 100);
      lines.push(`🖤 Meridian strain ${c.strain}/100 — heart demon feeds (+${feed}). Consolidate or rest before it chooses for you.`); }
  }
  if (reason && amount >= 8) lines.push(`🫀 Body constitution stressed: ${reason} (strain ${c.strain}/100)`);
  return lines;
}
export function temper(j, { foundation = 0, daoHeart = 0, karma = 0, soul = 0, strain = 0 } = {}) {
  const c = ensureConstitution(j);
  c.foundation = clamp(c.foundation + foundation, 0, 100);
  c.daoHeart = clamp(c.daoHeart + daoHeart, 0, 100);
  c.karma = clamp(c.karma + karma, -100, 100);
  c.soul = clamp(c.soul + soul, 0, 200);
  if (strain) c.strain = clamp(c.strain + strain, 0, 100);
  if (c.daoHeart >= 70 && c.heartDemon > 0) c.heartDemon = clamp(c.heartDemon - 2, 0, 100);
  return c;
}
// Power/breakthrough modifiers: foundation carries, strain and demon drag.
export const constitutionPowerMult = j => {
  const c = ensureConstitution(j);
  return clamp(0.88 + c.foundation / 400 - c.strain / 500 - c.heartDemon / 600, 0.6, 1.2);
};
export const breakthroughBonus = j => {
  const c = ensureConstitution(j);
  return clamp((c.foundation - 50) / 250 - c.strain / 400 - c.heartDemon / 300 + (c.daoHeart - 50) / 500 + (c.blessed ? 0.15 : 0) - (typeof stuckPenalty === 'function' ? stuckPenalty(j) : 0), -0.45, 0.35);
};

// Delayed consequences mature as the player acts (cultivate/quest/story).
export function tickConsequences(j, u) {
  const c = ensureConstitution(j);
  c.clock++;
  const lines = [];
  c.pending = c.pending.filter(p => {
    if (c.clock < p.at) return true;
    if (p.fx?.rep) j.rep += p.fx.rep;
    if (p.fx?.chaos) j.chaos += p.fx.chaos;
    if (p.fx?.stones) j.stones = Math.max(0, j.stones + p.fx.stones);
    if (p.fx?.qi) j.qi = Math.max(0, j.qi + p.fx.qi);
    if (p.fx?.cash && u) u.wallet = Math.max(0, u.wallet + p.fx.cash);
    if (p.fx?.bounty) j.bounty += p.fx.bounty;
    temper(j, p.fx?.temper || {});
    if (p.fx?.strain) lines.push(...stress(j, p.fx.strain, p.title));
    lines.push(`⏳ *Consequence arrives:* ${p.title} — ${p.text}`);
    return false;
  });
  return lines;
}

// Dilemmas generated from live state. Every choice: immediate fx, body
// stress/temper, karma, and often a delayed consequence. No free lunch,
// no purely evil/good button — each road pays and charges.
export const DILEMMAS = [
  { id:'spare', title:'The defeated enemy kneels', text:'Your blade rests on a throat. The crowd waits. Your hand does not shake; that worries you more.',
    choices:[
      { label:'Spare them, take their oath', fx:{rep:3}, temper:{karma:6,daoHeart:3}, strain:2,
        later:{after:3,title:'An oath remembered',text:'The one you spared warns you of an ambush. Mercy, compounding.',fx:{qi:60,temper:{karma:2}}},
        out:'They swear on their sect name. Debts like that grow teeth or wings.' },
      { label:'Finish it cleanly', fx:{chaos:2,bounty:30000}, temper:{karma:-6}, strain:6,
        later:{after:4,title:'Blood calls blood',text:'Their sworn brother has found your trail.',fx:{bounty:60000,strain:8}},
        out:'One stroke. The crowd exhales. Somewhere, a name is written in a revenge ledger.' },
      { label:'Cripple their cultivation, let them live', fx:{chaos:1,rep:-1}, temper:{karma:-3,daoHeart:-2}, strain:4,
        later:{after:5,title:'A ruined man talks',text:'He tells every tavern your techniques. Rivals study you now.',fx:{rep:-2}},
        out:'Mercy with a knife in it. The Galaxy notices the shape of that.' } ] },
  { id:'core', title:'A monster core, still warm', text:'The core pulses with wild qi. Absorb it raw and leap — or refine it slowly and safely.',
    choices:[
      { label:'Absorb it raw, now', fx:{qi:150}, temper:{foundation:-4}, strain:12,
        later:{after:2,title:'Wild qi backlash',text:'Beast rage surfaces in meditation. Your meridians ache for days.',fx:{strain:10,temper:{heartDemon:0}}},
        out:'Power floods in, untamed. Your reflection smiles a half-second late.' },
      { label:'Refine it over days', fx:{qi:60}, temper:{foundation:4,daoHeart:2}, strain:1,
        later:{after:3,title:'Refined core settles',text:'Clean qi, deep roots. The slow road pays interest.',fx:{qi:80,temper:{foundation:3}}},
        out:'Patience. The core cools into something your body can actually keep.' },
      { label:'Sell it to the ghost market', fx:{stones:40}, temper:{karma:-1}, strain:0,
        later:{after:4,title:'Your core, their weapon',text:'A stranger wields a blade humming with that core. Against your sect.',fx:{rep:-2,chaos:1}},
        out:'Stones now. Consequences invoice later.' } ] },
  { id:'save', title:'Treasure ahead, stranger drowning', text:'The tomb door is closing. Behind you, a stranger screams in the flood channel. Both cannot be reached.',
    choices:[
      { label:'Save the stranger', fx:{rep:5}, temper:{karma:8,daoHeart:4}, strain:8,
        later:{after:3,title:'The stranger was somebody',text:'A sect elder\'s only child. Gratitude arrives with gifts and introductions.',fx:{stones:50,rep:3}},
        out:'The door seals. The stranger lives. Your dao heart feels heavier and cleaner.' },
      { label:'Take the treasure', fx:{stones:60,qi:80}, temper:{karma:-7,daoHeart:-3}, strain:5,
        later:{after:2,title:'Screams in meditation',text:'You hear the flood channel every time you close your eyes.',fx:{strain:12}},
        out:'Rich. The screaming stops eventually. That is the worst part.' } ] },
  { id:'order', title:'The sect order', text:'Your elder orders a village taxed into hunger before winter. The seal is real. So is the hunger.',
    choices:[
      { label:'Obey, collect in full', fx:{rep:-3}, temper:{karma:-6,daoHeart:-4}, strain:6,
        later:{after:4,title:'Winter comes',text:'The village starves quietly. Refugees carry your name like a curse.',fx:{rep:-4,strain:6}},
        out:'Contribution rises. Something in your chest files a protest.' },
      { label:'Collect half, forge the ledger', fx:{rep:2,chaos:1}, temper:{karma:5,daoHeart:3}, strain:7,
        later:{after:5,title:'The ledger is audited',text:'A sharp-eyed auditor circles your numbers.',fx:{bounty:40000,strain:8}},
        out:'The village eats. You now sleep with one ear open, permanently.' },
      { label:'Refuse openly', fx:{rep:4}, temper:{karma:6,daoHeart:6}, strain:10,
        later:{after:3,title:'The elder answers',text:'Punishment detail: frontier patrol. Also, juniors whisper your name with respect.',fx:{qi:70,rep:2}},
        out:'The hall goes silent. Dao heart: tempered in public fire.' } ] },
  { id:'hunger', title:'The hunger speaks', text:'Your blood/energy runs low and the system of your body starts making suggestions you did not approve.',
    choices:[
      { label:'Feed on a willing donor / beast blood', fx:{}, temper:{karma:1}, strain:2, blood:40,
        out:'Controlled. Consented. The hunger sits down like a trained dog.' },
      { label:'Endure it, white-knuckled', fx:{}, temper:{daoHeart:5,foundation:2}, strain:14,
        later:{after:2,title:'Will, proven',text:'You starved the beast and it learned who holds the leash.',fx:{temper:{daoHeart:3,soul:5}}},
        out:'Hours of shaking hands. The hunger learns your name is not "prey".' },
      { label:'Take what you need, from whoever is near', fx:{chaos:3,bounty:50000}, temper:{karma:-9}, strain:4, blood:60,
        later:{after:3,title:'Hunters take interest',text:'A drained body, a witness, a description. Hunters love descriptions.',fx:{bounty:80000,strain:10}},
        out:'Fed. Fast. The Galaxy starts pricing your head.' } ] },
  { id:'pill', title:'Forbidden pill, offered free', text:'A smiling alchemist: "One pill, one realm. Side effects are for other people."',
    choices:[
      { label:'Swallow it', fx:{qi:250}, temper:{foundation:-8}, strain:16,
        later:{after:2,title:'Pill poison settles',text:'Your foundation cracks hairline-thin. Breakthroughs will feel it.',fx:{temper:{foundation:-6},strain:10}},
        out:'Qi explodes upward. So does your heart rate. Worth it? Ask your meridians.' },
      { label:'Pocket it, study it', fx:{}, temper:{daoHeart:3,soul:4}, strain:1,
        later:{after:4,title:'You reverse the recipe',text:'A safer version, half the power, none of the poison. Knowledge compounds.',fx:{qi:100,temper:{foundation:3}}},
        out:'The alchemist\'s smile thins. Students are worse than customers.' },
      { label:'Crush it underfoot', fx:{rep:2}, temper:{karma:3,daoHeart:4}, strain:0,
        out:'Dust. The alchemist bows — to your dao heart, or your stupidity. Both look similar.' } ] },
  { id:'loot', title:'Party loot, one priceless manual', text:'Your party found a manual everyone wants. You hold it. They watch your hands, not your face.',
    choices:[
      { label:'Share it, copy for all', fx:{rep:4}, temper:{karma:5,cha:0}, strain:2,
        later:{after:3,title:'Allies, actual ones',text:'Party members start covering your blind side without being asked.',fx:{rep:3,qi:40}},
        out:'Slower growth. Faster trust. Trust has saved more cultivators than manuals.' },
      { label:'Claim it as party leader', fx:{qi:120,rep:-2}, temper:{karma:-4}, strain:5,
        later:{after:4,title:'Quiet resentment',text:'Someone sells your route to bandits. Wonder who.',fx:{cash:-50000,strain:8}},
        out:'The manual is yours. So is the silence at campfire.' } ] },
  { id:'stand', title:'Retreat or stand', text:'The beast is above your realm. Your party is behind you. The road home is right there.',
    choices:[
      { label:'Stand, buy them time', fx:{rep:5}, temper:{daoHeart:6,foundation:3}, strain:18,
        later:{after:2,title:'Scars that teach',text:'You survived something above your realm. Your body remembers how.',fx:{qi:120,temper:{foundation:4,soul:5}}},
        out:'Bones complain. Dao heart sings. Heroes are just people who stayed.' },
      { label:'Retreat, live, return stronger', fx:{}, temper:{daoHeart:1}, strain:4,
        later:{after:4,title:'The beast grows bolder',text:'It raids the road now. Your retreat is in every traveller\'s story.',fx:{rep:-3}},
        out:'Smart. Alive. The Galaxy respects smart — eventually, quietly.' } ] },
];

export function rollDilemma(j, rng = Math.random) {
  const c = ensureConstitution(j);
  // Hunger dilemma forced when blood is low: the body makes the agenda.
  if ((j.blood ?? 50) < 20 && ['vampire','werewolf','dragon','warlock'].includes(j.path))
    c.dilemma = DILEMMAS.find(d => d.id === 'hunger');
  else c.dilemma = DILEMMAS[Math.floor(rng() * DILEMMAS.length)];
  return c.dilemma;
}
export function chooseDecision(j, u, idx) {
  const c = ensureConstitution(j);
  const d = c.dilemma;
  if (!d) return null;
  const choice = d.choices[idx];
  if (!choice) return null;
  const fx = choice.fx || {};
  if (fx.rep) j.rep += fx.rep;
  if (fx.chaos) j.chaos += fx.chaos;
  if (fx.qi) j.qi += fx.qi;
  if (fx.stones) j.stones = Math.max(0, j.stones + fx.stones);
  if (fx.bounty) j.bounty += fx.bounty;
  if (choice.blood) j.blood = clamp((j.blood ?? 50) + choice.blood, 0, 100);
  temper(j, choice.temper || {});
  const lines = stress(j, choice.strain || 0, d.title);
  if (choice.later) c.pending.push({ at: c.clock + choice.later.after, title: choice.later.title,
    text: choice.later.text, fx: choice.later.fx });
  c.insight = (c.insight || 0) + 1; if (c.stuck && c.insight >= c.stuck.need) c.stuck = null;
  c.decisions.unshift({ title: d.title, choice: choice.label, karma: c.karma, at: Date.now() });
  c.decisions = c.decisions.slice(0, 20);
  c.dilemma = null;
  return { dilemma: d, choice, lines };
}

export function constitutionSheet(j, name) {
  const c = ensureConstitution(j), p = physiqueOf(j);
  const band = v => v >= 80 ? '▰▰▰▰▰' : v >= 60 ? '▰▰▰▰▱' : v >= 40 ? '▰▰▰▱▱' : v >= 20 ? '▰▰▱▱▱' : '▰▱▱▱▱';
  return `🫀 *BODY CONSTITUTION — ${name}*\n${gradeOf(j)} ${p.name}\n${p.desc}\n` +
    `🧱 Foundation ${c.foundation}/100 ${band(c.foundation)} — carries breakthroughs\n` +
    `🫀 Meridian strain ${c.strain}/100 ${band(c.strain)} — past 70 the heart demon feeds\n` +
    `🖤 Heart demon ${c.heartDemon}/100 · 🔥 Dao heart ${c.daoHeart}/100 · 👻 Soul ${c.soul}\n` +
    `☯️ Karma ${c.karma} (${c.karma >= 30 ? 'righteous aura' : c.karma <= -30 ? 'blood aura' : 'unsettled'})\n` +
    `☯️ Type ${c.cultType || 'qi'} · Body ${BODY_REALMS[c.bodyRealm || 0]} Stage ${c.bodyStage || 1}${c.blessed ? ' · 🌟 HEAVEN-BLESSED' : c.favor ? ` · 👑 Favored (${c.favor})` : ''}${c.stuck ? ` · 🧱 STUCK gate (insight ${c.insight}/${c.stuck.need})` : ''}\n` +
    `⏳ Pending consequences: ${c.pending.length} · Decisions made: ${c.decisions.length} · Insight ${c.insight || 0}\n` +
    `Decide: .decision · consolidate foundation: .consolidate · recover: .rest`;
}

export function registerConstitution(cmd, R, ensureJ, fmt, qiNeed) {
  cmd('constitution', 'jianghu', 'Body constitution: physique, foundation, strain, heart demon, karma', ctx => {
    const j = ensureJ(ctx.u);
    return R(constitutionSheet(j, ctx.u.name), ['.decision', '.consolidate', '.rest']);
  }, ['body', 'physique']);
  cmd('decision', 'jianghu', 'A dilemma the world puts to you — choices stress/temper the body', ctx => {
    const j = ensureJ(ctx.u), c = ensureConstitution(j);
    const arg = (ctx.args[0] || '').toLowerCase();
    if (arg === 'log') return R(`☯️ *DECISION LOG* — karma ${c.karma}\n` +
      (c.decisions.map(d => `· ${d.title} → ${d.choice}`).join('\n') || 'No decisions yet — .decision'), ['.decision']);
    const idx = parseInt(arg) - 1;
    if (c.dilemma && idx >= 0) {
      const res = chooseDecision(j, ctx.u, idx);
      if (!res) return R('Pick a listed choice number.');
      return R(`☯️ *${res.dilemma.title}*\nYou chose: *${res.choice.label}*\n${res.choice.out}\n` +
        `Karma ${c.karma} · strain ${c.strain}/100 · foundation ${c.foundation}/100` +
        (res.choice.later ? '\n⏳ This choice will echo later. The world keeps receipts.' : '') +
        (res.lines.length ? '\n' + res.lines.join('\n') : ''),
        ['.constitution', '.decision', '.cultivate']);
    }
    const d = c.dilemma || rollDilemma(j, ctx.peace.rng);
    return R(`☯️ *DECISION — ${d.title}*\n${d.text}\n` +
      d.choices.map((ch, i) => `${i + 1}. ${ch.label}`).join('\n') +
      `\nChoose: .decision <1-${d.choices.length}> — your body and karma keep score.`,
      d.choices.map((_, i) => `.decision ${i + 1}`));
  }, ['dilemma', 'choose']);
  cmd('consolidate', 'jianghu', 'Consolidate foundation: convert excess qi, ease strain (15 energy)', ctx => {
    const j = ensureJ(ctx.u), c = ensureConstitution(j);
    if (j.energy < 15) return energyGate(ctx.u, j, 15, 'Consolidate');
    j.energy -= 15;
    const need = qiNeed(j), excess = Math.max(0, j.qi - need) + (j.bankedQi || 0);
    const converted = Math.min(excess, 200);
    const fromBank = Math.min(converted, j.bankedQi || 0); j.bankedQi = (j.bankedQi || 0) - fromBank; j.qi -= (converted - fromBank);
    const gain = 3 + Math.floor(converted / 40) + (excess > 0 ? 2 : 0);
    temper(j, { foundation: gain, daoHeart: 1, strain: -8 }); c.insight = (c.insight || 0) + 1; if (c.stuck && c.insight >= c.stuck.need) c.stuck = null;
    c.heartDemon = clamp(c.heartDemon - 3, 0, 100);
    return R(`🧱 *Foundation consolidated.* +${gain} foundation (${c.foundation}/100) · strain ${c.strain}/100 · heart demon ${c.heartDemon}` +
      (converted ? `\nExcess qi above the bottleneck (${converted}) became roots instead of waste.` : '\nNo excess qi — consolidate at a bottleneck to convert overflow into foundation.'),
      ['.constitution', '.breakthrough', '.cultivate']);
  }, ['foundation']);
  cmd('rest', 'jianghu', 'Rest and recover: +energy, strain, injury, hunger — always a door', ctx => {
    const j = ensureJ(ctx.u), c = ensureConstitution(j);
    const today = new Date().toISOString().slice(0, 10);
    const first = c.restedDay !== today;
    // Rest RESTORES energy (it used to cost it — the screenshot trap).
    // First rest of the day is deep (+40); repeats are naps (+15), never refused.
    const gained = Math.min(first ? 40 : 15, Math.max(0, maxEnergy(j) - j.energy));
    j.energy += gained;
    c.restedDay = today;
    temper(j, { strain: -25, daoHeart: 1 });
    c.heartDemon = clamp(c.heartDemon - 2, 0, 100);
    j.injury = Math.max(0, (j.injury || 0) - 2);
    j.blood = clamp((j.blood ?? 50) + 10, 0, 100);
    const lines = tickConsequences(j, ctx.u);
    return R(`🛌 *Rest.* ⚡ +${gained} energy (${j.energy}/${maxEnergy(j)}) · strain ${c.strain}/100 · injury ${j.injury} · heart demon ${c.heartDemon} · blood/energy ${j.blood}` +
      (lines.length ? '\n' + lines.join('\n') : ''), [{label:'⚔️ Attack raid',id:'.raid attack'},{label:'🧘 Cultivate',id:'.cultivate'},{label:'🍲 Cook stew (+25⚡)',id:'.cook'}]);
  }, ['recover', 'sleep']);
}

// ── Qi vs body cultivation, stuck bottlenecks, heaven blessing, favor ────
// Have-it-all: qi path, body path, or dual (body forged alongside qi).
// Some cultivators naturally stick at a gate; insight unsticks them.
// Heaven-blessed are born rare exceptions; admins/owner can grant favor
// exceptions (blessing/unstuck/dual) — rules bend for the favored, openly.
export const CULT_TYPES = {
  qi:   { name:'Qi Cultivator', desc:'Meridians, realms, techniques. Body is the vessel.' },
  body: { name:'Body Cultivator', desc:'Flesh, bone, blood. The body itself is the weapon and the realm.' },
  dual: { name:'Dual Cultivator (Qi + Body)', desc:'Both roads at once. Slower each, terrifying together.' },
};
export const BODY_REALMS = ['Skin Tempering','Bone Forging','Blood Boiling','Marrow Cleansing','Viscera Refinement',
  'Golden Body','Diamond Body','Dragon Body','Titan Body','Immortal Body'];
export const bodyNeed = c => Math.round(80 * Math.pow(2.1, c.bodyRealm) * Math.pow(1.3, c.bodyStage - 1));
export function ensureCultivation(j) {
  const c = ensureConstitution(j);
  c.cultType ??= 'qi'; c.bodyRealm ??= 0; c.bodyStage ??= 1; c.bodyExp ??= 0;
  c.stuck ??= null; c.insight ??= 0; c.blessed ??= false; c.favor ??= null;
  return c;
}
// Dual law (both audits, acceptance: NO backfill at any price):
// choosing dual NEVER aligns stages or manufactures XP — paid
// attunement alignment was still backfill and is removed. Tracks
// are independent; a dual session SPLITS one work budget between
// them (65% primary / 35% secondary, total never exceeds the
// single-track session) and each breakthrough checks its own gate.
export function dualSync(j, { attune = false } = {}) {
  const c = ensureCultivation(j);
  if (c.cultType !== 'dual' || !attune || c.dualAttuned) return null;
  c.dualAttuned = true;
  return '☯️ Dual road chosen — no stages align and no XP is granted: qi and body each earn their own way, every session splits its budget between them, and a lagging track stays lagging until trained.';
}
// Split one session budget: primary keeps 65%, secondary gets the
// remainder. Total == single-track budget, never 160% of it.
export const dualSplit = total => {
  const t = Math.max(0, Math.round(total) || 0);
  const primary = Math.round(t * 0.65);
  return { primary, secondary: t - primary };
};
// Canonical progression tracks (audit ProgressTrack shape): every
// dimension owns realm/stage/xp/need/bottleneck, inspectable in one
// place. System/contribution included — no implicit XP injection.
export function progressionTracks(j, qiNeedFn) {
  const c = ensureCultivation(j);
  const qiNeedV = typeof qiNeedFn === 'function' ? qiNeedFn(j) : 0;
  return [
    { trackId: 'qi', realm: j.realm || 0, stage: j.stage || 1,
      xp: j.qi || 0, xpRequired: qiNeedV,
      bottleneck: (j.stage || 1) >= 9 ? 'major: promotion quest' : 'minor: fill qi' },
    { trackId: 'body', realm: c.bodyRealm || 0, stage: c.bodyStage || 1,
      xp: c.bodyExp || 0, xpRequired: bodyNeed(c),
      bottleneck: (c.bodyStage || 1) >= 9 ? 'major: promotion quest' : 'minor: fill body exp' },
    { trackId: 'system', realm: 0, stage: j.sysLevel || 1,
      xp: j.sysXp || 0, xpRequired: 0,
      bottleneck: j.system ? 'system promotion gate' : 'no system chosen' },
    { trackId: 'contribution', realm: 0, stage: 1,
      xp: j.contribution || 0, xpRequired: 0,
      bottleneck: 'sect ranks/halls spend it; never converts to qi/body' },
  ];
}
export function trackLines(j, qiNeed, realmName) {
  const c = ensureCultivation(j);
  const qiMajor = (j.stage||1) >= 9, bodyMajor = (c.bodyStage||1) >= 9;
  return `🧘 Qi track: ${realmName(j)} · qi ${j.qi}/${qiNeed(j)}${j.bankedQi?` (+${j.bankedQi} banked)`:''} — next: ${qiMajor?'MAJOR realm crossing (promotion quest .trial start, then .breakthrough)':`Stage ${(j.stage||1)+1} (minor — no quest, just .breakthrough when qi is full)`}\n`+
    `🥋 Body track: ${BODY_REALMS[c.bodyRealm||0]} Stage ${c.bodyStage||1} · body exp ${c.bodyExp||0}/${bodyNeed(c)} — next: ${bodyMajor?'MAJOR body realm (promotion quest .trial start, then .bodybreakthrough)':`Stage ${(c.bodyStage||1)+1} (minor — no quest, just .bodybreakthrough when exp is full)`}\n`+
    `☯️ Type: ${CULT_TYPES[c.cultType].name}${c.cultType==='dual'?' — .cultivate and .bodytrain each feed BOTH tracks at a split budget; one budget split 65/35, stages never align, no backfill at any price.':''}`;
}
export const trialDoneBody = j => !!j.trial && (j.quests?.[j.trial.kind]||0) - (j.trial.at||0) >= (j.trial.need||1);
export function expireFavorGrants(tc, now = Date.now()) {
  if (!Array.isArray(tc?.favorGrants)) return [];
  const expired = [];
  for (const g of tc.favorGrants) {
    if (g?.status === 'active' && g.expiresAt && g.expiresAt <= now) {
      g.status = 'expired'; g.expiredAt = now; expired.push(g);
      if (g.type === 'blessing' && tc.blessedSource === 'favor') { tc.blessed = false; tc.blessedSource = null; }
      if (g.type === 'dual' && tc.cultType === 'dual') { tc.cultType = 'qi'; tc.dualAttuned = false; }
      if (g.type === 'insight') tc.insight = Math.max(0, (tc.insight || 0) - (g.remaining ?? g.charges ?? 0));
    } }
  if (expired.length && !tc.favorGrants.some(g => g?.status === 'active' && g.type === tc.favor))
    tc.favor = null;
  return expired;
}
export const isFavored = j => { const c = ensureCultivation(j); return c.blessed || !!c.favor; };
export function stuckPenalty(j) {
  const c = ensureCultivation(j);
  if (!c.stuck || c.blessed || c.favor === 'unstuck') return 0;
  if (c.stuck.realm !== j.realm || c.stuck.stage !== j.stage) return 0;
  return c.insight >= c.stuck.need ? 0 : 0.35; // stuck gate: breakthrough nearly sealed
}
export function maybeStick(j, rng = Math.random) {
  const c = ensureCultivation(j);
  if (c.blessed || c.favor || c.stuck) return null;
  if (rng() >= 0.25) return null; // some stick, most don't — fate, not fairness
  c.stuck = { realm: j.realm, stage: j.stage, need: 3 + Math.floor(rng() * 3), since: Date.now() };
  c.insight = 0;
  return c.stuck;
}
export function rollBlessing(j, rng = Math.random) {
  const c = ensureCultivation(j);
  if (c.blessed) return false;
  const odds = j.talent?.name === 'Ancient Bloodline' ? 0.08 : 0.01; // heaven-blessed: naturally rare
  if (rng() < odds) { c.blessed = true; c.blessedSource = 'innate'; c.stuck = null; temper(j, { daoHeart: 10, soul: 20, foundation: 10 }); return true; }
  return false;
}
export function registerCultivation(cmd, R, ensureJ, fmt, qiNeed, realmName) {
  cmd('culttype', 'jianghu', 'Cultivation type: qi | body | dual (have-it-all)', ctx => {
    const j = ensureJ(ctx.u), c = ensureCultivation(j);
    const sub = (ctx.args[0] || '').toLowerCase();
    if (CULT_TYPES[sub]) {
      if (sub === 'dual' && !(c.bodyStage >= 3 || c.bodyRealm >= 1 || c.blessed || c.favor === 'dual'))
        return R('☯️ Dual cultivation needs a forged body first: Body Stage 3+ (.bodytrain), heaven blessing, or admin favor (.favor). Qi and body both — earn the second road.');
      c.cultType = sub;
      const sync = dualSync(j, { attune: sub === 'dual' });
      return R(`☯️ *${CULT_TYPES[sub].name}* — ${CULT_TYPES[sub].desc}${sync?'\n'+sync:''}\n${qiNeed&&realmName?trackLines(j,qiNeed,realmName):`Body: ${BODY_REALMS[c.bodyRealm]} Stage ${c.bodyStage}`}`,
        ['.cultivate', '.bodytrain', '.constitution']);
    }
    return R(`☯️ *CULTIVATION TYPE* — yours: *${CULT_TYPES[c.cultType].name}*\n` +
      Object.entries(CULT_TYPES).map(([id, t]) => `.culttype ${id} — ${t.desc}`).join('\n') +
      `\n${qiNeed&&realmName?trackLines(j,qiNeed,realmName):`Body track: ${BODY_REALMS[c.bodyRealm]} Stage ${c.bodyStage} (${c.bodyExp}/${bodyNeed(c)})`}`,
      ['.culttype qi', '.culttype body', '.bodytrain']);
  }, ['cultivationtype']);
  cmd('bodytrain', 'jianghu', 'Train the body track (12 energy): flesh/bone/blood progression', ctx => {
    const j = ensureJ(ctx.u), c = ensureCultivation(j);
    if (j.energy < 12) return energyGate(ctx.u, j, 12, 'Body training');
    j.energy -= 12;
    const gain = Math.round((16 + c.bodyRealm * 12 + j.stats.vit) * (c.cultType === 'body' ? 1.4 : c.cultType === 'dual' ? 1.15 : 0.8) * (0.8 + ctx.peace.rng() * 0.6));
    let qiShare = 0, bodyGain = gain;
    if (c.cultType === 'dual' && qiNeed) { const sp = dualSplit(gain);
      bodyGain = sp.primary; qiShare = sp.secondary;
      const room=Math.max(0,qiNeed(j)-j.qi); j.qi+=Math.min(room,qiShare); j.bankedQi=(j.bankedQi||0)+Math.max(0,qiShare-room); }
    c.bodyExp += bodyGain;
    const sync = dualSync(j);
    const lines = stress(j, 4, 'body training');
    temper(j, { foundation: 1 });
    const ready = c.bodyExp >= bodyNeed(c);
    return R(`🥋 *Body training* +${bodyGain} body exp (${c.bodyExp}/${bodyNeed(c)}) · ${BODY_REALMS[c.bodyRealm]} Stage ${c.bodyStage}` +
      (qiShare ? `\n☯️ Dual: +${qiShare} qi too (${j.qi}/${qiNeed(j)}) — one budget split, neither track is carried.` : '') + (sync?'\n'+sync:'') +
      (ready ? `\n⚡ *Body bottleneck!* .bodybreakthrough${c.bodyStage>=9?' — MAJOR realm: promotion quest first (.trial start)':' — minor stage, no quest needed'}.` : '') +
      (lines.length ? '\n' + lines.join('\n') : ''), ready ? ['.bodybreakthrough'] : ['.bodytrain', '.cultivate']);
  }, ['bodycultivate', 'temperbody']);
  cmd('bodybreakthrough', 'jianghu', 'Body-track breakthrough (stuck gates apply)', ctx => {
    const j = ensureJ(ctx.u), c = ensureCultivation(j);
    if (c.bodyExp < bodyNeed(c)) return R(`Not yet: body exp ${c.bodyExp}/${bodyNeed(c)}. .bodytrain`);
    if (c.bodyRealm >= BODY_REALMS.length - 1 && c.bodyStage >= 9) return R('👑 Immortal Body peak. Weapons file complaints about you.');
    const major = c.bodyStage >= 9;
    if (major && !(j.promotion?.gate==='body' && j.promotion.realm===c.bodyRealm) && !(j.trial?.gate==='body' && trialDoneBody(j)))
      return R(`⚖️ *Major body realm first needs its promotion quest.* Minor stages never do. .trial start, claim it, then .bodybreakthrough.`, ['.trial start','.bodytrain']);
    if (major) { if (j.promotion?.gate==='body') j.promotion=null; if (j.trial?.gate==='body') { j.trial=null; j.trialsDone=(j.trialsDone||0)+1; } }
    let chance = (major ? 0.5 : 0.78) + (c.foundation - 50) / 300 - c.strain / 400
      + (c.blessed ? 0.2 : 0) + (c.cultType === 'body' ? 0.08 : 0) - stuckPenalty(j);
    chance = Math.max(0.05, Math.min(0.95, chance));
    c.bodyExp = 0;
    if (ctx.peace.rng() < chance) {
      if (major) { c.bodyRealm++; c.bodyStage = 1; } else c.bodyStage++;
      j.stats.str += 2; j.stats.vit += 2;
      temper(j, { foundation: 4, strain: -15 });
      if (c.stuck && c.insight >= c.stuck.need) c.stuck = null;
      const sync = dualSync(j);
      return R(`🥋⚡ *BODY BREAKTHROUGH!* ${BODY_REALMS[c.bodyRealm]} Stage ${c.bodyStage} · STR/VIT +2 · foundation ${c.foundation}/100${major?' (major realm crossed)':' (minor stage — no quest was needed)'}${sync?'\n'+sync:''}${qiNeed&&realmName?'\n'+trackLines(j,qiNeed,realmName):''}`,
        ['.bodytrain', '.culttype', '.constitution']);
    }
    stress(j, major ? 20 : 12, 'failed body breakthrough');
    const stuck = maybeStick(j, ctx.peace.rng);
    return R(`🥋💥 Body breakthrough fails. Meridians scream, bones remember.` +
      (stuck ? `\n🧱 *STUCK BOTTLENECK:* heaven seals this gate for you. Earn insight (${c.insight}/${stuck.need}) via .decision, .consolidate, critical quests — or receive favor.` : ' Train, consolidate, retry.'),
      ['.bodytrain', '.consolidate', '.decision']);
  }, ['bodybreak']);
  cmd('blessing', 'jianghu', 'Heaven blessing / favor status', ctx => {
    const j = ensureJ(ctx.u), c = ensureCultivation(j); expireFavorGrants(c);
    const grants=(c.favorGrants||[]).filter(g=>g.status==='active');
    return R((c.blessed ? '🌟 *HEAVEN-BLESSED.* Born exception: no stuck gates, breakthroughs favour you, heaven looks the other way.'
      : c.favor ? `👑 *Favored (${c.favor}).* An admin/owner bent the rules for you. Exceptions are a feature of every heaven.`
      : 'No blessing, no favor. Heaven-blessed are born (~1%, more with Ancient Bloodline at .awaken). Favor is admin/owner-granted: .favor @user blessing|unstuck|dual.')
      + (grants.length?`\nGrants: ${grants.map(g=>`${g.id} ${g.type}${g.type==='insight'?` (${g.remaining??g.charges} left)`:''}`).join(' · ')}`:''),
      ['.awaken', '.constitution']);
  }, ['heavenblessed', 'favored']);
  cmd('favor', 'jianghu', 'Admin/owner: grant favor exception @user blessing|unstuck|dual|insight|revoke', ctx => {
    const target = ctx.mentions[0];
    const kind = (ctx.args.find(a => ['blessing','unstuck','dual','insight','revoke'].includes(a.toLowerCase())) || '').toLowerCase();
    if (!target || !kind) return R('Usage: .favor @user blessing|unstuck|dual|insight|revoke');
    // UX37: favor never seeds Peace or a stranger into existence.
    if (ctx.botJid && target === ctx.botJid) return R('👑 Peace itself cannot receive favor — nothing granted.');
    const tu = existingOperative(ctx.peace, target);
    if (!tu) return R('👑 That cultivator has no account yet — they have not played, so nothing was done. Their own first command creates their account.');
    const tj = ensureJ(tu), tc = ensureCultivation(tj);
    // Favor Ledger (full audit): every grant is a record; revoke
    // reverses ONLY grant effects — innate blessing survives,
    // dual permission actually ends, unspent insight is recalled.
    if (!Array.isArray(tc.favorGrants)) tc.favorGrants = []; expireFavorGrants(tc);
    if (kind === 'revoke') {
      const pickId = ctx.args.find(a => /^fg[0-9a-z]+$/i.test(a));
      const active = tc.favorGrants.filter(g => g && g.status === 'active' && (!pickId || g.id === pickId));
      if (pickId && !active.length) return R(`👑 No active grant ${pickId} on that cultivator — nothing revoked.`);
      const reversed = [];
      for (const g of active) {
        g.status = 'revoked'; g.revokedAt = Date.now(); g.revokedBy = ctx.from;
        if (g.type === 'blessing' && tc.blessedSource === 'favor') { tc.blessed = false; tc.blessedSource = null; reversed.push('blessing'); }
        if (g.type === 'dual') { if (tc.cultType === 'dual') tc.cultType = 'qi'; tc.dualAttuned = false; reversed.push('dual'); }
        if (g.type === 'insight') { tc.insight = Math.max(0, (tc.insight || 0) - (g.remaining ?? g.charges ?? 5)); reversed.push('insight'); }
        if (g.type === 'unstuck') reversed.push('unstuck');
      }
      try { recordEvent(ctx.peace.db, { type: 'favor.revoke', from: ctx.from,
        detail: `${active.map(g=>g.id).join(',')||'legacy'} -> ${target}`,
        worldId: ctx.peace.currentScope ? ctx.peace.currentScope() : ctx.chat }); } catch {}
      if (!active.length && tc.favor === 'dual' && tc.cultType === 'dual') { tc.cultType = 'qi'; tc.dualAttuned = false; reversed.push('dual (legacy)'); }
      if (!tc.favorGrants.some(g=>g.status==='active')) tc.favor = null;
      return { text: `👑 Favor revoked from @${target.split('@')[0]}${reversed.length ? ` — reversed: ${reversed.join(', ')}` : ''}${tc.blessed ? ' · 🌟 innate blessing untouched' : ''}. Rules apply again.`, buttons: [], mentions: [target] };
    }
    const grant = { id: `fg${Date.now().toString(36)}${tc.favorGrants.length}`,
      type: kind, grantedBy: ctx.from, grantedAt: Date.now(),
      targetIdentity: target, characterId: target,
      reason: ctx.args.filter(a=>!a.startsWith('@')&&a.toLowerCase()!==kind).join(' ').slice(0,120),
      expiresAt: Date.now() + 30*864e5,
      effectSnapshot: { blessed: !!tc.blessed, favor: tc.favor||null,
        insight: tc.insight||0, stuck: !!tc.stuck },
      charges: kind === 'insight' ? 5 : null,
      remaining: kind === 'insight' ? 5 : null, useLog: [], status: 'active',
      worldId: ctx.peace.currentScope ? ctx.peace.currentScope() : ctx.chat };
    tc.favorGrants.push(grant);
    if (tc.favorGrants.length > 50) tc.favorGrants = tc.favorGrants.slice(-50);
    if (kind === 'blessing') { if (!tc.blessed) tc.blessedSource = 'favor'; tc.blessed = true; tc.stuck = null; }
    else if (kind === 'unstuck') { tc.favor = 'unstuck'; tc.stuck = null; }
    else if (kind === 'dual') { tc.favor = 'dual'; tc.cultType = 'dual'; tc.dualAttuned = true; dualSync(tj, { attune: true }); }
    else if (kind === 'insight') { tc.insight += 5;
      if (tc.stuck && tc.insight >= tc.stuck.need) { const spent=Math.min(5,tc.stuck.need);
        grant.remaining=5-spent; grant.useLog.push({at:Date.now(),spent,why:'unstuck gate'});
        tc.stuck = null; } }
    try { recordEvent(ctx.peace.db, { type: 'favor.grant', from: ctx.from,
      detail: `${grant.id} ${kind} -> ${target}`, worldId: grant.worldId }); } catch {}
    return { text: `👑 *FAVOR GRANTED (${kind})* to @${target.split('@')[0]} · grant ${grant.id} · expires in 30d. The rules bend — openly, by authority.`, buttons: [], mentions: [target] };
  }, [], { groupOnly: true, adminOnly: true });
}
