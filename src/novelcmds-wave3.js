// Novel wave-3 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): higherworld, guildboard, settlementbuild, beasttide, pillpoison, petbreed, factionwar, reincarnate.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
// Late-bound refs (defined by later waves in the monolith,
// bound once at monolith load end): IMMORTAL_SECTS, inheritedTalent, repairBuilding.
let IMMORTAL_SECTS, inheritedTalent, repairBuilding;
export function bindNovelWave3Late(v) { IMMORTAL_SECTS = v.IMMORTAL_SECTS; inheritedTalent = v.inheritedTalent; repairBuilding = v.repairBuilding; }
export function registerNovelWave3(cmd, deps) {
  const { C, CITIZEN_TIERS, capStat, citizenTier, guildGrade, worldStage, DAY, GUILD_GRADES, HIGHER_FACTIONS, PET_BRANCHES, R, REALMS, REGIONS, WORLD_STAGES, bodyPower, buildingCondition, crystalGate, decayBuildings, decreeActive, effectiveBuilding, energyWall, ensureJ, ensureNovel, expYield, fmt, gainQi, jPower, legacyGate, mutationBonus, noteCleansing, pactActive, petXpGate, riteGate, scarRegion, spendEnergy, statCapFor, tideScarLevel, vendettaActive, world } = deps;
// ── Wave 3: the world after the gate ─────────────────────────────────────
// Higher-world regions behind the opened ascension gate, guild quest board
// graded by the lagging tag, settlement buildings bought with citizen
// points, beast-tide defense scaled by world evolution, pill impurity /
// poison + detox, pet breeding into second-generation branches, higher-
// faction wars over spirit trees, reincarnation / legacy heir on death.
// All composed into wave 1+2 state. VIP dormant, gear combat-only (guild
// board and faction wars grade the body), body levels.
const petServantPower = j => j.servants.filter(s => s.pet || s.offspring)
  .reduce((sum, s) => sum + s.power, 0);

// ── Higher-world regions (behind the opened ascension gate) ──────────────
const HIGHER_REGIONS = {
  jadeheaven: { name: 'Jade Heaven Steps', realm: 5, danger: 8, loot: 'stones',
    desc: 'Stairs of green jade climbing into cloud. Immortals leave footprints; thieves leave none.' },
  starfall: { name: 'Starfall Immortal Sea', realm: 7, danger: 10, loot: 'crystals',
    desc: 'A sea of fallen stars. Crystal beasts swim where constellations drowned.' },
  shatteredvoid: { name: 'Shattered Void Marches', realm: 9, danger: 12, loot: 'ore',
    desc: 'Reality cracked here and never healed. Void ore grows in the fractures.' },
  primordial: { name: 'Primordial Dao Ruins', realm: 10, danger: 14, loot: 'herbs',
    desc: 'Ruins older than the first sect. Dao herbs root in the bones of gods.' },
};
cmd('higherworld', 'Higher-world regions beyond the ascension gate: travel, explore, return', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx);
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'travel') {
    const id = (ctx.args[1] || '').toLowerCase(), r = HIGHER_REGIONS[id];
    if (!r) return R('Usage: .higherworld travel <' + Object.keys(HIGHER_REGIONS).join('|') + '>');
    if (!w.gateOpen)
      return R(`🌌 The world gate is sealed — the higher world is a rumour until the first ascension opens it (.ascension claim at Immortal Ascension). Nobody crosses early. Not even you.`);
    if (j.realm < r.realm)
      return R(`🌌 *${r.name}* would unmake a ${REALMS[j.realm]} body — it demands ${REALMS[r.realm]}. The gate is open; the regions still grade the body, and gear does not count.`);
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Cross');
    n.higherRegion = id;
    const first = !n.higherVisits[id];
    n.higherVisits[id] = (n.higherVisits[id] || 0) + 1;
    if (first) n.fame += 3;
    return R(`🌌✨ Through the gate ${w.firstAscendant} opened, into *${r.name}* (danger ${'💀'.repeat(Math.min(7, r.danger - 7))}). ${r.desc}${first ? '\nFirst crossing — fame +3. The higher world knows your name now.' : ''}\nExplore: .higherworld explore · home: .higherworld return`,
      ['.higherworld explore', '.higherworld return']);
  }
  if (sub === 'return' || sub === 'home') {
    if (!n.higherRegion) return R('You are already in the lower world. .higherworld');
    const left = HIGHER_REGIONS[n.higherRegion].name; n.higherRegion = null;
    return R(`🌌 You descend from ${left} to ${REGIONS[j.region].name}. The gate stays open behind you — that is what the first ascension bought everyone.`, ['.higherworld', '.explore']);
  }
  if (sub === 'explore') {
    if (!n.higherRegion) return R('Cross first: .higherworld travel <region> (gate must stand open).', ['.higherworld']);
    const r = HIGHER_REGIONS[n.higherRegion];
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Higher-world regions beyond the ascension gate');
    const foe = Math.round(r.danger * 90 * (0.7 + ctx.peace.rng() * 0.6));
    const mine = jPower(ctx.u) * (0.75 + ctx.peace.rng() * 0.6);
    if (mine <= foe) {
      j.injury = (j.injury || 0) + 1;
      return R(`💀 The ${r.name} rejects you — foe ${foe} vs your ${jPower(ctx.u)}. The higher world expels rather than kills: injury +1, pride scattered. Grow the body, return.`, ['.higherworld explore', '.cultivate']);
    }
    const stones = r.danger * 8, cores = r.danger;
    let crystals = 1 + Math.floor(r.danger / 4);
    const controlled = n.immortalSect.id
      && world(ctx).nativeControl?.[n.higherRegion] === n.immortalSect.id;
    if (controlled) crystals += 1; // your sect holds this ground (.nativewar)
    j.stones += stones; j.cores += cores; n.beastCrystals += crystals;
    if (r.loot === 'ore') j.mats.ore += 4; if (r.loot === 'herbs') j.mats.herbs += 6;
    const qi = expYield(j, r.realm, r.danger * 20); gainQi(ctx.u, qi);
    const native = n.immortalSect.id && IMMORTAL_SECTS[n.immortalSect.id]?.region === n.higherRegion;
    if (native) n.immortalSect.merit += 5; // native sect notices service on its own ground
    return R(`🌌⚔️ *${r.name} yields:* +${stones} stones, +${cores} cores, +${crystals} beast crystals${r.loot === 'ore' ? ', +4 void ore' : r.loot === 'herbs' ? ', +6 dao herbs' : ''}${qi ? `, +${qi} qi` : ', +0 qi (weak prey)'}. Higher loot for a higher body.${native ? ` Native sect merit +5 (${n.immortalSect.merit}).` : ''}${controlled ? ' Your sect controls this region: +1 crystal.' : ''}`, ['.higherworld explore', '.beastcrystal']);
  }
  return R(`🌌 *HIGHER WORLD* — gate ${w.gateOpen ? `OPEN (first ascendant ${w.firstAscendant})` : 'SEALED — first ascension opens it (.ascension)'}` +
    `${n.higherRegion ? ` · you stand in *${HIGHER_REGIONS[n.higherRegion].name}*` : ` · you are in the lower world (${REGIONS[j.region].name})`}\n` +
    Object.entries(HIGHER_REGIONS).map(([id, r]) =>
      `${n.higherRegion === id ? '📍' : w.gateOpen && j.realm >= r.realm ? '▫️' : '🔒'} .higherworld travel ${id} — ${r.name} · demands ${REALMS[r.realm]} · loot ${r.loot}. ${r.desc}`).join('\n') +
    `\nExplore there: .higherworld explore · descend: .higherworld return`,
    ['.higherworld travel jadeheaven', '.ascension', '.worldevo']);
}, ['higherregions', 'upperworld']);

// ── Guild quest board graded by the lagging tag ──────────────────────────
const GUILD_QUESTS = {
  F: ['Clear the cellar spirit rats', 120, 60000, 3, 0],
  E: ['Escort herb gatherers past wolf country', 300, 120000, 6, 1],
  D: ['Break the bandit toll on the Bamboo road', 650, 250000, 10, 2],
  C: ['Slay the Ironhide Boar King\'s mate', 1200, 500000, 16, 3],
  B: ['Purge the Ghost Market counterfeit ring', 2100, 900000, 24, 5],
  A: ['Hunt the manufactured beast-human pack', 3400, 1600000, 36, 7],
  S: ['Face the Abyss Court\'s drowned general', 5500, 3000000, 55, 9],
};
const guildQuestUnlocked = (tag, grade) =>
  GUILD_GRADES.findIndex(([g]) => g === (tag || 'F')) >= GUILD_GRADES.findIndex(([g]) => g === grade);
cmd('guildboard', 'Guild quest board: quests unlock by your lagging tag, not real power', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const tag = n.guildTag || 'F', real = guildGrade(bodyPower(ctx.u));
  if (sub === 'take') {
    const grade = (ctx.args[1] || '').toUpperCase(), q = GUILD_QUESTS[grade];
    if (!q) return R('Usage: .guildboard take <F|E|D|C|B|A|S>');
    if (!guildQuestUnlocked(n.guildTag, grade))
      return R(`🏷️🔒 *${grade}-rank quest locked.* The board reads your tag (*${tag}-rank*), not your body (${real}-rank real power). The guild trusts paper — raise the tag one grade per assessment: .guildtag assess. That lag is the law of the board.`,
        ['.guildtag assess', '.guildboard']);
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Guild quest board');
    const [title, foe, pay, cores, foeTier] = q;
    const idx = GUILD_GRADES.findIndex(([g]) => g === grade);
    const mine = Math.round(bodyPower(ctx.u) * (0.85 + ctx.peace.rng() * 0.3)); // body proof: gear stays home
    if (mine <= foe) {
      j.injury = (j.injury || 0) + 1;
      return R(`🏷️💀 *${title}* — failed. Your body ${mine} vs foe ${foe} (gear does not count on guild paper). Injury +1, no pay. Train the body or take a lower grade.`, ['.guildboard', '.cultivate']);
    }
    ctx.u.wallet += pay; j.cores += cores;
    const qi = expYield(j, foeTier, 30 + idx * 40); gainQi(ctx.u, qi);
    const merit = (idx + 1) * 5, citizen = 2 + idx;
    n.guildMerit += merit; n.guildQuestsDone++;
    n.citizen.pts += citizen; n.citizen.lifetime += citizen;
    return R(`🏷️✅ *${grade}-rank quest complete: ${title}.* Body ${mine} vs foe ${foe}.\n+${fmt(pay)} · +${cores} cores${qi ? ` · +${qi} qi` : ' · +0 qi (weak prey)'} · guild merit +${merit} (${n.guildMerit}) · citizen pts +${citizen}. The tag may lag; the record grows.`,
      ['.guildboard', '.guildtag assess']);
  }
  return R(`🏷️ *GUILD QUEST BOARD* — your tag *${tag}-rank*${n.guildTag ? '' : ' (unassessed: F trial only — .guildtag assess)'} · real body ${real}-rank · guild merit ${n.guildMerit} · done ${n.guildQuestsDone}\n` +
    Object.entries(GUILD_QUESTS).map(([grade, [title, foe, pay, cores]]) =>
      `${guildQuestUnlocked(n.guildTag, grade) ? '▫️' : '🔒'} .guildboard take ${grade} — [${grade}] ${title} · foe ${foe} · ${fmt(pay)} + ${cores} cores`).join('\n') +
    `\nThe board grades by the *lagging tag*, never real power, and quests test the body — gear stays home.`,
    ['.guildboard take ' + tag, '.guildtag assess']);
}, ['guildquests', 'adventurerboard']);

// ── Settlement buildings bought with citizen points ──────────────────────
const BUILDINGS = {
  wall: ['🧱', 'Settlement Wall', 'Beast-tide defense: +60 damage per defender per level (.beasttide)'],
  market: ['🏮', 'Spirit Market', 'Citizen stipend +10% per level (.settlement claim)'],
  shrine: ['⛩️', 'Ancestral Shrine', 'Settlement service returns +5 qi per level (.settlement serve)'],
  academy: ['📚', 'Comprehension Academy', 'Enlightenment tablet +2% per level (.enlighten)'],
};
const buildingCost = level => 30 * (level + 1); // citizen pts, level = current
cmd('settlementbuild', 'Settlement buildings/upgrades: spend citizen points, shared by the region', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region, town = (w.buildings[region] ??= {});
  if (sub === 'build' || sub === 'upgrade') {
    const id = (ctx.args[1] || '').toLowerCase(), b = BUILDINGS[id];
    if (!b) return R('Usage: .settlementbuild build <' + Object.keys(BUILDINGS).join('|') + '>');
    const level = town[id] || 0;
    if (level >= 5) return R(`${b[0]} *${b[1]}* stands at Lv5 — the settlement can hold no grander.`);
    if (citizenTier(n.citizen.lifetime) < 1)
      return R('Visitors do not raise buildings. Become a Resident first (20 lifetime citizen pts): .settlement serve');
    const cost = buildingCost(level);
    if (n.citizen.pts < cost)
      return riteGate(j, `${b[1]} Lv${level} → Lv${level + 1} (lifetime ${n.citizen.lifetime} — tier never drops)`,
        `.settlementbuild build ${id}`, [{ label: 'citizen points', kind: 'citizen', have: n.citizen.pts, need: cost }], n);
    if (!spendEnergy(j, 10)) return energyWall(ctx, j, 10, 'Raise timbers');
    n.citizen.pts -= cost; town[id] = level + 1; town[id + 'By'] = ctx.u.name;
    n.fame += 2;
    w.chronicle2.unshift(`🏘️ ${REGIONS[region].name} ${b[1]} raised to Lv${level + 1} by ${ctx.u.name}`);
    return R(`🏘️🔨 *${b[0]} ${b[1]} Lv${level + 1} raised in ${REGIONS[region].name}!* Spent ${cost} citizen points (${n.citizen.pts} left, lifetime ${n.citizen.lifetime} — your ${CITIZEN_TIERS[citizenTier(n.citizen.lifetime)][0]} tier holds). Fame +2.\nEffect: ${b[2]}. The whole region lives in what you built.`,
      ['.settlementbuild', '.settlement', '.beasttide']);
  }
  if (sub === 'repair') return repairBuilding(ctx, (ctx.args[1] || '').toLowerCase());
  return R(`🏘️ *SETTLEMENT BUILDINGS — ${REGIONS[region].name}* · your citizen pts ${n.citizen.pts} spendable / ${n.citizen.lifetime} lifetime (${CITIZEN_TIERS[citizenTier(n.citizen.lifetime)][0]})${w.mayors[region]?.mayor ? ` · mayor ${w.mayors[region].mayorName}` : ''}\n` +
    Object.entries(BUILDINGS).map(([id, [icon, label, effect]]) => {
      const level = town[id] || 0, condition = buildingCondition(w, region, id);
      return `${icon} .settlementbuild build ${id} — ${label} Lv${level}/5${level < 5 ? ` · next ${buildingCost(level)} citizen pts` : ' · MAX'}${level ? ` · condition ${condition}${condition < 50 ? ' ⚠️ half effect — .settlementbuild repair ' + id : ''}` : ''}${town[id + 'By'] ? ` · raised by ${town[id + 'By']}` : ''}\n   ${effect}`;
    }).join('\n') +
    `\nBuildings are shared by the region and bought with citizen points — serving the town literally builds it. Beast tides decay them; repair after: .settlementbuild repair <id> · mayor: .mayor`,
    ['.settlementbuild build wall', '.settlement serve', '.mayor']);
}, ['buildtown', 'townbuild']);

// ── Beast-tide defense scaled by world-evolution stage ───────────────────
const beastTideHp = stage => 600 * (stage + 1) + stage * 400;
cmd('beasttide', 'Beast-tide defense event: the evolved world sends a stronger tide', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const stage = worldStage(w.worldQi);
  if (sub === 'start') {
    if (w.beastTide) return R(`🌊 A beast tide already breaks on ${REGIONS[w.beastTide.region].name} (${w.beastTide.hp}/${w.beastTide.maxHp} HP). Defend: .beasttide defend`);
    const hp = beastTideHp(stage), scar = tideScarLevel(w, j.region);
    w.beastTide = { region: j.region, stage, hp, maxHp: hp, waves: stage + 2,
      pool: Math.round(200000 * (stage + 1) * (1 + scar * 0.1)), // scarred land draws richer beasts
      defenders: {}, names: {}, startedBy: ctx.from, at: Date.now() };
    w.chronicle2.unshift(`🌊 Beast tide (world stage ${WORLD_STAGES[stage][0]}) breaks on ${REGIONS[j.region].name}`);
    return R(`🌊🐺 *BEAST TIDE — ${REGIONS[j.region].name}!* World evolution stage *${WORLD_STAGES[stage][0]}* sends ${stage + 2} waves: tide HP ${hp}, reward pool ${fmt(w.beastTide.pool)} split by contribution.\nThe richer the world's qi, the hungrier its beasts. Everyone defend: .beasttide defend (15 energy) — settlement wall adds damage.`,
      ['.beasttide defend', '.settlementbuild']);
  }
  if (!w.beastTide)
    return R(`🌊 *BEAST TIDE* — no tide running. World stage *${WORLD_STAGES[stage][0]}* (world qi ${w.worldQi}): a tide now would carry ${beastTideHp(stage)} HP, ${stage + 2} waves, pool ${fmt(200000 * (stage + 1))}. Tides repelled so far: ${w.tidesRepelled}.\nRaise one: .beasttide start · feed the world and it scales: .worldevo feed`,
      ['.beasttide start', '.worldevo']);
  const tide = w.beastTide;
  if (sub === 'defend') {
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Beast-tide defense event');
    const wall = effectiveBuilding(w, tide.region, 'wall');
    const watch = decreeActive(w, tide.region)?.id === 'wallwatch' ? 80 : 0;
    const damage = Math.round((bodyPower(ctx.u) + petServantPower(j) + wall * 60 + watch)
      * (1 + mutationBonus(n, tide.region)) * (0.9 + ctx.peace.rng() * 0.2));
    tide.hp -= damage;
    tide.defenders[ctx.from] = (tide.defenders[ctx.from] || 0) + damage;
    tide.names[ctx.from] = ctx.u.name;
    const cores = 2 + tide.stage; j.cores += cores;
    const qi = expYield(j, tide.stage + 1, 25 + tide.stage * 20); gainQi(ctx.u, qi);
    if (tide.hp > 0)
      return R(`🌊⚔️ You hold the ${REGIONS[tide.region].name} wall: *${damage} damage*${wall ? ` (wall Lv${wall} +${wall * 60})` : ''} · tide ${tide.hp}/${tide.maxHp} HP · +${cores} cores${qi ? ` · +${qi} qi` : ''}. Your contribution ${tide.defenders[ctx.from]}. Keep defending: .beasttide defend`,
        ['.beasttide defend', '.beasttide']);
    // Tide broken: pool split by contribution, citizenship for every defender.
    const rows = Object.entries(tide.defenders).sort((a, b) => b[1] - a[1]);
    const total = rows.reduce((sum, [, d]) => sum + d, 0);
    const citizen = 10 + tide.stage * 5;
    for (const [id, dmg] of rows) {
      const u = ctx.peace.db.users[id]; if (!u) continue;
      u.wallet += Math.round(tide.pool * dmg / total);
      const dn = ensureNovel(u);
      dn.citizen.pts += citizen; dn.citizen.lifetime += citizen;
      dn.beastCrystals += 1; dn.fame += 3;
    }
    w.tidesRepelled++;
    // The tide leaves marks: buildings decay, the region is tide-scarred.
    const decayed = decayBuildings(w, tide.region, 25);
    const scar = scarRegion(w, tide.region);
    w.chronicle2.unshift(`🌊 Beast tide repelled at ${REGIONS[tide.region].name} by ${rows.map(([id]) => tide.names[id]).join(', ')}`);
    const summary = rows.map(([id, dmg]) =>
      `${tide.names[id]} ${dmg} dmg → ${fmt(Math.round(tide.pool * dmg / total))}`).join(' · ');
    w.beastTide = null;
    return R(`🌊🏆 *BEAST TIDE REPELLED at ${REGIONS[tide.region].name}!* Final blow ${damage}. Pool split by contribution: ${summary}.\nEvery defender: +${citizen} citizen pts, +1 beast crystal, fame +3. Tides repelled: ${w.tidesRepelled}. The evolved world tests what it feeds.\n🩹 Aftermath: ${REGIONS[tide.region].name} is tide-scarred Lv${scar} (service halved until cleansed: .tideboss cleanse)${decayed.length ? ` · buildings decayed (${decayed.join(' · ')}) — repair: .settlementbuild repair <id>` : ''}. Its boss still circles: .tideboss summon`,
      ['.tideboss summon', '.settlementbuild', '.worldevo']);
  }
  const rows = Object.entries(tide.defenders).sort((a, b) => b[1] - a[1]);
  return R(`🌊 *BEAST TIDE LIVE — ${REGIONS[tide.region].name}* · stage ${WORLD_STAGES[tide.stage][0]} · ${tide.waves} waves · HP ${tide.hp}/${tide.maxHp} · pool ${fmt(tide.pool)}\nDefenders: ${rows.map(([id, d]) => `${tide.names[id]} ${d}`).join(' · ') || 'none yet — the wall is empty'}\nDefend: .beasttide defend (15 energy; body + pet + settlement wall)`,
    ['.beasttide defend']);
}, ['tidedefense', 'tiderepel']);

// ── Pill impurity / poison + detox ───────────────────────────────────────
const PILL_IMPURITY_FACTOR = { mortal: 1, spirit: 1.2, earth: 1.5, heaven: 1.9, saint: 2.4 };
const impurityGain = pill =>
  Math.round((100 - pill.purity) / 4 * (PILL_IMPURITY_FACTOR[pill.tier] || 1));
const impurityBand = impurity =>
  impurity >= 110 ? '☠️ SEVERE PILL POISON' : impurity >= 70 ? '☠️ PILL POISONED'
    : impurity >= 30 ? '🌫️ cloudy meridians' : '✨ clean meridians';
cmd('pillpoison', 'Pill impurity/poison: cloudy pills cloud you — detox before breakthrough', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'detox') {
    if (n.impurity <= 0) return R('✨ Meridians already clean. No detox needed — brew purer: .pillforge');
    if (j.mats.herbs < 8 || j.stones < 30)
      return riteGate(j, 'The detox rite (poison does not negotiate)', '.pillpoison detox', [
        { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 8 },
        { label: 'stones', kind: 'stones', have: j.stones, need: 30 }]);
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Pill impurity/poison');
    j.mats.herbs -= 8; j.stones -= 30;
    n.impurity = Math.max(0, n.impurity - 45); n.detoxes++;
    const cleansed = noteCleansing(n);
    j.injury = Math.max(0, (j.injury || 0) - 1);
    return R(`🪷🧪 *DETOX complete.* Black impurity sweats out of your pores: impurity → ${n.impurity} (${impurityBand(n.impurity)}), injury eased. Detoxes ${n.detoxes}.${cleansed} Purer pills poison less: .pillforge · purify: .beastcrystal sink pill`,
      ['.pillpoison', '.pillforge']);
  }
  if (sub === 'vent') {
    if (n.impurity <= 0) return R('✨ Nothing to vent. Meridians clean.');
    if (!spendEnergy(j, 25)) return energyWall(ctx, j, 25, 'Pill impurity/poison');
    const scattered = Math.round(j.qi * 0.05); j.qi -= scattered;
    n.impurity = Math.max(0, n.impurity - 15);
    return R(`🌬️ You vent impurity through your pores: -15 impurity (now ${n.impurity}), qi scattered -${scattered}. The poor cultivator's detox — herbs are kinder (.pillpoison detox).`, ['.pillpoison detox']);
  }
  const penalty = Math.min(15, Math.round(n.impurity / 10));
  return R(`🧪 *PILL IMPURITY — ${n.impurity}* · ${impurityBand(n.impurity)} · breakthrough chance -${penalty}% until cleansed\n` +
    `Every graded pill leaves its impurity behind: gain scales with (100 − purity) × tier — a cloudy Saint pill poisons hardest. Purity is not decoration.\n` +
    `Bands: <30 clean · 30–69 cloudy · 70–109 poisoned · 110+ severe.\nDetox: .pillpoison detox (8 herbs + 30 stones, -45) · vent: .pillpoison vent (25 energy, -15, qi scatters) · held pills: ${n.gradedPills.map(p => `${p.tier} ${p.purity}%`).join(' · ') || 'none'}`,
    ['.pillpoison detox', '.pillforge', '.breakthrough']);
}, ['detox', 'impurity']);

// ── Pet breeding: second-generation branches ─────────────────────────────
const GEN2_FORMS = {
  'swift+swift': 'Tempest Roc', 'armored+swift': 'Sky-Fortress Tortoise',
  'arcane+swift': 'Starwind Kirin', 'armored+armored': 'Mountain-Back Behemoth',
  'arcane+armored': 'Rune-Shell Leviathan', 'arcane+arcane': 'Void-Eyed Dragonling',
};
const gen2Form = (a, b) => GEN2_FORMS[[a, b].sort().join('+')] || 'Spirit Chimera';
const GEN2_BRANCHES = {
  apex: ['Apex Predator', 'str'], guardian: ['Guardian Beast', 'vit'], mystic: ['Mystic Oracle', 'int'],
};
const syncOffspring = (j, n) => {
  j.servants = j.servants.filter(s => !s.offspring);
  for (const o of n.offspring)
    // Wave 7 mutation lineages (.mutlineage): mount/servant forms show
    // in the servant list; power already carries the form bonus.
    j.servants.push({ name: `${o.name} (${o.form})${o.mount ? ' 🐎 mount' : o.servantForm ? ' 🧎 servant-form' : ''}`,
      power: o.power, offspring: true, mount: !!o.mount, servantForm: !!o.servantForm,
      level: o.servantForm ? 1 + (o.mutation?.level || 0) : undefined });
};
cmd('petbreed', 'Pet breeding: evolved pets birth second-generation branch offspring', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'breed') {
    if (!n.pet) return R('🐾 No pet to breed. Adopt: .pet adopt <name>');
    if (!n.pet.branch || n.pet.evolutions < 1)
      return R(`🐾 ${n.pet.name} is still a ${n.pet.form} — only branch-evolved pets breed true. Evolve first: .pet evolve swift|armored|arcane (100 XP + 2 crystals).`);
    if (Date.now() - n.breedAt < 6 * 3600e3 && n.breedAt)
      return R(`🐾 ${n.pet.name} needs rest after the last breeding. Six hours, breeder. Offspring: .petbreed`);
    const partnerUser = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    const partnerPet = partnerUser ? ensureNovel(partnerUser).pet : null;
    if (ctx.mentions[0] && (!partnerPet || !partnerPet.branch))
      return R(`🐾 ${partnerUser?.name || 'Their'} pet has not branch-evolved — it cannot breed true. Wild mate instead: .petbreed breed <name> (no mention, +2 crystals).`);
    const cost = partnerPet ? 3 : 5;
    if (n.beastCrystals < cost)
      return crystalGate(j, n, cost, `Breeding (${partnerPet ? 'partnered' : 'wild mate'})`, '.petbreed');
    const branches = Object.keys(PET_BRANCHES);
    const mateBranch = partnerPet ? partnerPet.branch
      : branches[Math.floor(ctx.peace.rng() * branches.length)];
    const matePower = partnerPet ? partnerPet.power : n.pet.power;
    const name = ctx.args.slice(1).filter(a => !a.startsWith('@')).join(' ') || 'Second Generation';
    n.beastCrystals -= cost; n.breedAt = Date.now();
    const form = gen2Form(n.pet.branch, mateBranch);
    const offspring = { name, form, gen: 2, lineage: `${n.pet.branch}+${mateBranch}`,
      parents: [n.pet.name, partnerPet ? partnerPet.name : 'wild ' + mateBranch + ' beast'],
      power: Math.round((n.pet.power + matePower) / 2 * 0.6) + 40, xp: 0, evolutions: 0, branch2: null };
    n.offspring.push(offspring); syncOffspring(j, n);
    const got = capStat(j, PET_BRANCHES[n.pet.branch][1], 1);
    return R(`🐾🥚 *SECOND GENERATION BORN — ${name}, a ${form}!* Lineage ${offspring.lineage} (${offspring.parents.join(' × ')}), power ${offspring.power}, fighting beside you (no party slot). Your ${PET_BRANCHES[n.pet.branch][1].toUpperCase()} +${got} (bond, capped).\nFeed it crystals: .petbreed feed · its own branch waits at 100 XP: .petbreed evolve apex|guardian|mystic`,
      ['.petbreed', '.petbreed feed']);
  }
  if (sub === 'feed') {
    const o = n.offspring[parseInt(ctx.args[1]) - 1] || n.offspring.at(-1);
    if (!o) return R('🐾 No offspring yet. Breed: .petbreed breed <name> [@user]');
    if (n.beastCrystals < 1) return crystalGate(j, n, 1,
      `Feeding ${o.name} (+40 XP)`, '.petbreed feed');
    n.beastCrystals--; o.xp += 40;
    return R(`🐾💎 ${o.name} (${o.form}) devours a crystal: XP ${o.xp}. ${o.xp >= 100 && !o.branch2 ? 'Second-generation branch ready: .petbreed evolve apex|guardian|mystic' : ''}`, ['.petbreed evolve apex']);
  }
  if (sub === 'evolve') {
    const branch = (ctx.args[1] || '').toLowerCase(), o = n.offspring.at(-1);
    if (!o) return R('🐾 No offspring yet. Breed: .petbreed breed <name> [@user]');
    if (!GEN2_BRANCHES[branch]) {
      const choice = `🐾 Second-generation branches for ${o.name} (${o.form}, XP ${o.xp}):\n` +
        Object.entries(GEN2_BRANCHES).map(([id, [label, stat]]) =>
          `.petbreed evolve ${id} — ${label} (+${stat.toUpperCase()} to you)`).join('\n') +
        `\nThe child chooses a shape neither parent had.`;
      if (o.branch2) return R(choice +
        `\n${o.name} already chose the ${GEN2_BRANCHES[o.branch2][0]} branch. Branches lock — breed the next generation.`);
      if (o.xp < 100) { const g = petXpGate(j, n, o.name, 100, o.xp,
        '.petbreed feed', '.petbreed evolve apex|guardian|mystic',
        'Two bloodlines, one new shape — the bond raises your stat.');
        g.text = choice + '\n' + g.text; return g; }
      if (n.beastCrystals < 2) { const g = crystalGate(j, n, 2,
        'Second-generation evolution', '.petbreed evolve apex|guardian|mystic');
        g.text = choice + '\n' + g.text; return g; }
      return R(choice + `\n${o.name} stands ready: ${o.xp} XP, ${n.beastCrystals} beast crystals.`,
        ['.petbreed evolve apex', '.petbreed evolve guardian', '.petbreed evolve mystic']);
    }
    if (o.branch2) return R(`${o.name} already chose the ${GEN2_BRANCHES[o.branch2][0]} branch. Branches lock — breed the next generation.`);
    if (o.xp < 100) return petXpGate(j, n, o.name, 100, o.xp,
      '.petbreed feed', `.petbreed evolve ${branch}`,
      `${GEN2_BRANCHES[branch][0]} — +${GEN2_BRANCHES[branch][1].toUpperCase()} to you, a shape neither parent had.`);
    if (n.beastCrystals < 2) return crystalGate(j, n, 2, `Second-generation evolution`, '.petbreed');
    n.beastCrystals -= 2; o.xp -= 100; o.evolutions++; o.branch2 = branch;
    o.form = `${GEN2_BRANCHES[branch][0]} ${o.form}`; o.power += 120;
    const got = capStat(j, GEN2_BRANCHES[branch][1], 2);
    syncOffspring(j, n);
    return R(`🐾🧬 *SECOND-GENERATION EVOLUTION — ${o.name} becomes ${o.form}!* Power ${o.power}, your ${GEN2_BRANCHES[branch][1].toUpperCase()} +${got} (bond, capped). Two bloodlines, one new shape.`, ['.petbreed', '.pet']);
  }
  return R(`🐾 *PET LINEAGE* — ${n.pet ? `${n.pet.name} (${n.pet.form}${n.pet.branch ? ', ' + n.pet.branch + ' branch' : ', unevolved'})` : 'no pet (.pet adopt <name>)'} · beast crystals ${n.beastCrystals}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · ${o.lineage} · power ${o.power} · XP ${o.xp}${o.branch2 ? ' · ' + o.branch2 : ''}`).join('\n')
      : 'No offspring. Evolved pets breed second-generation branches: swift+armored = Sky-Fortress Tortoise, arcane+arcane = Void-Eyed Dragonling…') +
    `\nBreed: .petbreed breed <name> [@user] (3 crystals partnered, 5 wild) · feed: .petbreed feed · evolve: .petbreed evolve apex|guardian|mystic`,
    ['.petbreed breed Tempest', '.pet', '.beastcrystal hunt']);
}, ['breedpet', 'petlineage']);

// ── Higher-faction wars over spirit trees ────────────────────────────────
const treeWarHp = tree => 400 + tree.level * 300;
cmd('factionwar', 'Higher-faction wars over spirit trees: declare, strike, defend, capture', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = REGIONS[(ctx.args[1] || '').toLowerCase()] ? (ctx.args[1] || '').toLowerCase() : j.region;
  const tree = w.trees[region], war = w.factionWars[region];
  const factionName = id => HIGHER_FACTIONS[id] ? HIGHER_FACTIONS[id][1] : 'the planter alone';
  if (sub === 'declare') {
    if (!n.higher.faction)
      return R('👑 Tree wars are higher-faction business. Pledge first: .higherfaction pledge <id> (Citizen/Foundation/fame 30).');
    if (!tree) return R(`🌳 No spirit tree in ${REGIONS[region].name} to war over. Plant one: .spirittree plant — then defend it.`);
    if (war) return R(`⚔️ A war already rages over the ${REGIONS[region].name} tree (${factionName(war.attacker)} vs ${factionName(war.defender)}, HP ${war.hp}/${war.maxHp}). Strike/defend: .factionwar strike|defend`);
    const ownerUser = ctx.peace.db.users[tree.owner];
    const defender = w.treeControl[region]
      || (ownerUser ? ensureNovel(ownerUser).higher.faction : null) || 'planter';
    const vendetta = vendettaActive(w, n.higher.faction, defender);
    if (!vendetta && Date.now() - (w.treeWarAt[region] || 0) < DAY && w.treeWarAt[region])
      return R(`🌳 The ${REGIONS[region].name} tree still heals from the last war. One day of peace per war — even factions let roots mend. (A vendetta waives this: .betrayal)`);
    if (defender === n.higher.faction)
      return R(`🌳 Your own ${factionName(defender)} already holds the ${REGIONS[region].name} tree. Harvest its owner share: .spirittree harvest`);
    const truce = pactActive(w, n.higher.faction, defender, 'truce');
    if (truce)
      return R(`🕊️ A tribute truce binds ${factionName(n.higher.faction)} and ${factionName(defender)} until ${new Date(truce.until).toDateString()} — no tree war between you while tribute holds. Pacts: .factionpact`);
    const hp = treeWarHp(tree);
    w.factionWars[region] = { region, attacker: n.higher.faction, defender, hp, maxHp: hp,
      shield: 0, attackers: {}, defenders: {}, names: {}, startedBy: ctx.from, at: Date.now() };
    w.chronicle2.unshift(`⚔️ ${factionName(n.higher.faction)} declares war for the ${REGIONS[region].name} spirit tree`);
    return R(`⚔️🌳 *FACTION WAR DECLARED — ${factionName(n.higher.faction)} marches on the ${REGIONS[region].name} spirit tree* (Lv${tree.level}, war HP ${hp}), held by ${factionName(defender)}.\nAttackers strike: .factionwar strike · defenders shield: .factionwar defend (shield ${Math.ceil(hp * 0.75)} repels). Capture transfers the tree and its harvest share.`,
      ['.factionwar strike', '.factionwar defend', '.spirittree']);
  }
  if (sub === 'strike' || sub === 'defend') {
    if (!war) return R(`⚔️ No war over the ${REGIONS[region].name} tree. Declare: .factionwar declare`);
    const attacking = sub === 'strike';
    const alliedAttack = pactActive(w, n.higher.faction, war.attacker, 'alliance');
    const alliedDefend = pactActive(w, n.higher.faction, war.defender, 'alliance');
    if (attacking && n.higher.faction !== war.attacker && !alliedAttack)
      return R(`⚔️ Only ${factionName(war.attacker)} pledged (or their allies: .factionpact) may strike in this war (you: ${n.higher.faction ? factionName(n.higher.faction) : 'unpledged'}). Declare your own war elsewhere, or defend.`);
    if (!attacking && n.higher.faction !== war.defender && !alliedDefend && tree?.owner !== ctx.from)
      return R(`🛡️ Only ${factionName(war.defender)} pledged, their allies, or the planter may defend this tree.`);
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Higher-faction wars over spirit trees');
    // Body + rank + pet: gear is combat-only and this is faction paper.
    // A vendetta against the other side sharpens every blow by 15%.
    const foeFaction = attacking ? war.defender : war.attacker;
    const vendetta = vendettaActive(w, n.higher.faction, foeFaction);
    const power = Math.round((bodyPower(ctx.u) + n.higher.rank * 40 + petServantPower(j))
      * (vendetta ? 1.15 : 1));
    n.higher.merit += 5;
    if (!attacking) {
      war.shield += power;
      war.defenders[ctx.from] = (war.defenders[ctx.from] || 0) + power;
      war.names[ctx.from] = ctx.u.name;
      if (war.shield >= war.maxHp * 0.75) {
        for (const id of Object.keys(war.defenders)) {
          const u = ctx.peace.db.users[id]; if (!u) continue;
          ensureNovel(u).higher.merit += 30; ensureNovel(u).fame += 4;
        }
        if (HIGHER_FACTIONS[war.defender]) w.treeControl[region] = war.defender;
        w.chronicle2.unshift(`🛡️ ${factionName(war.defender)} repelled the war for the ${REGIONS[region].name} tree`);
        delete w.factionWars[region]; w.treeWarAt[region] = Date.now();
        return R(`🛡️🏆 *WAR REPELLED — ${factionName(war.defender)} holds the ${REGIONS[region].name} spirit tree!* Shield ${war.shield} broke the assault. Defenders: +30 faction merit, fame +4. The tree remembers who stood under it.`, ['.spirittree harvest', '.higherfaction']);
      }
      return R(`🛡️ You shield the ${REGIONS[region].name} tree: +${power} shield (${war.shield}/${Math.ceil(war.maxHp * 0.75)} to repel) · faction merit +5.`, ['.factionwar defend', '.factionwar']);
    }
    const absorbed = Math.min(war.shield, power);
    war.shield -= absorbed; war.hp -= (power - absorbed);
    war.attackers[ctx.from] = (war.attackers[ctx.from] || 0) + power;
    war.names[ctx.from] = ctx.u.name;
    if (war.hp > 0)
      return R(`⚔️ You strike the ${REGIONS[region].name} tree guard: ${power} power${absorbed ? ` (${absorbed} eaten by shield)` : ''} · tree war HP ${war.hp}/${war.maxHp} · shield ${war.shield} · faction merit +5.`, ['.factionwar strike', '.factionwar']);
    // Capture: tree and harvest share pass to the attacking faction.
    for (const id of Object.keys(war.attackers)) {
      const u = ctx.peace.db.users[id]; if (!u) continue;
      ensureNovel(u).higher.merit += 30; ensureNovel(u).fame += 4;
    }
    const starter = ctx.peace.db.users[war.startedBy];
    tree.owner = war.startedBy; tree.ownerName = starter?.name || ctx.u.name;
    tree.health = Math.max(30, tree.health - 40);
    w.treeControl[region] = war.attacker;
    w.chronicle2.unshift(`⚔️ ${factionName(war.attacker)} captured the ${REGIONS[region].name} spirit tree`);
    delete w.factionWars[region]; w.treeWarAt[region] = Date.now();
    return R(`⚔️🏆 *TREE CAPTURED — ${factionName(war.attacker)} takes the ${REGIONS[region].name} spirit tree!* Planter rights pass to ${tree.ownerName}, faction control set, tree health ${tree.health}. Attackers: +30 faction merit, fame +4. Harvest the owner share: .spirittree harvest`, ['.spirittree harvest', '.higherfaction']);
  }
  const wars = Object.values(w.factionWars);
  return R(`⚔️🌳 *FACTION TREE WARS* — yours: ${n.higher.faction ? factionName(n.higher.faction) : 'unpledged (.higherfaction)'}\n` +
    (wars.length
      ? wars.map(x => `${REGIONS[x.region].name}: ${factionName(x.attacker)} vs ${factionName(x.defender)} · HP ${x.hp}/${x.maxHp} · shield ${x.shield}`).join('\n')
      : 'No wars raging. Spirit trees are territory — factions above sects fight over roots, not banners.') +
    `\nHere (${REGIONS[region].name}): ${tree ? `tree Lv${tree.level} by ${tree.ownerName} · control ${w.treeControl[region] ? factionName(w.treeControl[region]) : 'planter'}` : 'no tree (.spirittree plant)'}\nDeclare: .factionwar declare [region] · strike/defend: .factionwar strike|defend`,
    ['.factionwar declare', '.higherfaction', '.spirittree']);
}, ['treewar', 'higherwar']);

// ── Reincarnation / legacy heir on death ─────────────────────────────────
const legacyPointsFor = (j, n) =>
  10 + j.realm * 8 + Math.floor(n.fame / 10) + n.generation * 5;
cmd('reincarnate', 'Legacy heir + reincarnation: death passes the line to your heir', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'heir' || sub === 'prepare') {
    const name = ctx.args.slice(1).join(' ');
    if (j.realm < 2)
      return R('👑 A legacy heir unlocks at Foundation Establishment — your line must be worth inheriting (.legacy heir agrees).');
    if (!name) return R('Usage: .reincarnate heir <heir name> — name who carries the line when death comes');
    n.heir = { name, at: Date.now() }; j.flags.heirNamed = true;
    return R(`👑 *Legacy heir named: ${name}.* Titles, fame, citizen standing, pet and chronicle pass down. When death takes you (.explore odds: .deathodds), claim the line: .reincarnate claim`, ['.reincarnate', '.legacy']);
  }
  if (sub === 'claim') {
    if (!n.heir) return R('👑 No heir named — death would end the line. Name one while you live: .reincarnate heir <name> (Foundation+)');
    if (j.deaths <= n.deathsAccounted)
      return R(`👑 ${n.heir.name} waits, but you still live (deaths ${j.deaths}, accounted ${n.deathsAccounted}). Reincarnation is claimed after a death, not instead of living.`);
    const rival = n.rivalHeir && !n.rivalHeir.defeated ? n.rivalHeir : null;
    // Wave 6 heir factions (.heirfaction) stand behind the succession:
    // a true-heir court adds legacy, a rival court adds it only when the
    // rival was defeated in life.
    const factionBonus = n.heirFaction === 'true' ? 3
      : n.heirFaction === 'rival' && n.rivalHeir?.defeated ? 3 : 0;
    const gain = Math.floor(legacyPointsFor(j, n) * (rival ? 0.5 : 1))
      + (n.rivalHeir?.defeated ? 5 : 0) + factionBonus; // contested succession halves the legacy
    const fromRealm = REALMS[j.realm];
    n.legacyPts += gain; n.generation++; n.reincarnations++;
    n.deathsAccounted = j.deaths;
    j.realm = Math.max(0, j.realm - 2); j.stage = 1; j.qi = 0;
    j.bankedQi = Math.floor((j.bankedQi || 0) / 2);
    for (const k of Object.keys(j.stats)) j.stats[k] = Math.max(5, Math.floor(j.stats[k] * 0.7));
    j.injury = 0; n.impurity = Math.floor(n.impurity / 2);
    n.hunger = 100; n.crippled = false; n.pillBonus = 0;
    n.fame = Math.floor(n.fame * 0.8);
    if (!n.titles.includes('Reborn')) n.titles.push('Reborn');
    // Heir talent inheritance: a bequest made in life (.pastlife bequeath)
    // passes whole; unbequeathed talent passes thinned. Strongest-stat
    // bequest settles into the young body; past-life quests reopen.
    const bequest = n.heirTalent;
    const passed = inheritedTalent(bequest?.talent || j.talent, !!bequest && !rival);
    let inheritance = '';
    if (passed) {
      j.talent = passed; n.inheritedTalent = passed;
      inheritance = `\n🧬 Heir talent inherited: *${passed.name}* (cultivation ×${passed.mult.toFixed(2)}${bequest ? ', bequeathed whole' : ', thinned by death — bequeath in life: .pastlife bequeath'}).`;
    }
    if (bequest?.stat) {
      const got = capStat(j, bequest.stat, 3);
      inheritance += ` Ancestor's ${bequest.stat.toUpperCase()} settles in: +${got} (capped).`;
    }
    if (bequest?.trait && !n.traits.includes(bequest.trait)) n.traits.push(bequest.trait);
    n.heirTalent = null;
    if (rival) inheritance += ` ⚔️ Rival heir *${rival.name}* contested the succession — legacy halved, talent thinned. Defeat the next rival in life: .rivalheir challenge.`;
    n.rivalHeir = null; // a new generation, a new succession
    n.pastLife = { gen: n.generation, stage: 0, fragments: n.pastLife.fragments };
    return R(`👑🕊️ *REINCARNATION — generation ${n.generation}.* ${n.heir.name} takes up the line where death cut it (${fromRealm} → ${REALMS[j.realm]} Stage 1: the body is young, the memory is old).\nLegacy points +${gain} (${n.legacyPts}) · stats tempered to 70% · fame, titles, citizen standing, pet${n.offspring.length ? ' and offspring' : ''} inherited · impurity halved, wounds gone.${inheritance}\nPast-life memories stir: .pastlife remember · Spend legacy: .reincarnate spend <stat|enlighten|citizen> · name the next heir: .reincarnate heir <name>`,
      ['.reincarnate spend wil', '.reincarnate heir', '.cultivate']);
  }
  if (sub === 'spend') {
    const what = (ctx.args[1] || '').toLowerCase();
    if (j.stats[what] === undefined && !['enlighten', 'citizen'].includes(what))
      return R('Usage: .reincarnate spend <str|agi|vit|int|luck|per|cha|wil|enlighten|citizen> (5 legacy pts)');
    if (n.legacyPts < 5) return legacyGate(j, n, 5,
      `Legacy spending (${what})`, `.reincarnate spend ${what}`);
    if (j.stats[what] !== undefined) {
      n.legacyPts -= 5;
      const got = capStat(j, what, 2);
      return R(`👑 Ancestral memory settles into the young body: ${what.toUpperCase()} +${got} (vessel cap ${statCapFor(j)}). Legacy points ${n.legacyPts}.`, ['.reincarnate']);
    }
    if (what === 'enlighten') {
      n.legacyPts -= 5; n.enlightenment = Math.min(100, n.enlightenment + 20);
      return R(`👑 The heir remembers the tablet: comprehension ${n.enlightenment}%. Legacy points ${n.legacyPts}.`, ['.enlighten', '.breakthrough']);
    }
    if (what === 'citizen') {
      n.legacyPts -= 5; n.citizen.pts += 20; n.citizen.lifetime += 20;
      return R(`👑 The settlement honours the name: citizen pts +20 (${n.citizen.pts} spendable). Legacy points ${n.legacyPts}. Build: .settlementbuild`, ['.settlementbuild']);
    }
    return R('Usage: .reincarnate spend <str|agi|vit|int|luck|per|cha|wil|enlighten|citizen> (5 legacy pts)');
  }
  return R(`👑 *REINCARNATION / LEGACY HEIR* — generation ${n.generation} · heir ${n.heir ? `*${n.heir.name}*` : 'unnamed'} · deaths ${j.deaths} (accounted ${n.deathsAccounted}) · legacy points ${n.legacyPts} · reincarnations ${n.reincarnations}\n` +
    `${j.deaths > n.deathsAccounted && n.heir ? '💀 A death waits unclaimed — the heir can take the line: .reincarnate claim\n' : ''}` +
    `Death is a door, not a wall: the heir inherits fame/titles/citizen standing/pet at realm −2, stats 70%, and legacy points (now worth ${legacyPointsFor(j, n)}).\nName heir: .reincarnate heir <name> (Foundation+) · claim after death: .reincarnate claim · spend: .reincarnate spend <stat|enlighten|citizen>`,
    ['.reincarnate heir Ashen', '.reincarnate claim', '.deathodds']);
}, ['reincarnation', 'rebirth']);
  return { petServantPower, HIGHER_REGIONS, GUILD_QUESTS, guildQuestUnlocked, BUILDINGS, buildingCost, beastTideHp, impurityGain, impurityBand, GEN2_FORMS, gen2Form, syncOffspring, treeWarHp, legacyPointsFor };
}
