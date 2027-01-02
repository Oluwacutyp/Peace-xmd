// Galaxy Season — original story-heist season beating the Septorch
// Season 3 benchmark shape: six Nigerian cities unlock on a staggered
// weekly timeline, each vault carries ONE real modifier, international
// vaults gate on level/pass, chapters drop weekly, shards collect,
// an Evidence Locker pool grows from failed fines and is breached by
// Galaxy Pass holders in Abuja. Dates are RELATIVE to the season start
// (db.settings.seasonStart, env PEACE_SEASON_START, else first use) —
// never hardcoded past dates. Every modifier shown is applied.
import { resolveForces } from './forces.js';
import { travelPlan, recordRegroup, regroupRefusal } from './regroup.js';
import { addFatigue, fatiguePenalty } from './geography.js';
import { addHeat, heatOf } from './connections.js';
import { recordLedger, treasuryPay } from './groupfocus.js';
// servercap25: live-tail law — finite, future, <=31d, no coercion.
const liveUntil=(v,now=Date.now())=>typeof v==='number'&&Number.isFinite(v)&&v>now&&v<=now+31*864e5?v:null;
const VAULT_NODE = { lagos: 'ikoyi', ibadan: 'ibadan', ph: 'ph', enugu: 'enugu', kano: 'kano', abuja: 'abuja' };
export const WEEK = 7 * 86400e3;
export const PASS_PRICE = 25_000_000; // in-game ₦, never real money
export const LOCKER_SEED = 100_000_000;
export const SHARD_SET_BONUS = 50_000_000;
export const WEAPON_IDS = new Set(['pistol','rifle','odm','nichirin','shadow','plasma','sarmat','tsar']);

export const CITIES = [
  { id: 'lagos', name: 'Lagos', epithet: 'Eko, City of Hustle', vault: 'Marina Star Vault',
    level: 1, unlockWeek: 0, defence: 100, loot: [400_000, 2_000_000],
    modifier: 'Go-slow: 10% chance the getaway sticks in traffic and the loot is lost.' },
  { id: 'ibadan', name: 'Ibadan', epithet: 'Brown Roof City', vault: 'Dugbe Star Treasury',
    level: 2, unlockWeek: 2, defence: 260, loot: [800_000, 3_500_000],
    modifier: 'Old walls: vault defence +20% against every raid.' },
  { id: 'ph', name: 'Port Harcourt', epithet: 'Garden City', vault: 'Oil Coast Star Vault',
    level: 3, unlockWeek: 3, defence: 420, loot: [1_200_000, 5_000_000],
    modifier: 'Oil money: 1.5× loot, but EFCC/FBI response is far hotter.' },
  { id: 'enugu', name: 'Enugu', epithet: 'Coal City', vault: 'Ngwo Hills Star Bank',
    level: 3, unlockWeek: 4, defence: 500, loot: [1_500_000, 6_000_000],
    modifier: "Oracle's riddle: the vault opens only for a correct answer." },
  { id: 'kano', name: 'Kano', epithet: 'Ancient City', vault: 'Kurmi Star Gold House',
    level: 4, unlockWeek: 5, defence: 700, loot: [2_500_000, 9_000_000],
    modifier: 'Caravan law: only a crew of 5+ gang members may raid.' },
  { id: 'abuja', name: 'Abuja', epithet: 'Centre of Unity', vault: 'Aso Star Reserve',
    level: 5, unlockWeek: 6, defence: 1000, loot: [4_000_000, 15_000_000],
    modifier: "Landlord's fortress: Galaxy Pass raids gain +25% loot and breach the Evidence Locker." },
];
export const INTL = [
  ['cotonou', 'Cotonou', 'Coastal Star Vault', 3], ['lome', 'Lomé', 'Harbour Star Reserve', 3],
  ['banjul', 'Banjul', 'River Mouth Star Vault', 3], ['accra', 'Accra', 'Gold Coast Star Reserve', 3],
  ['kigali', 'Kigali', 'Thousand Hills Star Reserve', 4], ['nairobi', 'Nairobi', 'Savannah Star Reserve', 5],
  ['cairo', 'Cairo', 'Nile Star Citadel', 6], ['casablanca', 'Casablanca', 'Atlas Star Bank', 6],
  ['joburg', 'Johannesburg', 'Sandton Star Vault', 6], ['london', 'London', 'Canary Star Vault', 9],
  ['dubai', 'Dubai', 'Palm Star Tower', 11], ['newyork', 'New York', 'Wall Street Star Federal', 14],
].map(([id, name, vault, level]) => ({ id, name, vault, level, intl: true,
  defence: 150 * level, loot: [600_000 * level, 2_200_000 * level],
  pass: id === 'dubai', modifier: id === 'dubai' ? 'Galaxy Pass required.' : `Level ${level}+ raiders only.` }));

export const CHAPTERS = [
  ['Prologue: The Night the Galaxy Fell',
   'A star-chart older than every bank in Lagos surfaced in a Marina locker, and six vaults lit up on it like wounds. Whoever holds all six shards reads the chart. The season begins with every crew in the country pretending they are not interested.'],
  ['Chapter 1: Eko No Dey Carry Last',
   'Lagos moves first, as Lagos always does. Convoys crawl through go-slow with vault gold in ordinary boots, and the Marina Star Vault learns that traffic is both shield and thief.'],
  ['Chapter 2: Brown Roof Secrets',
   'Ibadan opens its old walls and smiles. The Dugbe treasury has survived a century of clever men; its stones remember every trick, and the defence stands twenty percent taller for it.'],
  ['Chapter 3: Oil and Honey',
   'Port Harcourt pays in black honey — richer loot than anywhere, while the creek boys and the EFCC count your face.'],
  ['Chapter 4: The Oracle of Ngwo',
   'Enugu will not be forced. The Ngwo Hills vault answers only to wit: one riddle a week, and the hill keeps whatever pride you brought with you.'],
  ['Chapter 5: Caravan Law',
   'Kano respects numbers. No lone wolf crosses the Kurmi gate; five names on the caravan roll or the gold house does not even look up.'],
  ['Chapter 6: The Landlord of Aso',
   'Abuja, centre of unity, centre of the locker. Every fine ever paid by a failed raider sleeps in the Evidence Locker — and Galaxy Pass holders have just learned where the second door is.'],
  ['Chapter 7: Six Shards, One Sky',
   'The shards begin to hum when they near each other. Crews that laughed at collectibles in week one are now trading land for a Lagos shard and lying about it.'],
  ['Chapter 8 Finale: The Galaxy Opens',
   'The chart completes itself over Aso Rock: not a map to gold, but a door schedule. Season 2 begins wherever the door opens. Bring your shards.'],
];
const RIDDLES = [
  { q: 'I have cities but no houses, rivers but no water, forests but no trees. What am I?', answer: 'map' },
  { q: 'The more of me you take, the more you leave behind. What am I?', answer: 'footsteps' },
  { q: 'I speak without a mouth and hear without ears. What am I?', answer: 'echo' },
  { q: 'What has keys but opens no lock, space but no room?', answer: 'keyboard' },
  { q: 'I am always coming but never arrive. What am I?', answer: 'tomorrow' },
  { q: 'What runs but never walks, has a mouth but never talks?', answer: 'river' },
];
export const riddleFor = week => RIDDLES[Math.abs(week) % RIDDLES.length];

export function seasonStart(db, env = process.env) {
  const fromEnv = env.PEACE_SEASON_START ? Date.parse(env.PEACE_SEASON_START) : NaN;
  if (!db.settings.seasonStart && Number.isFinite(fromEnv)) db.settings.seasonStart = fromEnv;
  if (!db.settings.seasonStart) db.settings.seasonStart = Date.now(); // first use starts the season
  return db.settings.seasonStart;
}
export const seasonWeek = (db, nowMs = Date.now()) =>
  Math.max(0, Math.floor((nowMs - seasonStart(db)) / WEEK));
export const chapterAt = week => CHAPTERS[Math.min(week, CHAPTERS.length - 1)];
const dateOf = (db, week) => new Date(seasonStart(db) + week * WEEK)
  .toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Africa/Lagos' });
export const findVault = id => {
  const k = String(id || '').toLowerCase().replace(/[^a-z]/g, '');
  return [...CITIES, ...INTL].find(v => v.id === k ||
    v.name.toLowerCase().replace(/[^a-z]/g, '') === k);
};
export const lockerOf = db => (db.seasonLocker ??= LOCKER_SEED);

export function seasonMap(db, u, fmt, nowMs = Date.now()) {
  const week = seasonWeek(db, nowMs);
  const cityRows = CITIES.map(c => {
    const open = week >= c.unlockWeek;
    return `${open ? '🟢' : '🔒'} *${c.name}* (${c.epithet}) — ${open ? 'Open' : `Opens ${dateOf(db, c.unlockWeek)}`}\n   🏦 ${c.vault} (Lvl ${c.level}) | ⚖️ _${c.modifier}_` +
      (u.shards?.[c.id] ? ' 💎 shard held' : '');
  });
  const intlRows = INTL.map(v =>
    `✈️ *${v.name}* — 🏦 ${v.vault} (Lvl ${v.level}${v.pass ? '/Pass' : ''})`);
  const chapRows = CHAPTERS.map(([title], i) =>
    `${i < week ? '✅' : i === week ? '🔥' : '⏳'} *${dateOf(db, i)}:* ${title}`);
  return [
    '🗺️🌌 *GALAXY SEASON: COMPLETE STORY MAP* 🌌🗺️',
    '', '🇳🇬 *THE SIX NIGERIAN CITIES:*', ...cityRows,
    '', '🌍 *INTERNATIONAL VAULTS:*', ...intlRows,
    '', `📜 *CHAPTER TIMELINE (${dateOf(db, 0)} ➔ ${dateOf(db, CHAPTERS.length - 1)}):*`, ...chapRows,
    '', `🏁 *Season finale:* *${dateOf(db, CHAPTERS.length - 1)}* — ${CHAPTERS.at(-1)[0]}`,
    `📦 *Evidence Locker:* *${fmt(lockerOf(db))}* (failed fines feed it; Galaxy Pass Abuja raids breach it)`,
    `💎 Shards: ${CITIES.filter(c => u.shards?.[c.id]).length}/6 · 🎟️ Galaxy Pass: ${u.galaxyPass ? 'held' : `${fmt(PASS_PRICE)} in-game (.pass buy)`}`,
    '💥 _Raid with ```.heist <city>``` · story: ```.lore``` · shards: ```.shards```_',
  ].join('\n');
}

export function loreText(db, nowMs = Date.now()) {
  const week = seasonWeek(db, nowMs);
  const [title, body] = chapterAt(week);
  const next = week + 1 < CHAPTERS.length
    ? `\n⏳ Next: *${CHAPTERS[week + 1][0]}* — ${dateOf(db, week + 1)}` : '\n🏁 Finale reached — the Galaxy opens.';
  return `📜🌌 *GALAXY SEASON — ${title}* (week ${week + 1})\n\n${body}${next}\n\n🗺️ Full map: .season · Raid: .heist <city>`;
}

export function shardsText(u, fmt) {
  const held = CITIES.filter(c => u.shards?.[c.id]);
  const missing = CITIES.filter(c => !u.shards?.[c.id]);
  return `💎🌌 *YOUR GALAXY SHARDS (${held.length}/6)*\n` +
    CITIES.map(c => `${u.shards?.[c.id] ? '💎' : '⬜'} ${c.name} shard — ${c.vault}`).join('\n') +
    (missing.length
      ? `\nMissing: ${missing.map(c => c.name).join(', ')}. First successful raid on a city always drops its shard.`
      : u.shardClaimed ? '\n🏆 Set complete, bonus already claimed.'
      : `\n🏆 Set complete! Claim ${fmt(SHARD_SET_BONUS)}: .shards claim`);
}

// One heist attempt. Returns {text, buttons} — all state mutation here,
// honest: gates refuse BEFORE cooldown is burned; shown math = applied.
export function heistAttempt({ db, u, vault, answer, crewSize, power, rng, fmt, gang = null, nowMs = Date.now() }) {
  const week = seasonWeek(db, nowMs);
  const R = (text, buttons = ['.season', '.lore', '.shards']) => ({ text, buttons });
  if (!vault) return R('🏦 *Heist where?* ```.heist lagos``` · ibadan · ph · enugu · kano · abuja · intl: accra, london, dubai…\nFull map: .season');
  if (!vault.intl && week < vault.unlockWeek)
    return R(`🔒 *${vault.name}* opens ${dateOf(db, vault.unlockWeek)} (week ${vault.unlockWeek + 1}). Open now: ${CITIES.filter(c => week >= c.unlockWeek).map(c => c.name).join(', ')}.`);
  if (u.level < vault.level)
    return R(`🔒 *${vault.vault}* needs level ${vault.level}+ raiders — you are level ${u.level}. Earn XP: .work .daily .math, then return.`);
  if (vault.pass && !u.galaxyPass)
    return R(`🎟️ *${vault.vault}* is Galaxy Pass only. Pass is ${fmt(PASS_PRICE)} in-game: .pass buy (wallet ${fmt(u.wallet)}).`);
  if (vault.id === 'kano' && crewSize < 5)
    return R(`🐪 *Caravan law:* Kano needs a crew of 5+ gang members — yours is ${crewSize}. Build one: .gang create <name>, friends .gang join <id>.`);
  if (vault.id === 'enugu') {
    const riddle = riddleFor(week);
    if (!answer)
      return R(`🔮 *The Oracle of Ngwo riddle:* “${riddle.q}”\nAnswer with .heist enugu <answer> — one word. Asking costs nothing.`);
    if (String(answer).toLowerCase() !== riddle.answer)
      return R('🔮 *Wrong.* The Oracle keeps the vault shut. Re-read the riddle: .heist enugu');
  }
  const armed = Object.entries(u.items || {}).some(([id, q]) => q > 0 && WEAPON_IDS.has(id));
  if (!armed) return { text: `🔫 *${vault.vault} needs a weapon.* Unarmed crews get turned away at the door. Buy one, then raid:`, buttons: [{ label: '🔫 Buy Pistol', id: '.buy pistol' }, { label: '🛒 Weapons', id: '.shop weapons' }, { label: '🗺️ Season Map', id: '.season' }] };
  if ((u.ammo || 0) <= 0) return { text: `🔫 *Out of ammo.* ${vault.vault} will not wait while you reload with wishes. Restock, then raid:`, buttons: [{ label: '🧨 Buy Ammo', id: '.buy ammo' }, { label: '🛒 Weapons', id: '.shop weapons' }, { label: '💰 Wallet', id: '.wallet' }] };
  // Anti-spam without flat 20/120m locks: first two rapid crimes
  // free (heat/forces), then regroup ladder 4/5/16 + return run
  // from the vault city at troop speed. Refused before ammo burns.
  { const rr = regroupRefusal(u, nowMs); if (rr) return R(rr, ['.trainall', '.season', '.deposit all']); }
  const watched = !!liveUntil(u.watchlist?.until, nowMs);
  const heistTravel = travelPlan(u, vault.id);
  const heistRegroup = recordRegroup(u, { kind: 'heist', travelMin: heistTravel.travelMin, nowMs });
  u.last.heist = nowMs; u.ammo--; // one charge per raid attempt
  const heatBox = gang || u;
  heatBox.heat = Math.max(0, (heatBox.heat || 0) - Math.floor((nowMs - (heatBox.heatAt || nowMs)) / 3600e3));
  heatBox.heatAt = nowMs;
  heatOf(u); // player heat reconciled with Galaxy bounty/chaos
  const heatPenalty = Math.min(0.3, Math.max(heatBox.heat, u.heat || 0) / 300); // continuous: every raid heats the response
  const defence = Math.round(vault.defence * (vault.id === 'ibadan' ? 1.2 : 1));
  const chance = Math.min(0.85, Math.max(0.1, 0.25 + power / (power + defence) - heatPenalty - fatiguePenalty(u) * 0.5));
  addFatigue(u, 18);
  if (rng() >= chance) {
    u.losses++; heatBox.heat = Math.min(100, heatBox.heat + 2); addHeat(u, 2);
    const f = resolveForces({ u, heat: heatBox.heat, stakes: vault.loot[0], rng, fmt, success: false, node: VAULT_NODE[vault.id] });
    if (f.heatAfter != null) heatBox.heat = f.heatAfter;
    db.seasonLocker = lockerOf(db) + f.fine + f.seized;
    if (f.fine + f.seized > 0) recordLedger(db, { kind: 'seizure',
      from: u.id || 'heist', to: 'treasury:locker',
      amount: f.fine + f.seized, detail: 'heist fine/seizure to locker' });
    return R(`🚔 *${vault.vault} held.* Defence ${defence.toLocaleString()} vs your power ${power.toLocaleString()} (${Math.round(chance * 100)}% raid chance).\n${f.text}${watched ? '\n👁️ *Watchlist tail:* SWAT was pre-positioned — intercept included your surveillance.' : ''}\n🔥 ${gang ? 'Clan' : 'Your'} heat ${heatBox.heat}/100 · ammo left ${u.ammo} · Evidence Locker ${fmt(db.seasonLocker)}. \n${heistTravel.text}\n${heistRegroup.text}\nTrain: .trainall · gear: .quicktrade`);
  }
  if (vault.id === 'lagos' && rng() < 0.10) {
    u.losses++; heatBox.heat = Math.min(100, heatBox.heat + 3); addHeat(u, 3);
    return R(`🚦 *Go-slow!* 🔥 ${gang ? 'Clan' : 'Your'} heat ${heatBox.heat}/100 · ammo left ${u.ammo}. The vault cracked, then Lagos traffic swallowed the getaway — loot lost, crew scattered. No fine; pride only.\n${heistTravel.text}\n${heistRegroup.text}`);
  }
  let loot = Math.round(vault.loot[0] + rng() * (vault.loot[1] - vault.loot[0]));
  const notes = [];
  if (vault.id === 'ph') { loot = Math.round(loot * 1.5); notes.push('oil money ×1.5 applied, forces response hotter'); }
  let lockerShare = 0;
  if (vault.id === 'abuja' && u.galaxyPass) {
    loot = Math.round(loot * 1.25); notes.push('Galaxy Pass bonus +25% applied');
    lockerShare = Math.round(lockerOf(db) * 0.05); // debited only if escape succeeds
  }
  heatBox.heat = Math.min(100, heatBox.heat + 5); addHeat(u, 5);
  const f = resolveForces({ u, heat: vault.id === 'ph' ? Math.min(100, heatBox.heat + 25) : heatBox.heat,
    stakes: loot, rng, fmt, success: true, node: VAULT_NODE[vault.id] });
  if (f.heatAfter != null) heatBox.heat = f.heatAfter;
  loot = Math.round(loot * f.lootKeptPct / 100);
  if (loot <= 0) lockerShare = 0; // seized/arrested: locker + shard survive confiscation no more
  else if (lockerShare) { db.seasonLocker -= lockerShare;
    notes.push(`Evidence Locker breached +${fmt(lockerShare)} (pool now ${fmt(db.seasonLocker)})`); }
  if (f.fine + f.seized) db.seasonLocker = lockerOf(db) + f.fine + f.seized;
  // Vault loot debits the system reserve — solvency-honest, no mint.
  const lootPay = treasuryPay(db, loot, { kind: 'loot', to: u.id || 'heist',
    detail: `vault heist ${vault.id}` });
  loot = lootPay.paid;
  if (lootPay.reduced) notes.push(`treasury reduced loot to ${fmt(loot)}`);
  if (lockerShare > 0) recordLedger(db, { kind: 'loot',
    from: 'treasury:locker', to: u.id || 'heist', amount: lockerShare,
    detail: 'evidence locker breach' });
  if (f.fine + f.seized > 0) recordLedger(db, { kind: 'seizure',
    from: u.id || 'heist', to: 'treasury:locker',
    amount: f.fine + f.seized, detail: 'heist escape fine/seizure' });
  const walletShare = Math.round(loot * 0.7), vaultShare = loot - walletShare;
  u.wallet += walletShare + lockerShare; u.bank += vaultShare; u.wins++;
  u.shards ??= {};
  let shardNote = '';
  if (loot > 0 && !vault.intl && !u.shards[vault.id]) {
    u.shards[vault.id] = 1;
    shardNote = `\n💎 *${vault.name} shard claimed* (${CITIES.filter(c => u.shards[c.id]).length}/6) — .shards`;
  } else if (loot > 0 && !vault.intl && rng() < 0.3) {
    shardNote = `\n💎 Shard drop rolled (30% repeat chance): duplicate ${vault.name} shard melted into the set glow (${CITIES.filter(c => u.shards[c.id]).length}/6).`;
  } else if (loot > 0 && vault.intl && rng() < 0.2) {
    const week = Math.floor((nowMs - (db.settings?.seasonStart || nowMs)) / WEEK);
    const missing = CITIES.filter(c => !u.shards[c.id] && c.unlockWeek <= week); // no locked-city shard smuggle
    if (missing.length) {
      const got = missing[Math.floor(rng() * missing.length)];
      u.shards[got.id] = 1;
      shardNote = `\n💎 Smuggled home: *${got.name} shard* (${CITIES.filter(c => u.shards[c.id]).length}/6) — .shards`;
    }
  }
  return { ...R(`🏦💥 *${vault.vault} BREACHED!* Loot ${fmt(loot)}${lockerShare ? ` + locker ${fmt(lockerShare)}` : ''} · defence ${defence.toLocaleString()} vs power ${power.toLocaleString()} (${Math.round(chance * 100)}%${heatPenalty ? `, heat -${Math.round(heatPenalty*100)}%` : ''})${notes.length ? `\n⚖️ ${notes.join(' · ')}` : ''}\n💎 Diamonds split: wallet +${fmt(walletShare)} (70%) · vault/bank +${fmt(vaultShare)} (30%)${shardNote || '\n💎 Story shard: first clear drops it guaranteed, repeats 30%.'}\n🔥 ${gang ? 'Clan' : 'Your'} heat ${heatBox.heat}/100 · 🧨 ammo left ${u.ammo} · 💰 Wallet: ${fmt(u.wallet)} · 🏦 Bank: ${fmt(u.bank)} \n${heistTravel.text}\n${heistRegroup.text}\n${f.text}${watched ? '\n👁️ *Watchlist tail:* you raided under surveillance — response was pre-positioned.' : ''}`,
    ['.season', '.shards', '.wallet']), ok: true };
}
