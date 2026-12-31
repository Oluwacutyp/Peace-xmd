// Living World layer — the story game is not a side minigame. One persistent
// shared world (db.world) that every player action moves: market prices,
// faction memory, sect territory, supply chains, economy-born contracts,
// seasons/events, group raids, a GM that quests from live world state,
// reputation/legacy, and a portable character code across WA/TG/Canary.
// VIP = cosmetics/convenience/status only. Never power.
import { createHash } from 'node:crypto';
import { ensureJ, jPower, SECTS, REGIONS } from './jianghu.js';

const R = (text, buttons = []) => ({ text, buttons });
const fmt = n => '₦' + Math.round(n).toLocaleString('en-NG');
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export const GOODS = {
  ore:   { name:'Spirit Ore', base: 18000 },
  herbs: { name:'Spirit Herbs', base: 12000 },
  cores: { name:'Monster Cores', base: 45000 },
  stones:{ name:'Spirit Stones', base: 60000 },
};
export const FACTIONS = {
  court:   { name:'Imperial Court', icon:'🏛️' },
  merchants:{ name:'Merchant Houses', icon:'⚖️' },
  righteous:{ name:'Righteous Alliance', icon:'🕊️' },
  demonic: { name:'Demonic Path', icon:'😈' },
  ghost:   { name:'Ghost Market', icon:'👻' },
};
const SEASONS = [
  { name:'Spring of Blades', mod:'explore loot +25%, sect wars cheaper', loot:1.25 },
  { name:'Summer War', mod:'contracts pay +20%, raids stronger', contract:1.2 },
  { name:'Autumn Harvest', mod:'herbs/ore prices fall, cooking feasts', loot:1.1 },
  { name:'Winter Tribulation', mod:'breakthrough qi +20%, energy regen slower in fiction', qi:1.2 },
];
const EVENTS = [
  { id:'beasttide', name:'Beast Tide', desc:'Monster cores flood the market — core prices crash, raid boss stirs.' },
  { id:'war', name:'Sect War Drums', desc:'Territory wars cost half. Factions remember who bled for them.' },
  { id:'festival', name:'Lantern Festival', desc:'Cooking, auctions and reputation shine. GM quests turn festive.' },
  { id:'drought', name:'Spirit Drought', desc:'Herbs scarce, prices spike. Alchemists become kings.' },
];

export function ensureWorld(peace) {
  peace.db.world ??= {
    prices: Object.fromEntries(Object.entries(GOODS).map(([k, g]) => [k, g.base])),
    supply: { ore: 100, herbs: 100, cores: 50, stones: 50 },
    factions: Object.fromEntries(Object.keys(FACTIONS).map(k => [k, { treasury: 5000000, mood: 0, memory: [] }])),
    territory: { qinghe:'righteous', bamboo:'righteous', kaifeng:'court', desert:'merchants', ghost:'ghost', abyss:'demonic' },
    season: 0, event: 'festival', tick: 0, chronicle: [], raid: null, gmQuests: {},
  };
  return peace.db.world;
}
function chronicle(w, line) {
  w.chronicle.unshift(line); w.chronicle = w.chronicle.slice(0, 30);
}
function movePrice(w, good, supplyDelta) {
  w.supply[good] = Math.max(1, w.supply[good] + supplyDelta);
  const target = GOODS[good].base * clamp(100 / w.supply[good], 0.35, 3.2);
  w.prices[good] = Math.round(w.prices[good] * 0.6 + target * 0.4);
  return w.prices[good];
}
function factionRemember(w, faction, who, deed, moodDelta) {
  const f = w.factions[faction]; if (!f) return;
  f.mood = clamp(f.mood + moodDelta, -100, 100);
  f.memory.unshift(`${who}: ${deed}`); f.memory = f.memory.slice(0, 12);
}
const season = w => SEASONS[w.season % SEASONS.length];
const event = w => EVENTS.find(e => e.id === w.event) || EVENTS[0];

const C = [];
const cmd = (name, desc, run, aliases = []) =>
  C.push({ name, category:'jianghu', desc, run, usage:`.${name}`, aliases, ownerOnly:false, groupOnly:false, adminOnly:false });

cmd('world', 'Living world: market, factions, territory, season, chronicle', ctx => {
  const w = ensureWorld(ctx.peace);
  return R(`🌍 *LIVING WORLD* — ${season(w).name} · event: ${event(w).name}\n${event(w).desc}\n` +
    `Season: ${season(w).mod}\n\n📈 *Market* ` + Object.entries(GOODS).map(([k, g]) =>
      `${g.name} ${fmt(w.prices[k])} (supply ${w.supply[k]})`).join(' · ') + '\n' +
    `🏯 *Territory* ` + Object.entries(w.territory).map(([r, f]) => `${REGIONS[r].name}: ${FACTIONS[f].icon}${FACTIONS[f].name}`).join(' · ') + '\n' +
    `🤝 *Factions* ` + Object.entries(w.factions).map(([k, f]) => `${FACTIONS[k].icon}${FACTIONS[k].name} mood ${f.mood}`).join(' · ') + '\n' +
    (w.raid ? `🐲 *RAID LIVE:* ${w.raid.name} HP ${w.raid.hp}/${w.raid.maxHp} — .raid attack\n` : '') +
    `\n📜 *Chronicle*\n${w.chronicle.slice(0, 6).join('\n') || 'The world is young. Make history.'}\n\n` +
    `.market · .faction · .territory · .supply · .raid · .gm · .legacy`,
    ['.market', '.raid', '.gm', '.territory']);
}, ['livingworld', 'chronicle']);

cmd('market', 'Player-driven market: buy/sell goods, prices move', ctx => {
  const w = ensureWorld(ctx.peace), j = ensureJ(ctx.u);
  const sub = (ctx.args[0] || '').toLowerCase(), good = (ctx.args[1] || '').toLowerCase();
  const qty = Math.max(1, parseInt(ctx.args[2]) || 1);
  if ((sub === 'buy' || sub === 'sell') && GOODS[good]) {
    const price = w.prices[good];
    const hold = good === 'cores' ? j.cores : good === 'stones' ? j.stones : j.mats[good];
    if (sub === 'sell') {
      if (hold < qty) return R(`You hold ${hold} ${GOODS[good].name}. Gather: .explore .contracts`);
      const total = price * qty;
      if (good === 'cores') j.cores -= qty; else if (good === 'stones') j.stones -= qty; else j.mats[good] -= qty;
      ctx.u.wallet += total;
      const newPrice = movePrice(w, good, qty * 2); // your supply crashes the price
      factionRemember(w, 'merchants', ctx.u.name, `sold ${qty} ${good}`, 1);
      chronicle(w, `📈 ${ctx.u.name} sold ${qty} ${GOODS[good].name}; price → ${fmt(newPrice)}`);
      return R(`⚖️ Sold ${qty} ${GOODS[good].name} for ${fmt(total)}. Your supply moved the market: now ${fmt(newPrice)}. Wallet ${fmt(ctx.u.wallet)}`, ['.market', '.world']);
    }
    const total = price * qty;
    if (ctx.u.wallet < total) return R(`Need ${fmt(total)}. Wallet ${fmt(ctx.u.wallet)}.`);
    ctx.u.wallet -= total;
    if (good === 'cores') j.cores += qty; else if (good === 'stones') j.stones += qty; else j.mats[good] += qty;
    const newPrice = movePrice(w, good, -qty * 2); // demand spikes price
    chronicle(w, `📈 ${ctx.u.name} bought ${qty} ${GOODS[good].name}; price → ${fmt(newPrice)}`);
    return R(`⚖️ Bought ${qty} ${GOODS[good].name} for ${fmt(total)}. Demand moved price to ${fmt(newPrice)}.`, ['.market', '.forge']);
  }
  return R('📈 *MARKET* — prices are player-made. Selling floods supply and crashes price; buying spikes it.\n' +
    Object.entries(GOODS).map(([k, g]) => `${k} — ${g.name} ${fmt(w.prices[k])} (supply ${w.supply[k]}, base ${fmt(g.base)})`).join('\n') +
    `\n.market sell ore 5 · .market buy herbs 3`, ['.market sell ore 5', '.world']);
}, ['prices', 'trade']);

cmd('faction', 'NPC factions with memory and mood', ctx => {
  const w = ensureWorld(ctx.peace), id = (ctx.args[0] || '').toLowerCase();
  if (FACTIONS[id]) {
    const f = w.factions[id];
    return R(`${FACTIONS[id].icon} *${FACTIONS[id].name}* — mood ${f.mood}, treasury ${fmt(f.treasury)}\n` +
      `Territory: ${Object.entries(w.territory).filter(([, v]) => v === id).map(([r]) => REGIONS[r].name).join(', ') || 'none'}\n` +
      `🧠 *They remember:*\n${f.memory.join('\n') || 'Nothing yet. Give them a reason.'}\n` +
      `Serve them: .territory war, .gm quests, contracts in their land.`, ['.world', '.gm']);
  }
  return R('🤝 *FACTIONS* — they remember deeds, mood moves prices and quests.\n' +
    Object.entries(FACTIONS).map(([k, f]) => `${k} — ${f.icon} ${f.name} · mood ${w.factions[k].mood} · treasury ${fmt(w.factions[k].treasury)}`).join('\n') +
    '\nDetail: .faction <id>', ['.faction court', '.world']);
}, ['factions']);

cmd('territory', 'Sect territory wars over regions', ctx => {
  const w = ensureWorld(ctx.peace), j = ensureJ(ctx.u);
  if ((ctx.args[0] || '').toLowerCase() === 'war') {
    const region = (ctx.args[1] || j.region).toLowerCase();
    if (!REGIONS[region]) return R('Usage: .territory war <' + Object.keys(REGIONS).join('|') + '>');
    if (!j.sect) return R('Join a sect first: .sect — wars are fought under a banner.');
    const cost = w.event === 'war' ? 10 : 20;
    if (j.energy < cost) return R(`⚡ War needs ${cost} energy (have ${j.energy}).`);
    j.energy -= cost;
    const defender = w.territory[region];
    const atk = jPower(ctx.u) * (0.7 + ctx.peace.rng() * 0.8);
    const def = (200 + REGIONS[region].danger * 120) * (0.7 + ctx.peace.rng() * 0.8);
    if (atk > def) {
      const faction = j.sect === 'blood' || j.sect === 'shadow' ? 'demonic' : j.sect === 'wanderer' ? 'ghost' : 'righteous';
      w.territory[region] = faction;
      j.contribution += 100; j.rep += j.sect === 'blood' ? -2 : 3;
      factionRemember(w, faction, ctx.u.name, `won ${REGIONS[region].name} for ${SECTS[j.sect].name}`, 8);
      factionRemember(w, defender, ctx.u.name, `took ${REGIONS[region].name} from us`, -10);
      chronicle(w, `🏯 ${ctx.u.name} (${SECTS[j.sect].name}) conquered ${REGIONS[region].name} from ${FACTIONS[defender].name}`);
      return R(`🏯⚔️ *${REGIONS[region].name} FALLS* to ${SECTS[j.sect].name}! +100 contribution. ${FACTIONS[defender].name} will remember this.`, ['.world', '.faction']);
    }
    j.deaths++; const qiLost = Math.round(j.qi * 0.2); j.qi -= qiLost;
    chronicle(w, `🏯 ${ctx.u.name} failed to take ${REGIONS[region].name}`);
    return R(`💀 War lost at ${REGIONS[region].name} (your ${Math.round(atk)} vs garrison ${Math.round(def)}). Death penalty: -${qiLost} qi.`, ['.cultivate', '.skills']);
  }
  return R('🏯 *TERRITORY*\n' + Object.entries(w.territory).map(([r, f]) =>
    `${REGIONS[r].name} — ${FACTIONS[f].icon} ${FACTIONS[f].name}`).join('\n') +
    `\nWar for your sect: .territory war <region>${w.event === 'war' ? ' (event: half energy)' : ''}`, ['.territory war bamboo', '.world']);
}, ['war', 'conquer']);

cmd('supply', 'Profession supply chains feed the market', ctx => {
  const w = ensureWorld(ctx.peace), j = ensureJ(ctx.u);
  const chains = { blacksmith:['ore','weapons'], alchemist:['herbs','pills'], merchant:['stones','trade'],
    healer:['herbs','medicine'], scholar:['stones','manuals'], assassin:['cores','contracts'],
    arraymaster:['stones','arrays'], beastmaster:['cores','beast goods'], talisman:['stones','talismans'],
    chef:['herbs','spirit feasts'], miner:['ore','ingots'], herbalist:['herbs','medicine herbs'] };
  if (!j.profession) return R('Pick a profession first: .profession — each feeds a supply chain into the living market.');
  const [good, product] = chains[j.profession];
  if (j.energy < 15) return R(`⚡ Need 15 energy (have ${j.energy}).`);
  j.energy -= 15;
  const qty = 3 + Math.floor(ctx.peace.rng() * 5);
  const price = movePrice(w, good, qty); // your production adds supply
  const pay = Math.round(price * qty * 0.6);
  ctx.u.wallet += pay; j.profXp += 25;
  factionRemember(w, 'merchants', ctx.u.name, `supplied ${product}`, 2);
  chronicle(w, `🔗 ${ctx.u.name} (${j.profession}) supplied ${qty} ${good} → ${product}; ${good} price ${fmt(price)}`);
  return R(`🔗 *Supply chain:* your ${j.profession} work produced ${qty} ${GOODS[good].name} → ${product}. Market paid ${fmt(pay)}, ${good} price now ${fmt(price)}.\nOther players' forging/alchemy just got cheaper — or dearer when you stop.`, ['.market', '.supply']);
}, ['supplychain', 'produce']);

export const RAID_BOSSES = [
  { name: 'Ironhide Boar King',        tier: 'Common',   icon: '🐗', hpMult: 1.0, rewardMult: 1.0, rarityBoost: 0 },
  { name: 'Drowned Bell Leviathan',    tier: 'Common',   icon: '🐋', hpMult: 1.05, rewardMult: 1.05, rarityBoost: 0 },
  { name: 'Crimson Ash Wyvern',        tier: 'Elite',    icon: '🐉', hpMult: 1.3, rewardMult: 1.35, rarityBoost: 0.04 },
  { name: 'Storm-Fang Ape Sovereign',  tier: 'Elite',    icon: '🦍', hpMult: 1.25, rewardMult: 1.3, rarityBoost: 0.04 },
  { name: 'Blood-Moon Mantis Matriarch', tier: 'Calamity', icon: '🦗', hpMult: 1.6, rewardMult: 1.75, rarityBoost: 0.08 },
  { name: 'Jade-Boneless Stag',        tier: 'Calamity', icon: '🦌', hpMult: 1.55, rewardMult: 1.7, rarityBoost: 0.08 },
  { name: 'Hollow Mirror Empress',     tier: 'Apex',     icon: '🪞', hpMult: 2.0, rewardMult: 2.3, rarityBoost: 0.14 },
  { name: 'Celestial Ruin Colossus',   tier: 'Apex',     icon: '🗿', hpMult: 2.1, rewardMult: 2.4, rarityBoost: 0.15 },
];

const EPIC_GEAR = {
  weapon: ['Emberfang Saber', 'Moonlit Halberd', 'Jade-Vein Spear', 'Thunder-Coil Blade'],
  armor:  ['Ironhide Plate', 'Cloudsilk Coat', 'Scalebound Brigandine', 'Frostveil Mantle'],
};
const LEGENDARY_GEAR = {
  weapon: ['Heaven-Split Cleaver', 'Sovereign Abyss Blade', 'Nine-Thunder Trident', 'Eclipse Phoenix Sword'],
  armor:  ['Immortal Tortoise Aegis', 'Astral Dragon Mail', 'Celestial Jade Raiment', 'Void-King Mantle'],
};

export function pickRaidBoss(w, rng = Math.random) {
  const candidates = RAID_BOSSES.filter(b => b.name !== w.lastBoss);
  const pool = candidates.length ? candidates : RAID_BOSSES;
  const boss = pool[Math.floor(rng() * pool.length)];
  const level = 1 + Math.floor((w.tick || 0) / 2);
  const hp = Math.round((2800 + (w.tick || 0) * 250) * boss.hpMult);
  return {
    name: boss.name, tier: boss.tier, icon: boss.icon || '🐲', level,
    hp, maxHp: hp, rewardMult: boss.rewardMult, rarityBoost: boss.rarityBoost || 0,
    hits: {}, spawnedAt: Date.now(),
  };
}

export function rollRaidLoot(peace, u, j, boss, bonusRoll = false) {
  const rng = peace.rng || Math.random;
  const boost = (boss.rarityBoost || 0) + (bonusRoll ? 0.08 : 0);
  const r = Math.min(0.9999, rng() + boost);
  const level = boss.level || 1;
  const tierNum = Math.min(7, 1 + Math.floor(level / 2));

  if (r < 0.48) {
    const qty = 3 + Math.floor(rng() * 5);
    if (rng() < 0.5) { j.mats.ore += qty; return `⚪ Common: +${qty} Spirit Ore`; }
    j.mats.herbs += qty;
    return `⚪ Common: +${qty} Spirit Herbs`;
  }
  if (r < 0.75) {
    const cores = 3 + Math.floor(rng() * 5);
    const stones = 2 + Math.floor(rng() * 4);
    j.cores += cores; j.stones += stones;
    return `🟢 Uncommon: +${cores} Cores, +${stones} Stones`;
  }
  if (r < 0.90) {
    const pills = 1 + Math.floor(rng() * 2);
    const stones = 4 + Math.floor(rng() * 5);
    j.pills += pills; j.stones += stones;
    return `🔵 Rare: +${pills} Breakthrough Pill${pills > 1 ? 's' : ''}, +${stones} Stones`;
  }
  const isLegend = r >= 0.975;
  const slot = rng() < 0.5 ? 'weapon' : 'armor';
  const names = (isLegend ? LEGENDARY_GEAR : EPIC_GEAR)[slot];
  const name = names[Math.floor(rng() * names.length)];
  const basePow = isLegend ? 160 + level * 35 : 90 + level * 22;
  const power = Math.round(basePow * (0.9 + rng() * 0.25));
  const rarity = isLegend ? 'Legendary' : 'Epic';
  const badge = isLegend ? '🟡 Legendary' : '🟣 Epic';
  const cur = j[slot];
  if (!cur || power > (cur.power || 0)) {
    j[slot] = { name: `${name} Lv.${level}`, power, tier: isLegend ? tierNum + 1 : tierNum, rarity };
    return `${badge}: ${slot === 'weapon' ? '⚔️' : '🛡️'} *${j[slot].name}* (PWR ${power}, equipped!)`;
  }
  const salvage = isLegend ? 450000 : 180000;
  u.wallet += salvage;
  return `${badge}: *${name}* (PWR ${power}, salvaged +${fmt(salvage)})`;
}

cmd('raid', 'Group raid: random tiered boss, shared loot, final-blow bonus', ctx => {
  const w = ensureWorld(ctx.peace), j = ensureJ(ctx.u);
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'start' && !w.raid) {
    w.raid = pickRaidBoss(w, ctx.peace.rng);
    w.lastBoss = w.raid.name;
    chronicle(w, `${w.raid.icon} Raid boss risen: [${w.raid.tier}] Lv.${w.raid.level} ${w.raid.name} (${w.raid.hp} HP)`);
    return R(`${w.raid.icon} *RAID BOSS:* [${w.raid.tier}] *${w.raid.name}* (Lv.${w.raid.level}) — ${w.raid.hp} HP.\nEveryone: .raid attack — shared damage loot, random RPG drops, extra bonus for the final blow!`, ['.raid attack']);
  }
  if (!w.raid) return R('No raid live. Start one: .raid start — random tiered boss, shared loot + random drops, final-blow bonus.', ['.raid start']);
  if (sub === 'attack') {
    if (j.energy < 15) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    j.energy -= 15;
    const dmg = Math.round(jPower(ctx.u) * (0.6 + ctx.peace.rng() * 0.9));
    w.raid.hp -= dmg; w.raid.hits[ctx.from] = (w.raid.hits[ctx.from] || 0) + dmg;
    if (w.raid.hp <= 0) {
      const boss = w.raid;
      const entries = Object.entries(boss.hits).sort((a, b) => b[1] - a[1]);
      const total = entries.reduce((s, [, d]) => s + d, 0) || 1;
      const basePool = Math.round(2000000 * (boss.rewardMult || 1));
      const corePool = Math.round(60 * (boss.rewardMult || 1));
      const fbCash = Math.round(basePool * 0.25);
      const lines = [];
      for (const [jid, dealt] of entries) {
        const raider = ctx.peace.user(jid);
        const rj = ensureJ(raider);
        const share = dealt / total;
        const cash = Math.round(basePool * share);
        const cores = Math.max(1, Math.round(corePool * share));
        const isKiller = jid === ctx.from;
        raider.wallet += cash + (isKiller ? fbCash : 0);
        rj.cores += cores;
        rj.rep += isKiller ? 5 : 2;
        const drop = rollRaidLoot(ctx.peace, raider, rj, boss, false);
        const bonusDrop = isKiller ? `\n   ↳ Final Blow Bonus: +${fmt(fbCash)}, rep +3 · ${rollRaidLoot(ctx.peace, raider, rj, boss, true)}` : '';
        lines.push(`• *${raider.name || jid.split('@')[0]}*${isKiller ? ' ⚔️[FINAL BLOW]' : ''} — ${Math.round(share * 100)}% dmg · +${fmt(cash)}, +${cores} cores\n   ↳ ${drop}${bonusDrop}`);
      }
      chronicle(w, `${boss.icon} [${boss.tier}] ${boss.name} slain; ${ctx.u.name} landed the final blow (${entries.length} raiders)`);
      factionRemember(w, 'righteous', ctx.u.name, `slew ${boss.name}`, 6);
      w.raid = null; w.tick++;
      return R(`${boss.icon}💥 *[${boss.tier}] ${boss.name} SLAIN!*\n${lines.join('\n')}`, ['.world', '.raid start', '.market sell cores 10']);
    }
    const pct = Math.max(1, Math.round((w.raid.hp / w.raid.maxHp) * 100));
    return R(`${w.raid.icon} You hit [${w.raid.tier}] *${w.raid.name}* for ${dmg}. HP ${w.raid.hp}/${w.raid.maxHp} (${pct}%). Your total: ${w.raid.hits[ctx.from]}.`, ['.raid attack']);
  }
  return R(`${w.raid.icon} *[${w.raid.tier}] ${w.raid.name}* (Lv.${w.raid.level}) HP ${w.raid.hp}/${w.raid.maxHp} · raiders ${Object.keys(w.raid.hits).length}\n.raid attack`, ['.raid attack']);
}, ['boss']);

cmd('gm', 'AI GM: dynamic quest from live world state', ctx => {
  const w = ensureWorld(ctx.peace), j = ensureJ(ctx.u);
  const sub = (ctx.args[0] || '').toLowerCase();
  // GM reads the world: scarcest good, angriest faction, current event/season.
  const scarce = Object.entries(w.supply).sort((a, b) => a[1] - b[1])[0][0];
  const angry = Object.entries(w.factions).sort((a, b) => a[1].mood - b[1].mood)[0];
  const quest = {
    id: `${w.tick}-${scarce}-${angry[0]}`,
    title: `${FACTIONS[angry[0]].name} needs ${GOODS[scarce].name}`,
    desc: `${event(w).name} in ${season(w).name}: ${GOODS[scarce].name} supply is ${w.supply[scarce]}, price ${fmt(w.prices[scarce])}. ` +
      `${FACTIONS[angry[0]].name} (mood ${angry[1].mood}) will pay a premium and remember your name. Deliver 5 ${scarce}.`,
    good: scarce, faction: angry[0], qty: 5,
    pay: Math.round(w.prices[scarce] * 5 * 1.6),
  };
  if (sub === 'accept') { w.gmQuests[ctx.from] = quest; return R(`🎲 *GM quest accepted:* ${quest.title}\n${quest.desc}\nDeliver: .gm deliver`, ['.gm deliver', '.market']); }
  if (sub === 'deliver') {
    const q = w.gmQuests[ctx.from];
    if (!q) return R('No GM quest. .gm accept');
    const hold = q.good === 'cores' ? j.cores : q.good === 'stones' ? j.stones : j.mats[q.good];
    if (hold < q.qty) return R(`Need ${q.qty} ${q.good} (hold ${hold}). Gather .explore, produce .supply, or buy .market — prices will move.`);
    if (q.good === 'cores') j.cores -= q.qty; else if (q.good === 'stones') j.stones -= q.qty; else j.mats[q.good] -= q.qty;
    ctx.u.wallet += q.pay; delete w.gmQuests[ctx.from];
    movePrice(w, q.good, q.qty);
    factionRemember(w, q.faction, ctx.u.name, `delivered ${q.qty} ${q.good} in the shortage`, 10);
    chronicle(w, `🎲 ${ctx.u.name} answered the GM call: ${q.title}`);
    j.rep += 2;
    return R(`🎲✅ *GM quest complete:* +${fmt(q.pay)}, rep +2. ${FACTIONS[q.faction].name} remembers. The world shifts — new shortage, new quest: .gm`, ['.gm', '.world']);
  }
  return R(`🎲 *THE GM SPEAKS* (reading live world state)\n*${quest.title}*\n${quest.desc}\nPay ${fmt(quest.pay)} · .gm accept`, ['.gm accept', '.world']);
}, ['questmaster', 'dynamicquest']);

cmd('legacy', 'Reputation, titles, legacy heir', ctx => {
  const j = ensureJ(ctx.u), w = ensureWorld(ctx.peace);
  const titles = [];
  if (j.rep >= 20) titles.push('Hero of the Jianghu');
  if (j.chaos >= 10) titles.push('Demon of the Jianghu');
  if (j.realm >= 3) titles.push('Golden Core Elder');
  if (j.servants.length >= 3) titles.push('House Founder');
  // VIP dormant: no title until launch
  if ((ctx.args[0] || '').toLowerCase() === 'heir') {
    if (j.realm < 2) return R('Legacy heir unlocks at Foundation Establishment — your line must be worth inheriting.');
    j.flags.heirNamed = true;
    chronicle(w, `👑 ${ctx.u.name} named a legacy heir`);
    return R(`👑 Legacy heir named. Your titles, sect standing and chronicle entries pass down. Titles: ${titles.join(', ') || 'none yet'}.`);
  }
  return R(`👑 *${ctx.u.name}* — rep ${j.rep} · chaos ${j.chaos} · deaths ${j.deaths}\nTitles: ${titles.join(' · ') || 'none yet — earn them in the world'}\n` +
    `Chronicle mentions: ${w.chronicle.filter(c => c.includes(ctx.u.name)).length}\n.legacy heir (Foundation+)`, ['.world', '.cultivator']);
}, ['titles', 'heir']);

cmd('charsave', 'Cross-surface character export/import code (WA/TG/Canary)', ctx => {
  const j = ensureJ(ctx.u);
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'export') {
    const payload = Buffer.from(JSON.stringify({ v:1, name: ctx.u.name, wallet: ctx.u.wallet, jianghu: j })).toString('base64url');
    const sum = createHash('sha256').update(payload).digest('hex').slice(0, 8);
    return R(`🎒 *Character code* (same character on WhatsApp/Telegram/Canary — paste into .charsave import there):\nPEACE1.${payload}.${sum}`);
  }
  if (sub === 'import') {
    const code = (ctx.args[1] || '').trim();
    const m = code.match(/^PEACE1\.([A-Za-z0-9_-]+)\.([0-9a-f]{8})$/);
    if (!m) return R('Usage: .charsave import PEACE1.<code>.<checksum>');
    const sum = createHash('sha256').update(m[1]).digest('hex').slice(0, 8);
    if (sum !== m[2]) return R('❌ Checksum failed — code corrupted or tampered.');
    try {
      const data = JSON.parse(Buffer.from(m[1], 'base64url').toString());
      if (data.v !== 1 || !data.jianghu) return R('❌ Unknown character format.');
      ctx.u.jianghu = data.jianghu; ctx.u.wallet = Math.max(ctx.u.wallet, data.wallet || 0);
      return R(`🎒 Character imported: ${data.name}, realm index ${data.jianghu.realm} stage ${data.jianghu.stage}. Welcome to this surface.`, ['.jianghu']);
    } catch { return R('❌ Could not decode character code.'); }
  }
  return R('🎒 One character, every surface.\n.charsave export — get your portable code\n.charsave import <code> — load it here (WA/TG/Canary same save)', ['.charsave export']);
}, ['export', 'savecode']);

cmd('season', 'Seasons & world events rotation', ctx => {
  const w = ensureWorld(ctx.peace);
  if ((ctx.args[0] || '').toLowerCase() === 'advance' && ctx.isOwner) {
    w.season++; w.event = EVENTS[w.season % EVENTS.length].id; w.tick++;
    chronicle(w, `🍂 Season turns: ${season(w).name}, event ${event(w).name}`);
    return R(`🍂 Season advanced: *${season(w).name}* · event *${event(w).name}* — ${event(w).desc}`);
  }
  return R(`🍂 *${season(w).name}* — ${season(w).mod}\nEvent: *${event(w).name}* — ${event(w).desc}\nWorld tick ${w.tick}. Owner: .season advance`, ['.world', '.gm']);
}, ['event', 'events']);

export const LIVING_COMMANDS = C;
export { movePrice, factionRemember, chronicle };
