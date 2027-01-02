// Novel wave-7 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): heirtourney, raiddraft, mayorbudget, mutlineage, poisonpatent, petorigin, hunterguild, heirwar.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave7(cmd, deps) {
  const { ARBITRATION_PANEL, BUILDINGS, CITIZEN_TIERS, DAY, FRAUD_THRESHOLD, HEIR_FACTIONS, HEIR_WAR_TARGET, IMMORTAL_RANKS, IMMORTAL_SECTS, MAYOR_TERM_LIMIT, PATENT_ROYALTY, PATENT_TERM_DAYS, R, RAID_AFFIXES, RAID_CURSES, RAID_ULTIMATES, REGIONS, ULTIMATE_CHARGE, bodyPower, budgetIdle, buildingCondition, capStat, citablePrecedent, citizenTier, comboChainDamage, comboUltimateDamage, crystalGate, energyWall, ensureJ, ensureNovel, escrowGate, fmt, forgeryQuality, fraudEvidence, fusionUltimateDamage, gen6Form, gradeIdx, heirDuelPower, hunterRankFor, impurityBand, lineageDepth, mutationMountPower, originFusionPower, patentActive, patentExpiryLabel, pedigreeAuctionFloor, pedigreeValue, poisonDuelScore, poisonResistanceFor, quadrupleUltimateDamage, raidSynergies, recordRegentAction, regentGoverns, reinvestmentUltimateDamage, riteGate, spendEnergy, stoneGate, syncOffspring, tourneyPrize, tripleUltimateDamage, ultimateDamage, world } = deps;
// ── Wave 7: tournaments, drafting, budgets, lineages, patents ───────────
// Heir-duel tournaments + sect-heir coronation + escrow arbitration
// panels, raid affix drafting/curses + synergy ultimates, treasury
// budgets/audits + mayor succession crises, mutation lineages into
// mounts/servants, poison-crafting duels + antidote patents, gen6
// origin beasts + pedigree auctions, bounty hunter guilds + insurance
// fraud investigations, heir-faction wars + memory forgeries. All
// composed into wave 1–6 state: panels rule wave-6 escrow cases,
// drafted affixes/curses/ultimates move .guildraid strike, budgets
// reserve the decree treasury, mounts/servants ride the servant list,
// patents tax .antidote brew, contracts pay through .vendettaboard
// claim, forgeries break on the memory market's guard.
// VIP dormant, gear combat-only (tournaments/raids/wars grade the
// body), body levels.

// ── Heir-duel tournaments + coronation + escrow arbitration panels ───────
cmd('heirtourney', 'Heir-duel tournaments, sect-heir coronation + escrow arbitration panels', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'open' || sub === 'host') {
    if (!n.immortalSect.id)
      return R('🌌 Tournaments are native-sect business. Join beyond the gate: .immortalsect join <id>');
    const entry = Math.max(0, parseInt(ctx.args[1]) || 0);
    if (j.stones < entry) return escrowGate(j, entry, `Entry`, '.heirtourney');
    if (Object.values(w.tourneys).some(t => t.host === ctx.from && t.status === 'open'))
      return R('🌌🏆 You already host an open tournament. Entrants gather, then: .heirtourney start <id>');
    j.stones -= entry;
    const id = w.seq++;
    w.tourneys[id] = { id, host: ctx.from, hostName: ctx.u.name, entry,
      sect: n.immortalSect.id, status: 'open',
      entrants: { [ctx.from]: ctx.u.name }, at: Date.now() };
    return R(`🌌🏆 *HEIR-DUEL TOURNAMENT #${id} OPEN — ${ctx.u.name}* (${IMMORTAL_SECTS[n.immortalSect.id].name}) hosts${entry ? `, entry ${entry} escrowed stones` : ', honour only'}. Native-sect heirs enter: .heirtourney enter ${id} · host starts the bracket: .heirtourney start ${id} (seeded by heir power, body + rank/merit, gear stays home). Champion takes 90% of the pool and a coronation road: .heirtourney crown`,
      ['.heirtourney enter ' + id, '.heirduel']);
  }
  if (sub === 'enter' || sub === 'join') {
    const t = w.tourneys[parseInt(ctx.args[1])]
      || Object.values(w.tourneys).find(x => x.status === 'open');
    if (!t || t.status !== 'open')
      return R('🌌🏆 No open heir tournament. A native-sect heir hosts: .heirtourney open [entryStones]');
    if (!n.immortalSect.id)
      return R('🌌 Only native-sect heirs enter. Join beyond the gate: .immortalsect join <id>');
    if (t.entrants[ctx.from]) return R(`🌌🏆 Already entered in tournament #${t.id} (${Object.keys(t.entrants).length} heirs). Host starts: .heirtourney start ${t.id}`);
    if (j.stones < t.entry) return escrowGate(j, t.entry, `Entry`, '.heirtourney');
    j.stones -= t.entry; t.entrants[ctx.from] = ctx.u.name;
    return R(`🌌🏆 ${ctx.u.name} (${IMMORTAL_SECTS[n.immortalSect.id].name}, heir power ${heirDuelPower(ctx.u, n)}) enters tournament #${t.id} — ${Object.keys(t.entrants).length} heirs, pool ${t.entry * Object.keys(t.entrants).length} stones. Host starts: .heirtourney start ${t.id}`,
      ['.heirtourney start ' + t.id]);
  }
  if (sub === 'start') {
    const t = w.tourneys[parseInt(ctx.args[1])]
      || Object.values(w.tourneys).find(x => x.host === ctx.from && x.status === 'open');
    if (!t || t.status !== 'open') return R('🌌🏆 No open tournament of yours to start. Host: .heirtourney open [entry]');
    if (t.host !== ctx.from) return R(`🌌🏆 Only host ${t.hostName} starts tournament #${t.id}.`);
    const ids = Object.keys(t.entrants).filter(id => ctx.peace.db.users[id]);
    if (ids.length < 2) return R(`🌌🏆 A bracket needs two heirs (have ${ids.length}). Rivals enter: .heirtourney enter ${t.id}`);
    // Seeded single-elimination: strongest heir power seeds first,
    // odd fields give the top seed a bye; every bout grades the body.
    let alive = ids.map(id => ({ id, name: t.entrants[id],
      power: heirDuelPower(ctx.peace.db.users[id], ensureNovel(ctx.peace.db.users[id])) }))
      .sort((a, b) => b.power - a.power);
    const rounds = [];
    while (alive.length > 1) {
      const next = [], lines = [];
      for (let i = 0; i < alive.length; i += 2) {
        const a = alive[i], b = alive[i + 1];
        if (!b) { next.push(a); lines.push(`${a.name} bye`); continue; }
        const aScore = Math.round(a.power * (0.9 + ctx.peace.rng() * 0.2));
        const bScore = Math.round(b.power * (0.9 + ctx.peace.rng() * 0.2));
        const winner = aScore >= bScore ? a : b, loser = winner === a ? b : a;
        const wn = ensureNovel(ctx.peace.db.users[winner.id]);
        const ln = ensureNovel(ctx.peace.db.users[loser.id]);
        wn.heirDuels++; ln.heirDuels++; wn.heirDuelWins++;
        wn.immortalSect.merit += 15;
        ln.immortalSect.merit = Math.max(0, ln.immortalSect.merit - 5);
        next.push(winner);
        lines.push(`${winner.name} def. ${loser.name} (${Math.max(aScore, bScore)} vs ${Math.min(aScore, bScore)})`);
      }
      rounds.push(lines.join(' · '));
      alive = next;
    }
    const champ = alive[0], champUser = ctx.peace.db.users[champ.id];
    const cn = ensureNovel(champUser);
    const prize = tourneyPrize(t.entry, ids.length);
    ensureJ(champUser).stones += prize;
    cn.tourneyWins++; cn.immortalSect.merit += 60; cn.fame += 12;
    t.status = 'done'; t.champion = champ.id; t.championName = champ.name;
    w.chronicle2.unshift(`🌌🏆 ${champ.name} won heir tournament #${t.id}`);
    return R(`🌌🏆👑 *HEIR TOURNAMENT #${t.id} — CHAMPION ${champ.name}!*\n${rounds.join('\n')}\nPrize ${prize} stones (90% pool, 10% sect tithe), native merit +60, fame +12. ${cn.immortalSect.rank >= 3 ? 'A Native Elder with a crown in reach: .heirtourney crown' : 'Coronation needs Native Elder rank (merit 540) + this win: .immortalsect tribute'}`,
      ['.heirtourney crown', '.immortalsect']);
  }
  if (sub === 'crown' || sub === 'coronation') {
    if (!n.immortalSect.id) return R('🌌 Coronation is native-sect business: .immortalsect join <id>');
    if (n.crownedHeir && n.immortalSect.rank >= 4)
      return R(`🌌👑 Already crowned *Sect Heir of the ${IMMORTAL_SECTS[n.immortalSect.id].name}*. The stipend already pays the crown: .immortalsect stipend`);
    if (n.tourneyWins < 1)
      return R('🌌👑 The crown is won, not claimed: win a heir-duel tournament first (.heirtourney open [entry]).');
    if (n.immortalSect.rank < 3)
      return R(`🌌👑 Coronation crowns a Native Elder (rank 3, merit 540) — you are ${IMMORTAL_RANKS[n.immortalSect.rank]} (merit ${n.immortalSect.merit}). Tribute: .immortalsect tribute stones <qty>`);
    n.immortalSect.rank = 4; n.crownedHeir = true; n.fame += 15;
    const got = capStat(j, IMMORTAL_SECTS[n.immortalSect.id].stat, 3);
    w.chronicle2.unshift(`🌌👑 ${ctx.u.name} crowned Sect Heir of the ${IMMORTAL_SECTS[n.immortalSect.id].name}`);
    return R(`🌌👑✨ *SECT-HEIR CORONATION — ${ctx.u.name}, Sect Heir of the ${IMMORTAL_SECTS[n.immortalSect.id].name}!* Tournament-proven, elder-ranked, crowned before the gate. Fame +15, ${IMMORTAL_SECTS[n.immortalSect.id].stat.toUpperCase()} +${got} (vessel-capped); the native stipend now pays Sect-Heir rate: .immortalsect stipend`,
      ['.immortalsect stipend', '.heirduel']);
  }
  if (sub === 'panel' || sub === 'arbitrate' || sub === 'vote') {
    const action = sub === 'panel' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'panel' ? 2 : 1;
    const lotId = parseInt(ctx.args[argAt]);
    const c = w.escrowCases[lotId];
    if (!c)
      return R('Usage: .heirtourney panel seat <sealedLot#> · .heirtourney panel vote <lot> disputant|other — panels rule answered escrow disputes (.heirduel dispute)');
    if (c.disputant === ctx.from || c.other === ctx.from)
      return R('🌌⚖️ Parties do not sit on their own arbitration panel. Seat three neutrals: .heirtourney panel seat ' + lotId);
    if (!c.answered)
      return R(`🌌⚖️ ${c.otherName} has not answered lot #${lotId} yet — a panel rules only answered cases (.heirduel answer ${lotId}).`);
    c.panel ??= { votes: {} };
    if (action === 'seat' || action === 'join') {
      if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
        return R('🌌⚖️ Panelists are native-sect heirs or Resident+ citizens. Join a sect (.immortalsect) or settle (.settlement serve).');
      if (c.panel.votes[ctx.from] !== undefined)
        return R(`🌌⚖️ Already seated on lot #${lotId}'s panel. Vote: .heirtourney panel vote ${lotId} disputant|other`);
      if (Object.keys(c.panel.votes).length >= ARBITRATION_PANEL)
        return R(`🌌⚖️ Lot #${lotId}'s panel is full (${ARBITRATION_PANEL} seats). Their votes rule it.`);
      c.panel.votes[ctx.from] = null;
      return R(`🌌⚖️ ${ctx.u.name} takes a seat on the arbitration panel for lot #${lotId} (${c.disputantName} vs ${c.otherName}, bond ${c.bond}) — ${Object.keys(c.panel.votes).length}/${ARBITRATION_PANEL} seated. Vote: .heirtourney panel vote ${lotId} disputant|other`,
        ['.heirtourney panel vote ' + lotId + ' disputant']);
    }
    if (action === 'vote' || sub === 'vote') {
      const side = (ctx.args[argAt + 1] || ctx.args[2] || '').toLowerCase();
      if (!(ctx.from in c.panel.votes))
        return R(`🌌⚖️ Seat yourself first: .heirtourney panel seat ${lotId}`);
      if (!['disputant', 'other'].includes(side))
        return R(`Usage: .heirtourney panel vote ${lotId} disputant|other (${c.disputantName} disputed, ${c.otherName} answered)`);
      // Wave 10 precedent citations (.heirinherit): a panelist may
      // cite overturned precedent law in their vote; the ruling is
      // then precedent-backed and appeals bond dearer (.sectregalia).
      const citing = (ctx.args[argAt + 2] || '').toLowerCase() === 'cite';
      // Wave 11 citation chains (.precedentchain): only live (not
      // overruled) overturned law is citable, and citing it extends
      // its chain into this ruling.
      const cited = citing ? citablePrecedent(w.precedents) : null;
      if (citing && !cited)
        return R('👑⚖️📜 No overturned precedent stands to cite. Appeal outcomes become law first: .heirset precedent');
      c.panel.votes[ctx.from] = side;
      c.panel.citations ??= {};
      if (citing && !c.panel.citations[ctx.from]) {
        c.panel.citations[ctx.from] = 1; n.precedentCitations++;
        cited.citations = (cited.citations || 0) + 1;
        c.panel.citationChain = Math.max(c.panel.citationChain || 0,
          (cited.chain || 0) + 1);
      }
      const votes = Object.values(c.panel.votes).filter(Boolean);
      if (votes.length < ARBITRATION_PANEL)
        return R(`🗳️⚖️ Panel vote recorded (${side}${citing ? ', citing precedent law 📜' : ''}) on lot #${lotId}: ${votes.length}/${ARBITRATION_PANEL} votes in. The panel rules at ${ARBITRATION_PANEL}.`,
          ['.heirtourney panel seat ' + lotId]);
      const disputantWins = votes.filter(v => v === 'disputant').length > ARBITRATION_PANEL / 2;
      delete w.escrowCases[lotId];
      // Wave 8 arbitration appeals (.sectregalia appeal): the ruling is
      // recorded so the loser can appeal it before fresh neutrals.
      w.arbitrationRulings[lotId] = { lot: lotId, disputant: c.disputant,
        disputantName: c.disputantName, other: c.other, otherName: c.otherName,
        bond: c.bond, winner: disputantWins ? c.disputant : c.other,
        winnerName: disputantWins ? c.disputantName : c.otherName,
        loser: disputantWins ? c.other : c.disputant,
        loserName: disputantWins ? c.otherName : c.disputantName,
        citations: Object.keys(c.panel.citations || {}).length,
        citationChain: c.panel.citationChain || 0, // wave 11 chains
        // wave 12 dissent opinions (.precedentdissent): minority
        // panelists may file a dissent against this ruling.
        votes: { ...c.panel.votes },
        dissenters: Object.entries(c.panel.votes)
          .filter(([, side]) => side && side !== (disputantWins ? 'disputant' : 'other'))
          .map(([id]) => id),
        at: Date.now() };
      const disputant = ctx.peace.db.users[c.disputant];
      const other = ctx.peace.db.users[c.other];
      const winner = disputantWins ? disputant : other;
      const loser = disputantWins ? other : disputant;
      if (disputantWins) {
        const pay = Math.min(ensureJ(loser).stones, c.bond);
        ensureJ(loser).stones -= pay;
        ensureJ(winner).stones += c.bond + pay;
      } else {
        ensureJ(winner).stones += c.bond;
      }
      ensureNovel(winner).fame += 4;
      for (const id of Object.keys(c.panel.votes)) {
        const pu = ctx.peace.db.users[id];
        if (pu) { const pn = ensureNovel(pu); pn.arbitrations++; pn.fame += 2; }
      }
      w.chronicle2.unshift(`🌌⚖️ Arbitration panel ruled lot #${lotId} for ${winner.name}`);
      return R(`🌌⚖️🏆 *ARBITRATION PANEL RULES — ${winner.name} wins lot #${lotId}* (${votes.filter(v => v === 'disputant').length} for disputant ${c.disputantName}, ${votes.filter(v => v === 'other').length} for ${c.otherName}). ${disputantWins ? `Bond ${c.bond} returned + ${c.bond} compensation` : `Bond ${c.bond} forfeited`}, fame +4; panelists fame +2. Three neutrals, one verdict — no heir power needed.`,
        ['.nativewar sealed', '.heirtourney']);
    }
    return R(`Usage: .heirtourney panel seat ${lotId} · .heirtourney panel vote ${lotId} disputant|other`);
  }
  const open = Object.values(w.tourneys).filter(t => t.status === 'open');
  const cases = Object.values(w.escrowCases);
  return R(`🌌🏆 *HEIR TOURNAMENTS / CORONATION / ARBITRATION* — yours: ${n.immortalSect.id ? `${IMMORTAL_SECTS[n.immortalSect.id].name} · ${IMMORTAL_RANKS[n.immortalSect.rank]}${n.crownedHeir ? ' 👑 crowned' : ''} · heir power ${heirDuelPower(ctx.u, n)}` : 'no native sect (.immortalsect)'} · tournament wins ${n.tourneyWins} · panels sat ${n.arbitrations}\n` +
    (open.length ? open.map(t => `🏆 #${t.id} hosted by ${t.hostName} · entry ${t.entry} · ${Object.keys(t.entrants).length} heirs — enter: .heirtourney enter ${t.id}`).join('\n') + '\n' : '') +
    (cases.length ? cases.map(c => `⚖️ Lot #${c.lot}: ${c.disputantName} vs ${c.otherName} · bond ${c.bond} · ${c.answered ? `panel ${Object.keys(c.panel?.votes || {}).length}/${ARBITRATION_PANEL} seated` : 'awaiting answer'}`).join('\n') + '\n' : '') +
    `Host: .heirtourney open [entryStones] · enter: .heirtourney enter <id> · start: .heirtourney start <id> · crown (tournament win + Native Elder): .heirtourney crown\nArbitration panel over an answered escrow dispute: .heirtourney panel seat <lot> · vote: .heirtourney panel vote <lot> disputant|other`,
    ['.heirtourney open 100', '.heirduel', '.immortalsect']);
}, ['tournament', 'coronation', 'arbitration']);

// ── Raid affix drafting/curses + synergy ultimates ───────────────────────
cmd('raiddraft', 'Raid affix drafting, curses + synergy ultimates', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'ultimate' || sub === 'ult') {
    if (!raid) return R('🏷️🌟 No raid open to ultimate. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌟 You are not in this party. A-tag or better: .guildraid join');
    const synergies = raidSynergies(raid.roles || {});
    if (!synergies.length)
      return R('🏷️🌟 Ultimates are synergy made weapon — compose roles first (vanguard+support+tactician): .raidrole');
    if ((raid.ultCharge || 0) < ULTIMATE_CHARGE)
      return R(`🏷️🌟 Synergy ultimate charging: ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}. Every synergy strike charges it (.guildraid strike).`);
    // Wave 8 ban-phase ultimates (.raidbanphase ban): a banned kind
    // cannot answer the charge; the next live synergy ultimate does.
    const banned = raid.bannedUltimates || [];
    const liveSynergies = synergies.map(([id]) => id)
      .filter(id => !Object.entries(RAID_ULTIMATES)
        .some(([ultId, [, , syn]]) => syn === id && banned.includes(ultId)));
    if (!liveSynergies.length)
      return R(`🏷️🌟🚫 Every synergy ultimate your party composes is banned (${banned.join(', ')} — .raidbanphase). Compose a different synergy (.raidrole) or strike plain: .guildraid strike`);
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Raid affix drafting');
    const party = Object.keys(raid.party).length;
    // Wave 11 fusion ultimates (.curseveto): a fused curse is spent
    // whole into the ultimate for +25% — its bite then ends.
    const fused = !raid.curseBroken && raid.draft?.fusedCurse
      ? raid.draft.fusedCurse : null;
    let raw = fused
      ? fusionUltimateDamage(ultimateDamage(party, raid.ultCharge))
      : ultimateDamage(party, raid.ultCharge);
    // Wave 12 ultimate combos (.curseoverride): a primed second
    // synergy kind rides the ultimate for +15%, stacking with fusion.
    const combo = raid.ultimateCombo
      && liveSynergies.includes(raid.ultimateCombo.synergy)
      ? raid.ultimateCombo : null;
    if (combo) raw = comboUltimateDamage(raw);
    // Wave 13 triple combos (.counterveto): a third primed synergy
    // kind rides behind the combo for +10% more.
    const triple = combo && raid.tripleCombo
      && liveSynergies.includes(raid.tripleCombo.synergy)
      ? raid.tripleCombo : null;
    if (triple) raw = tripleUltimateDamage(raw);
    // Wave 14 quadruple combos (.counteroverride): a fourth primed
    // synergy kind rides behind the triple for +5% more.
    const quadruple = triple && raid.quadrupleCombo
      && liveSynergies.includes(raid.quadrupleCombo.synergy)
      ? raid.quadrupleCombo : null;
    if (quadruple) raw = quadrupleUltimateDamage(raw);
    // Wave 15 combo chains (.overridelock): a chained ultimate
    // carries +3% a link from the combo ultimates before it.
    const chain = raid.comboChain || 0;
    if (chain) raw = comboChainDamage(raw, chain);
    // Wave 18 reinvestment ultimates (.lockroyalty): a folded
    // chain rides the ultimate at +5% a link, then ends.
    const reinvested = raid.reinvestmentUltimate || 0;
    if (reinvested) raw = reinvestmentUltimateDamage(raw, reinvested);
    const damage = Math.min(raw, Math.max(0, raid.hp - 1)); // the heart blow stays a strike's
    raid.hp -= damage; raid.party[ctx.from] += damage;
    raid.ultCharge = 0; n.raidUltimates++;
    if (fused) { raid.draft.fusedCurse = null; n.fusionUltimates++; }
    if (combo) { raid.ultimateCombo = null; n.ultimateCombos++; }
    if (triple) { raid.tripleCombo = null; n.tripleCombos++; }
    if (quadruple) { raid.quadrupleCombo = null; n.quadrupleCombos++; }
    // Wave 15: a combo ultimate extends the chain; a plain one ends it.
    if (combo || triple || quadruple) {
      raid.comboChain = chain + 1; n.comboChains++;
    } else raid.comboChain = 0;
    if (reinvested) {
      raid.reinvestmentUltimate = 0;
      // Wave 19 reinvestment-ultimate precedents (.lockcompound):
      // an unleashed reinvestment ultimate writes law.
      w.reinvestmentUltimatePrecedents ??= [];
      w.reinvestmentUltimatePrecedents.push({ holder: ctx.from,
        holderName: ctx.u.name, links: reinvested, at: Date.now() });
    }
    const kind = liveSynergies.includes('trinity') ? 'Trinity Nova'
      : liveSynergies.includes('spearhead') ? 'Spearhead Piercing' : 'Bulwark Slam';
    w.chronicle2.unshift(`🏷️🌟 ${ctx.u.name} unleashed ${kind} in the S-rank raid`);
    return R(`🏷️🌟💥 *${fused && quadruple ? 'FUSION QUADRUPLE COMBO ULTIMATE' : quadruple ? 'QUADRUPLE COMBO ULTIMATE' : fused && combo && triple ? 'FUSION TRIPLE COMBO ULTIMATE' : fused && combo ? 'FUSION COMBO ULTIMATE' : fused ? 'FUSION ULTIMATE' : combo && triple ? 'TRIPLE COMBO ULTIMATE' : combo ? 'COMBO ULTIMATE' : 'SYNERGY ULTIMATE'} — ${kind}!* ${ctx.u.name} spends the party's charge${fused ? ` and the fused ${RAID_CURSES[fused][1]} whole (+25%, its bite ends — .curseveto)` : ''}${combo ? ` with the primed ${combo.label} combo riding it (+15% — .curseoverride)` : ''}${triple ? ` and the ${triple.label} triple behind it (+10% — .counterveto)` : ''}${quadruple ? ` and the ${quadruple.label} quadruple closing it (+5% — .counteroverride)` : ''}${chain ? ` with a ${chain}-link combo chain behind it (+${Math.min(15, chain * 3)}% — .overridelock)` : ''}${reinvested ? ` with a ${reinvested}-link reinvestment ultimate folded in (+${Math.min(25, reinvested * 5)}% — .lockroyalty)` : ''}: *${damage} damage* (boss ${raid.hp}/${raid.maxHp} HP${raid.hp === 1 ? ' — reeling at 1 HP, the heart blow is a strike away: .guildraid strike' : ''}). Ultimates unleashed by you: ${n.raidUltimates}. Charge it again with synergy strikes.`,
      ['.guildraid strike', '.raiddraft']);
  }
  if (!raid)
    return R(`🏷️🃏 *RAID AFFIX DRAFTING* — no raid open (S-tag leader: .guildraid open). Your ultimates: ${n.raidUltimates}\nDraft inside a raid before the first strike: leader opens, party picks/bans affixes, leader seals a curse. Curses:\n` +
      Object.entries(RAID_CURSES).map(([id, [icon, label, desc]]) => `${icon} ${id} — ${label}: ${desc}`).join('\n') +
      `\nSynergy strikes charge the ultimate (${ULTIMATE_CHARGE} to unleash): .raiddraft ultimate · plain hard mode stays: .raidhard set`,
      ['.guildraid open', '.raidhard']);
  if (sub === 'open' || sub === 'start') {
    if (raid.leader !== ctx.from)
      return R(`🏷️🃏 Only the raid leader (${raid.leaderName}) opens the affix draft.`);
    if (raid.hard?.affixes?.length || raid.draft?.sealed)
      return R(`🏷️🃏 Hard mode already sealed (${(raid.hard?.affixes || []).join(', ')}${raid.draft?.curse ? ' + ' + raid.draft.curse + ' curse' : ''}). Clear it: .guildraid strike`);
    if ((raid.strikes || 0) > 0)
      return R('🏷️🃏 Drafting happens before the first strike. The general does not renegotiate mid-fight.');
    if (raid.draft) return R(`🏷️🃏 Draft already open: offer ${raid.draft.offer.join(', ')} · picks ${raid.draft.picks.join(', ') || 'none'} · bans ${raid.draft.bans.join(', ') || 'none'}. ${raid.draft.stage === 'curse' ? 'Seal a curse: .raiddraft curse <id>' : 'Pick/ban: .raiddraft pick|ban <affix>'}`);
    const keys = Object.keys(RAID_AFFIXES);
    const start = (w.raidsCleared || 0) % keys.length;
    const offer = [0, 1, 2].map(i => keys[(start + i) % keys.length]);
    raid.draft = { offer, picks: [], bans: [], curse: null, stage: 'pick1', sealed: false };
    return R(`🏷️🃏 *AFFIX DRAFT OPEN — offer: ${offer.map(a => `${RAID_AFFIXES[a][0]} ${a}`).join(' · ')}*\nLeader picks one: .raiddraft pick <affix> · then a party member bans one: .raiddraft ban <affix> · leader picks the last, then seals a curse (${Object.keys(RAID_CURSES).join('|')}). Drafted affixes scale HP/pool like .raidhard; the curse adds pool +25% and bites every strike.`,
      ['.raiddraft pick ' + offer[0], '.raidrole vanguard']);
  }
  if (sub === 'pick' || sub === 'ban') {
    const d = raid.draft;
    if (!d || d.sealed) return R('🏷️🃏 No open draft. Leader opens: .raiddraft open (before first strike)');
    const affix = (ctx.args[1] || '').toLowerCase();
    if (!d.offer.includes(affix) || d.picks.includes(affix) || d.bans.includes(affix))
      return R(`🏷️🃏 Draft from the offer (${d.offer.join(', ')}); picks ${d.picks.join(', ') || 'none'}, bans ${d.bans.join(', ') || 'none'}.`);
    if (sub === 'pick') {
      if (raid.leader !== ctx.from) return R(`🏷️🃏 Only the leader (${raid.leaderName}) picks affixes. Party bans: .raiddraft ban <affix>`);
      if (d.stage === 'ban') return R('🏷️🃏 A ban comes next — a party member bans one offer: .raiddraft ban <affix>');
      if (d.stage === 'curse') return R('🏷️🃏 Both affixes drafted. Seal the curse: .raiddraft curse <' + Object.keys(RAID_CURSES).join('|') + '>');
      d.picks.push(affix);
      d.stage = d.picks.length === 1 ? 'ban' : 'curse';
      return R(`🏷️🃏 Picked ${RAID_AFFIXES[affix][0]} *${affix}* (${d.picks.join(', ')}). ${d.stage === 'ban' ? 'A party member bans one remaining offer: .raiddraft ban <affix>' : 'Seal a curse: .raiddraft curse <' + Object.keys(RAID_CURSES).join('|') + '>'}`,
        [d.stage === 'ban' ? '.raiddraft ban ' + d.offer.find(a => !d.picks.includes(a)) : '.raiddraft curse bloodmoon']);
    }
    // ban
    if (d.stage !== 'ban') return R(`🏷️🃏 Bans land between picks (stage: ${d.stage}). ${d.stage === 'pick1' ? 'Leader picks first: .raiddraft pick <affix>' : 'Seal the curse: .raiddraft curse <id>'}`);
    if (raid.party[ctx.from] === undefined) return R('🏷️🃏 Only party members ban. Join: .guildraid join');
    if (raid.leader === ctx.from && Object.keys(raid.party).length > 1)
      return R('🏷️🃏 The leader picked; a party member bans. Drafting is a party craft.');
    d.bans.push(affix);
    d.stage = 'pick2';
    const left = d.offer.filter(a => !d.picks.includes(a) && !d.bans.includes(a));
    return R(`🏷️🃏 Banned ${RAID_AFFIXES[affix][0]} *${affix}* by ${ctx.u.name}. Leader picks the last (${left.join(', ')}): .raiddraft pick ${left[0]}`,
      ['.raiddraft pick ' + left[0]]);
  }
  if (sub === 'curse') {
    const d = raid.draft;
    if (!d || d.sealed) return R('🏷️🃏 No open draft to curse. Leader opens: .raiddraft open');
    if (raid.leader !== ctx.from) return R(`🏷️🃏 Only the leader (${raid.leaderName}) seals the curse.`);
    if (d.stage !== 'curse')
      return R(`🏷️🃏 Draft both affixes first (picks ${d.picks.join(', ') || 'none'}, stage ${d.stage}).`);
    const curse = (ctx.args[1] || '').toLowerCase();
    if (!RAID_CURSES[curse])
      return R('Usage: .raiddraft curse <' + Object.keys(RAID_CURSES).join('|') + '>\n' +
        Object.entries(RAID_CURSES).map(([id, [icon, label, desc]]) => `${icon} ${id} — ${label}: ${desc}`).join('\n'));
    // Wave 9 ban-phase curse drafting (.cursephase ban): a banned curse
    // cannot be sealed.
    if ((raid.bannedCurses || []).includes(curse))
      return R(`🏷️🌕🚫 The ${RAID_CURSES[curse][1]} was banned in the curse ban phase (.cursephase). Seal another: ${Object.keys(RAID_CURSES).filter(c => !(raid.bannedCurses || []).includes(c)).join('|')}`);
    // Wave 11 pick-phase vetoes (.curseveto): a vetoed curse cannot seal.
    if ((raid.vetoedCurses || []).includes(curse))
      return R(`🏷️🌕🛑 The ${RAID_CURSES[curse][1]} was vetoed in the pick phase (.curseveto). Seal another: ${Object.keys(RAID_CURSES).filter(c => !(raid.vetoedCurses || []).includes(c) && !(raid.bannedCurses || []).includes(c)).join('|')}`);
    // Wave 10 curse pick-phase (.cursefusion pick): standing party
    // picks bind the seal, and a picked curse pays pool +10% more.
    const cursePicks = [...new Set(Object.values(raid.cursePicks || {}))];
    if (cursePicks.length && !cursePicks.includes(curse))
      return R(`🏷️🌕🗳️ The party picked ${cursePicks.map(c => RAID_CURSES[c][1]).join(' / ')} in the curse pick phase (.cursefusion) — the seal honours the pick: .raiddraft curse ${cursePicks[0]}`);
    d.curse = curse; d.sealed = true; d.stage = 'sealed';
    raid.hard = { affixes: [...d.picks], by: ctx.from, at: Date.now(), drafted: true };
    const hpGain = Math.round(raid.maxHp * 0.1 * d.picks.length);
    raid.hp += hpGain; raid.maxHp += hpGain;
    raid.pool = Math.round(raid.pool * (1 + 0.25 * d.picks.length + 0.25
      + (cursePicks.includes(curse) ? 0.1 : 0)));
    w.chronicle2.unshift(`🏷️🃏 Drafted raid: ${d.picks.join(', ')} + ${curse} curse`);
    return R(`🏷️🃏🌕 *DRAFT SEALED — affixes ${d.picks.map(a => `${RAID_AFFIXES[a][0]} ${a}`).join(' · ')} (banned ${d.bans.join(', ') || 'none'}) + ${RAID_CURSES[curse][0]} ${RAID_CURSES[curse][1]}*\nBoss HP ${raid.hp}/${raid.maxHp} (+${hpGain}), pool ${fmt(raid.pool)}. ${RAID_CURSES[curse][2]}.\nCompose roles, charge the synergy ultimate (${ULTIMATE_CHARGE}), strike: .raidrole · .guildraid strike · .raiddraft ultimate`,
      ['.raidrole vanguard', '.guildraid strike', '.raiddraft']);
  }
  const synergies = raidSynergies(raid.roles || {});
  return R(`🏷️🃏 *RAID DRAFT / CURSES / ULTIMATES* — boss ${raid.hp}/${raid.maxHp} HP · pool ${fmt(raid.pool)} · ultimate charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}${(raid.ultCharge || 0) >= ULTIMATE_CHARGE ? ' 🌟 READY: .raiddraft ultimate' : ''}\n` +
    (raid.draft
      ? `Draft: offer ${raid.draft.offer.join(', ')} · picks ${raid.draft.picks.join(', ') || 'none'} · bans ${raid.draft.bans.join(', ') || 'none'} · curse ${raid.draft.curse || 'unsealed'} · stage ${raid.draft.stage}\n`
      : raid.hard?.affixes?.length
        ? `Hard mode set without a draft (${raid.hard.affixes.join(', ')}): .raidhard\n`
        : 'No draft open. Leader (before first strike): .raiddraft open\n') +
    `Synergies live: ${synergies.length ? synergies.map(([, label]) => label).join(' · ') : 'none — compose vanguard+support+tactician (.raidrole)'}\nCurses: ${Object.entries(RAID_CURSES).map(([id, [icon, label]]) => `${icon} ${id} ${label}`).join(' · ')}\nYour ultimates: ${n.raidUltimates} · strike: .guildraid strike`,
    ['.raiddraft open', '.guildraid strike', '.raidhard']);
}, ['affixdraft', 'raidcurse', 'synergyultimate']);

// ── Treasury budgets/audits + mayor succession crises ─────────────────────
cmd('mayorbudget', 'Treasury budgets, audits + mayor succession crises', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  const budget = (w.budgets[region] ??= { envelopes: {}, auditAt: 0 });
  const tier = citizenTier(n.citizen.lifetime);
  const ledger = line => { treasury.ledger.unshift(line); treasury.ledger = treasury.ledger.slice(0, 8); };
  if (sub === 'set' || sub === 'allocate') {
    const id = (ctx.args[1] || '').toLowerCase(), b = BUILDINGS[id];
    const amount = parseInt(ctx.args[2]) || 0;
    if (town.mayor !== ctx.from && !regentGoverns(w, region, town, ctx.from))
      return R(`🏛️ Only the mayor sets treasury budgets${town.mayor ? ` (${town.mayorName})` : ''} — or the crisis regent while a succession crisis stands (.mayortax regent). Citizens audit: .mayorbudget audit`);
    if (!b || amount < 1000)
      return R('Usage: .mayorbudget set <' + Object.keys(BUILDINGS).join('|') + '> <cash≥1000> — reserves treasury cash into that building\'s envelope');
    if (treasury.balance < amount)
      return R(`Treasury balance ${fmt(treasury.balance)} cannot reserve ${fmt(amount)}. Tax decrees + deposits fill it: .mayorlaw treasury`);
    treasury.balance -= amount;
    recordRegentAction(town, ctx.from, 'budget ' + id, amount); // wave 10
    budget.envelopes[id] = (budget.envelopes[id] || 0) + amount;
    ledger(`📋 Budget: ${fmt(amount)} reserved for ${b[1]} by Mayor ${ctx.u.name}`);
    return R(`🏛️📋 *BUDGET SET — ${fmt(amount)} reserved for ${b[0]} ${b[1]}* in ${REGIONS[region].name} (envelope ${fmt(budget.envelopes[id])}, treasury free ${fmt(treasury.balance)}). Spend it on repairs: .mayorbudget spend ${id} · citizens audit idle envelopes: .mayorbudget audit`,
      ['.mayorbudget spend ' + id, '.mayorbudget']);
  }
  if (sub === 'spend') {
    const id = (ctx.args[1] || '').toLowerCase(), b = BUILDINGS[id];
    if (town.mayor !== ctx.from && !regentGoverns(w, region, town, ctx.from))
      return R(`🏛️ Only the mayor spends budget envelopes${town.mayor ? ` (${town.mayorName})` : ''} — or the crisis regent (.mayortax regent).`);
    if (!b) return R('Usage: .mayorbudget spend <' + Object.keys(BUILDINGS).join('|') + '>');
    const level = w.buildings[region]?.[id] || 0;
    if (!level) return R(`${b[0]} No ${b[1]} stands in ${REGIONS[region].name}. Build: .settlementbuild build ${id}`);
    const condition = buildingCondition(w, region, id);
    if (condition >= 100) return R(`${b[0]} *${b[1]}* Lv${level} is sound (condition 100) — the envelope stays reserved.`);
    const cost = (100 - condition) * 1000;
    const envelope = budget.envelopes[id] || 0;
    if (envelope < cost)
      return R(`Restoring ${b[1]} (condition ${condition}) costs ${fmt(cost)}; its budget envelope holds ${fmt(envelope)}. Reserve more: .mayorbudget set ${id} <cash> (treasury free ${fmt(treasury.balance)})`);
    budget.envelopes[id] -= cost;
    recordRegentAction(town, ctx.from, 'spend ' + id, cost); // wave 10
    (w.buildingHealth[region] ??= {})[id] = 100;
    ledger(`🔧 Budget spent: ${b[1]} restored for ${fmt(cost)}`);
    n.fame += 2;
    return R(`🏛️📋🔧 *${b[0]} ${b[1]} Lv${level} restored from its budget envelope* — condition ${condition} → 100, spent ${fmt(cost)} (envelope left ${fmt(budget.envelopes[id])}), fame +2. Budgeted gold, spent as budgeted.`,
      ['.mayorbudget', '.mayorlaw treasury']);
  }
  if (sub === 'audit') {
    if (tier < 1) return R('Visitors do not audit the town. Become a Resident first: .settlement serve');
    if (Date.now() - budget.auditAt < DAY && budget.auditAt)
      return R('🏛️🔍 The treasury was audited today. Audits are daily, not hourly.');
    budget.auditAt = Date.now(); n.budgetAudits++;
    const idle = Object.entries(budget.envelopes)
      .filter(([id, amount]) => budgetIdle(amount, buildingCondition(w, region, id))
        && (w.buildings[region]?.[id] || 0) > 0);
    if (!idle.length) {
      n.citizen.pts += 5; n.citizen.lifetime += 5;
      return R(`🏛️🔍✅ *AUDIT CLEAN — ${REGIONS[region].name} treasury ${fmt(treasury.balance)}, envelopes ${Object.entries(budget.envelopes).map(([id, a]) => `${id} ${fmt(a)}`).join(' · ') || 'none'}.* No idle gold stands over broken buildings. Auditor citizen pts +5. The books balance; govern on.`,
        ['.mayorbudget', '.mayorlaw treasury']);
    }
    let refunded = 0;
    for (const [id, amount] of idle) {
      refunded += amount; treasury.balance += amount; budget.envelopes[id] = 0;
    }
    ledger(`🔍 Audit refunded ${fmt(refunded)} idle budget to the treasury`);
    const mayorUser = town.mayor ? ctx.peace.db.users[town.mayor] : null;
    if (mayorUser) ensureNovel(mayorUser).fame = Math.max(0, ensureNovel(mayorUser).fame - 5);
    n.citizen.pts += 10; n.citizen.lifetime += 10; n.fame += 3;
    w.chronicle2.unshift(`🏛️🔍 Audit caught idle budget in ${REGIONS[region].name}`);
    return R(`🏛️🔍⚠️ *AUDIT FINDING — idle budget over broken buildings in ${REGIONS[region].name}: ${idle.map(([id, a]) => `${BUILDINGS[id][1]} envelope ${fmt(a)} at condition ${buildingCondition(w, region, id)}`).join(' · ')}.* ${fmt(refunded)} refunded to the treasury (balance ${fmt(treasury.balance)})${town.mayor ? `, Mayor ${town.mayorName} fame -5` : ''}. Auditor citizen pts +10, fame +3. Reserve it and SPEND it, mayor: .mayorbudget set <building> <cash>`,
      ['.mayorbudget', '.mayorlaw impeach']);
  }
  if (sub === 'crisis' || sub === 'claim' || sub === 'support' || sub === 'resolve') {
    const action = sub === 'crisis' ? (ctx.args[1] || 'open').toLowerCase() : sub;
    const termExpired = !town.mayor || Date.now() - town.termAt >= 7 * DAY;
    if (action === 'open' || action === 'declare') {
      if (!termExpired)
        return R(`🏛️ Mayor ${town.mayorName} still governs ${REGIONS[region].name} (term ends ${new Date(town.termAt + 7 * DAY).toDateString()}). No succession crisis — recall (.decree recall) or impeach (.mayorlaw impeach) is the road.`);
      if (w.successionCrises[region])
        return R(`🏛️👑 A succession crisis already stands in ${REGIONS[region].name}. Claim: .mayorbudget claim · support: .mayorbudget support @claimant · resolve: .mayorbudget resolve`);
      w.successionCrises[region] = { claimants: {}, openedBy: ctx.from, at: Date.now() };
      w.chronicle2.unshift(`🏛️👑 Succession crisis in ${REGIONS[region].name}`);
      return R(`🏛️👑⚡ *MAYOR SUCCESSION CRISIS — ${REGIONS[region].name} has no governing mayor* (treasury ${fmt(treasury.balance)} waiting on a hand). Residents claim the seat: .mayorbudget claim · citizens support: .mayorbudget support @claimant · anyone resolves: .mayorbudget resolve. Elections are orderly (.mayor run); crises are fast.`,
        ['.mayorbudget claim', '.mayor run']);
    }
    const crisis = w.successionCrises[region];
    if (!crisis)
      return R(`🏛️ No succession crisis in ${REGIONS[region].name}. ${termExpired ? 'Open one: .mayorbudget crisis' : `Mayor ${town.mayorName} governs.`}`);
    if (action === 'claim') {
      if (tier < 1) return R('Visitors do not claim mayoral seats. Become a Resident first: .settlement serve');
      if (town.lastMayor === ctx.from && (town.consecutive || 0) >= MAYOR_TERM_LIMIT)
        return R(`🏛️ Term limit: you served ${MAYOR_TERM_LIMIT} consecutive terms in ${REGIONS[region].name} — even a crisis does not crown a third (.mayorlaw).`);
      if (crisis.claimants[ctx.from])
        return R(`🏛️👑 Already claiming the seat (${Object.keys(crisis.claimants[ctx.from].support).length} supporters). Citizens support: .mayorbudget support @${ctx.u.name}`);
      crisis.claimants[ctx.from] = { name: ctx.u.name, support: {}, lifetime: n.citizen.lifetime, at: Date.now() };
      return R(`🏛️👑 *${ctx.u.name} claims the mayoral seat of ${REGIONS[region].name}* (${CITIZEN_TIERS[tier][0]}, ${n.citizen.lifetime} lifetime citizen pts). Citizens support: .mayorbudget support @${ctx.u.name} · resolve: .mayorbudget resolve`,
        ['.mayorbudget support', '.mayorbudget resolve']);
    }
    if (action === 'support') {
      if (tier < 1) return R('Visitors do not settle successions. Become a Resident first: .settlement serve');
      const target = ctx.mentions[0];
      const claimant = target ? crisis.claimants[target] : null;
      if (!claimant)
        return R(`Usage: .mayorbudget support @claimant — claiming: ${Object.values(crisis.claimants).map(c => c.name).join(' · ') || 'nobody yet (.mayorbudget claim)'}`);
      for (const c of Object.values(crisis.claimants)) delete c.support[ctx.from];
      claimant.support[ctx.from] = 1;
      return R(`🗳️👑 Support pledged to *${claimant.name}* for ${REGIONS[region].name} (${Object.keys(claimant.support).length} supporters). Resolve the crisis: .mayorbudget resolve`,
        ['.mayorbudget resolve']);
    }
    if (action === 'resolve') {
      const rows = Object.entries(crisis.claimants)
        .map(([id, c]) => ({ id, name: c.name, support: Object.keys(c.support).length, lifetime: c.lifetime, at: c.at }))
        .sort((a, b) => b.support - a.support || b.lifetime - a.lifetime || a.at - b.at);
      if (!rows.length) return R('🏛️👑 No claimant stands in the crisis. Claim first: .mayorbudget claim');
      const winner = rows[0];
      if (town.lastMayor === winner.id && (town.consecutive || 0) >= MAYOR_TERM_LIMIT) {
        delete w.successionCrises[region];
        return R(`🏛️ Term limit bars ${winner.name} from a third consecutive term in ${REGIONS[region].name}. The crisis reopens for another hand: .mayorbudget crisis`);
      }
      town.consecutive = town.lastMayor === winner.id ? (town.consecutive || 0) + 1 : 1;
      town.lastMayor = winner.id;
      town.terms ??= {}; town.terms[winner.id] = (town.terms[winner.id] || 0) + 1;
      town.mayor = winner.id; town.mayorName = winner.name; town.termAt = Date.now(); town.salaryAt = 0;
      town.election = null;
      delete w.successionCrises[region]; delete w.decrees[region];
      const wu = ctx.peace.db.users[winner.id];
      if (wu) { const wn = ensureNovel(wu); wn.fame += 8; wn.successionCrises++; }
      ledger(`👑 ${winner.name} took the seat in a succession crisis`);
      w.chronicle2.unshift(`🏛️👑 ${winner.name} resolved the ${REGIONS[region].name} succession crisis`);
      return R(`🏛️👑🏆 *SUCCESSION RESOLVED — ${winner.name} governs ${REGIONS[region].name}* (${winner.support} supporters; ${rows.map(r => `${r.name} ${r.support}`).join(' · ')}). Term 7 days, fame +8, treasury ${fmt(treasury.balance)} in their hand. Budget it: .mayorbudget set <building> <cash> · decree: .decree issue <id>`,
        ['.mayorbudget', '.decree', '.mayor']);
    }
    return R('Usage: .mayorbudget crisis · claim · support @claimant · resolve');
  }
  const crisis = w.successionCrises[region];
  return R(`🏛️📋 *TREASURY BUDGETS / AUDITS / SUCCESSION — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}* (term ${town.consecutive || 1}/${MAYOR_TERM_LIMIT})` : 'none'} · treasury free ${fmt(treasury.balance)} · your audits ${n.budgetAudits}\n` +
    `Envelopes: ${Object.entries(BUILDINGS).map(([id, [icon, label]]) => `${icon} ${label} ${fmt(budget.envelopes[id] || 0)} (condition ${buildingCondition(w, region, id)})`).join(' · ')}\n` +
    (crisis ? `👑⚡ Succession crisis standing: ${Object.values(crisis.claimants).map(c => `${c.name} (${Object.keys(c.support).length} supporters)`).join(' · ') || 'no claimants yet'} — claim/support/resolve: .mayorbudget claim\n` : '') +
    `Mayor reserves: .mayorbudget set <building> <cash> · spends on repairs: .mayorbudget spend <building> · citizens audit idle gold (daily): .mayorbudget audit\nNo mayor / term expired: .mayorbudget crisis → claim → support @claimant → resolve`,
    ['.mayorbudget audit', '.mayorlaw treasury', '.mayor']);
}, ['budgetaudit', 'successioncrisis']);

// ── Mutation lineages into mounts/servants ───────────────────────────────
cmd('mutlineage', 'Mutation lineages: mutated beasts take mount/servant form, deep lines ascend', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const pick = () => n.offspring[parseInt(ctx.args[1]) - 1]
    || n.offspring.filter(o => o.mutation).at(-1);
  if (sub === 'mount') {
    const o = pick();
    if (!o?.mutation)
      return R('🌊🧬🐎 Only a mutated offspring takes mount form. Imbue/breed one: .mutbreed imbue · .mutbreed breed <name>');
    if (o.mount) return R(`🐎 ${o.name} already rides as your mount (power ${o.power}). It fights from the saddle: tides, raids, bounties.`);
    if (o.servantForm) return R(`🧎 ${o.name} already took servant form — forms lock. Another beast rides: .mutlineage mount <offspring#>`);
    if (n.beastCrystals < 4)
      return crystalGate(j, n, 4, `Mount form`, '.mutlineage');
    n.beastCrystals -= 4;
    o.mount = true;
    const gain = mutationMountPower(o.mutation.level);
    o.power += gain; syncOffspring(j, n);
    n.mutMounts++; n.fame += 4;
    return R(`🌊🧬🐎 *MUTATION MOUNT — ${o.name} the ${o.form} takes saddle form!* Lv${o.mutation.level} ${o.mutation.trait}, lineage depth ${lineageDepth(o)}: power +${gain} → ${o.power}, fame +4. It rides and fights beside you (servant list carries it; tide/raid/bounty damage composes). Deep lineages ascend: .mutlineage ascend`,
      ['.mutlineage', '.mutbreed']);
  }
  if (sub === 'servant') {
    const o = pick();
    if (!o?.mutation)
      return R('🌊🧬🧎 Only a mutated offspring takes servant form. Imbue/breed one: .mutbreed');
    if (o.servantForm) return R(`🧎 ${o.name} already serves in humanoid form (power ${o.power}, Lv${1 + o.mutation.level}). Train servants: .servant train`);
    if (o.mount) return R(`🐎 ${o.name} already rides as your mount — forms lock. Another beast serves: .mutlineage servant <offspring#>`);
    if (n.beastCrystals < 4)
      return crystalGate(j, n, 4, `Servant form`, '.mutlineage');
    n.beastCrystals -= 4;
    o.servantForm = true;
    const gain = mutationMountPower(o.mutation.level) + 20;
    o.power += gain; syncOffspring(j, n);
    n.mutServants++; n.fame += 4;
    return R(`🌊🧬🧎 *MUTATION SERVANT — ${o.name} stands up in humanoid form!* The ${o.form} keeps Lv${o.mutation.level} ${o.mutation.trait} (lineage depth ${lineageDepth(o)}): power +${gain} → ${o.power}, servant Lv${1 + o.mutation.level}, fame +4. It trains with your household (.servant train) and fights in every party.`,
      ['.servant', '.mutlineage']);
  }
  if (sub === 'ascend') {
    const o = pick();
    if (!o?.mutation)
      return R('🌊🧬 No mutated offspring to ascend. The line starts: .mutbreed imbue');
    if (o.lineageAscended) return R(`🧬👑 ${o.name} already ascended its lineage (${o.form}, power ${o.power}).`);
    if (lineageDepth(o) < 2 && o.mutation.level < 3)
      return R(`🧬 Lineage ascension needs depth 2+ (mutated parents) or mutation Lv3+ — ${o.name} is depth ${lineageDepth(o)}, Lv${o.mutation.level}. Breed mutated pairs deeper: .mutbreed breed <name>`);
    if (n.beastCrystals < 8)
      return crystalGate(j, n, 8, `Lineage ascension`, '.mutlineage');
    n.beastCrystals -= 8;
    o.lineageAscended = true;
    o.form = `Lineage ${o.form}`;
    o.power += 150; syncOffspring(j, n);
    const trait = `${o.mutation.trait.replace(' Physique', '')} Lineage`;
    if (!n.traits.includes(trait)) n.traits.push(trait);
    n.fame += 8;
    return R(`🌊🧬👑 *LINEAGE ASCENDED — ${o.name}, the ${o.form}!* Depth ${lineageDepth(o)} of scar blood wakes whole: power +150 → ${o.power}, pedigree ${pedigreeValue(o)}, fame +8, and the *${trait}* trait settles into your own body. The scar is a dynasty now.`,
      ['.mutlineage', '.petprimordial pedigree']);
  }
  const mutated = n.offspring.filter(o => o.mutation);
  return R(`🌊🧬🐎 *MUTATION LINEAGES* — mounts ${n.mutMounts} · servant-forms ${n.mutServants} · beast crystals ${n.beastCrystals}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · power ${o.power}${o.mutation ? ` · 🧬 Lv${o.mutation.level} depth ${lineageDepth(o)}` : ''}${o.mount ? ' · 🐎 mount' : o.servantForm ? ' · 🧎 servant-form' : ''}${o.lineageAscended ? ' · 👑 lineage-ascended' : ''}`).join('\n')
      : 'No offspring. Breed: .petbreed breed <name>, then imbue: .mutbreed imbue') +
    (mutated.length ? '' : '\nNo mutated beasts yet: .scarmutation hunt → .mutbreed imbue') +
    `\nMount form (4 crystals, +40 power/mutation Lv): .mutlineage mount [offspring#] · servant form (4 crystals): .mutlineage servant [offspring#] · ascend deep lineages (depth 2+ or Lv3+, 8 crystals): .mutlineage ascend [offspring#]`,
    ['.mutlineage mount', '.mutbreed', '.servant']);
}, ['mountlineage', 'mutmount']);

// ── Poison-crafting duels + antidote patents ─────────────────────────────
cmd('poisonpatent', 'Poison-crafting duels + antidote patents (royalties on foreign brews)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'duel' || sub === 'challenge') {
    const action = sub === 'duel' ? (ctx.args[1] || '').toLowerCase() : 'challenge';
    const argAt = sub === 'duel' ? 2 : 1;
    if (action === 'challenge' || ctx.mentions[0]) {
      const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
      if (!target) return R('Usage: .poisonpatent duel challenge @user — poisoner vs poisoner, craft decides');
      if (ctx.mentions[0] === ctx.from) return R('☠️ Dueling your own poison proves nothing. Challenge a poisoner.');
      if (ctx.botJid && ctx.mentions[0] === ctx.botJid) return R('☠️ Peace itself crafts no poison — nothing challenged, no duel opened. Challenge a poisoner: .poisonpatent duel challenge @user');
      if (Object.values(w.poisonDuels).some(d => d.challenger === ctx.from || d.target === ctx.from))
        return R('☠️ A poison duel already waits on you. Accept/decline: .poisonpatent duel accept <id>');
      const id = w.seq++;
      w.poisonDuels[id] = { id, challenger: ctx.from, challengerName: ctx.u.name,
        target: ctx.mentions[0], targetName: target.name, at: Date.now() };
      return R(`☠️⚔️ *POISON-CRAFTING DUEL CHALLENGED — ${ctx.u.name}* (craft score ${poisonDuelScore(ctx.u, j, n)}) calls *${target.name}* out. Both bring a vial or 8 herbs; potency + mind + craft record decide, the loser's meridians drink the difference.\n${target.name} answers: .poisonpatent duel accept ${id} or .poisonpatent duel decline ${id}. Win, then patent the formula: .poisonpatent patent <name>`,
        ['.poisonpatent duel accept ' + id, '.poisoncraft']);
    }
    if (action === 'accept' || action === 'decline') {
      const duel = w.poisonDuels[parseInt(ctx.args[argAt])]
        || Object.values(w.poisonDuels).find(d => d.target === ctx.from);
      if (!duel || duel.target !== ctx.from)
        return R('☠️ No poison duel waits on you. Challenge one: .poisonpatent duel challenge @user');
      if (action === 'decline') { delete w.poisonDuels[duel.id];
        return R(`☠️ ${ctx.u.name} declines the poison duel with ${duel.challengerName}. The vials stay corked; the reputation ferments.`); }
      const challenger = ctx.peace.db.users[duel.challenger];
      if (!challenger || duel.challenger === ctx.botJid) { delete w.poisonDuels[duel.id];
        return R('☠️ The challenger has vanished. Duel void.'); }
      const cj = ensureJ(challenger), cn = ensureNovel(challenger);
      const canPay = (jj, nn) => nn.poisonVials >= 1 || jj.mats.herbs >= 8;
      // servercap32: a failed accept keeps the standing duel.
      if (!canPay(j, n) || !canPay(cj, cn))
        return R(`Both poisoners bring a vial or 8 herbs (you: ${n.poisonVials} vials/${j.mats.herbs} herbs, ${duel.challengerName}: ${cn.poisonVials}/${cj.mats.herbs}). Brew: .poisoncraft brew. The duel stands.`);
      if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Poison-crafting duels + antidote patents', 'The duel stands.');
      delete w.poisonDuels[duel.id];
      for (const [jj, nn] of [[j, n], [cj, cn]]) {
        if (nn.poisonVials >= 1) nn.poisonVials--; else jj.mats.herbs -= 8;
      }
      const mine = Math.round(poisonDuelScore(ctx.u, j, n) * (0.9 + ctx.peace.rng() * 0.2));
      const theirs = Math.round(poisonDuelScore(challenger, cj, cn) * (0.9 + ctx.peace.rng() * 0.2));
      const iWin = mine > theirs;
      const winner = iWin ? ctx.u : challenger, loser = iWin ? challenger : ctx.u;
      const wn = ensureNovel(winner), ln = ensureNovel(loser);
      wn.poisonDuels++; ln.poisonDuels++; wn.poisonDuelWins++;
      wn.fame += 6; wn.poisonVials++;
      const applied = Math.round(Math.abs(mine - theirs) / 2 * (1 - poisonResistanceFor(ln)));
      ln.impurity = Math.min(150, ln.impurity + applied);
      return R(`☠️🏆 *POISON DUEL ${iWin ? 'WON' : 'LOST'} — ${winner.name}'s craft out-poisons ${loser.name}'s* (score ${iWin ? mine : theirs} vs ${iWin ? theirs : mine}). Winner fame +6, takes a fresh vial; loser drinks impurity +${applied} → ${ln.impurity} (${impurityBand(ln.impurity)}). Patent the winning formula: .poisonpatent patent <name>`,
        ['.poisonpatent patent', '.antidote use']);
    }
    return R('Usage: .poisonpatent duel challenge @user · accept <id> · decline <id>');
  }
  if (sub === 'patent' || sub === 'register') {
    const name = ctx.args.slice(1).join(' ').trim();
    if (!name) return R('Usage: .poisonpatent patent <formula name> — needs a poison-duel win or 3 crafts; 100 stones; foreign antidote brews pay you royalty');
    if (n.poisonDuelWins < 1 && n.poisonCrafted < 3)
      return R(`☠️📜 Patents are earned at the furnace: win a poison duel (.poisonpatent duel challenge @user) or craft 3 poisons (crafted ${n.poisonCrafted}, duel wins ${n.poisonDuelWins}).`);
    const key = name.toLowerCase();
    // Wave 10 patent expiry (.patentterm): a live patent blocks, an
    // expired one is public formula anyone may re-register.
    if (w.patents[key] && patentActive(w.patents[key]))
      return R(`☠️📜 *${w.patents[key].name}* is already patented by ${w.patents[key].ownerName} (until ${new Date(w.patents[key].expiresAt).toDateString()}). License it: .poisonpatent license ${w.patents[key].name}`);
    if (j.stones < 100) return stoneGate(j, 100, 'Patent registration', `.poisonpatent patent ${name}`);
    j.stones -= 100;
    w.patents[key] = { name, owner: ctx.from, ownerName: ctx.u.name, royalties: 0,
      at: Date.now(), expiresAt: Date.now() + PATENT_TERM_DAYS * DAY };
    n.patents.push(name); n.fame += 5;
    return R(`☠️📜✨ *ANTIDOTE PATENT REGISTERED — ${name}* by ${ctx.u.name}! Every foreign antidote brew now pays you ${PATENT_ROYALTY} stones royalty (.antidote brew composes it), fame +5. Others license a dose: .poisonpatent license ${name}`,
      ['.poisonpatent', '.antidote']);
  }
  if (sub === 'license') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = w.patents[name.toLowerCase()];
    if (!patent) return R(`☠️📜 No patent named *${name || '?'}*. Standing patents: ${Object.values(w.patents).map(pt => pt.name).join(' · ') || 'none yet — win a duel and register: .poisonpatent patent <name>'}`);
    if (!patentActive(patent))
      return R(`☠️📜 *${patent.name}* expired ${patentExpiryLabel(patent)} — the formula is public, brew free: .antidote brew cleardew. The holder renews: .patentterm renew ${patent.name}`);
    if (patent.owner === ctx.from)
      return R(`☠️📜 *${patent.name}* is your own patent (royalties earned ${patent.royalties} stones). Brew under it free: .antidote brew cleardew`);
    if (j.stones < 50) return stoneGate(j, 50, `Licensing ${patent.name}`, `.poisonpatent license ${patent.name}`);
    j.stones -= 50;
    const holder = ctx.peace.db.users[patent.owner];
    if (holder) ensureJ(holder).stones += 45;
    patent.royalties += 45;
    if (!n.licensedPatents.includes(name.toLowerCase()))
      n.licensedPatents.push(name.toLowerCase()); // wave 8: licensed brews are not infringement
    n.antidotes.push({ id: 'meridian', quality: 80 });
    return R(`☠️📜💊 *LICENSED — ${patent.name}* (${patent.ownerName}'s formula): paid 50 stones (holder nets 45), you carry a Meridian-Cleansing Antidote at 80% quality. Use it: .antidote use`,
      ['.antidote use', '.poisonpatent']);
  }
  const duels = Object.values(w.poisonDuels);
  return R(`☠️📜 *POISON DUELS / ANTIDOTE PATENTS* — duels ${n.poisonDuels} (won ${n.poisonDuelWins}) · craft score ${poisonDuelScore(ctx.u, j, n)} · your patents ${n.patents.join(' · ') || 'none'}\n` +
    (duels.length ? duels.map(d => `☠️ #${d.id} ${d.challengerName} → ${d.targetName}`).join('\n') + '\n' : '') +
    (Object.values(w.patents).length
      ? Object.values(w.patents).map(pt => `📜 ${pt.name} — ${pt.ownerName} · royalties ${pt.royalties} stones`).join('\n') + '\n'
      : 'No patents standing. The first formula registered taxes every furnace.\n') +
    `Duel: .poisonpatent duel challenge @user (vial or 8 herbs each) · accept: .poisonpatent duel accept <id>\nPatent (duel win or 3 crafts, 100 stones): .poisonpatent patent <name> · license a dose (50 stones): .poisonpatent license <name>`,
    ['.poisonpatent patent', '.poisoncraft', '.antiduel']);
}, ['poisondue', 'antidotepatent']);

// ── Pet gen6 origin beasts + pedigree auctions ───────────────────────────
cmd('petorigin', 'Pet sixth-generation origin beasts + pedigree auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const ready = n.offspring.filter(o => o.gen === 5);
    if (ready.length < 2)
      return R(`🐾🌌 Origin fusion needs TWO fifth-generation primordial offspring — you have ${ready.length}. Fuse gen4 mythics first: .petprimordial fuse <name> · or buy pedigree at auction: .petorigin auction`);
    if (n.beastCrystals < 40)
      return crystalGate(j, n, 40, `Origin fusion`, '.petorigin');
    const [a, b] = ready.slice(-2);
    const name = ctx.args.slice(1).join(' ') || 'Origin';
    n.beastCrystals -= 40;
    n.offspring = n.offspring.filter(o => o !== a && o !== b);
    const form = gen6Form(a.lineage, b.lineage);
    const origin = { name, form, gen: 6, lineage: `${a.lineage}+${b.lineage}`,
      parents: [a.name, b.name], power: originFusionPower(a.power, b.power),
      xp: 0, evolutions: 1, branch2: 'origin',
      ...(a.mutation || b.mutation
        ? { mutation: (a.mutation?.level || 0) >= (b.mutation?.level || 0) ? a.mutation : b.mutation }
        : {}) };
    n.offspring.push(origin); syncOffspring(j, n);
    n.originBeasts++;
    const got = capStat(j, 'wil', 4);
    n.fame += 20;
    return R(`🐾🌌👑 *SIXTH-GENERATION ORIGIN BEAST — ${name}, the ${form}!* ${a.name} and ${b.name} return past the primordial to the source: power ${origin.power}, pedigree value ${pedigreeValue(origin)}, fighting beside you. Your WIL +${got} (bond, capped), fame +20.\nAuction its pedigree: .petorigin auction list <stones> (reserve floor ${pedigreeAuctionFloor(origin)})`,
      ['.petorigin auction', '.petprimordial pedigree']);
  }
  if (sub === 'auction' || sub === 'list' || sub === 'bid' || sub === 'close') {
    const action = sub === 'auction' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'auction' ? 2 : 1;
    if (action === 'list') {
      const reserve = parseInt(ctx.args[argAt]) || 0;
      const idx = parseInt(ctx.args[argAt + 1]);
      const o = Number.isInteger(idx) && n.offspring[idx - 1] ? n.offspring[idx - 1]
        : n.offspring.filter(x => x.gen >= 5).at(-1) || n.offspring.at(-1);
      if (!o) return R('🐾 No offspring to auction. The line starts at .petbreed breed <name>.');
      const floor = pedigreeAuctionFloor(o);
      if (reserve < floor)
        return R(`🐾📜 Pedigree floors this auction: ${o.name} (gen ${o.gen}, pedigree ${pedigreeValue(o)}) reserves at ${floor}+ stones (you asked ${reserve}). Origin blood does not hammer under its bloodline.`);
      n.offspring = n.offspring.filter(x => x !== o); syncOffspring(j, n);
      const lot = { id: w.seq++, seller: ctx.from, sellerName: ctx.u.name,
        reserve, bid: 0, bidder: null, bidderName: null,
        beast: o, pedigree: pedigreeValue(o), at: Date.now() };
      w.pedigreeAuctions.push(lot);
      return R(`🐾🔨 *PEDIGREE AUCTION lot #${lot.id} — ${o.name}, the ${o.form}* (gen ${o.gen}, power ${o.power}, pedigree ${lot.pedigree}${o.mutation ? `, 🧬 Lv${o.mutation.level}` : ''}) escrowed by the auction house. Reserve ${reserve} stones. Bid: .petorigin auction bid ${lot.id} <stones> · seller closes: .petorigin auction close ${lot.id}`,
        ['.petorigin auction']);
    }
    if (action === 'bid') {
      const lot = w.pedigreeAuctions.find(x => x.id === parseInt(ctx.args[argAt]));
      const amount = parseInt(ctx.args[argAt + 1]) || 0;
      if (!lot || !amount) return R('Usage: .petorigin auction bid <lot> <stones> — lots: .petorigin auction');
      if (lot.seller === ctx.from) return R('🐾 No bidding on your own pedigree lot. Close it: .petorigin auction close ' + lot.id);
      const min = lot.bidder ? Math.ceil(lot.bid * 1.1) : lot.reserve;
      if (amount < min) return R(`Minimum bid ${min} stones (reserve, then 10% increments).`);
      if (j.stones < amount) return escrowGate(j, amount, `petorigin bid (escrows ${amount} while you lead)`, '.petorigin');
      if (lot.bidder) {
        const prev = ctx.peace.db.users[lot.bidder];
        if (prev) ensureJ(prev).stones += lot.bid;
      }
      j.stones -= amount; lot.bid = amount; lot.bidder = ctx.from; lot.bidderName = ctx.u.name;
      return R(`🐾🔨 Leading pedigree lot #${lot.id} (${lot.beast.name}, gen ${lot.beast.gen}, pedigree ${lot.pedigree}) at ${amount} stones, escrowed. Seller closes: .petorigin auction close ${lot.id}`,
        ['.petorigin auction']);
    }
    if (action === 'close') {
      const lot = w.pedigreeAuctions.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot || lot.seller !== ctx.from) return R('Only the seller closes a pedigree auction lot.');
      w.pedigreeAuctions = w.pedigreeAuctions.filter(x => x !== lot);
      if (!lot.bidder) {
        n.offspring.push(lot.beast); syncOffspring(j, n);
        return R(`🐾 Pedigree lot #${lot.id} unsold — ${lot.beast.name} returns to your side (power ${lot.beast.power}). The bloodline waits for a richer dawn.`);
      }
      const net = Math.round(lot.bid * 0.9);
      j.stones += net; n.fame += 6;
      const buyer = ctx.peace.db.users[lot.bidder];
      if (buyer) {
        const bn = ensureNovel(buyer);
        bn.offspring.push(lot.beast); syncOffspring(ensureJ(buyer), bn);
        if (lot.beast.gen >= 6) bn.originBeasts++;
      }
      w.chronicle2.unshift(`🐾🔨 ${lot.beast.name} auctioned to ${lot.bidderName} for ${lot.bid} stones`);
      return R(`🐾🔨🏆 *PEDIGREE AUCTION SOLD — ${lot.beast.name} (gen ${lot.beast.gen}, pedigree ${lot.pedigree}) to ${lot.bidderName} for ${lot.bid} stones.* You net ${net} (10% house fee), fame +6; the beast fights beside its new bloodline now.`,
        ['.petorigin auction', '.petbreed']);
    }
    return R(`🐾🔨 *PEDIGREE AUCTIONS* — reserve floor = pedigree/4, 10% increments, 10% house fee · you hold ${j.stones} stones\n` +
      (w.pedigreeAuctions.length
        ? w.pedigreeAuctions.map(l => `#${l.id} ${l.beast.name} — ${l.beast.form} · gen ${l.beast.gen} · power ${l.beast.power} · pedigree ${l.pedigree} · ${l.bidder ? `leading ${l.bidderName} at ${l.bid}` : `reserve ${l.reserve}`} stones · seller ${l.sellerName}`).join('\n')
        : 'No pedigree lots standing. Origin blood lists first and hammers the dawn.') +
      `\nList yours: .petorigin auction list <reserveStones> [offspring#] · bid: .petorigin auction bid <lot> <stones> · close: .petorigin auction close <lot>`,
      ['.petorigin auction list 1000', '.petprimordial pedigree']);
  }
  const gen5 = n.offspring.filter(o => o.gen === 5).length;
  return R(`🐾🌌👑 *ORIGIN BEASTS / PEDIGREE AUCTIONS* — beast crystals ${n.beastCrystals} · gen5 primordial ${gen5} (fusion needs 2 + 40 crystals) · origin beasts bred ${n.originBeasts}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · power ${o.power} · pedigree ${pedigreeValue(o)} · auction floor ${pedigreeAuctionFloor(o)}`).join('\n')
      : 'No offspring. The line starts at .petbreed breed <name>.') +
    `\nFuse origin: .petorigin fuse <name> · pedigree auctions: .petorigin auction`,
    ['.petorigin fuse Origin', '.petorigin auction', '.petprimordial']);
}, ['originbeast', 'pedigreeauction']);

// ── Bounty hunter guilds + insurance fraud investigations ────────────────
cmd('hunterguild', 'Bounty hunter guilds + heart-insurance fraud investigations', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'join') {
    if (n.hunterGuild)
      return R(`🎯 Already of the Bounty Hunter Guild (${hunterRankFor(n.hunterPts)}, standing ${n.hunterPts}). Contracts: .hunterguild contract <bounty#>`);
    if (n.bountiesClaimed < 1 && gradeIdx(n.guildTag) < gradeIdx('A'))
      return R(`🎯🔒 The Hunter Guild takes proven heads: claim a bounty first (.vendettaboard claim <#>; claimed ${n.bountiesClaimed}) or hold an A+ guild tag (yours ${n.guildTag || 'unassessed'}).`);
    n.hunterGuild = true; n.fame += 3;
    return R(`🎯✨ *Joined the Bounty Hunter Guild* — ${hunterRankFor(n.hunterPts)}, fame +3. Guild contracts on standing bounties pay 95% and bank standing: .hunterguild contract <bounty#> · the guild also investigates insurance fraud: .hunterguild investigate @user`,
      ['.hunterguild', '.vendettaboard']);
  }
  if (sub === 'contract') {
    if (!n.hunterGuild) return R('🎯 Guild contracts are for guild hunters. Join: .hunterguild join (a claimed bounty or A+ tag)');
    const bounty = w.bounties.find(x => x.id === parseInt(ctx.args[1]));
    if (!bounty) return R('Usage: .hunterguild contract <bounty#> — board: .vendettaboard');
    if (bounty.poster === ctx.from || bounty.target === ctx.from)
      return R('🎯 You cannot contract your own bounty or your own head. The guild has standards, barely.');
    if (bounty.contractHunter && bounty.contractHunter !== ctx.from)
      return R(`🎯 Bounty #${bounty.id} is already contracted to ${bounty.contractHunterName}. Guild law: one hunter per head. Pick another: .vendettaboard`);
    bounty.contractHunter = ctx.from; bounty.contractHunterName = ctx.u.name;
    return R(`🎯📜 *GUILD CONTRACT — bounty #${bounty.id} (${bounty.stones} stones on ${bounty.targetName}) is yours, ${ctx.u.name}.* Claim it by body duel: .vendettaboard claim ${bounty.id} — contracted payout 95% + hunter standing +10. Guild standing ${w.hunterGuild.pts}, contracts done ${w.hunterGuild.contractsDone}.`,
      ['.vendettaboard claim ' + bounty.id, '.vendettaboard']);
  }
  if (sub === 'investigate' || sub === 'fraud') {
    if (!n.hunterGuild) return R('🎯 Fraud investigations are guild work. Join: .hunterguild join');
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .hunterguild investigate @user — repeat insurance payouts under a live policy prove fraud');
    if (ctx.mentions[0] === ctx.from) return R('🎯 Investigating yourself is just confession with paperwork. Name a suspect.');
    const tj = ensureJ(target), tn = ensureNovel(target);
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Bounty hunter guilds + heart-insurance fraud investigations');
    n.fraudInvestigations++;
    const evidence = fraudEvidence(tn);
    if (evidence < FRAUD_THRESHOLD) {
      tn.fame += 2;
      return R(`🎯🔍 *INVESTIGATION CLOSED — ${target.name} is clean* (evidence ${evidence}/${FRAUD_THRESHOLD}: payouts ${tn.insurancePayouts}, policy ${tn.heartInsurance ? 'live' : 'none'}). Their fame +2 for enduring the audit. Fraud is repeat payouts under a fresh policy — watch the board: .vendettaboard`,
        ['.hunterguild', '.vendettaboard']);
    }
    const cover = tn.heartInsurance?.cover || 500;
    const fine = Math.min(tj.stones, Math.ceil(cover / 2));
    tj.stones -= fine; j.stones += fine;
    tn.heartInsurance = null;
    tn.fame = Math.max(0, tn.fame - 10);
    n.hunterPts += 15; w.hunterGuild.pts += 15; n.fame += 6;
    w.chronicle2.unshift(`🎯🔍 ${ctx.u.name} exposed ${target.name}'s insurance fraud`);
    return R(`🎯🔍🏆 *INSURANCE FRAUD PROVEN — ${target.name}* (evidence ${evidence}/${FRAUD_THRESHOLD}: ${tn.insurancePayouts} payouts, re-insured under a live policy). Policy voided, fine ${fine} stones to you, their fame -10; your hunter standing +15 (${hunterRankFor(n.hunterPts)}), fame +6. The guild insures honesty by hunting its opposite.`,
      ['.hunterguild', '.vendettaboard insure 500']);
  }
  return R(`🎯 *BOUNTY HUNTER GUILD* — ${n.hunterGuild ? `${hunterRankFor(n.hunterPts)} · standing ${n.hunterPts}` : 'not a member (.hunterguild join)'} · guild standing ${w.hunterGuild.pts} · contracts done ${w.hunterGuild.contractsDone} · your investigations ${n.fraudInvestigations}\n` +
    (w.bounties.length
      ? w.bounties.map(b => `#${b.id} ${b.stones} stones on *${b.targetName}*${b.contractHunter ? ` · contracted to ${b.contractHunterName}` : ' · open contract'}`).join('\n')
      : 'No bounties standing to contract. Post one: .vendettaboard post @user <stones>') +
    `\nJoin (claimed bounty or A+ tag): .hunterguild join · contract a bounty (95% payout): .hunterguild contract <#> · claim: .vendettaboard claim <#>\nInvestigate insurance fraud: .hunterguild investigate @user (evidence: repeat payouts + live policy)`,
    ['.hunterguild join', '.vendettaboard']);
}, ['bountyguild', 'fraudcase']);

// ── Heir-faction wars + memory forgeries ─────────────────────────────────
cmd('heirwar', 'Heir-faction wars + past-life memory forgeries', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'forge') {
    const price = parseInt(ctx.args[1]) || 0;
    if (price < 50) return R('Usage: .heirwar forge <stones≥50> — list a forged past-life fragment on the memory market');
    if (!n.heirFaction && !n.pastLife.fragments)
      return R('🕊️🎭 Forgers need a succession camp or a real fragment to copy. Join: .heirfaction join true|rival · remember: .pastlife remember');
    if (j.mats.herbs < 5) return riteGate(j, 'Forging a memory (herbs for the ink)', `.heirwar forge ${price}`, [
      { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 5 }], n);
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Heir-faction wars + past-life memory forgeries');
    j.mats.herbs -= 5;
    const quality = forgeryQuality(ctx.u, n);
    const lot = { id: w.seq++, seller: ctx.from, sellerName: ctx.u.name,
      price, gen: n.generation, forged: true, quality, at: Date.now() };
    w.memoryLots.push(lot); n.memoryForgeries++;
    return R(`🕊️🎭 *MEMORY FORGED — lot #${lot.id}* listed on the memory market at ${price} stones (forgery quality ${quality}; a buyer's memory guard above that exposes it: fame -10). Weak guards buy the lie whole. Market: .heirfaction memory`,
      ['.heirfaction memory', '.heirwar']);
  }
  if (sub === 'declare' || sub === 'open') {
    if (!n.heirFaction)
      return R('👑🌑 Faction wars are succession-camp business. Join: .heirfaction join true|rival');
    // Wave 8 heir-war treaties (.heirpact treaty): peace bars declaring.
    if (w.heirTreaty && w.heirTreaty.until > Date.now()) {
      // Wave 9 treaty enforcement (.treatylaw enforce): declaring under
      // a signed peace is a recorded breach the other camp enforces.
      if (!w.treatyBreaches.some(b => b.by === ctx.from && !b.enforced))
        w.treatyBreaches.push({ camp: n.heirFaction, by: ctx.from,
          byName: ctx.u.name, at: Date.now(), enforced: false });
      return R(`👑🌑🕊️ A heir-war treaty holds until ${new Date(w.heirTreaty.until).toDateString()} (${w.heirTreaty.trueName} × ${w.heirTreaty.rivalName}) — no camp declares war under a signed peace. Break it is not a verb here; out-contribute them: .heirfaction contribute <legacy>. ⚖️ Breach recorded — the other camp enforces it: .treatylaw enforce`);
    }
    if (w.heirWar)
      return R(`👑🌑⚔️ A heir-faction war already rages (true ${w.heirWar.true} vs rival ${w.heirWar.rival}, first to ${HEIR_WAR_TARGET}). Strike: .heirwar strike`);
    w.heirWar = { true: 0, rival: 0, strikes: {}, openedBy: ctx.from, at: Date.now() };
    w.chronicle2.unshift(`👑🌑 Heir-faction war declared by ${ctx.u.name}`);
    return R(`👑🌑⚔️ *HEIR-FACTION WAR DECLARED — True-Heir Court vs Rival-Heir Court!* First camp to ${HEIR_WAR_TARGET} war points takes the succession ground. Camp members strike: .heirwar strike (body + contribution; gear stays home). Winner camp banks heir-faction standing; the striker who ends it takes legacy.`,
      ['.heirwar strike', '.heirfaction']);
  }
  if (sub === 'strike') {
    if (!n.heirFaction) return R('👑 Join a succession camp first: .heirfaction join true|rival');
    if (!w.heirWar) return R('👑🌑 No heir-faction war raging. Declare one: .heirwar declare');
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Heir-faction wars + past-life memory forgeries');
    const camp = n.heirFaction, other = camp === 'true' ? 'rival' : 'true';
    const points = Math.round((bodyPower(ctx.u) / 10 + n.heirFactionPts * 2
      + w.heirFactions[camp].pts / 2 + 20) * (0.9 + ctx.peace.rng() * 0.2));
    w.heirWar[camp] += points;
    w.heirWar.strikes[ctx.from] = (w.heirWar.strikes[ctx.from] || 0) + points;
    if (w.heirWar[camp] < HEIR_WAR_TARGET)
      return R(`${HEIR_FACTIONS[camp][0]}⚔️ You strike for the ${HEIR_FACTIONS[camp][1]}: *+${points} war points* (true ${w.heirWar.true} vs rival ${w.heirWar.rival}, first to ${HEIR_WAR_TARGET}). Camp contribution and body decide — bank both: .heirfaction contribute <legacy>`,
        ['.heirwar strike', '.heirfaction contribute 5']);
    const finalScore = { true: w.heirWar.true, rival: w.heirWar.rival };
    w.heirWar = null;
    w.heirFactions[camp].pts += 20; w.heirFactions[camp].wins++;
    n.heirWars++; n.legacyPts += 5; n.fame += 8; n.heirFactionPts += 5;
    w.chronicle2.unshift(`👑🌑 ${HEIR_FACTIONS[camp][1]} won the heir-faction war`);
    return R(`${HEIR_FACTIONS[camp][0]}🏆👑 *HEIR-FACTION WAR WON — the ${HEIR_FACTIONS[camp][1]} takes the succession ground* (true ${finalScore.true} vs rival ${finalScore.rival})! Your closing strike +${points}: legacy +5 (${n.legacyPts}), fame +8, camp standing +20. The ${HEIR_FACTIONS[other][1]} remembers. Succession: .reincarnate · rival: .rivalheir`,
      ['.heirfaction', '.reincarnate']);
  }
  return R(`👑🌑⚔️ *HEIR-FACTION WARS / MEMORY FORGERIES* — camp ${n.heirFaction ? `${HEIR_FACTIONS[n.heirFaction][0]} ${HEIR_FACTIONS[n.heirFaction][1]} (your contribution ${n.heirFactionPts})` : 'none (.heirfaction join true|rival)'} · wars won by you ${n.heirWars} · forgeries listed ${n.memoryForgeries}\n` +
    (w.heirWar
      ? `⚔️ WAR LIVE: true ${w.heirWar.true} vs rival ${w.heirWar.rival} (first to ${HEIR_WAR_TARGET}) — strike: .heirwar strike\n`
      : 'No war raging. Declare: .heirwar declare\n') +
    Object.entries(HEIR_FACTIONS).map(([id, [icon, label]]) =>
      `${icon} ${label}: camp ${w.heirFactions[id].pts} pts · ${w.heirFactions[id].wins} wins`).join('\n') +
    `\nDeclare: .heirwar declare · strike: .heirwar strike (20 energy)\nForge a memory fragment onto the market (5 herbs, quality = mind): .heirwar forge <stones> — strong guards expose it (.heirfaction memory buy)`,
    ['.heirwar declare', '.heirfaction', '.heirfaction memory']);
}, ['heirfactionwar', 'memoryforgery']);
}
