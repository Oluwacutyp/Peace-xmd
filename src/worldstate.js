// Living-world state + modifiers — one shared world every action moves.
// Seasons/events auto-rotate lazily inside ensureWorld (no timer needed on
// free hosts): season every 7d, event every 24h, turns logged to chronicle
// and event effects applied on the turn (beasttide spawns a raid boss,
// drought spikes herb prices, festival boosts rep/feast payouts).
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
export const SEASONS = [
  { name:'Spring of Blades', mod:'explore loot +25%, sect wars cheaper', loot:1.25, contract:1, qi:1 },
  { name:'Summer War', mod:'contracts pay +20%, raids stronger', loot:1, contract:1.2, qi:1 },
  { name:'Autumn Harvest', mod:'explore loot +10%, herbs/ore prices fall, cooking feasts', loot:1.1, contract:1.05, qi:1.05 },
  { name:'Winter Tribulation', mod:'cultivation qi +20%', loot:1, contract:1, qi:1.2 },
];
export const EVENTS = [
  { id:'beasttide', name:'Beast Tide', desc:'Monster cores flood the market — core prices crash, a raid boss rises.' },
  { id:'war', name:'Sect War Drums', desc:'Territory wars cost half. Factions remember who bled for them.' },
  { id:'festival', name:'Lantern Festival', desc:'Reputation and feast payouts +50%. GM quests turn festive.' },
  { id:'drought', name:'Spirit Drought', desc:'Herbs scarce, prices spike. Alchemists become kings.' },
];
export const SEASON_MS = 7 * 24 * 3600e3;
export const EVENT_MS = 24 * 3600e3;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const fmt = n => '₦' + (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0).toLocaleString('en-NG');
const intOf = (v, lo = 0, hi = Number.MAX_SAFE_INTEGER) =>
  (typeof v === 'number' && Number.isFinite(v)) ? Math.max(lo, Math.min(hi, Math.floor(v))) : lo;
const REGIONS_DEFAULT = { qinghe:'righteous', bamboo:'righteous', kaifeng:'court', desert:'merchants', ghost:'ghost', abyss:'demonic' };

export const seasonOf = w => SEASONS[((w.season % SEASONS.length) + SEASONS.length) % SEASONS.length];
export const eventOf = w => EVENTS.find(e => e.id === w.event) || EVENTS[0];

// Every modifier that actually applies in gameplay, in one place.
export function worldMods(w) {
  const s = seasonOf(w);
  const mood = w.factions?.merchants?.mood || 0;
  return {
    loot: s.loot || 1,
    contract: s.contract || 1,
    qi: s.qi || 1,
    // Merchant mood moves spreads: loved sellers get up to +20%, buyers
    // pay up to 20% less; hated merchants reverse it.
    sellMult: 1 + clamp(mood, -100, 100) / 500,
    buyMult: 1 - clamp(mood, -100, 100) / 500,
    repMult: w.event === 'festival' ? 1.5 : 1,
    warEnergyMult: w.event === 'war' ? 0.5 : 1,
  };
}

// Which faction a sect fights for (territory ownership is faction-level).
export const sectFaction = sect =>
  sect === 'blood' || sect === 'shadow' ? 'demonic' : sect === 'wanderer' ? 'ghost' : sect ? 'righteous' : null;

export function territoryHeld(w, sect) {
  const f = sectFaction(sect);
  if (!f) return [];
  return Object.entries(w.territory).filter(([, v]) => v === f).map(([r]) => r);
}
// Passive territory bonus: +2% market edge per held region, cap +10%.
export const territoryMarketMult = (w, sect) => 1 + Math.min(0.10, territoryHeld(w, sect).length * 0.02);

export function chronicle(w, line) {
  if (!Array.isArray(w.chronicle)) w.chronicle = [];
  w.chronicle.unshift(String(line).slice(0, 240)); w.chronicle = w.chronicle.slice(0, 30);
}
export function movePrice(w, good, supplyDelta) {
  if (!GOODS[good]) return 0;
  w.supply ??= {}; w.prices ??= {};
  w.supply[good] = Math.max(1, intOf(w.supply[good], 1) + intOf(supplyDelta, -100000, 100000));
  const target = GOODS[good].base * clamp(100 / w.supply[good], 0.35, 3.2);
  const cur = intOf(w.prices[good]) || GOODS[good].base;
  w.prices[good] = Math.max(1, Math.round(cur * 0.6 + target * 0.4));
  return w.prices[good];
}
export function factionRemember(w, faction, who, deed, moodDelta) {
  const f = w.factions?.[faction]; if (!f) return;
  f.mood = clamp(intOf(f.mood, -100, 100) + intOf(moodDelta, -100, 100), -100, 100);
  if (!Array.isArray(f.memory)) f.memory = [];
  f.memory.unshift(`${String(who).slice(0, 60)}: ${String(deed).slice(0, 120)}`); f.memory = f.memory.slice(0, 12);
}

// Random tiered raid bosses — never one certain boss, never the same twice
// in a row. Fixed tiers/levels scale with world tick.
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

function applyEventTurn(w, rng) {
  const ev = eventOf(w);
  if (ev.id === 'beasttide') {
    movePrice(w, 'cores', 40); // core flood crashes price
    if (!w.raid) {
      w.raid = pickRaidBoss(w, rng); w.lastBoss = w.raid.name;
      chronicle(w, `${w.raid.icon} Beast Tide: [${w.raid.tier}] ${w.raid.name} rises — .raid attack`);
    }
  } else if (ev.id === 'drought') {
    movePrice(w, 'herbs', -45); // scarcity spikes herb price
    chronicle(w, `🏜️ Spirit Drought: herbs scarce, price → ${fmt(w.prices.herbs)}`);
  } else if (ev.id === 'festival') {
    chronicle(w, '🏮 Lantern Festival: reputation & feast payouts +50%');
  } else if (ev.id === 'war') {
    chronicle(w, '🥁 Sect War Drums: territory wars cost half energy');
  }
}

const plainObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
export function ensureWorld(peace, now = Date.now()) {
  // Store junk (next58): a world record as a bare string
  // internal'd .world forever ("Cannot create property 'prices'
  // on string"). Non-plain world resets to the fresh default;
  // a real world (prices/season) is kept below.
  if (!plainObj(peace.db.world)) peace.db.world = {
    prices: Object.fromEntries(Object.entries(GOODS).map(([k, g]) => [k, g.base])),
    supply: { ore: 100, herbs: 100, cores: 50, stones: 50 },
    factions: Object.fromEntries(Object.keys(FACTIONS).map(k => [k, { treasury: 5000000, mood: 0, memory: [] }])),
    territory: { qinghe:'righteous', bamboo:'righteous', kaifeng:'court', desert:'merchants', ghost:'ghost', abyss:'demonic' },
    season: 0, event: 'festival', tick: 0, chronicle: [], raid: null, gmQuests: {},
    seasonAt: now, eventAt: now,
  };
  const w = peace.db.world;
  // Corrupt world state rendered ₦NaN prices and a NaN buy NaN'd
  // the wallet. Prices/supply/treasuries are counts or defaults.
  if (!plainObj(w.prices)) w.prices = {};
  if (!plainObj(w.supply)) w.supply = {};
  for (const [k, g] of Object.entries(GOODS)) {
    w.prices[k] = intOf(w.prices[k]) || g.base;
    w.supply[k] = Math.max(1, intOf(w.supply[k], 1));
  }
  if (!plainObj(w.factions)) w.factions = {};
  for (const k of Object.keys(FACTIONS)) {
    const f = plainObj(w.factions[k]) ? w.factions[k] : (w.factions[k] = {});
    f.treasury = intOf(f.treasury); f.mood = intOf(f.mood, -100, 100);
    f.memory = Array.isArray(f.memory) ? f.memory.filter(m => typeof m === 'string').slice(0, 12) : [];
  }
  if (!plainObj(w.territory)) w.territory = {};
  for (const [r, d] of Object.entries(REGIONS_DEFAULT))
    if (!FACTIONS[w.territory[r]]) w.territory[r] = d;
  w.chronicle = Array.isArray(w.chronicle)
    ? w.chronicle.filter(c => typeof c === 'string').slice(0, 30) : [];
  w.season = intOf(w.season); w.tick = intOf(w.tick);
  if (!EVENTS.some(e => e.id === w.event)) w.event = 'festival';
  if (!plainObj(w.gmQuests)) w.gmQuests = {};
  for (const [id, q] of Object.entries(w.gmQuests))
    if (!plainObj(q) || !Number.isFinite(q.pay) || q.pay < 0)
      delete w.gmQuests[id];
  // Door junk (next63): a junk raid internal'd .raid, junk
  // raid hits internal'd .raid attack; season/event stamps
  // years out never rotated. Only a door-shaped raid lives.
  if (w.raid !== null && w.raid !== undefined) {
    const r = w.raid;
    if (!plainObj(r) || typeof r.name !== 'string' || !r.name
        || !Number.isFinite(r.hp) || r.hp <= 0
        || !Number.isFinite(r.maxHp) || r.maxHp <= 0) w.raid = null;
    else {
      r.hp = Math.min(Math.floor(r.hp), Math.floor(r.maxHp));
      r.maxHp = Math.floor(r.maxHp);
      if (!plainObj(r.hits)) r.hits = {};
      for (const [id, dmg] of Object.entries(r.hits))
        if (!Number.isFinite(dmg) || dmg < 0) delete r.hits[id];
      if (typeof r.tier !== 'string') r.tier = 'Common';
      if (typeof r.icon !== 'string') r.icon = '🐲';
      r.level = intOf(r.level, 1, 100000);
    }
  } else w.raid = null;
  w.seasonAt = Number.isFinite(w.seasonAt) && w.seasonAt > 0
    && w.seasonAt <= now ? w.seasonAt : now;
  w.eventAt = Number.isFinite(w.eventAt) && w.eventAt > 0
    && w.eventAt <= now ? w.eventAt : now;
  const rng = peace.rng || Math.random;
  // Lazy auto-rotation: catch up whole intervals, log every turn.
  let guard = 0;
  while (now - w.seasonAt >= SEASON_MS && guard++ < 52) {
    w.seasonAt += SEASON_MS; w.season++; w.tick++;
    chronicle(w, `🍂 Season turns: ${seasonOf(w).name} — ${seasonOf(w).mod}`);
  }
  guard = 0;
  while (now - w.eventAt >= EVENT_MS && guard++ < 366) {
    w.eventAt += EVENT_MS;
    const idx = EVENTS.findIndex(e => e.id === w.event);
    w.event = EVENTS[(idx + 1) % EVENTS.length].id; w.tick++;
    chronicle(w, `🌍 Event: ${eventOf(w).name} — ${eventOf(w).desc}`);
    applyEventTurn(w, rng);
  }
  return w;
}
