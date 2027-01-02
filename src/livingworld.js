// Living World layer — the story game is not a side minigame. One persistent
// shared world (db.world) that every player action moves: market prices,
// faction memory, sect territory, supply chains, economy-born contracts,
// seasons/events, group raids, a GM that quests from live world state,
// reputation/legacy, and a portable character code across WA/TG/Canary.
// VIP = cosmetics/convenience/status only. Never power.
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { recordStreak } from './gamepools.js';
import { webhookEvent, importPolicy } from './corepack.js';
import { ensureJ, jPower, SECTS, REGIONS } from './jianghu.js';
import { energyGate, burnForEnergy, tiredScale, maxEnergy } from './energy.js';
import { momentReply } from './momentcard.js';
import { rankCompare } from './coherence.js';
import { recordEvent } from './smdpack.js';
import { recordLedger, econSeasonOf, washFeePct, recordMarketTrade }
  from './groupfocus.js';
import { locationOf, existingOperative } from './geography.js';
import { GOODS, FACTIONS, SEASONS, EVENTS, ensureWorld, worldMods, seasonOf, eventOf,
  chronicle, movePrice, factionRemember, RAID_BOSSES, pickRaidBoss,
  sectFaction, territoryHeld, territoryMarketMult } from './worldstate.js';
export { GOODS, FACTIONS, SEASONS, EVENTS, ensureWorld, worldMods, RAID_BOSSES, pickRaidBoss,
  movePrice, factionRemember, chronicle };
const season = seasonOf, event = eventOf;
const R = (text, buttons = [], extra = {}) => ({ text, buttons, ...extra });
const fmt = n => '₦' + (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0).toLocaleString('en-NG');
const trailing = (ctx, max, what, usage) => ctx.args.length > max ? R(`⚠️ Extra “${ctx.args.slice(max).join(' ').slice(0, 40)}” — nothing ${what}. Usage: ${usage}`) : null;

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

cmd('market', 'Player-driven market: buy/sell/quote goods, slippage, wash guard, season/city prices', ctx => {
  const w = ensureWorld(ctx.peace), j = ensureJ(ctx.u);
  const db = ctx.peace.db;
  const season = econSeasonOf(db);
  const node = locationOf(ctx.u).node;
  let sub = (ctx.args[0] || '').toLowerCase();
  let good = (ctx.args[1] || '').toLowerCase();
  let qtyArg = ctx.args[2];
  const quoting = sub === 'quote';
  if (quoting) { sub = (ctx.args[1] || '').toLowerCase();
    good = (ctx.args[2] || '').toLowerCase(); qtyArg = ctx.args[3]; }
  const maxArgs = quoting ? 4 : 3;
  if ((sub === 'buy' || sub === 'sell') && GOODS[good]) {
    const tr = trailing(ctx, maxArgs, 'traded',
      `.market ${quoting ? 'quote ' : ''}${sub} ${good} [qty]`);
    if (tr) return tr;
  }
  if ((sub === 'buy' || sub === 'sell') && GOODS[good] &&
      qtyArg !== undefined && !/^[1-9]\d{0,3}$/.test(qtyArg))
    return R(`Usage: .market ${sub} ${good} <qty 1-1000> — '${String(qtyArg).slice(0, 40)}' is not a quantity. Nothing traded.`);
  const qty = qtyArg === undefined ? 1 : parseInt(qtyArg);
  if ((sub === 'buy' || sub === 'sell') && GOODS[good] &&
      (qty < 1 || qty > 1000))
    return R(`Usage: .market ${sub} ${good} <qty 1-1000> — ${qty} is outside the per-trade cap. Nothing traded.`);
  // ONE quote calculation for quote + execution: shown = applied.
  // Price = supply/demand curve (slippage per unit) × merchant mood
  // × territory × city price index × economic season, +2% fee,
  // + escalating wash-trade guard fee on round-trips.
  const quote = (side, q) => {
    const mods = worldMods(w), tMult = territoryMarketMult(w, j.sect);
    const sim = { supply: { ...w.supply }, prices: { ...w.prices } };
    let gross = 0;
    for (let k = 0; k < q; k++)
      gross += movePrice(sim, good, side === 'sell' ? 2 : -2);
    const wash = washFeePct(ctx.u, good, side);
    const fee = Math.round(gross * 0.02);
    const washAmt = Math.round(gross * wash);
    let total;
    if (side === 'sell') {
      total = Math.max(0, Math.round(gross * mods.sellMult * tMult *
        season.marketSell * node.price) - fee - washAmt);
      total = Math.min(w.factions.merchants.treasury, total);
    } else {
      total = Math.round(gross * mods.buyMult / tMult *
        season.marketBuy * node.price * 1.02) + washAmt;
    }
    return { gross, fee, wash, washAmt, total, sim, mods, tMult,
      avg: Math.round(gross / q), newPrice: sim.prices[good] };
  };
  if ((sub === 'buy' || sub === 'sell') && GOODS[good]) {
    const hold = good === 'cores' ? j.cores : good === 'stones'
      ? j.stones : (j.mats[good] || 0);
    const q = quote(sub, qty);
    const lines = `slippage avg ${fmt(q.avg)}/unit (spot ${fmt(w.prices[good])} → ${fmt(q.newPrice)}) · fee ${fmt(q.fee)}` +
      (q.wash ? ` · wash-trade guard fee ${fmt(q.washAmt)} (${Math.round(q.wash * 100)}% round-trip)` : '') +
      ` · ${node.name} city ×${node.price} · ${season.name} ×${sub === 'sell' ? season.marketSell : season.marketBuy}` +
      ` · merchant mood ${w.factions.merchants.mood} · news: ${event(w).name}`;
    if (quoting)
      return R(`⚖️ *MARKET QUOTE — ${sub} ${qty} ${GOODS[good].name}*\n` +
        `${lines}\nTotal ${sub === 'sell' ? 'you receive' : 'you pay'}: ${fmt(q.total)}\n` +
        `Quote = applied: execute now with .market ${sub} ${good} ${qty} for exactly this total.`,
        [`.market ${sub} ${good} ${qty}`, '.market']);
    if (sub === 'sell') {
      if (hold < qty) return R(`You hold ${hold} ${GOODS[good].name}. Gather: .explore .contracts`);
      if (q.total <= 0)
        return R(`⚖️ *Merchant treasury insolvent* — it holds ${fmt(w.factions.merchants.treasury)} and cannot pay for ${qty} ${GOODS[good].name}. Goods kept, nothing sold. Buyers refill it: .market buy, or sell smaller.`,
          ['.market', '.world']);
      w.supply = q.sim.supply; w.prices = q.sim.prices;
      if (good === 'cores') j.cores -= qty;
      else if (good === 'stones') j.stones -= qty;
      else j.mats[good] -= qty;
      ctx.u.wallet += q.total;
      w.factions.merchants.treasury -= q.total;
      recordMarketTrade(ctx.u, good, 'sell', qty);
      recordLedger(db, { kind: 'market', from: 'treasury:merchants',
        to: ctx.from, amount: q.total,
        detail: `sell ${qty} ${good} fee ${q.fee}${q.washAmt ? ` wash ${q.washAmt}` : ''}` });
      factionRemember(w, 'merchants', ctx.u.name, `sold ${qty} ${good}`, 1);
      chronicle(w, `📈 ${ctx.u.name} sold ${qty} ${GOODS[good].name}; price → ${fmt(q.newPrice)}`);
      return R(`⚖️ Sold ${qty} ${GOODS[good].name} for ${fmt(q.total)} (${lines}). Your supply moved the market: now ${fmt(q.newPrice)}. Wallet ${fmt(ctx.u.wallet)}`,
        ['.market', '.world']);
    }
    if (ctx.u.wallet < q.total)
      return R(`Need ${fmt(q.total)} (slippage incl.). Wallet ${fmt(ctx.u.wallet)}. Quote first: .market quote buy ${good} ${qty}`);
    ctx.u.wallet -= q.total;
    w.factions.merchants.treasury += q.total;
    w.supply = q.sim.supply; w.prices = q.sim.prices;
    if (good === 'cores') j.cores += qty;
    else if (good === 'stones') j.stones += qty;
    else j.mats[good] = (j.mats[good] || 0) + qty;
    recordMarketTrade(ctx.u, good, 'buy', qty);
    recordLedger(db, { kind: 'market', from: ctx.from,
      to: 'treasury:merchants', amount: q.total,
      detail: `buy ${qty} ${good} fee ${q.fee}${q.washAmt ? ` wash ${q.washAmt}` : ''}` });
    chronicle(w, `📈 ${ctx.u.name} bought ${qty} ${GOODS[good].name}; price → ${fmt(q.newPrice)}`);
    return R(`⚖️ Bought ${qty} ${GOODS[good].name} for ${fmt(q.total)} (${lines}). Demand moved the market: now ${fmt(q.newPrice)}. Wallet ${fmt(ctx.u.wallet)}`,
      ['.market', '.forge']);
  }
  if (ctx.args.length) return R(`🤔 Unknown market target *${ctx.args.join(' ')}* — Nothing traded. Usage: \`.market\` (board) · \`.market buy|sell <good> [qty]\` · \`.market quote buy|sell <good> [qty]\` · goods: ${Object.keys(GOODS).join(', ')}`, ['.market']);
  return R(`📈 *MARKET* — supply/demand prices, player-made. Selling floods supply and crashes price; buying spikes it (slippage).\n` +
    `📍 ${node.name} city ×${node.price} · 🍂 ${season.name} (sell ×${season.marketSell} / buy ×${season.marketBuy}) · 📰 News: ${event(w).name} — ${event(w).desc}\n` +
    `Merchant treasury ${fmt(w.factions.merchants.treasury)} pays sellers (solvency-capped) · 2% fee · wash round-trips pay escalating guard fee.\n` +
    Object.entries(GOODS).map(([k, g]) => `${k} — ${g.name} ${fmt(w.prices[k])} (supply ${w.supply[k]}, demand ${Math.max(0, 100 - w.supply[k])}, base ${fmt(g.base)})`).join('\n') +
    `\n.market quote sell ore 5 · .market sell ore 5 · .market buy herbs 3`,
    ['.market quote sell ore 5', '.world']);
}, ['prices', 'trade']);

cmd('faction', 'NPC factions with memory and mood', ctx => {
  const w = ensureWorld(ctx.peace), id = (ctx.args[0] || '').toLowerCase();
  if (ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing shown. Usage: .faction [${Object.keys(FACTIONS).join('|')}]`, ['.faction', '.world']);
  if (id && !FACTIONS[id])
    return R(`🤝 Unknown faction “${String(ctx.args[0]).slice(0, 40)}” — factions: ${Object.keys(FACTIONS).join(', ')}. Usage: .faction [id]`, ['.faction', '.world']);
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

cmd('territory', 'Sect territory wars, passive bonuses, treasury trickle', ctx => {
  const w = ensureWorld(ctx.peace), j = ensureJ(ctx.u);
  const tsub = (ctx.args[0] || '').toLowerCase();
  if (tsub && !['claim', 'war'].includes(tsub))
    return R(`🏯 Unknown territory door “${String(ctx.args[0]).slice(0, 40)}” — nothing claimed or fought. Usage: .territory · .territory claim · .territory war <region>`, ['.territory', '.world']);
  if (tsub === 'claim' && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing claimed. Usage: .territory claim`, ['.territory', '.territory claim']);
  if (tsub === 'war' && ctx.args.length > 2)
    return R(`⚠️ Extra “${ctx.args.slice(2).join(' ').slice(0, 40)}” — no war fought. Usage: .territory war <region>`, ['.territory', '.world']);
  if ((ctx.args[0] || '').toLowerCase() === 'claim') {
    if (!j.sect) return R('Join a sect first: .sect — territory pays its banner.');
    const held = territoryHeld(w, j.sect);
    if (!held.length) return R('Your faction holds no territory. Win some: .territory war <region>');
    const days = Math.min(7, Math.floor((Date.now() - (j.territoryClaimAt || 0)) / 86400e3));
    if (days < 1) return R(`🏯 Treasury trickle already claimed today. Held: ${held.map(r => REGIONS[r].name).join(', ')} — claim again tomorrow.`);
    const faction = w.factions[sectFaction(j.sect)];
    const pay = Math.min(faction.treasury, held.length * 5000 * days);
    faction.treasury -= pay; // trickle is paid FROM the faction, not minted
    j.territoryClaimAt = Date.now(); ctx.u.wallet += pay;
    recordLedger(ctx.peace.db, { kind: 'wage', from: 'treasury:faction',
      to: ctx.from, amount: pay, detail: 'territory trickle' });
    return R(`🏯 *Treasury trickle:* ${held.length} region(s) × ${days} day(s) = +${fmt(pay)}. Wallet ${fmt(ctx.u.wallet)}`, ['.territory', '.market']);
  }
  if ((ctx.args[0] || '').toLowerCase() === 'war') {
    const region = (ctx.args[1] || j.region).toLowerCase();
    if (!REGIONS[region]) return R('Usage: .territory war <' + Object.keys(REGIONS).join('|') + '>');
    if (!j.sect) return R('Join a sect first: .sect — wars are fought under a banner.');
    const cost = w.event === 'war' ? 10 : 20;
    if (j.energy < cost) return energyGate(ctx.u, j, cost, 'Territory war');
    j.energy -= cost;
    const defender = w.territory[region];
    const atk = jPower(ctx.u) * (0.7 + ctx.peace.rng() * 0.8);
    const def = (200 + REGIONS[region].danger * 120) * (0.7 + ctx.peace.rng() * 0.8);
    if (atk > def) {
      const faction = sectFaction(j.sect);
      w.territory[region] = faction;
      j.contribution += 100; j.rep += j.sect === 'blood' ? -2 : 3;
      factionRemember(w, faction, ctx.u.name, `won ${REGIONS[region].name} for ${SECTS[j.sect].name}`, 8);
      factionRemember(w, defender, ctx.u.name, `took ${REGIONS[region].name} from us`, -10);
      webhookEvent(ctx.peace.db, 'territory_flip', { region, to: faction, by: ctx.u.name }).catch(() => {});
      chronicle(w, `🏯 ${ctx.u.name} (${SECTS[j.sect].name}) conquered ${REGIONS[region].name} from ${FACTIONS[defender].name}`);
      return R(`🏯⚔️ *${REGIONS[region].name} FALLS* to ${SECTS[j.sect].name}! +100 contribution. ${FACTIONS[defender].name} will remember this.`, ['.world', '.faction']);
    }
    j.deaths++; const qiLost = Math.round(j.qi * 0.2); j.qi -= qiLost;
    chronicle(w, `🏯 ${ctx.u.name} failed to take ${REGIONS[region].name}`);
    return R(`💀 War lost at ${REGIONS[region].name} (your ${Math.round(atk)} vs garrison ${Math.round(def)}). Death penalty: -${qiLost} qi.`, ['.cultivate', '.skills']);
  }
  const held = j.sect ? territoryHeld(w, j.sect) : [];
  return R('🏯 *TERRITORY*\n' + Object.entries(w.territory).map(([r, f]) =>
    `${REGIONS[r].name} — ${FACTIONS[f].icon} ${FACTIONS[f].name}`).join('\n') +
    `\n🎁 Held territory pays: +2% market bonus per region (cap +10%), +10% explore yield in held regions, treasury trickle ₦5,000/region/day (.territory claim).` +
    (j.sect ? `\nYour faction holds ${held.length}: ${held.map(r => REGIONS[r].name).join(', ') || 'none'} (market bonus +${Math.round((territoryMarketMult(w, j.sect)-1)*100)}%)` : '\nJoin a sect to earn territory bonuses: .sect') +
    `\nWar for your sect: .territory war <region>${w.event === 'war' ? ' (event: half energy)' : ''}`, ['.territory claim', '.territory war bamboo', '.world']);
}, ['war', 'conquer']);

cmd('supply', 'Profession supply chains feed the market', ctx => {
  const w = ensureWorld(ctx.peace), j = ensureJ(ctx.u);
  const chains = { blacksmith:['ore','weapons'], alchemist:['herbs','pills'], merchant:['stones','trade'],
    healer:['herbs','medicine'], scholar:['stones','manuals'], assassin:['cores','contracts'],
    arraymaster:['stones','arrays'], beastmaster:['cores','beast goods'], talisman:['stones','talismans'],
    chef:['herbs','spirit feasts'], miner:['ore','ingots'], herbalist:['herbs','medicine herbs'] };
  if (!j.profession) return R('Pick a profession first: .profession — each feeds a supply chain into the living market.');
  const [good, product] = chains[j.profession];
  if (j.energy < 15) return energyGate(ctx.u, j, 15, 'That move');
  const qty = 3 + Math.floor(ctx.peace.rng() * 5);
  const hold = good === 'cores' ? j.cores : good === 'stones' ? j.stones : (j.mats[good] || 0);
  if (hold < qty) return R(`🔗 Supply needs ${qty} ${GOODS[good].name} input (hold ${hold}) — gather .explore/.contracts or .market buy ${good} ${qty}. Production consumes inputs, it does not mint.`);
  j.energy -= 15;
  if (good === 'cores') j.cores -= qty; else if (good === 'stones') j.stones -= qty; else j.mats[good] -= qty;
  const price = movePrice(w, good, qty); // your production adds supply
  const pay = Math.min(w.factions.merchants.treasury, Math.round(price * qty * 0.6));
  w.factions.merchants.treasury -= pay;
  ctx.u.wallet += pay; j.profXp += 25;
  recordLedger(ctx.peace.db, { kind: 'wage', from: 'treasury:merchants',
    to: ctx.from, amount: pay, detail: 'supply chain wage' });
  factionRemember(w, 'merchants', ctx.u.name, `supplied ${product}`, 2);
  chronicle(w, `🔗 ${ctx.u.name} (${j.profession}) supplied ${qty} ${good} → ${product}; ${good} price ${fmt(price)}`);
  return R(`🔗 *Supply chain:* your ${j.profession} work produced ${qty} ${GOODS[good].name} → ${product}. Market paid ${fmt(pay)}, ${good} price now ${fmt(price)}.\nOther players' forging/alchemy just got cheaper — or dearer when you stop.`, ['.market', '.supply']);
}, ['supplychain', 'produce']);


const EPIC_GEAR = {
  weapon: ['Emberfang Saber', 'Moonlit Halberd', 'Jade-Vein Spear', 'Thunder-Coil Blade'],
  armor:  ['Ironhide Plate', 'Cloudsilk Coat', 'Scalebound Brigandine', 'Frostveil Mantle'],
};
const LEGENDARY_GEAR = {
  weapon: ['Heaven-Split Cleaver', 'Sovereign Abyss Blade', 'Nine-Thunder Trident', 'Eclipse Phoenix Sword'],
  armor:  ['Immortal Tortoise Aegis', 'Astral Dragon Mail', 'Celestial Jade Raiment', 'Void-King Mantle'],
};


export function rollRaidLoot(peace, u, j, boss, bonusRoll = false) {
  const rng = peace.rng || Math.random;
  const boost = (boss.rarityBoost || 0) + (bonusRoll ? 0.08 : 0);
  const r = Math.min(0.10015, rng() + boost);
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
  if (sub === 'recover') {
    const kind = (ctx.args[1] || '').toLowerCase();
    const r = burnForEnergy(ctx.u, j, kind);
    if (!r) return energyGate(ctx.u, j, 15, 'Raid attack');
    return R(`${r.note} — ⚡ +${r.gained} energy (${j.energy}/${maxEnergy(j)}). Strike while it's hot.`,
      [{label:'⚔️ Attack raid',id:'.raid attack'},{label:'🛌 Rest more',id:'.rest'},{label:'🍲 Cook stew',id:'.cook'}]);
  }
  if (!w.raid) return R('No raid live. Start one: .raid start — random tiered boss, shared loot + random drops, final-blow bonus.', ['.raid start']);
  if (sub === 'attack') {
    // No wall: below 15⚡ you still strike tired — damage scales with what
    // you brought (floor 40%), energy drains to 0, strain is the price.
    const tired = j.energy < 15;
    const scale = tiredScale(j.energy, 15);
    const spent = Math.min(15, j.energy); j.energy -= spent;
    if (tired) { j.injury = (j.injury || 0) + (ctx.peace.rng() < 0.25 ? 1 : 0); }
    const dmg = Math.max(1, Math.round(jPower(ctx.u) * (0.6 + ctx.peace.rng() * 0.9) * scale));
    w.raid.hp -= dmg; w.raid.hits[ctx.from] = (w.raid.hits[ctx.from] || 0) + dmg;
    if (w.raid.hp <= 0) {
      const boss = w.raid;
      // servercap30: legacy raid hits naming a non-player/Peace pay
      // nobody — payout seeded a fresh wallet with loot on top.
      const entries = Object.entries(boss.hits).filter(([id]) => id !== ctx.botJid && existingOperative(ctx.peace, id)).map(([id, d]) => ({ id, worth: d, name: existingOperative(ctx.peace, id)?.name || id, level: existingOperative(ctx.peace, id)?.level || 0 })).sort(rankCompare).map(x => [x.id, x.worth]); // MVP tie-break deterministic
      const total = entries.reduce((s, [, d]) => s + d, 0) || 1;
      const basePool = Math.round(2000000 * (boss.rewardMult || 1));
      const corePool = Math.round(60 * (boss.rewardMult || 1));
      const fbCash = Math.round(basePool * 0.25);
      const lines = [];
      for (const [jid, dealt] of entries) {
        const raider = existingOperative(ctx.peace, jid);
        const rj = ensureJ(raider);
        const share = dealt / total;
        const cash = Math.round(basePool * share);
        const cores = Math.max(1, Math.round(corePool * share));
        const isKiller = jid === ctx.from;
        raider.wallet += cash + (isKiller ? fbCash : 0);
        rj.cores += cores;
        rj.rep += isKiller ? 5 : 2;
        recordStreak(raider, 'raid', true);
        const drop = rollRaidLoot(ctx.peace, raider, rj, boss, false);
        if (drop.includes('Legendary'))
          webhookEvent(ctx.peace.db, 'legendary_drop', { player: raider.name, boss: boss.name, drop }).catch(() => {});
        const bonusDrop = isKiller ? `\n   ↳ Final Blow Bonus: +${fmt(fbCash)}, rep +3 · ${rollRaidLoot(ctx.peace, raider, rj, boss, true)}` : '';
        lines.push(`• *${raider.name || jid.split('@')[0]}*${jid === entries[0][0] ? ' 👑[MVP]' : ''}${isKiller ? ' ⚔️[FINAL BLOW]' : ''} — ${Math.round(share * 100)}% dmg · +${fmt(cash)}, +${cores} cores\n   ↳ ${drop}${bonusDrop}`);
      }
      chronicle(w, `${boss.icon} [${boss.tier}] ${boss.name} slain; ${ctx.u.name} landed the final blow (${entries.length} raiders)`);
      factionRemember(w, 'righteous', ctx.u.name, `slew ${boss.name}`, 6);
      w.raid = null; w.tick++;
      return momentReply({ kicker: 'BOSS SLAIN', title: boss.name, name: ctx.u.name, sect: j.sect,
        lines: [`[${boss.tier}] Lv.${boss.level} · ${entries.length} raiders`, `Final blow: ${ctx.u.name}`, `MVP: ${existingOperative(ctx.peace, entries[0][0])?.name || 'raider'} · ${Math.round(entries[0][1] / total * 100)}% dmg`],
        caption: `${boss.icon}💥 *[${boss.tier}] ${boss.name} SLAIN!*\n${lines.join('\n')}`,
        buttons: ['.world', '.raid start', '.market sell cores 10'] });
    }
    const pct = Math.max(1, Math.round((w.raid.hp / w.raid.maxHp) * 100));
    const tiredNote = tired ? `\n😮‍💨 Tired strike (${Math.round(scale*100)}% power, ⚡ ${j.energy}/${maxEnergy(j)} left) — recover for full hits: rest, stew, core, qi, feast.` : ` ⚡ ${j.energy}/${maxEnergy(j)}`;
    return R(`${w.raid.icon} You hit [${w.raid.tier}] *${w.raid.name}* for ${dmg}. HP ${w.raid.hp}/${w.raid.maxHp} (${pct}%). Your total: ${w.raid.hits[ctx.from]}.${tiredNote}`,
      j.energy < 15
        ? [{label:'🛌 Rest (+40⚡)',id:'.rest'},{label:'🍲 Cook stew (+25⚡)',id:'.cook'},{label:'⚔️ Strike tired again',id:'.raid attack'}]
        : ['.raid attack']);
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
    ctx.u.wallet += q.pay; delete w.gmQuests[ctx.from]; const repGain = Math.round(2 * worldMods(w).repMult);
    movePrice(w, q.good, q.qty);
    factionRemember(w, q.faction, ctx.u.name, `delivered ${q.qty} ${q.good} in the shortage`, 10);
    chronicle(w, `🎲 ${ctx.u.name} answered the GM call: ${q.title}`);
    j.rep += repGain;
    recordEvent(ctx.peace.db, { type: 'quest.complete', from: ctx.from, amount: q.pay, detail: q.title });
    return R(`🎲✅ *GM quest complete:* +${fmt(q.pay)}, rep +${repGain}${w.event === 'festival' ? ' (festival bonus)' : ''}. ${FACTIONS[q.faction].name} remembers. The world shifts — new shortage, new quest: .gm`, ['.gm', '.world']);
  }
  return R(`🎲 *THE GM SPEAKS* (reading live world state)\n*${quest.title}*\n${quest.desc}\nPay ${fmt(quest.pay)} · tap or .gm accept`,
    ['.gm accept', '.world'],
    { choices: [{ label: '🎲 Accept quest', cmd: '.gm accept' }, { label: '🌍 World', cmd: '.world' }] });
}, ['questmaster', 'dynamicquest']);

cmd('legacy', 'Reputation, titles, legacy heir', ctx => {
  const j = ensureJ(ctx.u), w = ensureWorld(ctx.peace);
  const titles = [];
  if (j.rep >= 20) titles.push('Hero of the Galaxy');
  if (j.chaos >= 10) titles.push('Demon of the Galaxy');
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
}, ['heir','heirtitles']); // 'titles' alias shadowed earned-titles surface

// Charsave codes are HMAC-signed (whole-system audit: checksum-of-
// itself was forgeable mint). Secret: PEACE_CHARSAVE_SECRET env for
// cross-surface, else a persisted per-host secret. Legacy unsigned
// codes are rejected.
const charsaveSecret = db => process.env.PEACE_CHARSAVE_SECRET ||
  ((db.settings ??= {}).charsaveSecret ??= randomBytes(24).toString('hex'));
const charsaveSign = (db, payload) =>
  createHmac('sha256', charsaveSecret(db)).update(payload).digest('hex').slice(0, 16);
// Signed != sane: a code from a corrupted host can carry string/NaN
// numerics; Math.max(current, 'x') poisons state to NaN forever.
const finNonNeg = v => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : 0);
cmd('charsave', 'Cross-surface character export/import code (WA/TG/Canary)', ctx => {
  const j = ensureJ(ctx.u);
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'export') {
    const originRealm = ctx.peace.currentScope ? ctx.peace.currentScope() : 'arena';
    const nonce = createHash('sha256').update(ctx.from + Date.now() + Math.random()).digest('hex').slice(0, 12);
    const exportable = Math.max(0, (ctx.u.wallet||0) - (ctx.u.tainted||0) - (ctx.u.nonExportable||0));
    // v2 completeness: "same character" means the whole character —
    // bank/safe/level/xp/items/units/land/cars/ammo/gold/career/
    // shards/pass/record travel, not wallet+jianghu alone.
    const u = ctx.u;
    const payload = Buffer.from(JSON.stringify({ v:2, name: u.name, wallet: exportable,
      bank: u.bank || 0, safe: u.safe || 0, level: u.level || 1, xp: u.xp || 0,
      items: u.items || {}, units: u.units || {}, land: u.land || {}, cars: u.cars || {},
      ammo: u.ammo || 0, gold: u.gold || null, career: u.career || null,
      shards: u.shards || {}, galaxyPass: !!u.galaxyPass,
      wins: u.wins || 0, losses: u.losses || 0, debt: u.debt || 0,
      jianghu: j, originRealm, nonce,
      trust: originRealm === 'arena' ? 'trusted' : 'untrusted' })).toString('base64url');
    const sum = charsaveSign(ctx.peace.db, payload);
    return R(`🎒 *Character code* (same character on WhatsApp/Telegram/Canary — paste into .charsave import there):\nPEACE1.${payload}.${sum}`);
  }
  if (sub === 'import') {
    // One policy engine (full audit): charsave obeys the same
    // fresh/cap/approval/cooldown law as .importaccount/.bring.
    // Validated policy only: a junk stored mode used to read as
    // neither fresh nor cap, so a linked realm imported uncapped.
    const polObj = ctx.isGroup
      ? importPolicy(ctx.peace.db, ctx.chat)
      : { mode: 'allowed', cap: 0, cooldownDays: 30 };
    const pol = polObj.mode;
    if (ctx.isGroup && pol === 'fresh' && !ctx.isTrueOwner)
      return R('🌱 Charsave import blocked — this realm is fresh-only, charsave cannot bypass it. Admins: .importpolicy allowed|cap|approval');
    const linked = !ctx.isGroup || ctx.peace.db.realmLinks?.[ctx.chat] || ['allowed','cap','approval'].includes(pol);
    if (!linked && !ctx.isTrueOwner)
      return R('🛡️ Charsave import blocked in an isolated realm. Import in DM/Arena or an owner-linked group (.realm link arena).');
    if (ctx.isGroup && pol === 'approval' && !ctx.isTrueOwner) {
      const pend = ctx.peace.db.importApprovals?.[ctx.chat]?.[ctx.from];
      if (!pend?.approved) {
        ctx.peace.db.importApprovals ??= {}; ctx.peace.db.importApprovals[ctx.chat] ??= {};
        ctx.peace.db.importApprovals[ctx.chat][ctx.from] = { source: 'charsave', at: Date.now(), approved: false };
        return R('🛂 Charsave import needs admin approval — request queued. Admin: .importaccount approve @you');
      }
    }
    if (ctx.isGroup) {
      const last = ctx.peace.db.imports?.[ctx.chat]?.[ctx.from];
      if (last && Date.now() - last < (polObj.cooldownDays || 30) * 864e5 && !ctx.isTrueOwner)
        return R(`⏳ Import cooldown — one import per group per ${polObj.cooldownDays || 30}d, charsave included.`);
    }
    const code = (ctx.args[1] || '').trim();
    const m = code.match(/^PEACE1\.([A-Za-z0-9_-]+)\.([0-9a-f]{16})$/);
    if (!m) return R('Usage: .charsave import PEACE1.<code>.<checksum>');
    const sum = charsaveSign(ctx.peace.db, m[1]);
    if (!timingSafeEqual(Buffer.from(sum), Buffer.from(m[2])))
      return R('🛡️ Signature failed — code forged, corrupted, or from another host (set PEACE_CHARSAVE_SECRET on both surfaces).');
    try {
      const data = JSON.parse(Buffer.from(m[1], 'base64url').toString());
      if (![1, 2].includes(data.v) || !data.jianghu) return R('❌ Unknown character format.');
      if (typeof data.nonce !== 'string' || !data.nonce || data.nonce.length > 128)
        return R('🛡️ Charsave code has no nonce — legacy no-nonce codes are refused (anti-replay). Re-export on the source surface.');
      if (ctx.isGroup && polObj.sourceFilter?.length && !polObj.sourceFilter.includes(data.originRealm))
        return R('🚫 That origin realm is not in this group\'s import filter — charsave obeys the same filter.');
      if (ctx.u.last?.clash && Date.now() - ctx.u.last.clash < 3600e3 && !ctx.isTrueOwner)
        return R('🔒 Combat lock — recent clash here; charsave import waits 1h (same law as move import).');
      { const pend = ctx.peace.db.importApprovals?.[ctx.chat]?.[ctx.from];
        if (ctx.isGroup && pol === 'approval' && pend?.approved &&
            ((pend.source && pend.source !== 'charsave') || (pend.nonce && pend.nonce !== data.nonce)))
          return R('🛂 Approval was bound to another source/code — re-request approval for this code.'); }
      const db = ctx.peace.db;
      // servercap13: anti-replay nonces prune stale/corrupt and
      // cap newest 1000 so imports cannot grow db forever.
      if (!db.charsaveNonces || typeof db.charsaveNonces !== 'object'
        || Array.isArray(db.charsaveNonces)) db.charsaveNonces = {};
      {
        const now = Date.now(), keep = Object.entries(db.charsaveNonces)
          .filter(([k, v]) => k.length <= 128 && Number.isFinite(v)
            && now - v < 30 * 86400e3)
          .sort((a, b) => b[1] - a[1]).slice(0, 1000);
        db.charsaveNonces = Object.fromEntries(keep);
      }
      if (typeof data.nonce === 'string' && data.nonce.length <= 128
        && db.charsaveNonces[data.nonce])
        return R('🛡️ Charsave code already redeemed — anti-replay.');
      const targetArena = !ctx.isGroup || db.realmLinks?.[ctx.chat];
      if (targetArena && data.trust === 'untrusted' && !ctx.isTrueOwner)
        return R('🛡️ Untrusted-origin charsave cannot import into Arena.');
      if ((finNonNeg(data.debt) || 0) > 0)
        return R('🔒 Debt lock: settle debt before importing this character.');
      if (typeof data.nonce === 'string' && data.nonce.length <= 128) db.charsaveNonces[data.nonce] = Date.now();
      if (ctx.isGroup && pol === 'cap' && polObj.cap > 0) {
        // Total-power cap, same law as .importaccount: cash + safe
        // + asset estimate. Cash-only capping let an asset whale
        // (100k pistols, 5k plots, galaxy pass) land whole under a
        // capped group. Assets valued conservatively per unit,
        // holdings trimmed to fit; pass never travels under cap.
        const assetKeys = ['items', 'cars', 'shards', 'units', 'land'];
        const assetValue = assetKeys.reduce((a, k) =>
          a + Object.values(data[k] && typeof data[k] === 'object'
            ? data[k] : {}).reduce((x, q) =>
            x + finNonNeg(q) * 5000, 0), 0); // uncapped: per-entry cap let qty whales trim too little
        const cash = finNonNeg(data.wallet) + finNonNeg(data.bank)
          + finNonNeg(data.safe);
        if (cash + assetValue > polObj.cap) {
          const cashBudget = Math.max(0, polObj.cap - assetValue);
          const k = cash > 0 ? cashBudget / cash : 0;
          data.wallet = Math.floor(finNonNeg(data.wallet) * k);
          data.bank = Math.floor(finNonNeg(data.bank) * k);
          data.safe = Math.floor(finNonNeg(data.safe) * k);
          if (assetValue > polObj.cap)
            for (const key of assetKeys)
              for (const iid of Object.keys(
                  data[key] && typeof data[key] === 'object'
                    ? data[key] : {}))
                data[key][iid] = Math.floor(
                  finNonNeg(data[key][iid]) * polObj.cap / assetValue);
          data.level = Math.min(finNonNeg(data.level) || 1, 10);
          data.galaxyPass = false;
        }
        data.nonExportable = Math.min(polObj.cap,
          finNonNeg(data.wallet) + finNonNeg(data.bank));
      }
      if (ctx.isGroup) { db.imports ??= {}; db.imports[ctx.chat] ??= {};
        db.imports[ctx.chat][ctx.from] = Date.now();
        if (db.importApprovals?.[ctx.chat]) delete db.importApprovals[ctx.chat][ctx.from]; }
      ctx.u.jianghu = data.jianghu; ctx.u.wallet = Math.max(finNonNeg(ctx.u.wallet), finNonNeg(data.wallet));
      if (data.v === 2) { // whole character lands; max() so import never deletes wealth
        ctx.u.bank = Math.max(finNonNeg(ctx.u.bank), finNonNeg(data.bank));
        ctx.u.safe = Math.max(finNonNeg(ctx.u.safe), finNonNeg(data.safe));
        ctx.u.level = Math.max(finNonNeg(ctx.u.level) || 1, finNonNeg(data.level) || 1);
        ctx.u.xp = Math.max(finNonNeg(ctx.u.xp), finNonNeg(data.xp));
        for (const k of ['items', 'units', 'land', 'cars', 'shards'])
          for (const [id, q] of Object.entries(data[k] && typeof data[k] === 'object' ? data[k] : {}))
            (ctx.u[k] ??= {})[id] = Math.max(finNonNeg(ctx.u[k][id]), finNonNeg(q));
        ctx.u.ammo = Math.max(finNonNeg(ctx.u.ammo), finNonNeg(data.ammo));
        if (data.gold) ctx.u.gold = data.gold;
        if (data.career) ctx.u.career = data.career;
        if (data.galaxyPass) ctx.u.galaxyPass = true;
        // Capped import money stays in this realm (importaccount
        // parity): re-export subtracts nonExportable.
        if (finNonNeg(data.nonExportable) > 0)
          ctx.u.nonExportable = Math.max(
            finNonNeg(ctx.u.nonExportable),
            finNonNeg(data.nonExportable));
        ctx.u.wins = Math.max(finNonNeg(ctx.u.wins), finNonNeg(data.wins));
        ctx.u.losses = Math.max(finNonNeg(ctx.u.losses), finNonNeg(data.losses));
      }
      if (ctx.isGroup && pol === 'cap' && polObj.cap > 0) {
        const cash = finNonNeg(ctx.u.wallet)+finNonNeg(ctx.u.bank)+finNonNeg(ctx.u.safe);
        if (cash > polObj.cap) { const k = polObj.cap/cash;
          ctx.u.wallet=Math.floor(finNonNeg(ctx.u.wallet)*k);
          ctx.u.bank=Math.floor(finNonNeg(ctx.u.bank)*k);
          ctx.u.safe=Math.floor(finNonNeg(ctx.u.safe)*k); } }
      return R(`🎒 Character imported: ${data.name}, realm index ${data.jianghu.realm} stage ${data.jianghu.stage}${data.v === 2 ? ` · Lv ${ctx.u.level} · bank ${fmt(ctx.u.bank)} · gear/garage/shards restored` : ''}. Welcome to this surface.`, ['.galaxy', '.wallet']);
    } catch { return R('❌ Could not decode character code.'); }
  }
  return R('🎒 One character, every surface.\n.charsave export — get your portable code\n.charsave import <code> — load it here (WA/TG/Canary same save)', ['.charsave export']);
}, ['export', 'savecode']);

cmd('season', 'Seasons & world events rotation', ctx => {
  const w = ensureWorld(ctx.peace);
  if (ctx.args[0] && (ctx.args[0] || '').toLowerCase() !== 'advance')
    return R(`⚠️ Unknown “${ctx.args.join(' ').slice(0, 40)}” — nothing shown or done. Usage: .event · owner: .season advance`);
  if ((ctx.args[0] || '').toLowerCase() === 'advance' && ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — season not advanced, nothing done. Usage: .season advance`);
  if ((ctx.args[0] || '').toLowerCase() === 'advance' && ctx.isOwner) {
    w.season++; w.event = EVENTS[w.season % EVENTS.length].id; w.tick++; w.seasonAt = Date.now(); w.eventAt = Date.now();
    chronicle(w, `🍂 Season turns: ${season(w).name}, event ${event(w).name}`);
    return R(`🍂 Season advanced: *${season(w).name}* · event *${event(w).name}* — ${event(w).desc}`);
  }
  return R(`🍂 *${season(w).name}* — ${season(w).mod}\nEvent: *${event(w).name}* — ${event(w).desc}\nWorld tick ${w.tick}. Seasons turn every 7 days, events daily — automatically. Owner: .season advance`, ['.world', '.gm']);
}, ['event', 'events']);

cmd('nextmove', 'Player hub: your 3 best next actions from live world state', ctx => {
  const w = ensureWorld(ctx.peace), j = ensureJ(ctx.u), mods = worldMods(w);
  const scarce = Object.entries(w.supply).sort((a, b) => a[1] - b[1])[0];
  const held = j.sect ? territoryHeld(w, j.sect) : [];
  const trickleReady = held.length && Date.now() - (j.territoryClaimAt || 0) >= 86400e3;
  // Each move carries its button: label = the move itself (owner
  // law), id = the command it runs. Top-3 buttons ARE the moves.
  const moves = [];
  const mv=(text,label,id)=>moves.push({text,label,id});
  if (w.raid) mv(`🐲 Raid live: [${w.raid.tier}] ${w.raid.name} HP ${w.raid.hp}/${w.raid.maxHp} — .raid attack (shared random loot, MVP + final-blow bonus)`,'⚔️ Attack raid','.raid attack');
  if (trickleReady) mv(`🏯 Treasury trickle ready from ${held.length} held region(s) — .territory claim`,'🏯 Claim treasury','.territory claim');
  if (j.qi >= 100 && j.energy >= 10) mv(`⚡ Qi ${j.qi} banked toward breakthrough — check .trial / .breakthrough`,'⚡ Breakthrough check','.breakthrough');
  if (mods.qi > 1) mv(`🧘 ${season(w).name}: cultivation qi +${Math.round((mods.qi-1)*100)}% — .cultivate while it lasts`,'🧘 Cultivate now','.cultivate');
  if (mods.loot > 1) mv(`🌿 ${season(w).name}: explore loot +${Math.round((mods.loot-1)*100)}% in ${REGIONS[j.region].name} — .explore`,'🌿 Explore now','.explore');
  if (mods.contract > 1) mv(`📋 ${season(w).name}: contracts pay +${Math.round((mods.contract-1)*100)}% — .contracts`,'📋 Take contracts','.contracts');
  mv(`📈 Scarcest good: ${GOODS[scarce[0]].name} supply ${scarce[1]}, price ${fmt(w.prices[scarce[0]])} — sell into it (.market sell ${scarce[0]} 1) or answer the GM (.gm)`,`📈 Sell ${GOODS[scarce[0]].name}`,`.market sell ${scarce[0]} 1`);
  if (j.energy < 20) mv(`⚡ Energy low (${j.energy}/${maxEnergy(j)}, regens 1/2min) — recover now: .rest (+40) · .cook (+25) · feast/core/qi via .raid recover`,'🛌 Rest & recover','.rest');
  else mv(`⚔️ Energy ${j.energy}/${maxEnergy(j)} — spend it: .explore (12) · .contracts (20) · .cultivate (10)`,'🌿 Explore (12⚡)','.explore');
  const top = moves.slice(0, 3);
  return R(`🧭 *NEXT MOVES* — ${season(w).name} · ${event(w).name} · energy ${j.energy}/${maxEnergy(j)} · qi ${j.qi}\n` +
    top.map((m, i) => `${i + 1}. ${m.text}`).join('\n') +
    `\nFull world: .world · market: .market · quests: .gm`,
    top.map(m=>({label:m.label,id:m.id})));
}, ['today', 'hub', 'whatnext']);

export const LIVING_COMMANDS = C;
