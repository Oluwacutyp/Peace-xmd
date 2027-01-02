// Novel wave-2 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): settlement citizen
// tiers, eight higher factions, world evolution, branch
// evolutions, choose-one major quests, stat caps, weak-prey EXP
// law, guild tags, dual qi/mana, beast crystals+pet, beast-human
// lines, curse-loyalty, trait-stealing physique, first ascension
// gate, graded pills, star-chase, territory spirit tree. Bodies
// register through the host cmd() with injected deps; order,
// census, narration and lazy loading unchanged. Tables/exports
// hoisted for the monolith hand-door table + re-export.
export const CITIZEN_TIERS = [
  ['Visitor', 0, 0], ['Resident', 20, 20000], ['Citizen', 60, 60000],
  ['Elder Citizen', 140, 150000], ['Founding Citizen', 300, 400000],
];
export const citizenTier = pts => CITIZEN_TIERS.reduce((acc, t, i) => (pts >= t[1] ? i : acc), 0);
export const HIGHER_FACTIONS = {
  courtremnant: ['🏛️', 'Heavenly Court Remnant', 'wil', 'Old heaven, fallen banners, law above sects.'],
  dragonpalace: ['🐉', 'Dragon Palace', 'vit', 'Sea dragons who remember when qi was young.'],
  phoenixroost: ['🐦‍🔥', 'Phoenix Roost', 'luck', 'Rebirth cult; death is a revolving door.'],
  voidtower: ['🗼', 'Void Tower', 'int', 'Scholars who stare into the void professionally.'],
  beastthrone: ['🦁', 'Beast Throne', 'str', 'Beast kings and the humans they tolerate.'],
  moonshrine: ['🌙', 'Moon Shrine', 'agi', 'Moon-blessed assassins and healers, same knives.'],
  starforge: ['⭐', 'Starforge Alliance', 'per', 'Smiths who hammer fallen stars into artifacts.'],
  abysscourt: ['🕳️', 'Abyss Court', 'cha', 'The drowned dynasty, still holding court below.'],
};
export const WORLD_STAGES = [
  ['Dormant Qi', 0, 'Qi is thin. Cultivation is uphill.'],
  ['Qi Awakening', 200, 'Spirit veins stir; explore loot thickens.'],
  ['Veins Open', 600, 'Beasts grow bold and rich in cores.'],
  ['Spirit Tide', 1500, 'Pills purify easier; trees fruit heavy.'],
  ['Ascendant World', 3500, 'The world gate hums. Heaven is close.'],
];
export const worldStage = worldQi => WORLD_STAGES.reduce((acc, s, i) => (worldQi >= s[1] ? i : acc), 0);
export const MAJOR_REWARDS = {
  qi: ['🌊 Flood of Qi', j => gainQi(j._u, 300 + j.realm * 150), 'qi scaled by realm'],
  vessel: ['🧬 Vessel Tempering', j => { capStat(j, 'vit', 3); capStat(j, 'wil', 3); }, 'VIT+3 WIL+3 (capped)'],
  vault: ['💎 Crystal Vault', j => { j.crystals += 4; j.stones += 80; }, '+4 crystals, +80 stones'],
  manual: ['📘 Heaven Manual', j => { j.books.shadow = (j.books.shadow || 0) + 1; j.shadowPts += 3; }, 'shadow manual + 3 shadow pts'],
};
export const GUILD_GRADES = [['F', 0], ['E', 150], ['D', 350], ['C', 700], ['B', 1200], ['A', 2000], ['S', 3500]];
export const guildGrade = power => GUILD_GRADES.reduce((acc, [g, need]) => (power >= need ? g : acc), 'F');
export const potentialGrade = (j, n) => {
  let score = j.realm * 220 + j.evolution * 350 + j.sysLevel * 25 + n.enlightenment * 4
    + (j.talent?.name === 'Ancient Bloodline' ? 900 : j.talent?.name === 'Heavenly Root' ? 550 : j.talent?.name === 'Mutant Cell' ? 400 : 0);
  return guildGrade(score);
};
export const isDragonHybrid = (j, n) =>
  j.system === 'dragon' || n.branches?.[j.evolution] === 'flame' || n.branches?.[j.evolution] === 'storm'
  || j.talent?.name === 'Ancient Bloodline';
export const PET_BRANCHES = {
  swift: ['Stormwing', 'agi', 'wings of living wind'],
  armored: ['Ironback', 'vit', 'a walking fortress with a heartbeat'],
  arcane: ['Voidmane', 'int', 'eyes full of small galaxies'],
};
export const pillBonusFor = pill => {
  const tier = PILL_TIERS.find(t => t[0] === pill.tier);
  return tier ? Math.min(0.25, tier[3] * (pill.purity / 100) * 1.25) : 0;
};
import { statCapFor, gainQi } from './jianghu.js'; // gainQi: MAJOR_REWARDS.qi closure (was unbound -> ReferenceError on choose qi)
export const capStat = (j, stat, delta) => { // every wave-2 stat gain obeys the vessel cap
  const before = j.stats[stat];
  j.stats[stat] = Math.min(statCapFor(j), before + delta);
  return j.stats[stat] - before;
};
export const PILL_TIERS = [
  ['mortal', 'Mortal Pill', 4, 0.03], ['spirit', 'Spirit Pill', 8, 0.06],
  ['earth', 'Earth Pill', 14, 0.10], ['heaven', 'Heaven Pill', 24, 0.15],
  ['saint', 'Saint Pill', 40, 0.20],
];
export function registerNovelWave2(cmd, deps) {
  const { DAY, DECREES, PREY, R, REALMS, REGIONS, SYSTEMS, attributes, bodyPower, bracketTax, branchGate, coreGate, crystalGate, decreeActive, effectiveBuilding, energyWall, ensureJ, ensureNovel, existingOperative, expYield, fmt, gainQi, impurityGainFor, jPower, moonPhase, petXpGate, riteGate, spendEnergy, statCapFor, stoneGate, taxRateFor, tideScarLevel, world } = deps;
  // ── Wave 2: remaining mined novel mechanics, composed ────────────────────
  // Settlement citizen tiers, eight higher factions, world evolution, branch
  // evolutions, choose-one major quests, stat caps, weak-prey EXP law, guild
  // tags, dual qi/mana, beast crystals+pet, beast-human lines, curse-loyalty,
  // trait-stealing physique, first ascension gate, graded pills, star-chase,
  // territory spirit tree. VIP dormant, gear combat-only, body levels.

  // ── Settlement citizen tiers ─────────────────────────────────────────────
  cmd('settlement', 'Settlement citizen tiers: serve, rise, draw citizen stipend', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    const region = REGIONS[j.region].name;
    if (sub === 'serve') {
      if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Settlement citizen tiers');
      const deeds = ['repaired the settlement wall', 'escorted grain carts through bandit country',
        'taught street kids their first breathing form', 'cleared the well of spirit leeches',
        'stood night watch while the town slept'];
      const w = world(ctx), scar = tideScarLevel(w, j.region);
      const rawPts = 6 + Math.floor(ctx.peace.rng() * 8) + Math.floor(n.fame / 25);
      let pts = scar ? Math.max(1, Math.floor(rawPts / 2)) : rawPts; // tide-scarred land pays half service
      const decree = decreeActive(w, j.region);
      if (decree?.id === 'festival') pts = Math.round(pts * 1.5);
      if (decree?.id === 'tax') pts = Math.max(1, Math.round(pts * 0.75));
      const before = citizenTier(n.citizen.lifetime);
      n.citizen.pts += pts; n.citizen.lifetime += pts; n.citizen.tier = citizenTier(n.citizen.lifetime);
      const shrine = effectiveBuilding(w, j.region, 'shrine');
      j.rep += 1; gainQi(ctx.u, 12 + shrine * 5);
      return R(`🏘️ You ${deeds[Math.floor(ctx.peace.rng() * deeds.length)]} in ${region}. Citizen points +${pts}${scar ? ` (tide-scarred Lv${scar}: service halved — cleanse: .tideboss cleanse)` : ''}${decree ? ` (${DECREES[decree.id][0]} ${DECREES[decree.id][1]} in force)` : ''} (spendable ${n.citizen.pts}, lifetime ${n.citizen.lifetime}) · rep +1 · +${12 + shrine * 5} qi${shrine ? ` (shrine Lv${shrine})` : ''}.` +
        (n.citizen.tier > before ? `\n⬆️ *Citizen tier up: ${CITIZEN_TIERS[n.citizen.tier][0]}!* Stipend ${fmt(CITIZEN_TIERS[n.citizen.tier][2])}/day — .settlement claim` : ''),
        ['.settlement', '.settlement claim']);
    }
    if (sub === 'claim') {
      const w = world(ctx), tier = citizenTier(n.citizen.lifetime);
      const market = effectiveBuilding(w, j.region, 'market');
      const mayor = w.mayors[j.region]?.mayor ? 0.1 : 0; // an elected mayor keeps the coffers honest
      const decree = decreeActive(w, j.region);
      const decreeBonus = decree?.id === 'marketday' ? 0.15 : decree?.id === 'tax' ? 0.05 : 0;
      const stipend = Math.round(CITIZEN_TIERS[tier][2] * (1 + market * 0.1 + mayor + decreeBonus));
      if (!stipend) return R('Visitors draw no stipend. Serve the settlement: .settlement serve (Resident at 20 pts).');
      if (Date.now() - n.citizen.claimedAt < DAY && n.citizen.claimedAt)
        return R(`Citizen stipend already drawn today (${CITIZEN_TIERS[tier][0]}). Tomorrow, citizen.`);
      n.citizen.claimedAt = Date.now(); ctx.u.wallet += stipend;
      const stones = tier * 5; j.stones += stones;
      // Wave 6: a tax decree's levy also feeds the decree treasury
      // (.mayorlaw treasury) — the town coffers grow with every claim.
      // Wave 8: the levy is bracketed by citizen tier (.mayortax) unless
      // the mayor set a flat schedule; Citizen bracket = the old 5%.
      let treasuryNote = '';
      if (decree?.id === 'tax') {
        const schedule = w.taxSchedules?.[j.region];
        // Wave 9 tax bracket appeals (.taxappeal): relief halves the levy.
        const relief = typeof n.taxReliefUntil === 'number'
          && Number.isFinite(n.taxReliefUntil) && n.taxReliefUntil > Date.now()
          && n.taxReliefUntil <= Date.now() + 31 * DAY;
        const cut = relief ? Math.ceil(bracketTax(stipend, tier, schedule) / 2)
          : bracketTax(stipend, tier, schedule);
        n.lastTax = { amount: cut, tier, region: j.region, stipend,
          schedule: schedule || 'progressive', at: Date.now(), appealed: false };
        const t = (w.treasuries[j.region] ??= { balance: 0, ledger: [] });
        t.balance += cut;
        t.ledger.unshift(`🧾 Tax levy ${fmt(cut)} from ${ctx.u.name}'s stipend`);
        treasuryNote = ` Decree treasury +${fmt(cut)} (${Math.round(taxRateFor(tier, schedule) * 100)}% ${CITIZEN_TIERS[tier][0]} bracket — .mayortax${relief ? ', halved by tax-appeal relief — .taxappeal' : ''}; balance ${fmt(t.balance)} — .mayorlaw treasury). Appeal the bracket: .taxappeal appeal`;
      }
      return R(`🏘️💰 Citizen stipend (${CITIZEN_TIERS[tier][0]} of ${region}${market ? `, market Lv${market} +${market * 10}%` : ''}${mayor ? `, mayor ${w.mayors[j.region].mayorName} +10%` : ''}${decreeBonus ? `, ${DECREES[decree.id][1]} +${decreeBonus * 100}%` : ''}): +${fmt(stipend)}${stones ? ` · +${stones} stones` : ''}. The settlement feeds those who feed it.${treasuryNote}`, ['.settlement serve']);
    }
    const tier = citizenTier(n.citizen.lifetime);
    return R(`🏘️ *SETTLEMENT — ${region}* · you are *${CITIZEN_TIERS[tier][0]}* (${n.citizen.pts} spendable / ${n.citizen.lifetime} lifetime citizen pts)\n` +
      CITIZEN_TIERS.map(([label, need, pay], i) =>
        `${i <= tier ? '✅' : '▫️'} ${label} — ${need} pts${pay ? ` · stipend ${fmt(pay)}/day` : ''}`).join('\n') +
      `\nCitizen+ (60 lifetime) opens higher-faction pledges. Spend pts building: .settlementbuild · Serve: .settlement serve · draw: .settlement claim`,
      ['.settlement serve', '.settlement claim', '.settlementbuild']);
  }, ['citizen', 'township']);

  // ── Eight higher factions (above sects; exclusive pledge) ────────────────
  const HIGHER_RANKS = ['Pledger', 'Acolyte', 'Envoy', 'Warden', 'Heir'];
  cmd('higherfaction', 'Eight higher factions above the sects: pledge, tribute, rank', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'pledge') {
      const id = (ctx.args[1] || '').toLowerCase();
      if (!HIGHER_FACTIONS[id]) return R('Usage: .higherfaction pledge <' + Object.keys(HIGHER_FACTIONS).join('|') + '>');
      if (n.higher.faction === id) return R(`Already pledged to ${HIGHER_FACTIONS[id][1]}.`);
      const qualified = citizenTier(n.citizen.lifetime) >= 2 || j.realm >= 2 || n.fame >= 30;
      if (!qualified) return R('Higher factions do not take nobodies: need Citizen tier (.settlement), Foundation realm, or fame 30 (.fame). Your sect is the ladder; this is the roof.');
      if (n.higher.faction) { // switching costs standing
        if (j.rep < 5) return R(`Breaking your pledge to ${HIGHER_FACTIONS[n.higher.faction][1]} costs 5 rep (you ${j.rep}). They remember oath-breakers.`);
        j.rep -= 5; n.higher.merit = 0; n.higher.rank = 0;
      }
      n.higher.faction = id;
      return R(`${HIGHER_FACTIONS[id][0]} *Pledged to the ${HIGHER_FACTIONS[id][1]}* — a power above sects. ${HIGHER_FACTIONS[id][3]}\nTribute cores/stones to rank up: .higherfaction tribute cores 10`, ['.higherfaction', '.higherfaction tribute cores 10']);
    }
    if (sub === 'tribute') {
      if (!n.higher.faction) return R('Pledge first: .higherfaction pledge <id>');
      const kind = (ctx.args[1] || '').toLowerCase(), qty = Math.max(1, parseInt(ctx.args[2]) || 1);
      if (!['cores', 'stones'].includes(kind)) return R('Usage: .higherfaction tribute cores|stones <qty>');
      if (j[kind] < qty) return R(`You hold ${j[kind]} ${kind}.`);
      j[kind] -= qty;
      const merit = qty * (kind === 'cores' ? 2 : 1);
      n.higher.merit += merit;
      const rank = Math.min(HIGHER_RANKS.length - 1, Math.floor(Math.sqrt(n.higher.merit / 40)));
      const up = rank > n.higher.rank; n.higher.rank = rank;
      let boon = '';
      if (up) { const stat = HIGHER_FACTIONS[n.higher.faction][2]; const got = capStat(j, stat, 2);
        gainQi(ctx.u, 80 * rank); boon = `\n⬆️ *${HIGHER_RANKS[rank]} of the ${HIGHER_FACTIONS[n.higher.faction][1]}!* Boon: ${stat.toUpperCase()} +${got} (vessel-capped), +${80 * rank} qi.`; }
      return R(`${HIGHER_FACTIONS[n.higher.faction][0]} Tribute accepted: ${qty} ${kind} → +${merit} faction merit (${n.higher.merit}) · rank ${HIGHER_RANKS[n.higher.rank]}.${boon}`, ['.higherfaction']);
    }
    return R(`👑 *EIGHT HIGHER FACTIONS* — powers above sects, one pledge only\n` +
      Object.entries(HIGHER_FACTIONS).map(([id, [icon, label, stat, desc]]) =>
        `${n.higher.faction === id ? '✅' : '▫️'} ${icon} ${label} (.higherfaction pledge ${id}) — boon +${stat.toUpperCase()}. ${desc}`).join('\n') +
      `\nYours: ${n.higher.faction ? `${HIGHER_FACTIONS[n.higher.faction][1]} · ${HIGHER_RANKS[n.higher.rank]} · merit ${n.higher.merit}` : 'none (need Citizen/Foundation/fame 30)'}\nTribute: .higherfaction tribute cores|stones <qty>`,
      ['.higherfaction pledge dragonpalace', '.settlement']);
  }, ['higherfactions', 'ascendantfaction']);

  // ── World evolution stages (shared world qi pool) ────────────────────────
  cmd('worldevo', 'World evolution stages: feed the world qi, the world evolves', ctx => {
    const j = ensureJ(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'feed') {
      const kind = (ctx.args[1] || '').toLowerCase(), qty = Math.max(1, parseInt(ctx.args[2]) || 1);
      if (!['cores', 'stones'].includes(kind)) return R('Usage: .worldevo feed cores|stones <qty> — your surplus becomes world qi');
      if (j[kind] < qty) return R(`You hold ${j[kind]} ${kind}.`);
      const before = worldStage(w.worldQi);
      j[kind] -= qty; w.worldQi += qty * (kind === 'cores' ? 3 : 2);
      const stage = worldStage(w.worldQi);
      const back = Math.round(qty * (2 + stage)); gainQi(ctx.u, back); // evolved world returns more
      if (stage > before) w.chronicle2.unshift(`🌍 World evolved: ${WORLD_STAGES[stage][0]} (fed by ${ctx.u.name})`);
      return R(`🌍 Fed ${qty} ${kind} into the spirit veins. World qi ${w.worldQi} — stage *${WORLD_STAGES[stage][0]}*. The world breathes back: +${back} qi.` +
        (stage > before ? `\n🌍⬆️ *WORLD EVOLUTION — ${WORLD_STAGES[stage][0]}!* ${WORLD_STAGES[stage][2]} Everyone cultivates in the world you fed.` : ''),
        ['.worldevo', '.cultivate']);
    }
    const stage = worldStage(w.worldQi);
    return R(`🌍 *WORLD EVOLUTION — ${WORLD_STAGES[stage][0]}* (world qi ${w.worldQi})\n` +
      WORLD_STAGES.map(([label, need, desc], i) =>
        `${i <= stage ? '✅' : '▫️'} ${label} — ${need} world qi. ${desc}`).join('\n') +
      `\nWorld gate: ${w.gateOpen ? `OPEN (first ascendant ${w.firstAscendant})` : 'sealed — first ascension opens it (.ascension)'}` +
      (w.chronicle2.length ? `\n📜 ${w.chronicle2.slice(0, 3).join('\n📜 ')}` : '') +
      `\nFeed it: .worldevo feed cores|stones <qty>`,
      ['.worldevo feed cores 10', '.ascension']);
  }, ['worldevolution', 'worldstage']);

  // ── Branch evolutions with costs (tree, not a ladder) ────────────────────
  const BRANCHES = {
    vampire: { shadow: ['Shadow Sovereign', 'agi'], blood: ['Blood Tyrant', 'str'] },
    werewolf: { alpha: ['Alpha of Alphas', 'cha'], lone: ['Lone Moon Wolf', 'agi'] },
    dragon: { flame: ['Flame Dragon', 'str'], storm: ['Storm Dragon', 'int'] },
    warlock: { soul: ['Soul Sovereign Path', 'wil'], curse: ['Curse Archmage Path', 'int'] },
  };
  cmd('branchevolve', 'Branch evolutions: choose your evolution tree branch, pay its cost', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (!j.system) return R('Choose a system first: .system — branches grow from its evolutions.');
    const tree = BRANCHES[j.system];
    if (!tree) return R('Choose a system first: .system — branches grow from its evolutions.');
    const tier = j.evolution; // branch chosen per evolution tier
    if (sub && !tree[sub])
      return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: .branchevolve <${Object.keys(tree).join('|')}>`);
    if (sub && ctx.args.length > 1)
      return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing done. Usage: .branchevolve <${Object.keys(tree).join('|')}>`);
    if (tree[sub]) {
      if (n.branches[tier]) return R(`Tier ${tier} branch already chosen: *${tree[n.branches[tier]][0]}*. Branches do not re-grow — the next evolution tier branches again.`);
      const cores = 20 + tier * 20, crystals = 1 + tier;
      if (j.cores < cores || j.crystals < crystals)
        return branchGate(j, n, tree[sub][0], cores, crystals, `.branchevolve ${sub}`);
      j.cores -= cores; j.crystals -= crystals; n.branches[tier] = sub;
      const got = capStat(j, tree[sub][1], 3 + tier * 2);
      j.aura += 1;
      return R(`🌿🧬 *BRANCH EVOLUTION — ${tree[sub][0]}* (tier ${tier}, ${SYSTEMS[j.system].evolutions[tier]})!\n${tree[sub][1].toUpperCase()} +${got} (vessel cap ${statCapFor(j)}), aura +1, power ${jPower(ctx.u)}. The other branch is closed at this tier — that is what a branch means.`,
        ['.branchevolve', '.system', '.statcap']);
    }
    return R(`🌿 *BRANCH EVOLUTIONS* — ${SYSTEMS[j.system].name}, evolution tier ${tier} (${SYSTEMS[j.system].evolutions[tier]})\n` +
      Object.entries(tree).map(([id, [label, stat]]) =>
        `${n.branches[tier] === id ? '✅' : '▫️'} .branchevolve ${id} — ${label} (+${stat.toUpperCase()}) · cost ${20 + tier * 20} cores + ${1 + tier} crystals`).join('\n') +
      `\nChosen branches: ${Object.entries(n.branches).map(([t, b]) => `tier ${t}: ${tree[b]?.[0] || b}`).join(' · ') || 'none'} · evolve tiers: .evolve`,
      Object.keys(tree).map(id => `.branchevolve ${id}`));
  }, ['branch', 'evolutionbranch']);

  // ── Choose-one major quest rewards ───────────────────────────────────────
  cmd('majorquest', 'Major quest: three rewards offered, choose ONE, forfeit the rest', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'start') {
      if (n.majorQuest) return R('A major quest already waits on your choice: .majorquest');
      if (n.majorClaimedRealm >= j.realm)
        return R(`This realm's major quest is claimed. Break through (${REALMS[j.realm]} → next) and heaven offers again. Choose-one means the forfeits stay forfeited.`);
      if (!spendEnergy(j, 25)) return energyWall(ctx, j, 25, 'Major quest');
      n.majorQuest = { realm: j.realm, at: Date.now() };
      return R(`⚖️ *MAJOR QUEST COMPLETE* — the trial is done, the choice is the test.\nThree rewards. *Choose ONE.* The other two burn.\n` +
        Object.entries(MAJOR_REWARDS).map(([id, [label, , desc]]) => `.majorquest choose ${id} — ${label}: ${desc}`).join('\n'),
        Object.keys(MAJOR_REWARDS).map(id => `.majorquest choose ${id}`));
    }
    if (sub === 'choose') {
      const id = (ctx.args[1] || '').toLowerCase();
      if (!n.majorQuest) return R('No major quest awaiting choice. .majorquest start (25 energy, once per realm)');
      if (!MAJOR_REWARDS[id]) return R('Usage: .majorquest choose <' + Object.keys(MAJOR_REWARDS).join('|') + '>');
      j._u = ctx.u; MAJOR_REWARDS[id][1](j); delete j._u;
      n.majorClaimedRealm = n.majorQuest.realm; n.majorQuest = null; n.fame += 4;
      const forfeited = Object.keys(MAJOR_REWARDS).filter(k => k !== id).map(k => MAJOR_REWARDS[k][0]).join(', ');
      return R(`⚖️✨ *Chosen: ${MAJOR_REWARDS[id][0]}* (${MAJOR_REWARDS[id][2]}). Fame +4.\n🔥 Forfeited forever at this realm: ${forfeited}. No take-backs — that is the quest.`, ['.majorquest', '.ladders']);
    }
    return R(`⚖️ *MAJOR QUEST* — once per realm, three rewards, choose one\n${n.majorQuest ? 'Awaiting your choice:\n' + Object.entries(MAJOR_REWARDS).map(([id, [label, , desc]]) => `.majorquest choose ${id} — ${label}: ${desc}`).join('\n') : n.majorClaimedRealm >= j.realm ? `Claimed at ${REALMS[j.realm]}. Next offer after breakthrough.` : 'Ready: .majorquest start (25 energy)'}`,
      ['.majorquest start']);
  }, ['majorreward', 'chooseone']);

  // ── Stat caps by evolution ───────────────────────────────────────────────
  cmd('statcap', 'Stat caps by evolution: the vessel limits every stat', ctx => {
    const j = ensureJ(ctx.u);
    const cap = statCapFor(j);
    const rows = Object.entries(j.stats).map(([k, v]) =>
      `${v >= cap ? '🧱' : '▫️'} ${k.toUpperCase()} ${v}/${cap}${v >= cap ? ' CAPPED' : ''}`).join(' · ');
    return R(`🧬 *STAT CAPS* — evolution tier ${j.evolution}${j.system ? ` (${SYSTEMS[j.system].evolutions[j.evolution]})` : ' (no system)'} · realm ${REALMS[j.realm]}\nCap per stat: *${cap}* ([25,50,80,120] by evolution + 5/realm). Gear never raises it; only evolving widens the vessel.\n${rows}\nStat points ${j.statPoints} — pour: .sysstats add <stat> (capped stats refuse) · widen: .evolve .branchevolve`,
      ['.evolve', '.branchevolve', '.sysstats']);
  }, ['caps', 'vessel']);

  // ── Weak opponents give no EXP after breakthrough ────────────────────────
  cmd('huntlaw', 'Weak-prey law: foes 2+ realms below give no EXP after breakthrough', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
    const foeTier = parseInt(ctx.args[0]);
    if (Number.isInteger(foeTier) && foeTier >= 0) {
      const base = 40, got = expYield(j, foeTier, base);
      return R(`⚖️ Foe tier ${foeTier} (${REALMS[Math.min(foeTier, REALMS.length - 1)]}) vs you ${REALMS[j.realm]}: EXP yield ${got}/${base}.` +
        (got === 0 ? ' Weak prey — loot still drops, the body learns nothing. Hunt your realm or above.' : ' Worth hunting.'));
    }
    if ((ctx.args[0] || '').toLowerCase() === 'hunt') {
      const tier = Math.max(0, Math.min(REALMS.length - 1, parseInt(ctx.args[1]) || 0));
      if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Weak-prey law');
      const base = 30 + tier * 25, got = expYield(j, tier, base);
      const cores = 1 + tier, cash = 20000 + tier * 15000;
      j.cores += cores; ctx.u.wallet += cash; gainQi(ctx.u, got); n.hunger = Math.min(100, n.hunger + 5);
      return R(`🏹 Hunted a tier-${tier} beast (${REALMS[tier]}-grade): +${cores} cores, +${fmt(cash)}, meat for the pot.` +
        (got ? ` +${got} qi — a worthy foe.` : ` +0 qi — *weak prey*: two+ realms below your breakthrough, the body learns nothing. Loot yes, EXP no.`),
        ['.huntlaw', '.contracts', '.explore']);
    }
    return R(`⚖️ *WEAK-PREY LAW* — after breakthrough, opponents 2+ realms below you give *no EXP/qi* (loot and cash still drop). Farming rabbits does not make a dragon.\nYou: ${REALMS[j.realm]} — prey below ${REALMS[Math.max(0, j.realm - 1)]} teaches nothing.\nCheck: .huntlaw <foeTier> · hunt: .huntlaw hunt <tier> · live in .explore/.mercenary too`,
      ['.huntlaw hunt ' + j.realm, '.contracts']);
  }, ['weakprey', 'explaw']);

  // ── Guild tags F–S lagging real power + potential-grade sash ─────────────
  cmd('guildtag', 'Guild tag F–S: assessed grade lags real power; potential sash tells truth', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    const real = guildGrade(bodyPower(ctx.u)); // body, not gear: tags grade the person
    const potential = potentialGrade(j, n);
    if (sub === 'assess') {
      if (ctx.u.wallet < 50000) return R(`Guild assessment costs ${fmt(50000)}. Wallet ${fmt(ctx.u.wallet)}.`);
      ctx.u.wallet -= 50000;
      const order = GUILD_GRADES.map(([g]) => g);
      const cur = n.guildTag ? order.indexOf(n.guildTag) : -1;
      // Failed assessment: the body no longer earns the paper it carries
      // (reincarnation, injury, a younger heir). The tag is DEMOTED one
      // grade and guild merit is docked — paper must match the body.
      if (cur > 0 && order.indexOf(real) < cur) {
        const demoted = order[cur - 1];
        n.guildTag = demoted; n.guildAssessedAt = Date.now(); n.guildDemotions++;
        const docked = Math.min(n.guildMerit, (cur + 1) * 10); n.guildMerit -= docked;
        return R(`🏷️📉 *FAILED ASSESSMENT — tag demoted ${order[cur]} → ${demoted}-rank.* Your body now fights at ${real}-rank; the guild does not honour paper the body cannot cash. Guild merit -${docked}, demotions ${n.guildDemotions}.\n🎗️ Potential sash: *${potential}-grade potential* — the sash still believes. Re-earn the grade: .guildboard · .guildtag assess`,
          ['.guildboard', '.guildtag assess']);
      }
      // Lagging by design: one assessment raises the tag at most one grade,
      // however far real power has run ahead. The guild trusts paper.
      const next = order[Math.min(order.indexOf(real), cur + 1)];
      n.guildTag = next; n.guildAssessedAt = Date.now();
      return R(`🏷️ *Guild assessment:* tag now *${next}-rank*${next !== real ? ` — but your body already fights at ${real}-rank. The tag lags; assess again to climb one more grade.` : ' — tag matches your real power. For now.'}\n🎗️ Potential sash: *${potential}-grade potential* (talent/realm/evolution/comprehension — the sash sees what the tag cannot).`,
        ['.guildtag', '.guildtag assess', '.ladders']);
    }
    return R(`🏷️ *GUILD TAG* — ${n.guildTag ? `*${n.guildTag}-rank* (assessed)` : 'unassessed'} · real body power ${bodyPower(ctx.u)} = ${real}-rank · 🎗️ potential sash *${potential}-grade*\n` +
      GUILD_GRADES.map(([g, need]) => `${g}:${need}`).join(' · ') +
      `\nTags lag real power by design (one grade per assessment) — veterans read the sash, novices read the tag. Gear does not move either.\nAssess: .guildtag assess (${fmt(50000)})`,
      ['.guildtag assess', '.ladders']);
  }, ['guildrank', 'adventurertag']);

  // ── Dual qi/mana incompatibility, dragon hybrid exception ────────────────
  cmd('dualpath', 'Qi vs mana: incompatible pools, dragon hybrids alone fuse both', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    const hybrid = isDragonHybrid(j, n);
    if (sub === 'qi' || sub === 'mana') {
      if (n.dual.path && n.dual.path !== sub && !hybrid) {
        // Incompatibility is real: the other pool rejects you, with backlash.
        n.dual.backlash++; j.injury = (j.injury || 0) + 1;
        const scattered = Math.round(j.qi * 0.1); j.qi -= scattered;
        return R(`💥 *INCOMPATIBILITY BACKLASH* — your meridians are ${n.dual.path}-shaped; ${sub} tears through them. Injury +1, qi scattered -${scattered}, backlashes ${n.dual.backlash}.\nQi and mana do not mix — only a *dragon hybrid* (dragon system/branch/ancient bloodline) fuses both. Purge and switch: .dualpath purge (50 stones)`,
          ['.dualpath purge', '.dualpath']);
      }
      const fusing = hybrid && n.dual.path && n.dual.path !== sub && n.dual.path !== 'fusion';
      if (fusing) j.aura += 1;
      n.dual.path = hybrid && n.dual.path && n.dual.path !== sub ? 'fusion' : sub;
      if (sub === 'qi') { gainQi(ctx.u, 40); n.dual.qiPool += 40; }
      else { n.dual.manaPool += 40; j.blood = Math.min(100, j.blood + 20); }
      return R(`${sub === 'qi' ? '☯️ Qi circulates' : '🔮 Mana gathers'} — pool ${sub === 'qi' ? n.dual.qiPool : n.dual.manaPool}.` +
        (n.dual.path === 'fusion' ? '\n🐉 *DRAGON HYBRID FUSION* — qi and mana braid without tearing. You are the exception the novels whisper about. Aura +1.' : '') +
        (hybrid && n.dual.path !== 'fusion' ? '\n🐉 Dragon blood hums: you could hold the other pool too. Try .dualpath ' + (sub === 'qi' ? 'mana' : 'qi') : ''),
        ['.dualpath', '.cultivate']);
    }
    if (sub === 'purge') {
      if (!n.dual.path) return R('No pool shaped yet. .dualpath qi|mana');
      if (j.stones < 50) return stoneGate(j, 50, `Purging your ${n.dual.path} meridians`, '.dualpath purge');
      j.stones -= 50; const old = n.dual.path;
      n.dual.path = null; n.dual.qiPool = 0; n.dual.manaPool = 0;
      return R(`🪷 Meridians purged of ${old}. Empty, aching, free. Choose again: .dualpath qi|mana`, ['.dualpath qi', '.dualpath mana']);
    }
    return R(`☯️🔮 *DUAL PATH* — shaped: *${n.dual.path || 'none'}* · qi pool ${n.dual.qiPool} · mana pool ${n.dual.manaPool} · backlashes ${n.dual.backlash}\nQi and mana are incompatible in one body — switching pools without purging causes backlash. *Dragon hybrids alone fuse both.*\nYou: ${hybrid ? '🐉 dragon hybrid — fusion open' : 'not a dragon hybrid (dragon system/branch or ancient bloodline)'}\n.dualpath qi · .dualpath mana · .dualpath purge (50 stones)`,
      ['.dualpath qi', '.dualpath mana']);
  }, ['qimana', 'manapath']);

  // ── Beast crystals: four sinks ───────────────────────────────────────────
  cmd('beastcrystal', 'Beast crystals: hunt/convert, four sinks (pet/gear/pill/tree)', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'hunt') {
      if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Beast crystals');
      const tier = Math.max(0, Math.min(REALMS.length - 1, ctx.args[1] === undefined ? j.realm : (parseInt(ctx.args[1]) || 0)));
      const got = 1 + Math.floor(ctx.peace.rng() * 3) + Math.floor(tier / 3);
      n.beastCrystals += got;
      const qi = expYield(j, tier, 20 + tier * 15); gainQi(ctx.u, qi);
      return R(`💎 Hunted tier-${tier} crystal beasts: +${got} beast crystals (held ${n.beastCrystals})${qi ? ` · +${qi} qi` : ' · +0 qi (weak prey)'}. Four sinks wait: pet, gear, pill, tree.`, ['.beastcrystal', '.pet']);
    }
    if (sub === 'convert') {
      const qty = Math.max(1, parseInt(ctx.args[1]) || 1);
      if (j.cores < qty * 5) return coreGate(j, qty * 5, `Converting ${qty} beast crystal${qty > 1 ? 's' : ''} (5 cores each)`, `.beastcrystal convert ${qty}`);
      j.cores -= qty * 5; n.beastCrystals += qty;
      return R(`💎 ${qty * 5} cores condensed into ${qty} beast crystal(s). Held ${n.beastCrystals}.`, ['.beastcrystal']);
    }
    if (sub === 'sink') {
      const sink = (ctx.args[1] || '').toLowerCase();
      if (!['pet', 'gear', 'pill', 'tree'].includes(sink))
        return R('Four sinks: .beastcrystal sink pet|gear|pill|tree (1 crystal each)');
      if (n.beastCrystals < 1) return crystalGate(j, n, 1, `Crystal sink ${sink}`, `.beastcrystal sink ${sink}`);
      if (sink === 'pet') {
        if (!n.pet) return R('No pet to feed. Adopt first: .pet adopt <name> — crystal kept.');
        n.beastCrystals--; n.pet.xp += 40;
        return R(`💎🐾 ${n.pet.name} crunches the crystal: pet XP +40 (${n.pet.xp}). Evolve branches: .pet evolve`, ['.pet']);
      }
      if (sink === 'gear') {
        if (!j.weapon && !j.armor) return R('No gear to infuse. Forge first: .forge weapon — crystal kept.');
        n.beastCrystals--;
        const item = j.weapon || j.armor; item.power += 15; item.beastInfused = (item.beastInfused || 0) + 1;
        return R(`💎⚔️ Crystal infused into ${item.name}: +15 combat power (now +${item.power}). Combat only — gear never moves breakthrough or stat caps.`, ['.beastcrystal']);
      }
      if (sink === 'pill') {
        if (!n.gradedPills.length) return R('No graded pill to purify. Brew: .pillforge brew — crystal kept.');
        n.beastCrystals--;
        const pill = n.gradedPills.sort((a, b) => b.purity - a.purity)[0];
        pill.purity = Math.min(100, pill.purity + 10);
        return R(`💎🧪 Crystal fire purifies your best pill: ${pill.tier} pill purity → ${pill.purity}%. Use: .pillforge use`, ['.pillforge']);
      }
      // tree sink handled with the spirit tree, same crystal
      const w = world(ctx), tree = w.trees[j.region];
      if (!tree) return R(`No spirit tree in ${REGIONS[j.region].name} to feed. Plant: .spirittree plant — crystal kept.`);
      n.beastCrystals--; tree.level = Math.min(9, tree.level + 1); tree.health = Math.min(100, tree.health + 20);
      return R(`💎🌳 The ${REGIONS[j.region].name} spirit tree drinks the crystal: level ${tree.level}, health ${tree.health}. Harvest: .spirittree harvest`, ['.spirittree']);
    }
    return R(`💎 *BEAST CRYSTALS* — held ${n.beastCrystals}\nEarn: .beastcrystal hunt [tier] · .beastcrystal convert <n> (5 cores each)\n*Four sinks* (1 crystal): sink pet (pet XP) · sink gear (+15 combat, gear only) · sink pill (+10% purity) · sink tree (spirit tree level)`,
      ['.beastcrystal hunt', '.beastcrystal sink pet', '.pet']);
  }, ['beastcrystals', 'crystalsink']);

  // ── Branching pet evolution ──────────────────────────────────────────────
  cmd('pet', 'Pet: adopt, feed crystals, branching evolution (swift/armored/arcane)', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    const syncServant = () => { // pet fights beside you via servants, never a party slot
      j.servants = j.servants.filter(s => !s.pet);
      if (n.pet) j.servants.push({ name: `${n.pet.name} (${n.pet.form})`, power: n.pet.power, pet: true });
    };
    if (sub === 'adopt') {
      if (n.pet) return R(`🐾 ${n.pet.name} already rides with you (${n.pet.form}, power ${n.pet.power}). One heart, one pet.`);
      const name = ctx.args.slice(1).join(' ') || 'Little Beast';
      if (j.cores < 10) return coreGate(j, 10, 'Adopting a spirit-beast egg', `.pet adopt ${name}`);
      j.cores -= 10;
      n.pet = { name, form: 'Spirit Cub', xp: 0, level: 1, power: 30, branch: null, evolutions: 0 };
      syncServant();
      return R(`🐾🥚 *${name} hatches* — a Spirit Cub, power 30, fighting beside you (no party slot). Feed beast crystals: .beastcrystal sink pet · branches at 100 XP: .pet evolve`, ['.pet', '.beastcrystal hunt']);
    }
    if (!n.pet) return R('🐾 No pet. Adopt a spirit-beast egg: .pet adopt <name> (10 cores)', ['.pet adopt Shadow']);
    if (sub === 'feed') {
      if (n.beastCrystals < 1) return crystalGate(j, n, 1,
        `Feeding ${n.pet.name} (+40 pet XP)`, '.pet feed');
      n.beastCrystals--; n.pet.xp += 40;
      return R(`🐾💎 ${n.pet.name} devours a crystal: XP ${n.pet.xp}. ${n.pet.xp >= 100 * (n.pet.evolutions + 1) ? 'Ready to branch-evolve: .pet evolve swift|armored|arcane' : ''}`, ['.pet evolve']);
    }
    if (sub === 'evolve') {
      const branch = (ctx.args[1] || '').toLowerCase();
      const need = 100 * (n.pet.evolutions + 1);
      if (!PET_BRANCHES[branch]) {
        const choice = `🐾 Branching evolution — choose the shape of ${n.pet.name}:\n` +
          Object.entries(PET_BRANCHES).map(([id, [label, stat, desc]]) =>
            `.pet evolve ${id} — ${label} (+${stat.toUpperCase()} to you, ${desc})`).join('\n') +
          `\nBranches lock per evolution.`;
        if (n.pet.xp < need) { const g = petXpGate(j, n, n.pet.name, need,
          n.pet.xp, '.pet feed', '.pet evolve swift|armored|arcane',
          'The branch shape locks for this evolution and the bond raises your stat.', 'pet XP');
          g.text = choice + '\n' + g.text; return g; }
        if (n.beastCrystals < 2) { const g = crystalGate(j, n, 2,
          'Branch evolution', '.pet evolve swift|armored|arcane');
          g.text = choice + '\n' + g.text; return g; }
        return R(choice + `\n${n.pet.name} stands ready: ${n.pet.xp} pet XP, ${n.beastCrystals} beast crystals.`,
          ['.pet evolve swift', '.pet evolve armored', '.pet evolve arcane']);
      }
      if (n.pet.xp < need) return petXpGate(j, n, n.pet.name, need,
        n.pet.xp, '.pet feed', `.pet evolve ${branch}`,
        `${PET_BRANCHES[branch][0]} — +${PET_BRANCHES[branch][1].toUpperCase()} to you, ${PET_BRANCHES[branch][2]}.`, 'pet XP');
      if (n.beastCrystals < 2) return crystalGate(j, n, 2, `Branch evolution`, '.pet');
      n.beastCrystals -= 2; n.pet.xp -= need; n.pet.evolutions++; n.pet.level += 5;
      n.pet.branch = branch; n.pet.form = PET_BRANCHES[branch][0];
      n.pet.power += 80 + n.pet.evolutions * 40;
      const got = capStat(j, PET_BRANCHES[branch][1], 2);
      syncServant();
      return R(`🐾🧬 *PET EVOLUTION — ${n.pet.name} becomes ${n.pet.form}!* ${PET_BRANCHES[branch][2]}. Pet power ${n.pet.power}, your ${PET_BRANCHES[branch][1].toUpperCase()} +${got} (bond, capped). Next branch at ${100 * (n.pet.evolutions + 1)} XP.`,
        ['.pet', '.beastcrystal hunt']);
    }
    return R(`🐾 *${n.pet.name}* — ${n.pet.form} · Lv${n.pet.level} · power ${n.pet.power} · XP ${n.pet.xp} · evolutions ${n.pet.evolutions}${n.pet.branch ? ` · branch ${n.pet.branch}` : ''}\nBeast crystals ${n.beastCrystals}. Feed: .pet feed · branch-evolve: .pet evolve swift|armored|arcane`, ['.pet feed', '.pet evolve']);
  }, ['spiritpet', 'beastpet']);

  // ── Manufactured beast-human vs natural line vs hunters ──────────────────
  const BEASTHUMAN = {
    manufactured: ['🧪', 'Manufactured Solution', 'Lab-born beast-human: instant power, instability, upkeep. Hunters smell the chemicals.'],
    natural: ['🌙', 'Natural Line', 'Born of the old blood: slow, stable, moon-synced. No upkeep, no shortcuts.'],
    hunter: ['🏹', 'Beast Hunter', 'You hunt what the labs made and the moon blessed. Rep with settlements, dread to beasts.'],
  };
  cmd('beasthuman', 'Beast-human lines: manufactured solution vs natural line vs hunters', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    const bh = n.beastHuman;
    if (BEASTHUMAN[sub] && sub !== bh.line) {
      if (bh.line) {
        if (j.stones < 60) return stoneGate(j, 60, `Purging the ${BEASTHUMAN[bh.line][1]} from your blood (lines do not stack)`, `.beasthuman ${sub}`);
        j.stones -= 60; bh.level = 0; bh.instability = 0;
      }
      bh.line = sub;
      if (sub === 'manufactured') { const got = capStat(j, 'str', 4); bh.instability = 30;
        return R(`🧪 *MANUFACTURED SOLUTION injected.* STR +${got} instantly — and instability 30%. Power now, pay upkeep in crystals, hunters will come. Dose/advance: .beasthuman advance`, ['.beasthuman advance']); }
      if (sub === 'natural') return R(`🌙 *NATURAL LINE awakens.* No instant gift — the old blood grows with the moon. Advance under moonlight: .beasthuman advance (hunger-fed, stable).`, ['.beasthuman advance', '.moon']);
      return R(`🏹 *BEAST HUNTER sworn.* Manufactured and natural alike are prey with paperwork. Hunt: .beasthuman advance`, ['.beasthuman advance']);
    }
    if (sub === 'advance') {
      if (!bh.line) return R('Choose a line first: .beasthuman manufactured|natural|hunter');
      if (!spendEnergy(j, 18)) return energyWall(ctx, j, 18, 'Beast-human lines');
      if (bh.line === 'manufactured') {
        if (n.beastCrystals < 1) { bh.instability = Math.min(100, bh.instability + 15);
          return R(`🧪⚠️ Upkeep unpaid — no beast crystal. Instability climbs to ${bh.instability}%. The solution eats its host when unfed. .beastcrystal hunt`); }
        n.beastCrystals--; bh.level++; bh.instability = Math.max(10, bh.instability - 5);
        const got = capStat(j, 'str', 2); gainQi(ctx.u, 30);
        return R(`🧪 Dose ${bh.level} stabilised with a crystal: STR +${got}, +30 qi, instability ${bh.instability}%. Manufactured power is rented, never owned.`, ['.beasthuman']);
      }
      if (bh.line === 'natural') {
        if (n.hunger < 30) return R('🌙 The natural line grows fed, not starved. Eat: .hunger eat');
        const moon = moonPhase(); bh.level++;
        const got = capStat(j, moon.full ? 'agi' : 'vit', moon.full ? 3 : 2);
        n.hunger -= 15; gainQi(ctx.u, moon.full ? 80 : 35);
        return R(`🌙 Natural line deepens (Lv${bh.level}) under ${moon.name}: ${moon.full ? 'AGI' : 'VIT'} +${got}, +${moon.full ? 80 : 35} qi, hunger -15. Slow. Stable. Yours.`, ['.beasthuman', '.moon']);
      }
      // hunter: triangle — manufactured prey pays best, natural fights back
      bh.hunts++; bh.level++;
      const prey = ctx.peace.rng() < 0.5 ? 'manufactured' : 'natural';
      const pay = prey === 'manufactured' ? 180000 : 120000;
      ctx.u.wallet += pay; j.rep += 2; j.cores += 4;
      if (prey === 'natural') j.injury = (j.injury || 0) + 1;
      return R(`🏹 Hunted a ${prey} beast-human (hunt #${bh.hunts}): +${fmt(pay)} bounty, +4 cores, rep +2${prey === 'natural' ? ', but the old blood fought back — injury +1' : ' — lab-made prey, clean kill'}. Settlements sleep safer; beasts remember your scent.`, ['.beasthuman advance']);
    }
    return R(`🧬 *BEAST-HUMAN LINES* — yours: ${bh.line ? `${BEASTHUMAN[bh.line][0]} ${BEASTHUMAN[bh.line][1]} Lv${bh.level}${bh.line === 'manufactured' ? ` · instability ${bh.instability}%` : ''}${bh.line === 'hunter' ? ` · hunts ${bh.hunts}` : ''}` : 'none'}\n` +
      Object.entries(BEASTHUMAN).map(([id, [icon, label, desc]]) => `${bh.line === id ? '✅' : '▫️'} .beasthuman ${id} — ${icon} ${label}. ${desc}`).join('\n') +
      `\nAdvance your line: .beasthuman advance (switching purges for 60 stones)`,
      ['.beasthuman manufactured', '.beasthuman natural', '.beasthuman hunter']);
  }, ['beastline', 'solution']);

  // ── Curse-removal voluntary loyalty endgame ──────────────────────────────
  cmd('curse', 'Cursed retainer: build loyalty, remove the curse, they choose to stay or go', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    const c = n.curse;
    if (sub === 'accept') {
      if (c.retainer) return R(`⛓️ ${c.retainer} already serves under the curse (loyalty ${c.loyalty}).`);
      if (c.freed) return R('The curse is already broken. What remains is whatever they chose.');
      const name = ctx.args.slice(1).join(' ') || 'Ashen Retainer';
      c.retainer = name; c.loyalty = 0;
      j.servants.push({ name: `${name} (cursed)`, power: 120, cursed: true });
      return R(`⛓️ *${name}* kneels — bound by a curse, not by choice. Power +120 while bound.\nThe endgame is not keeping them bound. Build loyalty (.curse care), then break it (.curse remove) and see who they choose to be.`, ['.curse care', '.curse']);
    }
    if (!c.retainer && !c.freed) return R('⛓️ No cursed retainer. Accept one: .curse accept <name> — power now, a choice later.', ['.curse accept Ashen']);
    if (sub === 'care') {
      if (c.freed) return R('No curse left to soften. Loyalty now is just loyalty.');
      if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Cursed retainer');
      const deeds = ['shared your meal without being asked', 'asked their real name and used it',
        'took their night watch so they could sleep', 'defended them before the sect elders',
        'taught them a skill the curse never allowed'];
      c.loyalty = Math.min(100, c.loyalty + 12 + Math.floor(n.merit / 20));
      return R(`⛓️🤝 You ${deeds[Math.floor(ctx.peace.rng() * deeds.length)]}. Loyalty ${c.loyalty}/100 — not the curse talking, the person. ${c.loyalty >= 60 ? 'Break it: .curse remove — they will likely stay by choice.' : 'Remove too early and freedom walks away.'}`, ['.curse care', '.curse remove']);
    }
    if (sub === 'remove') {
      if (c.freed) return R('Already freed.');
      if (j.mats.herbs < 6 || j.stones < 40)
        return riteGate(j, 'The curse-removal rite', '.curse remove', [
          { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 6 },
          { label: 'stones', kind: 'stones', have: j.stones, need: 40 }]);
      j.mats.herbs -= 6; j.stones -= 40; c.freed = true;
      const stayChance = Math.min(0.95, 0.15 + c.loyalty / 125 + n.merit / 500);
      const stays = ctx.peace.rng() < stayChance;
      c.stayed = stays;
      j.servants = j.servants.filter(s => !s.cursed);
      if (stays) {
        j.servants.push({ name: `${c.retainer} (voluntary oath)`, power: 180, loyal: true });
        n.merit += 25; n.fame += 8;
        if (!n.titles.includes('Chainbreaker')) n.titles.push('Chainbreaker');
        return R(`⛓️💥 *CURSE BROKEN.* ${c.retainer} stands free… and kneels again, by choice. *Voluntary loyalty* — the only kind that counts. Power +180 (stronger free than bound), merit +25, fame +8, title Chainbreaker.`, ['.curse', '.meritvault']);
      }
      n.merit += 15; n.fame += 4;
      return R(`⛓️💥 *CURSE BROKEN.* ${c.retainer} breathes free air, bows once — and walks into their own life. Loyalty ${c.loyalty} was not enough to make staying a choice. Merit +15, fame +4 for freeing them anyway. That, too, is the endgame.`, ['.curse', '.meritvault']);
    }
    return R(`⛓️ *CURSED RETAINER* — ${c.freed ? `${c.retainer}: freed, ${c.stayed ? 'stayed by voluntary oath (+180)' : 'chose their own road'}` : `${c.retainer}: bound (+120) · loyalty ${c.loyalty}/100`}\nCare builds the person, not the chain: .curse care · break it: .curse remove (6 herbs + 40 stones)`, ['.curse care', '.curse remove']);
  }, ['cursedretainer', 'chainbreaker']);

  // ── Trait-stealing physique ──────────────────────────────────────────────
  const TRAIT_FOES = {
    wolf: ['str', 'Wolf Muscle'], serpent: ['agi', 'Serpent Spine'], boar: ['vit', 'Ironhide'],
    wraith: ['int', 'Grave Mind'], fox: ['luck', 'Fox Fortune'], hawk: ['per', 'Hawk Eyes'],
    noble: ['cha', 'Noble Bearing'], monk: ['wil', 'Monk Resolve'],
  };
  cmd('traitsteal', 'Trait-stealing physique: imprint foe traits into your body (slots by realm)', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    const slots = 2 + Math.floor(j.realm / 2);
    if (TRAIT_FOES[sub] || sub === 'player') {
      let stat, label;
      if (sub === 'player') {
        // UX37: validate the target before energy moves — usage,
        // Peace, self and stranger doors burned 18 energy and/or
        // seeded a fresh account to imprint from.
        if (!ctx.mentions[0]) return R('Usage: .traitsteal player @user — imprint their strongest trait (they keep theirs)');
        if (ctx.mentions[0] === ctx.from) return R('🧬 You cannot imprint your own trait — nothing stolen, no energy spent.');
        if (ctx.botJid && ctx.mentions[0] === ctx.botJid) return R('🧬 Peace itself has no trait to imprint — nothing stolen, no energy spent.');
        const t = existingOperative(ctx.peace, ctx.mentions[0]);
        if (!t) return R('🧬 That cultivator has no account yet — they have not played, so nothing was done. Their own first command creates their account.');
        const tj = ensureJ(t);
        stat = Object.entries(tj.stats).sort((a, b) => b[1] - a[1])[0][0];
        label = `${t.name}'s ${stat.toUpperCase()} trait`;
      } else [stat, label] = TRAIT_FOES[sub];
      const steals = n.traitSteals[label] || 0;
      if (steals >= 3) return R(`🧬 ${label} is fully imprinted (×3). The physique learns nothing more from it — steal variety.`);
      if (n.traits.length >= slots && !n.traits.includes(label))
        return R(`🧬 Physique slots full (${n.traits.length}/${slots} at ${REALMS[j.realm]}). Break through for more slots, or deepen held traits. Held: ${n.traits.join(' · ')}`);
      if (!spendEnergy(j, 18)) return energyWall(ctx, j, 18, 'Trait-stealing physique');
      n.traitSteals[label] = steals + 1;
      if (!n.traits.includes(label)) n.traits.push(label);
      const got = capStat(j, stat, steals === 0 ? 2 : 1);
      n.hunger = Math.max(0, n.hunger - 10);
      return R(`🧬🩸 *Trait stolen: ${label}* (imprint ×${steals + 1}/3) — ${stat.toUpperCase()} +${got} (vessel cap ${statCapFor(j)}), hunger -10. The physique rewrites itself with other creatures' gifts. Slots ${n.traits.length}/${slots}.`, ['.traitsteal', '.statcap']);
    }
    return R(`🧬 *TRAIT-STEALING PHYSIQUE* — slots ${n.traits.length}/${slots} (2 + realm/2)\nHeld: ${n.traits.map(t => `${t} ×${n.traitSteals[t]}`).join(' · ') || 'none'}\nSteal: ` +
      Object.entries(TRAIT_FOES).map(([id, [stat, label]]) => `.traitsteal ${id} (${label}, +${stat.toUpperCase()})`).join('\n') +
      `\nOr imprint a player: .traitsteal player @user (copy, never theft of their stat)`,
      ['.traitsteal wolf', '.traitsteal fox']);
  }, ['trait', 'stealtrait']);

  // ── First-ascension server event: opens the world gate for everyone ──────
  cmd('ascension', 'First ascension: first to Immortal Ascension opens the world gate', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'claim') {
      if (w.gateOpen) return R(`🌌 The world gate already stands open — first ascendant ${w.firstAscendant}. Enter: .ascension enter`);
      if (j.realm < 10)
        return R(`🌌 Ascension demands Immortal Ascension realm (you ${REALMS[j.realm]}). The first to cross opens the gate for the whole server — history has one name on it. Cultivate: .cultivate .enlighten`);
      w.gateOpen = true; w.firstAscendant = ctx.u.name; n.ascended = true;
      w.worldQi += 1000;
      w.chronicle2.unshift(`🌌 FIRST ASCENSION: ${ctx.u.name} opened the world gate`);
      n.fame += 50; j.aura += 3; gainQi(ctx.u, 1000);
      if (!n.titles.includes('First Ascendant')) n.titles.push('First Ascendant');
      n.activeTitle = 'First Ascendant';
      return R(`🌌⚡ *FIRST ASCENSION — SERVER EVENT!* ${ctx.u.name} crosses into Immortal Ascension and the *WORLD GATE OPENS* for everyone. World qi +1000 (stage ${WORLD_STAGES[worldStage(w.worldQi)][0]}), fame +50, aura +3, title First Ascendant. Every player may now .ascension enter.`,
        ['.ascension enter', '.worldevo']);
    }
    if (sub === 'enter') {
      if (!w.gateOpen) return R('🌌 The world gate is sealed. Someone must ascend first (.ascension claim at Immortal Ascension) — perhaps you.');
      if (j.realm < 5) return R(`🌌 Gate winds would shred you below Soul Formation (you ${REALMS[j.realm]}). Grow, then enter.`);
      if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'First ascension');
      const qi = 150 + j.realm * 60; gainQi(ctx.u, qi); j.stones += 30; n.fame += 2;
      return R(`🌌 You step through the gate ${w.firstAscendant} opened: otherworld qi +${qi}, +30 stones, fame +2. The higher world is real now — for everyone, because one person crossed first. Regions beyond: .higherworld`, ['.higherworld', '.ascension', '.worldevo']);
    }
    return R(`🌌 *ASCENSION / WORLD GATE* — ${w.gateOpen ? `OPEN · first ascendant ${w.firstAscendant}` : 'SEALED · no one has crossed yet'}\nYou: ${REALMS[j.realm]}${n.ascended ? ' · 👑 First Ascendant' : ''}\nFirst to Immortal Ascension claims the server event: .ascension claim · through the gate (Soul Formation+): .ascension enter`,
      ['.ascension claim', '.ascension enter', '.worldevo']);
  }, ['worldgate', 'ascend']);

  // ── Pill tiers with purity % ─────────────────────────────────────────────
  cmd('pillforge', 'Graded pills: tiers Mortal→Saint with purity %, bonus scales', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'brew') {
      const tier = PILL_TIERS.find(t => t[0] === (ctx.args[1] || 'mortal').toLowerCase());
      if (!tier) return R('Usage: .pillforge brew <' + PILL_TIERS.map(t => t[0]).join('|') + '>');
      if (j.mats.herbs < tier[2]) return riteGate(j, tier[1], `.pillforge brew ${tier[0]}`, [
        { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: tier[2] }], n);
      j.mats.herbs -= tier[2];
      const a = attributes(ctx.u);
      const stage = worldStage(world(ctx).worldQi);
      // Purity: skill + profession + evolved world; never gear.
      const purity = Math.max(30, Math.min(100, Math.round(
        45 + a.int * 0.7 + a.wil * 0.4 + stage * 4
        + (j.profession === 'alchemist' ? 12 : 0) + (ctx.peace.rng() - 0.5) * 30)));
      n.gradedPills.push({ tier: tier[0], purity });
      return R(`🧪 *${tier[1]}* forged — purity *${purity}%*${purity >= 90 ? ' (near-perfect; the furnace sang)' : purity < 50 ? ' (cloudy; impurities remain)' : ''}. Breakthrough bonus if used: +${Math.round(pillBonusFor({ tier: tier[0], purity }) * 100)}%. Held ${n.gradedPills.length}. Purify further: .beastcrystal sink pill`,
        ['.pillforge use', '.pillforge']);
    }
    if (sub === 'use') {
      if (!n.gradedPills.length) return R('No graded pills. Brew: .pillforge brew spirit');
      n.gradedPills.sort((a, b) => pillBonusFor(b) - pillBonusFor(a));
      const pill = n.gradedPills.shift();
      n.pillBonus = pillBonusFor(pill);
      const imp = impurityGainFor(n, pill); n.impurity = Math.min(150, n.impurity + imp); // cleansing physique refuses part of the poison
      const tier = PILL_TIERS.find(t => t[0] === pill.tier);
      return R(`🧪💊 *${tier[1]}* (${pill.purity}% purity) dissolves on your tongue. Next breakthrough +${Math.round(n.pillBonus * 100)}% (body medicine, burns on the attempt). Impurity +${imp} (now ${n.impurity}${n.impurity >= 70 ? ' — ⚠️ pill poison: detox .pillpoison detox' : ''}). Go: .breakthrough`, ['.breakthrough', '.pillforge', '.pillpoison']);
    }
    return R(`🧪 *PILL FORGE* — tiers × purity decide the bonus (cap +25%)\n` +
      PILL_TIERS.map(([id, label, herbs, base]) =>
        `.pillforge brew ${id} — ${label} · ${herbs} herbs · base +${Math.round(base * 100)}% at 100% purity`).join('\n') +
      `\nHeld: ${n.gradedPills.map(p => `${p.tier} ${p.purity}%`).join(' · ') || 'none'} · plain pills ${j.pills} (.alchemy)\nUse best: .pillforge use · purify: .beastcrystal sink pill`,
      ['.pillforge brew spirit', '.pillforge use']);
  }, ['gradedpill', 'pilltier']);

  // ── Star-chase points race event ─────────────────────────────────────────
  cmd('starchase', 'Star-chase race: shared points race, prize pool to the leader', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'start') {
      if (w.starchase) return R(`⭐ A star-chase is already running (pool ${fmt(w.starchase.pool)}). Chase: .starchase chase`);
      const entry = Math.max(50000, parseInt(ctx.args[1]) || 100000);
      if (ctx.u.wallet < entry) return R(`Opening a star-chase seeds the pool with ${fmt(entry)}. Wallet ${fmt(ctx.u.wallet)}.`);
      ctx.u.wallet -= entry;
      w.starchase = { pool: entry, points: {}, names: {}, starter: ctx.from, at: Date.now() };
      return R(`⭐🌠 *STAR-CHASE OPEN!* Falling stars streak the sky — chase them for points, leader takes the pool ${fmt(entry)}. Everyone: .starchase chase (12 energy). Starter closes: .starchase close`,
        ['.starchase chase']);
    }
    if (!w.starchase) return R('⭐ No star-chase running. Open one: .starchase start [pool]', ['.starchase start 100000']);
    const race = w.starchase;
    if (sub === 'chase') {
      if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Star-chase race');
      const a = attributes(ctx.u);
      const moon = moonPhase();
      const pts = Math.max(1, Math.round(4 + a.agi * 0.35 + a.per * 0.25 + ctx.peace.rng() * 12 + (moon.full ? 4 : 0)));
      race.points[ctx.from] = (race.points[ctx.from] || 0) + pts;
      race.names[ctx.from] = ctx.u.name; n.starPts += pts;
      const lead = Object.entries(race.points).sort((x, y) => y[1] - x[1])[0];
      return R(`⭐🌠 You chase a falling star across rooftops: +${pts} pts (${race.points[ctx.from]} total)${moon.full ? ' · full-moon bonus' : ''}. Leader: ${race.names[lead[0]]} (${lead[1]}). Pool ${fmt(race.pool)}.`,
        ['.starchase chase', '.starchase']);
    }
    if (sub === 'close') {
      if (race.starter !== ctx.from) return R('Only the starter closes the chase. Keep running: .starchase chase');
      const rows = Object.entries(race.points).sort((x, y) => y[1] - x[1]);
      if (!rows.length) { ctx.u.wallet += race.pool; w.starchase = null;
        return R('⭐ Chase closed with no runners — pool returned to the starter.'); }
      const [winnerId, winnerPts] = rows[0];
      const winner = winnerId === ctx.botJid ? null : existingOperative(ctx.peace, winnerId);
      if (winner) { winner.wallet += race.pool; ensureNovel(winner).fame += 6; ensureJ(winner).stones += 20; }
      w.chronicle2.unshift(`⭐ Star-chase won by ${race.names[winnerId]} (${winnerPts} pts, ${fmt(race.pool)})`);
      const pool = race.pool; w.starchase = null;
      return R(`⭐🏆 *STAR-CHASE WON by ${race.names[winnerId]}* — ${winnerPts} pts takes the pool ${fmt(pool)}, +20 stones, fame +6.\nStandings: ${rows.map(([id, p]) => `${race.names[id]} ${p}`).join(' · ')}`,
        ['.starchase start 100000', '.fame']);
    }
    const rows = Object.entries(race.points).sort((x, y) => y[1] - x[1]);
    return R(`⭐ *STAR-CHASE LIVE* — pool ${fmt(race.pool)} · your pts ${race.points[ctx.from] || 0} (lifetime ${n.starPts})\nStandings: ${rows.map(([id, p]) => `${race.names[id]} ${p}`).join(' · ') || 'no runners yet'}\nChase: .starchase chase (12 energy, AGI/PER/moon count) · starter closes: .starchase close`,
      ['.starchase chase', '.starchase close']);
  }, ['starchaserace', 'fallingstar']);

  // ── Territory spirit tree artifact ───────────────────────────────────────
  cmd('spirittree', 'Territory spirit tree: plant, tend, harvest, grow the artifact', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
    const region = j.region, tree = w.trees[region];
    if (sub === 'plant') {
      if (tree) return R(`🌳 ${REGIONS[region].name} already holds a spirit tree (Lv${tree.level}, planted by ${tree.ownerName}). Tend or harvest it.`);
      if (n.beastCrystals < 3 || j.mats.herbs < 10 || j.stones < 50)
        return riteGate(j, 'Planting a territory spirit tree', '.spirittree plant', [
          { label: 'beast crystals', kind: 'crystals', have: n.beastCrystals, need: 3 },
          { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 10 },
          { label: 'stones', kind: 'stones', have: j.stones, need: 50 }]);
      n.beastCrystals -= 3; j.mats.herbs -= 10; j.stones -= 50;
      w.trees[region] = { owner: ctx.from, ownerName: ctx.u.name, level: 1, health: 100, at: Date.now(), artifactClaimed: false };
      w.chronicle2.unshift(`🌳 Spirit tree planted in ${REGIONS[region].name} by ${ctx.u.name}`);
      n.fame += 5;
      return R(`🌳✨ *SPIRIT TREE PLANTED in ${REGIONS[region].name}!* A living territory artifact — it breathes qi over the region, fruits for harvesters, and at Lv3 bears a tree-heart artifact. Fame +5. Tend: .spirittree tend · feed crystals: .beastcrystal sink tree`,
        ['.spirittree tend', '.spirittree harvest']);
    }
    if (!tree) return R(`🌳 No spirit tree in ${REGIONS[region].name}. Plant the territory artifact: .spirittree plant (3 beast crystals + 10 herbs + 50 stones)`, ['.spirittree plant', '.beastcrystal hunt']);
    if (sub === 'tend') {
      if (j.mats.herbs < 2) return riteGate(j, 'Tending the spirit tree', '.spirittree tend', [
        { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 2 }], n);
      if (!spendEnergy(j, 10)) return energyWall(ctx, j, 10, 'Territory spirit tree');
      j.mats.herbs -= 2; tree.health = Math.min(100, tree.health + 15);
      const qi = 10 + tree.level * 8; gainQi(ctx.u, qi);
      if (tree.owner !== ctx.from) { n.citizen.pts += 3; n.citizen.lifetime += 3; } // tending another's tree is citizenship
      return R(`🌳💧 You tend the ${REGIONS[region].name} spirit tree (Lv${tree.level}, health ${tree.health}). Its shade returns +${qi} qi${tree.owner !== ctx.from ? ' · citizen pts +3' : ''}.`, ['.spirittree harvest', '.settlement']);
    }
    if (sub === 'harvest') {
      if (Date.now() - n.treeHarvestAt < 6 * 3600e3 && n.treeHarvestAt)
        return R('🌳 The tree is still fruiting from your last harvest. Six hours, cultivator.');
      n.treeHarvestAt = Date.now();
      const owner = tree.owner === ctx.from || (!!n.higher.faction && w.treeControl[region] === n.higher.faction);
      const fruit = Math.max(1, Math.round(tree.level * (owner ? 2 : 1) * (1 + worldStage(w.worldQi) * 0.25)));
      const qi = fruit * 30; gainQi(ctx.u, qi); j.mats.herbs += fruit;
      tree.health = Math.max(20, tree.health - 10);
      return R(`🌳🍑 Harvested ${fruit} spirit fruit from the Lv${tree.level} tree${owner ? ' (owner share)' : ''}: +${qi} qi, +${fruit} herbs. Tree health ${tree.health} — tend it back.`, ['.spirittree tend']);
    }
    if (sub === 'artifact') {
      if (tree.owner !== ctx.from) return R(`The tree-heart belongs to its planter, ${tree.ownerName}.`);
      if (tree.level < 3) return R(`Tree-heart artifact forms at Lv3 (tree Lv${tree.level}). Feed it: .beastcrystal sink tree`);
      if (tree.artifactClaimed) return R('Tree-heart already claimed from this tree. It grows one heart.');
      tree.artifactClaimed = true;
      j.soulbound = { name: 'Spirit Tree Heart', power: 120 + tree.level * 40, grade: 'celestial' };
      return R(`🌳💚 *TREE-HEART ARTIFACT claimed* — soulbound celestial (+${j.soulbound.power}), grown not forged: it aids breakthrough like body, because the territory grew it with you. Power ${jPower(ctx.u)}.`, ['.spirittree', '.soulforge']);
    }
    const all = Object.entries(w.trees).map(([r, t]) =>
      `${REGIONS[r].name}: Lv${t.level} health ${t.health} by ${t.ownerName}`).join(' · ') || 'none';
    return R(`🌳 *SPIRIT TREES* — ${all}\nHere (${REGIONS[region].name}): Lv${tree.level} · health ${tree.health} · planter ${tree.ownerName}${tree.artifactClaimed ? ' · heart claimed' : tree.level >= 3 ? ' · 💚 heart ready (.spirittree artifact)' : ''}\nPlant: .spirittree plant · tend: .spirittree tend · harvest: .spirittree harvest · feed: .beastcrystal sink tree`,
      ['.spirittree tend', '.spirittree harvest', '.beastcrystal sink tree']);
  }, ['spirittrees', 'treeartifact']);
}
