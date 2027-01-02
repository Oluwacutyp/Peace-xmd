// Novel gaps wave — mechanics from deeper chapter reading 2026-12-30:
// Cultivation Online ch.1850 (tournament contribution bracket, no-kill
// forfeit, point-store hidden stock, technique 9 levels/core gate),
// Werewolf ch.27/42 (forced bond, 5 mark slots, scent tracking),
// Dragon ch.96/125/284/290/308/450 (mana pool allocation ki vs
// transform reserve, mana steel absorb, resistance 20% of attribute,
// half-mana element doubling, evolution tier points),
// Blood Warlock ch.819-833 (soul purity vs level, world evolution
// stages, loyal follower binding, blueprint/taming pact).
// Original text. VIP dormant, gear combat-only, body levels.
import { ensureJ, attributes, stoneGate } from './jianghu.js';
import { loadNovel } from './novellazy.js';
import { attachCard } from './cardart.js';
import { energyGate } from './energy.js';
let ensureNovel; // bound on first command (lazy novelsystems)

const R = (text, buttons = []) => ({ text, buttons });
const trailing = (ctx, max, what, usage) => ctx.args.length > max ? R(`⚠️ Extra “${ctx.args.slice(max).join(' ').slice(0, 40)}” — nothing ${what}. Usage: ${usage}`) : null;
// Compound-door guard: bare = status, known sub-doors only, exact arity.
// Bogus/extra words are named and nothing is done.
const door = (ctx, usage, subs) => {
  const sub = (ctx.args[0] || '').toLowerCase();
  if (!sub) return null;
  if (!(sub in subs)) return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: ${usage}`);
  return trailing(ctx, subs[sub], 'done', usage);
};
const plain = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const int = (v, lo, hi, dflt) => Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.floor(v))) : dflt;
const str = (v, cap) => typeof v === 'string' && v.trim() ? v.slice(0, cap) : null;
const liveUntil = (v, now = Date.now()) =>
  typeof v === 'number' && Number.isFinite(v) && v > now && v <= now + 31 * 864e5 ? v : null;
const C = [];
export const NOVEL_LORE = {
  pointstore: ['Hidden shelves, honest prices — when the last pill goes, the clerk just shrugs.', 'photorealistic secret sect point store with golden pills and spirit blades behind glass, lantern light'],
  secttourney: ['Eight thousand juniors, one rule carved in stone: win, but never kill.', 'photorealistic vast sect tournament arena with thousands of cultivators and stone rule tablet'],
  technique9: ['Nine levels, one founder — every generation measures itself against that shadow.', 'photorealistic ancient technique manual glowing with nine levels of light in sect library'],
  forcedbond: ['Bloodlust writes a name in the dark; five slots, and the moon keeps the list.', 'photorealistic werewolf marking hunting target under blood moon in dark forest'],
  scenttrack: ['Red thread on the wind — a marked scent never truly leaves the city.', 'photorealistic tracker following glowing red scent trail through night market streets'],
  poolalloc: ['Mana borrowed, ki owned — spend the loan wrong and transformation starves.', 'photorealistic cultivator meditating with blue mana pool and golden ki streams balanced'],
  manasteel: ['Cold steel drinks warm ki through the palm; the body sets the final limit.', 'photorealistic hand gripping mana steel blade absorbing glowing ki energy'],
  resist20: ['A fifth of your strength stands guard even while you sleep.', 'photorealistic warrior with translucent resistance shield deflecting fire and lightning'],
  soulpurity: ['Levels lie politely; a pure soul hits like a realm above its label.', 'photorealistic pure soul flame rising above cultivator in dark training hall'],
  apocalypsestage: ['The world levels up whether settlements are ready or not.', 'photorealistic evolving apocalypse world with stronger beasts approaching walled settlement at dawn'],
  loyalfollower: ['Loyalty earned in battle, never bought — feed them, fight beside them.', 'photorealistic loyal ant queen follower beside warrior in cavern kingdom'],
  blueprintpact: ['Sign in earnest stones; the kingdom hands you secrets and its problems.', 'photorealistic blueprint pact scroll with beast taming formulas and royal seal'],
  evoltier: ['Hunt, absorb, evolve — the body is the first and final weapon.', 'photorealistic dragon evolution tier transformation with wings emerging in storm'],
};
export const novelLoreOf = id => { const k = String(id || '').toLowerCase();
  return Object.hasOwn(NOVEL_LORE, k) ? NOVEL_LORE[k] : null; };
export const novelArtDoorOf = id => { const l = novelLoreOf(id);
  return l ? `.imagine ${l[1]}`.slice(0, 200) : null; };
const cmd = (name, desc, run) => C.push({ name, category: 'jianghu', desc,
  run: async ctx => { ensureNovel ??= (await loadNovel()).ensureNovel;
    const l = novelLoreOf(name);
    if (l && ctx.args.length === 1 && String(ctx.args[0]).toLowerCase() === 'info')
      return attachCard(R(`🎙️ *${name}* — ${l[0]}\n${desc}`,
        [{ label: `▶ Open .${name}`, id: `.${name}` },
         { label: '🎨 Photoreal art', id: novelArtDoorOf(name) }]), `lore/novel-${name}.jpg`, `🎙️ ${name}`);
    const out = await run(ctx);
    if (l && !ctx.args.length && out && typeof out.text === 'string' && !out.text.includes('🎙️')) {
      out.text += `\n🎙️ ${l[0]}`;
      out.buttons = [...(out.buttons || []), { label: '🎨 Photoreal art', id: novelArtDoorOf(name) }];
      attachCard(out, `lore/novel-${name}.jpg`, `🎙️ ${name}`);
    }
    return out; },
  usage: `.${name}`, aliases: [], ownerOnly: false, groupOnly: false, adminOnly: false });

function gaps(u) {
  const n = ensureNovel(u);
  n.gaps = plain(n.gaps);
  const g = n.gaps;
  g.store = plain(g.store);
  g.store.goldenpill = int(g.store.goldenpill, 0, 20, 20);
  g.store.spiritblade = int(g.store.spiritblade, 0, 14, 14);
  g.store.jadeslip = int(g.store.jadeslip, 0, 50, 50);
  const bought = plain(g.bought);
  g.bought = {};
  for (const k of ['goldenpill', 'spiritblade', 'jadeslip'])
    if (bought[k] !== undefined) g.bought[k] = int(bought[k], 0, 1000000, 0);
  g.tourney = plain(g.tourney);
  g.tourney.wins = int(g.tourney.wins, 0, 1000000, 0);
  g.tourney.contrib = int(g.tourney.contrib, 0, 1000000000, 0);
  g.tourney.forfeits = int(g.tourney.forfeits, 0, 1000000, 0);
  g.technique = plain(g.technique);
  g.technique.level = int(g.technique.level, 0, 9, 0);
  g.technique.progress = int(g.technique.progress, 0, 10000, 0);
  const seen = new Set();
  g.marks = (Array.isArray(g.marks) ? g.marks : []).filter(m => {
    const t = plain(m).target;
    if (!str(t, 80) || t.length > 80 || seen.has(t)) return false;
    seen.add(t); return true;
  }).slice(0, 5).map(m => ({ target: m.target,
    kind: m.kind === 'forced' ? 'forced' : 'bond',
    scent: str(m.scent, 20) || 'red' }));
  g.pool = plain(g.pool);
  g.pool.total = int(g.pool.total, 20, 300, 120);
  g.pool.ki = int(g.pool.ki, 0, g.pool.total, Math.min(100, g.pool.total));
  g.pool.reserve = int(g.pool.reserve, 0, g.pool.total - g.pool.ki, 0);
  g.purity = int(g.purity, 0, 100, 50);
  g.worldStage = int(g.worldStage, 1, 9, 1);
  g.followers = (Array.isArray(g.followers) ? g.followers : [])
    .filter(f => str(plain(f).name, 40)).slice(0, 3)
    .map(f => ({ name: f.name.slice(0, 40), loyalty: int(f.loyalty, 0, 100, 50) }));
  g.blueprints = (Array.isArray(g.blueprints) ? g.blueprints : [])
    .filter(b => str(b, 80)).slice(0, 50).map(b => b.slice(0, 80));
  g.tierPts = int(g.tierPts, 0, 1000, 0);
  g.elementBoostUntil = liveUntil(g.elementBoostUntil) ?? 0;
  return g;
}
export const markSlotsFree = g => 5 - g.marks.length;
export const resistanceOf = attr => Math.round(attr * 0.2);
export const tourneyContrib = wins => wins + (wins >= 13 ? 10 : 0);

const STORE = {
  goldenpill: ['Golden Spirit Pill', 300],
  spiritblade: ['Spirit-grade Blade', 800],
  jadeslip: ['Jade Slip', 60],
};
export const STORE_LORE = {
  goldenpill: ['One golden pill, a realm of patience condensed — swallow only when ready.', 'photorealistic golden spirit pill glowing in jade box, sect store lantern light'],
  spiritblade: ['Spirit-grade steel hums before it cuts; the shelf never says how many remain.', 'photorealistic spirit grade blade glowing on dark wood rack, cinematic light'],
  jadeslip: ['A slip of jade, a technique waiting — cheap, and gone first every time.', 'photorealistic jade slip with glowing technique characters on silk cloth'],
};
cmd('pointstore', 'Point store: hidden stock limits, sold out is sold out (.pointstore buy <item>)', ctx => {
  const _d = door(ctx, '.pointstore [buy <item>|<item> info]', { buy: 2, goldenpill: 2, spiritblade: 2, jadeslip: 2 }); if (_d) return _d;
  const j = ensureJ(ctx.u), g = gaps(ctx.u);
  const sub = (ctx.args[0] || '').toLowerCase(), item = (ctx.args[1] || '').toLowerCase();
  if (Object.hasOwn(STORE, sub) && item === 'info') {
    const l = STORE_LORE[sub];
    return attachCard(R(`🛒 *${STORE[sub][0]}* — ${STORE[sub][1]} stones · ${g.store[sub] > 0 ? 'in stock' : '*SOLD OUT*'} · owned ${g.bought[sub] || 0}\n🎙️ ${l[0]}`,
      [{ label: `🛒 Buy ${STORE[sub][0]}`, id: `.pointstore buy ${sub}` },
       { label: '🎨 Photoreal art', id: `.imagine ${l[1]}`.slice(0, 200) },
       { label: '🛒 Point store', id: '.pointstore' }]), `lore/store-${sub}.jpg`, `🛒 ${STORE[sub][0]}`);
  }
  if (Object.hasOwn(STORE, sub))
    return R(`⚠️ Unknown “${String(ctx.args[1] || '').slice(0, 40)}” — nothing bought. Usage: .pointstore ${sub} info`);
  if (sub === 'buy') {
    if (!Object.hasOwn(STORE, item)) return R(`Unknown item “${String(ctx.args[1] || '').slice(0, 40)}” — nothing bought. Stock: ${Object.keys(STORE).join(', ')}`);
    if (g.store[item] <= 0) return R(`🚫 *${STORE[item][0]} SOLD OUT* — the store never reveals stock limits; when it is gone, it is gone.`);
    const price = STORE[item][1];
    if (j.stones < price) return stoneGate(j, price, `Buying the ${STORE[item][0]}`, `.pointstore buy ${item}`);
    j.stones -= price; g.store[item]--; g.bought[item] = (g.bought[item] || 0) + 1;
    return attachCard(R(`🛒 Bought *${STORE[item][0]}* for ${price} stones. Owned: ${g.bought[item]}. Remaining stock: the store does not say.\n🎙️ ${STORE_LORE[item][0]}`, ['.pointstore']), `lore/store-${item}.jpg`, `🛒 ${STORE[item][0]}`);
  }
  const rows = Object.entries(STORE).map(([k, [label, price]]) =>
    `│ ${label} — ${price} stones · ${g.store[k] > 0 ? 'in stock' : '*SOLD OUT*'} · owned ${g.bought[k] || 0} (.pointstore ${k} info)\n│   🎙️ ${STORE_LORE[k][0]}`);
  const out = R(`🛒 *POINT STORE* — hidden stock, panic buys are real\n${rows.join('\n')}\nBuy: .pointstore buy <${Object.keys(STORE).join('|')}>`, ['.secttourney']);
  out.list = { title: '🛒 Point Store', sections: [
    { title: 'Hidden stock', rows: Object.entries(STORE).map(([k, [label, price]]) => ({ id: `.pointstore ${k} info`, title: label, description: `${price} stones · ${STORE_LORE[k][0]}` })) },
  ] };
  return out;
});

cmd('secttourney', 'Sect tournament: 1 contribution a win, +10 champion, killing = forfeit (.secttourney fight [lethal])', ctx => {
  const _d = door(ctx, '.secttourney [fight [lethal]]', { fight: 2 }); if (_d) return _d;
  if ((ctx.args[0] || '').toLowerCase() === 'fight' && ctx.args[1] && ctx.args[1].toLowerCase() !== 'lethal') return R(`⚠️ Unknown “${String(ctx.args[1]).slice(0, 40)}” — nothing done. Usage: .secttourney fight [lethal]`);
  const j = ensureJ(ctx.u), g = gaps(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fight') {
    if ((ctx.args[1] || '').toLowerCase() === 'lethal') {
      g.tourney.forfeits++; g.tourney.wins = 0;
      return R('⚖️ *FORFEIT* — killing is forbidden, even by accident. Purposeful killing is punished. Bracket reset.', ['.secttourney']);
    }
    if (j.energy < 10) return energyGate(ctx.u, j, 10, 'Sect tournament fight');
    j.energy -= 10;
    const a = attributes(ctx.u);
    const win = ctx.peace.rng() < Math.min(0.9, 0.45 + (a.str + a.agi) / 400 + g.technique.level * 0.03);
    if (!win) return R(`🥋 Lost the match. Wins this bracket: ${g.tourney.wins}. Wealth is talent — your own weapon is allowed, ordinary issue otherwise.`, ['.secttourney fight']);
    g.tourney.wins++;
    const gain = g.tourney.wins === 13 ? 11 : 1;
    j.contribution += gain; g.tourney.contrib += gain;
    return R(`🥋 *WIN ${g.tourney.wins}/13* — +${gain} contribution${g.tourney.wins === 13 ? ' (champion bonus +10)' : ''}. Inner Court exam needs 25 contribution.`, ['.secttourney fight', '.disciple']);
  }
  return R(`🥋 *SECT TOURNAMENT* — 8,192 bracket shape\nWins ${g.tourney.wins}/13 · contribution earned ${g.tourney.contrib} · forfeits ${g.tourney.forfeits}\nRules: no killing, own weapon allowed, 1 contribution a win, +10 champion.\nFight: .secttourney fight`, ['.secttourney fight']);
});

cmd('technique9', 'Nine-level technique: founder alone reached 9, level 3 gates Core Disciple (.technique9 train)', ctx => {
  const _d = door(ctx, '.technique9 [train]', { train: 1 }); if (_d) return _d;
  const j = ensureJ(ctx.u), g = gaps(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'train') {
    if (g.technique.level >= 9) return R('👑 Level 9 — founder territory. No one else in history.');
    if (j.energy < 20) return energyGate(ctx.u, j, 20, 'Technique training');
    j.energy -= 20;
    const a = attributes(ctx.u);
    g.technique.progress += Math.round(10 + a.int + ctx.peace.rng() * 20);
    const need = 100 * (g.technique.level + 1);
    if (g.technique.progress >= need) {
      g.technique.progress -= need; g.technique.level++;
      return R(`📿 *TECHNIQUE LEVEL ${g.technique.level}/9*${g.technique.level === 3 ? ' — Core Disciple gate met (.disciple promote)' : ''}${g.technique.level === 7 ? ' — only a sect leader ever stood here' : ''}`, ['.technique9 train']);
    }
    return R(`📿 Training… progress ${g.technique.progress}/${need} toward level ${g.technique.level + 1}.`, ['.technique9 train']);
  }
  return R(`📿 *NINE-LEVEL TECHNIQUE* — level ${g.technique.level}/9, progress ${g.technique.progress}\nLevel 3 = Core Disciple requirement · 7 = best non-founder ever · 9 = founder alone.\nTrain: .technique9 train`, ['.technique9 train']);
});

cmd('forcedbond', 'Forced bond: bloodlust marks a hunting target, 5 mark slots total (.forcedbond @user)', ctx => {
  const _tr = trailing(ctx, 1, 'marked', '.forcedbond @user'); if (_tr) return _tr;
  const g = gaps(ctx.u);
  const target = ctx.mentions?.[0] || ctx.args[0];
  if (target && String(target).length > 80) return R('🩸 Target name too long — nothing marked. Usage: .forcedbond @user');
  if (!target) return R(`🩸 Marks ${g.marks.length}/5 — ${g.marks.map(m => `${m.kind}:${m.target}`).join(', ') || 'none'}\nMark: .forcedbond @user · track: .scenttrack`);
  if (markSlotsFree(g) <= 0) return R('🩸 All 5 mark slots assigned — bond and forced marks share the same five.');
  if (g.marks.some(m => m.target === target)) return R('🩸 Already marked — the scent is on them.');
  g.marks.push({ target, kind: 'forced', scent: 'red' });
  return R(`🩸 *FORCED BOND* — ${target} is a hunting target (${g.marks.length}/5). Unique scent assigned; full-moon priority target. Hunt them down for bonus stats.`, ['.scenttrack']);
});

cmd('scenttrack', 'Follow a marked target by scent (.scenttrack [target])', ctx => {
  const _tr = trailing(ctx, 1, 'tracked', '.scenttrack [target]'); if (_tr) return _tr;
  const g = gaps(ctx.u);
  if (!g.marks.length) return R('👃 No marks. .forcedbond @user first.');
  const m = ctx.args[0] ? g.marks.find(x => x.target === ctx.args[0]) : g.marks[0];
  if (!m) return R(`👃 No mark on “${String(ctx.args[0]).slice(0, 40)}” — marked: ${g.marks.map(x => x.target).join(', ')}. Nothing tracked.`);
  const dist = 1 + Math.floor(ctx.peace.rng() * 9);
  return R(`👃 ${m.scent} scent trail — *${m.target}* is ${dist} streets ${['north', 'east', 'toward the market', 'toward the river'][Math.floor(ctx.peace.rng() * 4)]}. ${m.kind === 'forced' ? 'Bloodlust mark: hunt bonus armed.' : 'Bond mark: promise intact.'}`, ['.forcedbond']);
});

cmd('poolalloc', 'Mana pool allocation: ki supplement vs transform reserve (.poolalloc <ki> <reserve>)', ctx => {
  const g = gaps(ctx.u);
  if (!ctx.args.length)
    return R(`🔮 Pool ${g.pool.total} — ki supplement ${g.pool.ki}, transform reserve ${g.pool.reserve}.\nMana is borrowed from the world; ki is power from inside the body. Allocate: .poolalloc <ki> <reserve>`);
  const _tr = trailing(ctx, 2, 'allocated', '.poolalloc <ki> <reserve>'); if (_tr) return _tr;
  if (!/^\d{1,3}$/.test(ctx.args[0] || '') || !/^\d{1,3}$/.test(ctx.args[1] || ''))
    return R(`⚠️ “${ctx.args.join(' ').slice(0, 40)}” is not two whole numbers — nothing allocated. Usage: .poolalloc <ki> <reserve>`);
  const ki = parseInt(ctx.args[0]), reserve = parseInt(ctx.args[1]);
  if (ki < 0 || reserve < 0 || ki + reserve > g.pool.total)
    return R(`🔮 Allocation exceeds pool ${g.pool.total} — overfull mana hurts. Ki + reserve must fit.`);
  g.pool.ki = ki; g.pool.reserve = reserve;
  return R(`🔮 Allocated: ki ${ki} (stronger strikes), reserve ${reserve} (transformation upkeep ~5/hr). Unallocated ${g.pool.total - ki - reserve} regenerates 1 per 5 min.`, ['.manasteel']);
});

cmd('manasteel', 'Mana steel: absorb ki through contact, body limit caps it (.manasteel)', ctx => {
  const _tr = trailing(ctx, 0, 'absorbed', '.manasteel'); if (_tr) return _tr;
  const g = gaps(ctx.u);
  const before = g.pool.total;
  const gain = Math.min(20, 5 + Math.floor(ctx.peace.rng() * 20));
  g.pool.total = Math.min(300, g.pool.total + gain);
  return R(`🧲 *MANA STEEL* — absorbed ki through contact: pool ${before} → ${g.pool.total}${g.pool.total >= 300 ? ' (body limit — more would tear you)' : ''}. Re-allocate: .poolalloc`, ['.poolalloc']);
});

cmd('resist20', 'Resistance skills: 20% of your attribute points, half-mana element doubling', ctx => {
  const _d = door(ctx, '.resist20 [boost]', { boost: 1 }); if (_d) return _d;
  const g = gaps(ctx.u), a = attributes(ctx.u);
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'boost') {
    if (liveUntil(g.elementBoostUntil)) return R('🔥 Element already doubled — 30 minute window running.');
    g.elementBoostUntil = Date.now() + 30 * 60e3;
    g.pool.total = Math.max(20, Math.floor(g.pool.total / 2));
    return R(`🔥 *HALF MANA BURNED* — fire skills + resistance doubled for 30 min. Pool now ${g.pool.total}.`, ['.resist20']);
  }
  const boosted = liveUntil(g.elementBoostUntil) ? 2 : 1;
  return R(`🛡️ *RESISTANCE* — 20% of attribute points${boosted > 1 ? ' (DOUBLED)' : ''}\nSTR resist ${resistanceOf(a.str) * boosted} · AGI resist ${resistanceOf(a.agi) * boosted} · VIT resist ${resistanceOf(a.vit) * boosted}\nBurn half mana to double element: .resist20 boost`, ['.resist20 boost']);
});

cmd('soulpurity', 'Soul purity vs level: pure soul power fights above its order (.soulpurity refine)', ctx => {
  const _d = door(ctx, '.soulpurity [refine]', { refine: 1 }); if (_d) return _d;
  const j = ensureJ(ctx.u), g = gaps(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'refine') {
    if (j.energy < 15) return energyGate(ctx.u, j, 15, 'Soul purity refine');
    j.energy -= 15;
    g.purity = Math.min(100, g.purity + 2 + Math.floor(ctx.peace.rng() * 5));
    return R(`✨ Soul purity ${g.purity}% — formal level understates you by ~${Math.round(g.purity / 3)} levels in a real fight.`, ['.soulpurity']);
  }
  return R(`✨ *SOUL PURITY ${g.purity}%* — a level-136 with pure soul power fights like 180+. Level is the label; purity is the truth.\nRefine: .soulpurity refine`, ['.soulpurity refine']);
});

cmd('apocalypsestage', 'World evolution stages: the world levels up, apocalypse included (.apocalypsestage prepare)', ctx => {
  const _d = door(ctx, '.apocalypsestage [prepare]', { prepare: 1 }); if (_d) return _d;
  const g = gaps(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'prepare') {
    g.worldStage = Math.min(9, g.worldStage + (ctx.peace.rng() < 0.4 ? 1 : 0));
    return R(`🌍 Preparations made. World evolution stage ${g.worldStage} — beasts, factions and settlements all scale with it. Elder law still binds the strong (.elderlaw).`, ['.apocalypsestage']);
  }
  return R(`🌍 *WORLD EVOLUTION — stage ${g.worldStage}*\nEach stage: stronger beasts, richer orbs, harsher tides. Settlements that do not prepare, fall.\nPrepare: .apocalypsestage prepare`, ['.apocalypsestage prepare']);
});

cmd('loyalfollower', 'Bind a loyal follower — ant queen shape, loyalty earned not bought (.loyalfollower bind <name>)', ctx => {
  const _d = door(ctx, '.loyalfollower [bind <name>]', { bind: 99 }); if (_d) return _d;
  const g = gaps(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'bind') {
    const name = ctx.args.slice(1).join(' ') || 'Nameless Beast';
    if (name.length > 40) return R('🐜 Follower name too long (40 max) — nothing bound. Usage: .loyalfollower bind <name>');
    if (g.followers.length >= 3) return R('🐜 Follower cap 3 — bond depth over numbers.');
    g.followers.push({ name, loyalty: 50 });
    return R(`🐜 *${name} bound as Loyal Follower* (${g.followers.length}/3, loyalty 50). Feed, fight beside, never spend them cheap.`, ['.loyalfollower']);
  }
  return R(`🐜 *LOYAL FOLLOWERS* — ${g.followers.map(f => `${f.name} (${f.loyalty})`).join(', ') || 'none'}\nBind: .loyalfollower bind <name>`, ['.loyalfollower bind']);
});

cmd('blueprintpact', 'Pact for formulas, blueprints and beast-taming methods (.blueprintpact sign)', ctx => {
  const _d = door(ctx, '.blueprintpact [sign]', { sign: 1 }); if (_d) return _d;
  const j = ensureJ(ctx.u), g = gaps(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'sign') {
    if (j.stones < 100) return stoneGate(j, 100, 'Signing the blueprint pact (earnest stones)', '.blueprintpact sign');
    j.stones -= 100;
    const got = ['Lesser Energy Generator formula', 'Sky Destroyer blueprint fragment', 'Mutant beast taming method', 'Soul Stone refining formula'][Math.floor(ctx.peace.rng() * 4)];
    g.blueprints.push(got);
    return R(`📐 *PACT SIGNED* — received: *${got}*. Your side: face what the kingdom cannot. Blueprints owned: ${g.blueprints.length}.`, ['.blueprintpact']);
  }
  return R(`📐 *BLUEPRINT PACTS* — owned: ${g.blueprints.join(' · ') || 'none'}\nSign: .blueprintpact sign (100 stones earnest)`, ['.blueprintpact sign']);
});

cmd('evoltier', 'Evolution tier points: advanced tier, king tier next (.evoltier hunt)', ctx => {
  const _d = door(ctx, '.evoltier [hunt]', { hunt: 1 }); if (_d) return _d;
  const j = ensureJ(ctx.u), g = gaps(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'hunt') {
    if (j.energy < 12) return energyGate(ctx.u, j, 12, 'Evolution tier hunt');
    j.energy -= 12;
    g.tierPts += 5 + Math.floor(ctx.peace.rng() * 15);
    if (g.tierPts >= 100) { g.tierPts -= 100; return R(`🐉 *EVOLUTION TIER UP* — new form unlocked, disguise transform keeps the features hidden. Next tier: ${g.tierPts}/100.`, ['.evoltier hunt']); }
    return R(`🐉 Tier points ${g.tierPts}/100 — hunt, absorb, evolve. Body first, gear never.`, ['.evoltier hunt']);
  }
  return R(`🐉 *EVOLUTION* — tier points ${g.tierPts}/100\nHunt: .evoltier hunt`, ['.evoltier hunt']);
});

export const NOVELGAP_COMMANDS = C;
