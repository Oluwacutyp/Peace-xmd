// Novel wave-12 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): relicprovenance, precedentdissent, curseoverride, regentappeal, leagueplayoff, royaltyaudit, gen10syndicate, hallcapstone, treatyrenewal.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave12(cmd, deps) {
  const { APPEAL_PANEL, AUTH_RANKS, AUTH_TRIAL_PANEL, AUTH_TRIAL_PANEL_APPROVALS, CROSS_STRAIN_COURSE_HERBS, CURSE_OVERRIDE_VOTES, DAY, DISSENT_BOND_DISCOUNT, GEN10_SYNDICATE_SHARE, HALL_CAPSTONE_TIER, HALL_UPGRADES, HEIR_FACTIONS, LEAGUE_DIVISIONS, POISON_STRAINS, PROVENANCE_STAMP_COST, PUBLIC_LEDGER_AUDIT_THRESHOLD, R, RAID_CURSES, RAID_ULTIMATES, REGALIA, REGENCY_SUCCESSION_WEIGHT, REGENT_AUDIT_THRESHOLD, REGENT_REMOVAL_APPEAL_SUPPORTERS, REGENT_TERM_DAYS, REGIONS, SECT_DECREES, TREATY_RENEWAL_DAYS, ULTIMATE_CHARGE, VARIANT_BOOSTER_MAX, auditThresholdFor, authTrialScoreFor, authenticationScore, capstoneCost, chainAppealBond, citizenTier, dividendBuybackPrice, dowryCompoundTierInterest, dowryEscrowInterest, dowryReleaseBonus, dowryTierFor, dowryTrainBonus, energyWall, ensureJ, ensureNovel, escrowGate, fmt, gen10Form, gen10StudPower, hallUpgradeTier, leagueDivisionFor, leagueEntryFor, leagueRacePrize, mountRaceSpeed, noteCleansing, pedigreeStudFloor, pedigreeValue, playoffEntryFor, playoffPromotionPts, poisonResistanceFor, poolSolvencyAssets, poolSolvencyGrade, poolSolvencyObligations, poolSolvencyRatio, priceGate, raidSynergies, recordProvenance, regaliaPower, removalBondReturn, reserveMet, riteGate, royaltyAuditRebate, seatLendingFee, seatRegent, setEscrowNet, spendEnergy, stoneGate, successionVoteWeight, syncOffspring, syndicateSeatPayee, syndicateWeightFor, syndicateWeightedShare, treatyFinePts, variantResistance, world } = deps;
// ── Wave 12: provenance, dissents, overrides, removal appeals, ──────────
// playoffs, royalty audits, gen10 syndicates, capstones, renewals.
// Relic provenance/set escrows + regency succession votes, precedent
// dissent opinions + chain-of-appeals, curse veto overrides + ultimate
// combos, regent removal appeals + public audit ledgers, league
// promotion playoffs + dowry escrows, compulsory-royalty audits +
// cross-strain booster courses, gen10 stud syndicates + dividend
// buybacks, hall tier-3 capstones + pool solvency reports, treaty
// renewal votes + auth trial panels. All composed into wave 1–11
// state: verified provenance deepens heir power, set pieces leave it
// while escrowed, succession votes extend/dismiss the abdication
// regency that decrees, dissents discount appeal bonds, chain appeals
// flip precedent, overrides restore vetoed curses to pick/seal,
// combos ride ultimates, removal appeals reseat regents, public
// ledgers lower the audit line, playoff pts promote divisions,
// escrowed dowries train nobody until released, royalty audits rebate
// licensees, cross-strain courses raise variant resistance, gen10
// hires birth gen10 young and buybacks leave the split, capstones
// triple claim effects, insolvent reports bar pool cover, renewals
// extend peace past sunsets, trial panels bank promotion credit.
// VIP dormant, gear combat-only (races/raids/duels grade the body),
// body levels.

// ── Relic provenance/set escrows + regency succession votes ──────────────
cmd('relicprovenance', 'Regalia relic provenance, set escrows + regency succession votes', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'stamp' || sub === 'verify') {
    const id = (ctx.args[1] || '').toLowerCase(), piece = REGALIA[id];
    if (!piece || !n.regalia.includes(id))
      return R('Usage: .relicprovenance stamp <' + Object.keys(REGALIA).join('|') + '> — stamp the provenance of a piece you wear (' + PROVENANCE_STAMP_COST + ' stones, heir power +10)');
    if ((n.provenanceVerified || []).includes(id))
      return R(`👑🏺📜 The ${piece[1]}'s provenance already stands verified (${(n.relicProvenance[id] || []).join(' → ') || 'unrecorded'}). Regalia power ${regaliaPower(n)}.`);
    if (j.stones < PROVENANCE_STAMP_COST)
      return priceGate(j, PROVENANCE_STAMP_COST,
        `Stamping the ${piece[1]}'s provenance`,
        `.relicprovenance stamp ${id}`,
        'A verified chain no forger can fake: heir power +10 while you wear it.');
    j.stones -= PROVENANCE_STAMP_COST;
    recordProvenance(n, id, ctx.u.name);
    n.provenanceVerified.push(id); n.fame += 3;
    return R(`👑🏺📜✨ *PROVENANCE VERIFIED — the ${piece[1]}* (${n.relicProvenance[id].join(' → ')}). A chain no forger can fake: heir power +10 while you wear it (regalia power ${regaliaPower(n)} — duels and tournaments compose it, gear stays home), fame +3.`,
      ['.relicprovenance', '.sectregalia']);
  }
  if (sub === 'set' || sub === 'escrow') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'list' || action === 'sell') {
      const reserve = parseInt(ctx.args[2]) || 0;
      if (n.regalia.length < 2 || reserve < 100)
        return R(`Usage: .relicprovenance set list <reserveStones≥100> — escrow your whole worn set (2+ pieces; you wear ${n.regalia.length}) as one lot`);
      if (w.relicSetAuctions.some(l => l.seller === ctx.from))
        return R('👑🏺 Your set already stands in escrow. Close it: .relicprovenance set close <lot>');
      const pieces = [...n.regalia];
      const provenance = Object.fromEntries(pieces.map(id =>
        [id, [...(n.relicProvenance[id] || [ctx.u.name])]]));
      n.regalia = []; // escrowed whole: heir power falls
      n.provenanceVerified = (n.provenanceVerified || [])
        .filter(id => !pieces.includes(id));
      const lot = { id: w.seq++, pieces, provenance, seller: ctx.from,
        sellerName: ctx.u.name, price: reserve, bidder: null,
        bidderName: null, at: Date.now() };
      w.relicSetAuctions.push(lot); n.setEscrows++;
      return R(`👑🏺🔨 *REGALIA SET ESCROW #${lot.id} — ${pieces.map(id => REGALIA[id][1]).join(' · ')}* stands escrowed whole by ${ctx.u.name} at ${reserve} stones (heir power now ${regaliaPower(n)} without the set). Bidders who wear none of it bid escrowed stones: .relicprovenance set bid ${lot.id} <stones> · seller closes: .relicprovenance set close ${lot.id}`,
        ['.relicprovenance set bid ' + lot.id, '.sectregalia']);
    }
    if (action === 'bid') {
      const lot = w.relicSetAuctions.find(x => x.id === parseInt(ctx.args[2]));
      const amount = parseInt(ctx.args[3]) || 0;
      if (!lot || !amount) return R('Usage: .relicprovenance set bid <lot#> <stones> — set escrows: .relicprovenance');
      if (lot.seller === ctx.from) return R('👑🏺 No bidding on your own set.');
      if (lot.pieces.some(id => n.regalia.includes(id)))
        return R(`👑🏺 You already wear part of that set (regalia power ${regaliaPower(n)}) — a second piece sings no louder.`);
      const min = lot.bidder ? Math.ceil(lot.price * 1.1) : lot.price;
      if (amount < min) return R(`Minimum bid ${min} stones (10% increments).`);
      if (j.stones < amount) return escrowGate(j, amount, `relicprovenance bid (escrows ${amount} while you lead)`, '.relicprovenance');
      if (lot.bidder) {
        const prev = ctx.peace.db.users[lot.bidder];
        if (prev) ensureJ(prev).stones += lot.price;
      }
      j.stones -= amount; lot.price = amount;
      lot.bidder = ctx.from; lot.bidderName = ctx.u.name;
      return R(`👑🏺 Leading set escrow #${lot.id} (${lot.pieces.map(id => REGALIA[id][1]).join(' · ')}) at ${amount} stones, escrowed. Seller closes: .relicprovenance set close ${lot.id}`,
        ['.relicprovenance']);
    }
    if (action === 'close') {
      const lot = w.relicSetAuctions.find(x => x.id === parseInt(ctx.args[2]));
      if (!lot || lot.seller !== ctx.from)
        return R('👑🏺 Only the seller closes a set escrow. Lots: .relicprovenance');
      w.relicSetAuctions = w.relicSetAuctions.filter(x => x !== lot);
      // Wave 13 reserve auctions (.provenancetrial): bidding that
      // never reached reserve sells nothing — bidder refunded, set
      // returns whole to the seller.
      if (lot.bidder && !reserveMet(lot)) {
        const bidder = ctx.peace.db.users[lot.bidder];
        if (bidder) ensureJ(bidder).stones += lot.price;
        for (const id of lot.pieces)
          if (!n.regalia.includes(id)) n.regalia.push(id);
        return R(`👑🏺🔨 *RESERVE NOT MET — set escrow #${lot.id} closes at ${lot.price} under its ${lot.reserve}-stone reserve.* ${lot.bidderName} is refunded whole and the set returns to ${ctx.u.name} (regalia power ${regaliaPower(n)}). Relist deeper: .provenancetrial reserve list <reserve>`);
      }
      if (!lot.bidder) {
        for (const id of lot.pieces)
          if (!n.regalia.includes(id)) n.regalia.push(id);
        return R(`👑🏺 Set escrow #${lot.id} unsold — the set returns whole to ${ctx.u.name} (regalia power ${regaliaPower(n)}).`);
      }
      const net = setEscrowNet(lot.price);
      j.stones += net; n.fame += 6;
      const buyer = ctx.peace.db.users[lot.bidder];
      let buyerPower = 0;
      if (buyer) {
        const bn = ensureNovel(buyer);
        bn.relicProvenance ??= {};
        for (const id of lot.pieces) {
          if (!bn.regalia.includes(id)) bn.regalia.push(id);
          const chain = [...(lot.provenance[id] || [lot.sellerName])];
          if (chain.at(-1) !== lot.bidderName) chain.push(lot.bidderName);
          bn.relicProvenance[id] = chain; // provenance passes with the set
        }
        bn.relicsWon += lot.pieces.length; bn.fame += 8;
        buyerPower = regaliaPower(bn);
      }
      w.chronicle2.unshift(`👑🏺 ${lot.bidderName} won a regalia set at escrow`);
      return R(`👑🏺🔨✨ *SET SOLD — ${lot.pieces.map(id => REGALIA[id][1]).join(' · ')} pass whole to ${lot.bidderName}* for ${lot.price} stones (seller nets ${net}, 5% set gate fee; winner regalia power ${buyerPower} with the set bonus — heir duels and tournaments compose it). Provenance chains pass with every piece: .relicprovenance provenance`,
        ['.sectregalia', '.heirduel']);
    }
    return R('Usage: .relicprovenance set list <reserve> · set bid <lot> <stones> · set close <lot>');
  }
  if (sub === 'vote' || sub === 'succession') {
    const side = (ctx.args[1] || '').toLowerCase();
    const sect = n.immortalSect.id;
    const regency = sect ? w.sectRegencies[sect] : null;
    if (!regency || regency.until <= Date.now())
      return R('👑📜🗳️ No abdication regency stands in your sect to vote on. Abdication seats one: .heirinherit abdicate');
    if (!['confirm', 'dismiss'].includes(side))
      return R(`Usage: .relicprovenance vote confirm|dismiss — the sect votes on ${regency.regentName}'s regency for Sect Heir ${regency.heirName} (rank-weighted to ${REGENCY_SUCCESSION_WEIGHT})`);
    if (regency.regent === ctx.from || regency.heir === ctx.from)
      return R('👑📜🗳️ Regent and heir do not vote on the succession. The sect decides.');
    regency.successionVotes ??= { confirm: {}, dismiss: {} };
    if (regency.successionVotes.confirm[ctx.from]
      || regency.successionVotes.dismiss[ctx.from])
      return R('👑📜🗳️ Your succession vote already stands.');
    regency.successionVotes[side][ctx.from] =
      successionVoteWeight(n.immortalSect.rank);
    n.successionVotes++;
    const total = Object.values(regency.successionVotes[side])
      .reduce((a, b) => a + b, 0);
    if (total < REGENCY_SUCCESSION_WEIGHT)
      return R(`🗳️📜 *SUCCESSION VOTE — ${ctx.u.name} votes to ${side} Regent ${regency.regentName}* (weighted ${total}/${REGENCY_SUCCESSION_WEIGHT}). Sectmates finish it: .relicprovenance vote ${side}`,
        ['.relicprovenance vote ' + side]);
    if (side === 'dismiss') {
      delete w.sectRegencies[sect];
      w.chronicle2.unshift(`👑📜 Sect dismissed abdication regent ${regency.regentName}`);
      return R(`👑📜🗳️✨ *SUCCESSION SETTLED — the sect dismisses Regent ${regency.regentName}* (${total} weighted votes). Sect Heir ${regency.heirName} governs alone now; the regent decrees no more (.regaliarelic decree composes the empty seat).`,
        ['.sectregalia decree tribute', '.regaliarelic regent']);
    }
    regency.until += 3 * DAY;
    regency.successionVotes = { confirm: {}, dismiss: {} };
    w.chronicle2.unshift(`👑📜 Sect confirmed abdication regent ${regency.regentName}`);
    return R(`👑📜🗳️✨ *SUCCESSION CONFIRMED — Regent ${regency.regentName} governs on for Sect Heir ${regency.heirName}* (${total} weighted votes, regency extended 3 days to ${new Date(regency.until).toDateString()}). The regent decrees: .regaliarelic decree <${Object.keys(SECT_DECREES).join('|')}>`,
      ['.regaliarelic decree tribute', '.regaliarelic regent']);
  }
  const sectRegency = n.immortalSect.id
    ? w.sectRegencies[n.immortalSect.id] : null;
  return R(`👑🏺📜🗳️ *RELIC PROVENANCE / SET ESCROWS / SUCCESSION VOTES* — your regalia ${n.regalia.map(id => REGALIA[id][1]).join(' · ') || 'none'} (power ${regaliaPower(n)}) · set escrows by you ${n.setEscrows} · succession votes ${n.successionVotes}\n` +
    (n.regalia.length
      ? n.regalia.map(id => `${REGALIA[id][0]} ${REGALIA[id][1]} — ${(n.relicProvenance[id] || []).join(' → ') || 'unrecorded'}${(n.provenanceVerified || []).includes(id) ? ' ✅ verified (+10)' : ` · stamp: .relicprovenance stamp ${id}`}`).join('\n') + '\n'
      : 'No pieces worn. Forge (crowned heir): .sectregalia forge <piece>\n') +
    (w.relicSetAuctions.length
      ? w.relicSetAuctions.map(l => `#${l.id} SET ${l.pieces.map(id => REGALIA[id][1]).join(' · ')} · ${l.price} stones${l.bidderName ? ` · leading ${l.bidderName}` : ''} · seller ${l.sellerName} — bid: .relicprovenance set bid ${l.id} <stones>`).join('\n') + '\n'
      : 'No sets in escrow. Escrow your whole set: .relicprovenance set list <reserve>\n') +
    (sectRegency && sectRegency.until > Date.now()
      ? `📜 Abdication regency: ${sectRegency.regentName} for Sect Heir ${sectRegency.heirName} until ${new Date(sectRegency.until).toDateString()} — sect votes confirm/dismiss (rank-weighted ${REGENCY_SUCCESSION_WEIGHT}): .relicprovenance vote confirm|dismiss\n`
      : 'No abdication regency in your sect (.heirinherit abdicate seats one).\n') +
    `Stamp provenance (${PROVENANCE_STAMP_COST} stones, +10 heir power): .relicprovenance stamp <piece> · set escrow: .relicprovenance set list|bid|close`,
    ['.relicprovenance set list 300', '.relicprovenance vote confirm', '.regaliarelic']);
}, ['setescrow', 'successionvote']);

// ── Precedent dissent opinions + chain-of-appeals ─────────────────────────
cmd('precedentdissent', 'Precedent dissent opinions + chain-of-appeals', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'dissent' || sub === 'opinion') {
    const lotId = parseInt(ctx.args[1]);
    const ruling = w.arbitrationRulings[lotId];
    if (!ruling)
      return R('Usage: .precedentdissent dissent <lot#> — a minority panelist files a dissent against a standing ruling. Rulings: .precedentdissent');
    if (!(ruling.dissenters || []).includes(ctx.from))
      return R(`👑⚖️📜 Only a minority panelist dissents on lot #${lotId} (the panel ruled for ${ruling.winnerName}). Majority and parties write no dissent.`);
    if (ruling.dissent)
      return R(`👑⚖️📜 A dissent already stands on lot #${lotId} (${ruling.dissent.name}). The appeal bond already carries its discount.`);
    ruling.dissent = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    n.dissentOpinions++; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️📜 Dissent filed on lot #${lotId} by ${ctx.u.name}`);
    return R(`👑⚖️📜✨ *DISSENT OPINION FILED — ${ctx.u.name} dissents from the lot #${lotId} ruling* for ${ruling.winnerName}. The dissent is law's memory of the other road: ${ruling.loserName}'s appeal bond falls ${DISSENT_BOND_DISCOUNT} stones (.sectregalia appeal composes the dissent), dissenter fame +2.`,
      ['.sectregalia appeal ' + lotId, '.precedentchain']);
  }
  if (sub === 'chain' || sub === 'appeal') {
    const lotId = parseInt(ctx.args[1]);
    const outcome = w.appealOutcomes[lotId];
    if (!outcome)
      return R('Usage: .precedentdissent chain <lot#> — the loser of a decided appeal chains one further appeal at double bond. Outcomes: .precedentdissent');
    if (outcome.outcomeLoser !== ctx.from)
      return R(`👑⚖️⛓️ Lot #${lotId}'s appeal was decided for ${outcome.outcomeWinnerName}; only its loser (${outcome.outcomeLoserName}) chains it.`);
    if (w.chainAppeals[lotId])
      return R(`👑⚖️⛓️ A chain appeal already stands on lot #${lotId}. Fresh neutrals vote: .precedentdissent vote ${lotId} appellant|uphold`);
    if (outcome.chained)
      return R(`👑⚖️⛓️ Lot #${lotId} already rode the chain — two appeals is where the law stops.`);
    const bond = chainAppealBond(outcome.bond);
    if (j.stones < bond)
      return escrowGate(j, bond, `Chaining lot #${lotId} (double the appeal bond)`, '.precedentdissent');
    j.stones -= bond; n.chainAppeals++;
    w.chainAppeals[lotId] = { lot: lotId, appellant: ctx.from,
      appellantName: ctx.u.name, winner: outcome.outcomeWinner,
      winnerName: outcome.outcomeWinnerName, bond, votes: {},
      chain: (outcome.chain || 0) + 1, at: Date.now() };
    return R(`👑⚖️⛓️📜 *CHAIN-OF-APPEALS FILED — ${ctx.u.name} chains the lot #${lotId} appeal* (decided for ${outcome.outcomeWinnerName}; chain bond ${bond} escrowed, chain depth ${(outcome.chain || 0) + 1}). Three fresh neutrals decide the last word: .precedentdissent vote ${lotId} appellant|uphold. Overturn returns the bond + equal compensation and flips the precedent; uphold forfeits it.`,
      ['.precedentdissent vote ' + lotId + ' appellant', '.precedentchain']);
  }
  if (sub === 'vote') {
    const lotId = parseInt(ctx.args[1]), side = (ctx.args[2] || '').toLowerCase();
    const appeal = w.chainAppeals[lotId];
    if (!appeal) return R('👑⚖️⛓️ No chain appeal stands on that lot. The appeal loser chains: .precedentdissent chain <lot>');
    if (appeal.appellant === ctx.from || appeal.winner === ctx.from)
      return R('👑⚖️⛓️ Parties do not vote on their own chain appeal. Three fresh neutrals decide.');
    if (!['appellant', 'uphold'].includes(side))
      return R(`Usage: .precedentdissent vote ${lotId} appellant|uphold (${appeal.appellantName} chains, ${appeal.winnerName} holds the appeal outcome)`);
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('👑⚖️⛓️ Chain jurors are native-sect heirs or Resident+ citizens, same as panelists.');
    if (appeal.votes[ctx.from]) return R(`👑⚖️⛓️ Already voted on chain appeal #${lotId}.`);
    appeal.votes[ctx.from] = side;
    const votes = Object.values(appeal.votes);
    if (votes.length < APPEAL_PANEL)
      return R(`🗳️⚖️⛓️ Chain vote recorded (${side}) on lot #${lotId}: ${votes.length}/${APPEAL_PANEL}. Fresh neutrals: .precedentdissent vote ${lotId} appellant|uphold`,
        ['.precedentdissent vote ' + lotId + ' appellant']);
    delete w.chainAppeals[lotId];
    const overturned = votes.filter(v => v === 'appellant').length > APPEAL_PANEL / 2;
    w.precedents.push({ lot: lotId,
      outcome: overturned ? 'overturned' : 'upheld',
      appellant: appeal.appellant, // wave 14 citation royalties
      appellantName: appeal.appellantName, winnerName: appeal.winnerName,
      chain: appeal.chain, citations: 0, chained: true, at: Date.now() });
    if (w.appealOutcomes[lotId]) w.appealOutcomes[lotId].chained = true;
    const appellant = ctx.peace.db.users[appeal.appellant];
    const winner = ctx.peace.db.users[appeal.winner];
    if (overturned) {
      const pay = winner ? Math.min(ensureJ(winner).stones, appeal.bond) : 0;
      if (winner) ensureJ(winner).stones -= pay;
      if (appellant) { ensureJ(appellant).stones += appeal.bond + pay; ensureNovel(appellant).fame += 6; }
      w.chronicle2.unshift(`👑⚖️⛓️ Chain appeal overturned lot #${lotId} for ${appeal.appellantName}`);
      return R(`👑⚖️⛓️🏆 *CHAIN APPEAL OVERTURNED — ${appeal.appellantName} takes lot #${lotId} at the end of the chain* (${votes.filter(v => v === 'appellant').length}/${APPEAL_PANEL} fresh neutrals, chain depth ${appeal.chain}). Chain bond ${appeal.bond} returned + ${pay} compensation from ${appeal.winnerName}, fame +6; the flipped outcome is precedent now (.precedentchain). Panel, appeal, chain — the law heard everyone.`,
        ['.precedentchain', '.heirset precedent']);
    }
    if (winner) { ensureJ(winner).stones += appeal.bond; ensureNovel(winner).fame += 3; }
    w.chronicle2.unshift(`👑⚖️⛓️ Chain appeal upheld lot #${lotId} for ${appeal.winnerName}`);
    return R(`👑⚖️⛓️ *CHAIN APPEAL UPHELD — lot #${lotId} stays with ${appeal.winnerName}* (${votes.filter(v => v === 'uphold').length}/${APPEAL_PANEL} uphold, chain depth ${appeal.chain}). ${appeal.appellantName}'s chain bond ${appeal.bond} forfeits. Three hearings, one answer — the chain ends here.`,
      ['.precedentchain', '.heirset precedent']);
  }
  const rulings = Object.values(w.arbitrationRulings);
  const outcomes = Object.values(w.appealOutcomes);
  return R(`👑⚖️📜⛓️ *DISSENT OPINIONS / CHAIN-OF-APPEALS* — dissents by you ${n.dissentOpinions} · chain appeals filed ${n.chainAppeals}\n` +
    (rulings.length
      ? rulings.map(r => `⚖️ Lot #${r.lot} ruled for ${r.winnerName} over ${r.loserName}${r.dissent ? ` · 📜 dissent by ${r.dissent.name} (appeal bond -${DISSENT_BOND_DISCOUNT})` : (r.dissenters || []).length ? ` · minority may dissent: .precedentdissent dissent ${r.lot}` : ' · unanimous, no dissent lies'}`).join('\n') + '\n'
      : 'No panel ruling standing. Panels rule answered disputes: .heirtourney panel seat <lot>\n') +
    (outcomes.length
      ? outcomes.slice(-5).map(o => `⛓️ Lot #${o.lot} appeal ${o.outcome} for ${o.outcomeWinnerName}${o.chained ? ' · chain spent' : ` · loser chains at ${chainAppealBond(o.bond)}: .precedentdissent chain ${o.lot}`}`).join('\n') + '\n'
      : 'No appeal decided yet — outcomes open the chain (.sectregalia appeal).\n') +
    `File a dissent (minority panelist): .precedentdissent dissent <lot> · chain an appeal (appeal loser, double bond): .precedentdissent chain <lot> · neutrals: .precedentdissent vote <lot> appellant|uphold`,
    ['.precedentdissent dissent', '.precedentchain', '.sectregalia']);
}, ['dissentopinion', 'chainappeal']);

// ── Curse veto overrides + ultimate combos ───────────────────────────────
cmd('curseoverride', 'Raid curse veto overrides + ultimate combos', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'override' || sub === 'restore') {
    if (!raid) return R('🏷️🌕↩️ No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕↩️ Overrides land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕↩️ Only party members override vetoes. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .curseoverride override <' + Object.keys(RAID_CURSES).join('|') + '> — restore a vetoed curse to the pick phase');
    if (!(raid.vetoedCurses || []).includes(id))
      return R(`🏷️🌕↩️ The ${curse[1]} stands unvetoed — it can already be picked (.cursefusion pick ${id}) and sealed.`);
    const vetoer = Object.entries(raid.curseVetoes || {})
      .find(([, v]) => v === id)?.[0];
    if (vetoer === ctx.from)
      return R('🏷️🌕↩️ The vetoer does not override their own veto. The party overrules, or the veto stands.');
    raid.vetoOverrides ??= {};
    raid.vetoOverrides[id] ??= {};
    if (raid.vetoOverrides[id][ctx.from])
      return R(`🏷️🌕↩️ Your override voice already stands on the ${curse[1]} (${Object.keys(raid.vetoOverrides[id]).length}/${CURSE_OVERRIDE_VOTES}).`);
    raid.vetoOverrides[id][ctx.from] = ctx.u.name;
    const votes = Object.keys(raid.vetoOverrides[id]).length;
    if (votes < CURSE_OVERRIDE_VOTES)
      return R(`🗳️🌕↩️ *VETO OVERRIDE VOICE — ${ctx.u.name} moves to restore the ${curse[1]}* (${votes}/${CURSE_OVERRIDE_VOTES}). One more party member overrules the veto: .curseoverride override ${id}`,
        ['.curseoverride override ' + id, '.curseveto']);
    raid.vetoedCurses = raid.vetoedCurses.filter(c => c !== id);
    delete raid.vetoOverrides[id];
    raid.overriddenCurses ??= []; // wave 13 counter-vetoes (.counterveto)
    if (!raid.overriddenCurses.includes(id)) raid.overriddenCurses.push(id);
    n.curseOverrides++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕↩️ Veto overridden: the ${curse[1]} restored`);
    return R(`🏷️🌕↩️✨ *CURSE VETO OVERRIDDEN — the ${curse[1]} returns to the pick phase!* ${CURSE_OVERRIDE_VOTES} party voices overruled the veto: it can be picked (.cursefusion pick ${id}) and sealed (.raiddraft curse ${id} composes the restored list) again, overrider fame +2. One veto strikes; the party answers.`,
      ['.cursefusion pick ' + id, '.raiddraft']);
  }
  if (sub === 'combo' || sub === 'prime') {
    if (!raid) return R('🏷️🌟🎼 No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌟🎼 Only party members prime ultimate combos. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), ult = RAID_ULTIMATES[id];
    if (!ult) return R('Usage: .curseoverride combo <' + Object.keys(RAID_ULTIMATES).join('|') + '> — prime a second synergy kind to ride the ultimate (+15%)\n' +
      Object.entries(RAID_ULTIMATES).map(([k, [icon, label, syn]]) => `${icon} ${k} — ${label} (${syn} synergy)`).join('\n'));
    if ((raid.bannedUltimates || []).includes(id))
      return R(`🏷️🌟🎼🚫 ${ult[1]} was banned in the draft ban phase (.raidbanphase) — a banned kind primes no combo.`);
    const synergies = raidSynergies(raid.roles || {}).map(([s]) => s);
    if (!synergies.includes(ult[2]))
      return R(`🏷️🌟🎼 A ${ult[1]} combo needs the ${ult[2]} synergy live (roles: ${Object.values(raid.roles || {}).join(', ') || 'none'}). Compose roles first: .raidrole`);
    if (raid.ultimateCombo)
      return R(`🏷️🌟🎼 The ${raid.ultimateCombo.label} combo already stands primed by ${raid.ultimateCombo.byName}. Unleash it: .raiddraft ultimate`);
    raid.ultimateCombo = { ultId: id, label: ult[1], synergy: ult[2],
      by: ctx.from, byName: ctx.u.name, at: Date.now() };
    return R(`🏷️🌟🎼✨ *ULTIMATE COMBO PRIMED — ${ult[0]} ${ult[1]}* rides the party's next synergy ultimate (+15%, stacking with a fused curse — .raiddraft ultimate composes the combo). Charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}: synergy strikes charge it (.guildraid strike), then unleash.`,
      ['.raiddraft ultimate', '.guildraid strike']);
  }
  return R(`🏷️🌕↩️🌟🎼 *CURSE VETO OVERRIDES / ULTIMATE COMBOS* — overrides by you ${n.curseOverrides} · combos unleashed ${n.ultimateCombos}\n` +
    (raid?.draft
      ? `Draft: stage ${raid.draft.stage} · curse ${raid.draft.curse || 'unsealed'}${raid.draft.fusedCurse ? ' + fused ' + raid.draft.fusedCurse : ''} · vetoed ${(raid.vetoedCurses || []).join(', ') || 'none'} · combo ${raid.ultimateCombo ? raid.ultimateCombo.label + ' primed' : 'none'} · ultimate charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Override a veto (${CURSE_OVERRIDE_VOTES} party voices restore the curse): .curseoverride override <id>\nPrime an ultimate combo (live synergy kind, +15%): .curseoverride combo <${Object.keys(RAID_ULTIMATES).join('|')}> · unleash: .raiddraft ultimate`,
    ['.curseoverride override bloodmoon', '.curseoverride combo bulwarkslam', '.curseveto']);
}, ['vetooverride', 'ultimatecombo']);

// ── Regent removal appeals + public audit ledgers ────────────────────────
cmd('regentappeal', 'Regent removal appeals + public audit ledgers', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  const tier = citizenTier(n.citizen.lifetime);
  if (sub === 'ledger' || sub === 'publish' || sub === 'public') {
    const action = sub === 'ledger' ? (ctx.args[1] || '').toLowerCase() : sub;
    if (action === 'publish' || sub === 'publish') {
      if (tier < 1) return R('Visitors do not publish town ledgers. Become a Resident first: .settlement serve');
      if (!town.regent && !(town.regentLedger || []).length)
        return R(`🏛️👑📖 No regent ledger stands in ${REGIONS[region].name} to publish. A governing regent ledgers every act (.regentaudit).`);
      if (town.ledgerPublic)
        return R(`🏛️👑📖 The ${REGIONS[region].name} regent ledger already stands public (audit line ${fmt(PUBLIC_LEDGER_AUDIT_THRESHOLD)}). Read it: .regentappeal ledger`);
      town.ledgerPublic = true; town.ledgerPublishedBy = ctx.u.name;
      n.ledgersPublished++; n.fame += 3;
      w.chronicle2.unshift(`🏛️👑📖 Regent ledger published in ${REGIONS[region].name}`);
      return R(`🏛️👑📖✨ *AUDIT LEDGER PUBLISHED — ${REGIONS[region].name}'s regent books stand open to every citizen* (published by ${ctx.u.name}, fame +3). Sunlight lowers the audit line to ${fmt(PUBLIC_LEDGER_AUDIT_THRESHOLD)} (.regentaudit audit composes the public ledger). Read the books: .regentappeal ledger`,
        ['.regentappeal ledger', '.regentaudit audit']);
    }
    const acts = town.regentLedger || [];
    const total = acts.reduce((sum, x) => sum + x.amount, 0);
    return R(`🏛️👑📖 *PUBLIC AUDIT LEDGER — ${REGIONS[region].name}* · regent ${town.regent ? `*${town.regentName}*` : 'none'} · ledger ${town.ledgerPublic ? `PUBLIC (by ${town.ledgerPublishedBy}, audit line ${fmt(PUBLIC_LEDGER_AUDIT_THRESHOLD)})` : `closed (audit line ${fmt(REGENT_AUDIT_THRESHOLD)}; a Resident publishes: .regentappeal ledger publish)`} · treasury ${fmt(treasury.balance)}\n` +
      (acts.length
        ? acts.map(x => `📖 ${x.kind} — ${fmt(x.amount)} · ${new Date(x.at).toDateString()}`).join('\n')
          + `\nLedgered total ${fmt(total)} over ${acts.length} acts.\n`
        : 'No ledgered regent acts this term.\n') +
      (treasury.ledger.length
        ? `Treasury book:\n${treasury.ledger.slice(0, 5).join('\n')}\n` : '') +
      `Publish the ledger (Resident+): .regentappeal ledger publish · audit it: .regentaudit audit`,
      ['.regentappeal ledger publish', '.regentaudit audit']);
  }
  if (sub === 'appeal' || sub === 'support') {
    const removal = town.lastRegentRemoval;
    if (!removal)
      return R('🏛️👑⚖️ No regent removal stands to appeal. Recalls (.regentrecall recall) and term ends (.regentaudit term) record removals here.');
    if (sub === 'appeal') {
      if (removal.regent !== ctx.from)
        return R(`🏛️👑⚖️ Only the removed regent (${removal.regentName}, removed by ${removal.reason}) appeals the removal. Citizens support: .regentappeal support`);
      if (town.regent)
        return R(`🏛️👑⚖️ ${town.regentName} already holds the ${REGIONS[region].name} regency — a removal appeal reseats nobody over a seated regent.`);
      if (removal.appealed)
        return R(`🏛️👑⚖️ Your removal appeal already stands (${Object.keys(removal.support || {}).length}/${REGENT_REMOVAL_APPEAL_SUPPORTERS} supporters). Citizens decide: .regentappeal support`);
      removal.appealed = true; removal.support ??= {};
      return R(`🏛️👑⚖️📜 *REMOVAL APPEAL FILED — ${ctx.u.name} appeals the ${removal.reason} removal from the ${REGIONS[region].name} regency.* ${REGENT_REMOVAL_APPEAL_SUPPORTERS} citizens supporting reseats the regent while the seat stands vacant: .regentappeal support`,
        ['.regentappeal support', '.regentappeal ledger']);
    }
    if (!removal.appealed)
      return R(`🏛️👑⚖️ ${removal.regentName} has not appealed the removal. They file: .regentappeal appeal`);
    if (tier < 1) return R('Visitors do not judge removal appeals. Become a Resident first: .settlement serve');
    if (removal.regent === ctx.from)
      return R('🏛️👑⚖️ Appellants do not support their own appeal. Citizens decide.');
    removal.support ??= {};
    if (removal.support[ctx.from])
      return R(`🏛️👑⚖️ Already supporting ${removal.regentName}'s removal appeal.`);
    removal.support[ctx.from] = 1;
    const count = Object.keys(removal.support).length;
    if (count < REGENT_REMOVAL_APPEAL_SUPPORTERS)
      return R(`🗳️⚖️ Support pledged to *${removal.regentName}'s* removal appeal (${count}/${REGENT_REMOVAL_APPEAL_SUPPORTERS}). One more citizen: .regentappeal support`,
        ['.regentappeal support']);
    if (town.regent) {
      town.lastRegentRemoval = null;
      return R(`🏛️👑⚖️ The appeal carried, but ${town.regentName} already holds the regency — ${removal.regentName} is vindicated, not reseated.`);
    }
    seatRegent(town, removal.regent, removal.regentName);
    const restored = ctx.peace.db.users[removal.regent];
    // Wave 13 removal-appeal bonds (.removalbond): reseating
    // returns the posted bond +10%.
    const bondBack = removal.bond ? removalBondReturn(removal.bond) : 0;
    if (restored) {
      const rn = ensureNovel(restored);
      rn.regentRemovalAppeals++; rn.fame += 5;
      if (bondBack) ensureJ(restored).stones += bondBack;
    }
    town.lastRegentRemoval = null;
    w.chronicle2.unshift(`🏛️👑⚖️ ${removal.regentName} reseated as regent in ${REGIONS[region].name}`);
    return R(`🏛️👑⚖️🏆 *REMOVAL APPEAL UPHELD — ${removal.regentName} is reseated as Regent of ${REGIONS[region].name}* (${count} citizens; fresh ${REGENT_TERM_DAYS}-day term, fame +5${bondBack ? `; appeal bond returns ${bondBack} stones (+10% — .removalbond)` : ''}). A governing regent again: budgets and decrees compose the seat (.mayorbudget/.decree), and the ledger starts clean — publish it and keep it clean: .regentappeal ledger publish`,
      ['.regentaudit', '.mayorbudget']);
  }
  const removal = town.lastRegentRemoval;
  return R(`🏛️👑⚖️📖 *REGENT REMOVAL APPEALS / PUBLIC LEDGERS — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}*` : 'none'} · regent ${town.regent ? `*${town.regentName}*` : 'none'} · ledger ${town.ledgerPublic ? 'PUBLIC' : 'closed'} (audit line ${fmt(auditThresholdFor(town))}) · treasury ${fmt(treasury.balance)}\n` +
    (removal
      ? `⚖️ Removal on record: ${removal.regentName} removed by ${removal.reason}${removal.appealed ? ` — appeal stands (${Object.keys(removal.support || {}).length}/${REGENT_REMOVAL_APPEAL_SUPPORTERS} supporters): .regentappeal support` : ' — the removed regent appeals: .regentappeal appeal'}\n`
      : 'No removal on record. Recall a regent: .regentrecall recall · term clock: .regentaudit term\n') +
    `Read/publish the audit ledger: .regentappeal ledger [publish] · removal appeal: .regentappeal appeal · citizens: .regentappeal support`,
    ['.regentappeal ledger', '.regentaudit audit', '.regentrecall']);
}, ['removalappeal', 'auditledger']);

// ── League promotion playoffs + dowry escrows ─────────────────────────────
cmd('leagueplayoff', 'Stable league promotion playoffs + marriage dowry escrows', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const playoff = w.leaguePlayoff;
  const myMount = () => n.offspring.filter(o => o.mount)
    .sort((a, b) => mountRaceSpeed(b, j) - mountRaceSpeed(a, j))[0];
  if (sub === 'join' || sub === 'enter') {
    const mount = myMount();
    if (!mount) return R('🐎🏆 No mount in your stable. A mutated beast takes saddle form: .mutlineage mount');
    if (playoff.entries[ctx.from])
      return R(`🐎🏆 Already entered in the promotion playoff (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool} stones). Race it: .leagueplayoff race`);
    const entry = playoffEntryFor(n.leaguePts);
    const division = LEAGUE_DIVISIONS[leagueDivisionFor(n.leaguePts)][1];
    if (j.stones < entry)
      return escrowGate(j, entry, `Playoff entry (${division} + 100 playoff stake)`, '.leagueplayoff');
    j.stones -= entry; playoff.pool += entry;
    playoff.entries[ctx.from] = { name: ctx.u.name, mountName: mount.name,
      division, entry, pts: n.leaguePts, at: Date.now() };
    return R(`🐎🏆⬆️ *PROMOTION PLAYOFF ENTRY — ${ctx.u.name} on ${mount.name}* (speed ${mountRaceSpeed(mount, j)}, ${division}, ${n.leaguePts} league pts) enters playoff ${playoff.season} for ${entry} escrowed stones (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool}). The winner banks +${playoffPromotionPts(n.leaguePts)} league pts — promotion pace (.leaguedivision composes the pts). Any entrant starts: .leagueplayoff race`,
      ['.leagueplayoff race', '.leaguedivision']);
  }
  if (sub === 'race' || sub === 'run') {
    const ids = Object.keys(playoff.entries).filter(id => ctx.peace.db.users[id]);
    if (ids.length < 2)
      return R(`🐎🏆 A promotion playoff needs two riders (entered ${ids.length}). Riders join: .leagueplayoff join`);
    if (!playoff.entries[ctx.from])
      return R('🐎🏆 Only entered riders start the playoff. Join: .leagueplayoff join');
    const rows = ids.map(id => {
      const u = ctx.peace.db.users[id], uj = ensureJ(u), un = ensureNovel(u);
      const mount = un.offspring.filter(o => o.mount)
        .sort((a, b) => mountRaceSpeed(b, uj) - mountRaceSpeed(a, uj))[0];
      return { id, name: playoff.entries[id].name, mount,
        speed: mount ? Math.round(mountRaceSpeed(mount, uj) * (0.9 + ctx.peace.rng() * 0.2)) : 0 };
    }).sort((a, b) => b.speed - a.speed);
    const winner = rows[0];
    const wn = ensureNovel(ctx.peace.db.users[winner.id]);
    const before = LEAGUE_DIVISIONS[leagueDivisionFor(wn.leaguePts)][1];
    const gain = playoffPromotionPts(wn.leaguePts);
    const prize = leagueRacePrize(playoff.pool);
    for (const row of rows) {
      const un = ensureNovel(ctx.peace.db.users[row.id]);
      un.playoffRaces++; un.leagueRaces++; un.mountRaces++;
      un.leaguePts += row.id === winner.id ? gain : 1;
    }
    wn.playoffWins++; wn.leagueWins++; wn.mountRaceWins++; wn.fame += 10;
    ensureJ(ctx.peace.db.users[winner.id]).stones += prize;
    if (winner.mount) {
      winner.mount.power += 25;
      syncOffspring(ensureJ(ctx.peace.db.users[winner.id]), wn);
    }
    const after = LEAGUE_DIVISIONS[leagueDivisionFor(wn.leaguePts)][1];
    const season = playoff.season;
    playoff.entries = {}; playoff.pool = 0; playoff.season++;
    w.chronicle2.unshift(`🐎🏆⬆️ ${winner.name} won promotion playoff ${season}`);
    return R(`🐎🏆⬆️🏁 *PROMOTION PLAYOFF ${season} — ${winner.name}${winner.mount ? `'s ${winner.mount.name}` : ''} takes the course!*\n${rows.map((r, i) => `${i + 1}. ${r.name} — speed ${r.speed}`).join('\n')}\nPrize ${prize} stones (90% pool), fame +10, mount power +25, league pts +${gain} (field +1)${after !== before ? ` — *PROMOTED: ${before} → ${after}* (entry now ${leagueEntryFor(wn.leaguePts)} stones — .stableleague join composes the division)` : ` (${after}, ${wn.leaguePts} pts)`}. Playoff ${playoff.season} entries open: .leagueplayoff join`,
      ['.leagueplayoff join', '.stableleague join']);
  }
  if (sub === 'dowry' || sub === 'escrow') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'escrow' || action === 'pay' || sub === 'escrow') {
      const amount = parseInt(ctx.args[2] || ctx.args[1]) || 0;
      if (!n.household?.spouse)
        return R('🧎💍💰 Dowry escrows seal a household marriage. Marry houses first: .stableleague marry propose @householder');
      if (amount < 100)
        return R('Usage: .leagueplayoff dowry escrow <stones≥100> — escrow a dowry until your spouse house releases it');
      if (w.dowryEscrows[ctx.from])
        return R(`🧎💍💰 Your dowry escrow already stands (${w.dowryEscrows[ctx.from].amount} stones to ${w.dowryEscrows[ctx.from].toHouse}). ${n.household.spouse.houseName} releases: .leagueplayoff dowry release · or cancel: .leagueplayoff dowry cancel`);
      if (j.stones < amount)
        return escrowGate(j, amount, `Dowry escrow`, '.leagueplayoff');
      j.stones -= amount;
      w.dowryEscrows[ctx.from] = { amount, from: ctx.from,
        fromName: ctx.u.name, fromHouse: n.household.name,
        to: n.household.spouse.id, toName: n.household.spouse.name,
        toHouse: n.household.spouse.houseName, at: Date.now() };
      n.dowryEscrows++;
      return R(`🧎💍💰🔒 *DOWRY ESCROWED — ${n.household.name} escrows ${amount} stones for ${n.household.spouse.houseName}.* Escrowed dowry trains nobody yet (.mountrace household train composes only released dowry). ${n.household.spouse.houseName} releases it into the marriage: .leagueplayoff dowry release`,
        ['.leagueplayoff dowry release', '.mountrace household train']);
    }
    if (action === 'release' || action === 'claim') {
      const esc = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
      if (!esc)
        return R('🧎💍💰 No dowry escrow waits on your house. A spouse escrows: .leagueplayoff dowry escrow <stones>');
      delete w.dowryEscrows[esc.from];
      // Wave 13 dowry escrow interest (.playoffrelegation): 1% a
      // day held, capped 10%, pays into the released dowry.
      // Wave 14 compounding (.reprieve): a compound-marked escrow
      // earns compounded interest instead of simple.
      const interest = esc.compound
        // Wave 15 compound tiers (.reprievebond): tier 2 compounds
        // at 1.5%/day capped 25%.
        ? dowryCompoundTierInterest(esc.amount, esc.at,
            esc.compoundTier || 1)
        : dowryEscrowInterest(esc.amount, esc.at);
      // Wave 17 dowry-release precedents (.reprievedividend): a
      // cited release precedent pays +5%; the release writes law.
      const releaseBonus = esc.releasePrecedentCited
        ? dowryReleaseBonus(esc.amount) : 0;
      const payout = esc.amount + interest + releaseBonus;
      w.dowryReleasePrecedents ??= [];
      w.dowryReleasePrecedents.push({ from: esc.from,
        fromName: esc.fromName, to: esc.to, toName: esc.toName,
        amount: esc.amount, payout, at: Date.now() });
      j.stones += payout;
      const payer = ctx.peace.db.users[esc.from];
      const total = (n.household?.spouse?.dowry || 0) + payout;
      if (n.household?.spouse) n.household.spouse.dowry = total;
      if (payer) {
        const pn = ensureNovel(payer);
        if (pn.household?.spouse?.id === ctx.from)
          pn.household.spouse.dowry = total;
        pn.dowriesPaid++; pn.fame += 4;
      }
      n.fame += 4;
      w.chronicle2.unshift(`🧎💍💰 Dowry escrow released to ${esc.toHouse}`);
      return R(`🧎💍💰✨ *DOWRY ESCROW RELEASED — ${esc.toHouse} takes ${payout} stones from ${esc.fromHouse}*${interest ? ` (${esc.amount} escrow + ${interest} interest for the days held — .playoffrelegation)` : ''} (dowry total ${total}, tier ${dowryTierFor(total)}/3). Both houses now drill servant-form beasts +${dowryTrainBonus(total)} deeper a training (.mountrace household train composes the released dowry), fame +4 both.`,
        ['.mountrace household train', '.leaguedivision']);
    }
    if (action === 'cancel') {
      const esc = w.dowryEscrows[ctx.from];
      if (!esc) return R('🧎💍💰 You hold no dowry escrow to cancel.');
      delete w.dowryEscrows[ctx.from];
      j.stones += esc.amount;
      return R(`🧎💍💰 Dowry escrow cancelled — ${esc.amount} stones return to ${ctx.u.name}. The marriage stands; the endowment waits.`);
    }
    return R('Usage: .leagueplayoff dowry escrow <stones> · dowry release (spouse house) · dowry cancel (payer)');
  }
  const division = leagueDivisionFor(n.leaguePts);
  const myEscrow = w.dowryEscrows[ctx.from];
  const waiting = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
  return R(`🐎🏆⬆️🧎💍💰 *PROMOTION PLAYOFFS / DOWRY ESCROWS* — playoff ${playoff.season} · pool ${playoff.pool} stones · riders ${Object.keys(playoff.entries).length} · your ${n.leaguePts} league pts (*${LEAGUE_DIVISIONS[division][1]}*, playoff entry ${playoffEntryFor(n.leaguePts)}, win banks +${playoffPromotionPts(n.leaguePts)} pts) · playoffs ${n.playoffRaces} (wins ${n.playoffWins})\n` +
    (Object.values(playoff.entries).length
      ? Object.values(playoff.entries).map(e => `🐎 ${e.name} on ${e.mountName} (${e.division})`).join('\n') + '\n'
      : 'No riders entered this playoff.\n') +
    `Household ${n.household ? `${n.household.name}${n.household.spouse ? ` 💍 ${n.household.spouse.houseName} (released dowry ${n.household.spouse.dowry || 0}, tier ${dowryTierFor(n.household.spouse.dowry || 0)})` : ' (unmarried)'}` : 'none'}${myEscrow ? ` · 🔒 your escrow ${myEscrow.amount} to ${myEscrow.toHouse} awaiting release` : ''}${waiting ? ` · 🔒 ${waiting.amount} escrowed for your house — release: .leagueplayoff dowry release` : ''}\n` +
    `Enter the playoff: .leagueplayoff join · race: .leagueplayoff race\nEscrow a dowry (≥100, trains only once released): .leagueplayoff dowry escrow <stones> · spouse releases: .leagueplayoff dowry release`,
    ['.leagueplayoff join', '.leagueplayoff dowry escrow 500', '.stableleague']);
}, ['promotionplayoff', 'dowryescrow']);

// ── Compulsory-royalty audits + cross-strain booster courses ─────────────
cmd('royaltyaudit', 'Patent compulsory-royalty audits + cross-strain booster courses', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'audit') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt =>
          pt.compulsoryLicensees?.[ctx.from]);
    if (!patent)
      return R('Usage: .royaltyaudit audit <patent name> — a compulsory licensee audits the holder\'s royalty ledger for a rebate. Licenses: .patentcompulsory');
    if (!patent.compulsoryLicensees?.[ctx.from])
      return R(`☠️📜🔍 Only a compulsory licensee audits *${patent.name}*'s royalties. Take the court license first: .patentcompulsory license ${patent.name}`);
    patent.royaltyAudits ??= {};
    if (patent.royaltyAudits[ctx.from])
      return R(`☠️📜🔍 Your royalty audit of *${patent.name}* already stands (rebate ${patent.royaltyAudits[ctx.from]} stones recovered). The ledger balances now.`);
    const rebate = royaltyAuditRebate(patent.royalties);
    if (rebate < 1)
      return R(`☠️📜🔍 *${patent.name}*'s royalty ledger holds ${patent.royalties || 0} stones — nothing to rebate yet. Licensed brews stay royalty-free (.antidote brew); compulsory fees fill the ledger.`);
    patent.royaltyAudits[ctx.from] = rebate;
    patent.royalties -= rebate;
    const holder = ctx.peace.db.users[patent.owner];
    if (holder) ensureJ(holder).stones =
      Math.max(0, ensureJ(holder).stones - rebate);
    j.stones += rebate;
    n.royaltyAudits++; n.fame += 3;
    w.chronicle2.unshift(`☠️📜🔍 Royalty audit rebated a licensee under ${patent.name}`);
    return R(`☠️📜🔍✨ *COMPULSORY-ROYALTY AUDIT — ${patent.name}*'s ledger reconciled: ${patent.compulsoryCount || 0} compulsory licenses, ${patent.compulsoryFees || 0} stones in court fees, royalties recorded. Auditor ${ctx.u.name} recovers a ${rebate}-stone rebate (10% of recorded royalties) from ${patent.ownerName}; ledger left ${patent.royalties}, fame +3. Licensed brews remain royalty-free with no evidence (.antidote brew composes the license).`,
      ['.antidote brew cleardew', '.patentcompulsory']);
  }
  if (sub === 'course' || sub === 'cross') {
    const strain = (ctx.args[1] || '').toLowerCase(), variant = POISON_STRAINS[strain];
    if (!variant)
      return R('Usage: .royaltyaudit course <' + Object.keys(POISON_STRAINS).join('|') + '> — a cross-strain booster course schools one strain from a completed course in another');
    if (!n.vaccine.level)
      return R('💉🧬 Cross-strain courses deepen a started vaccine course. Vaccinate first: .patentsuit vaccine');
    n.vaccine.variants ??= {};
    const teacher = Object.entries(n.vaccine.variants)
      .find(([id, lvl]) => id !== strain && lvl >= VARIANT_BOOSTER_MAX);
    if (!teacher)
      return R(`💉🧬 A cross-strain course needs a COMPLETED variant course in another strain to teach from (yours: ${Object.entries(n.vaccine.variants).map(([id, lvl]) => `${id} ${lvl}/${VARIANT_BOOSTER_MAX}`).join(' · ') || 'none'}). Complete one: .patentterm booster <strain>`);
    if ((n.vaccine.variants[strain] || 0) >= VARIANT_BOOSTER_MAX)
      return R(`💉🧬 ${variant[1]} variant course already complete (${VARIANT_BOOSTER_MAX}/${VARIANT_BOOSTER_MAX}). Resistance vs strain ${Math.round(poisonResistanceFor(n, strain) * 100)}%.`);
    if (j.mats.herbs < CROSS_STRAIN_COURSE_HERBS)
      return riteGate(j, 'A cross-strain course', `.royaltyaudit course ${strain}`, [
      { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: CROSS_STRAIN_COURSE_HERBS }], n);
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'The course');
    j.mats.herbs -= CROSS_STRAIN_COURSE_HERBS;
    n.vaccine.variants[strain] = (n.vaccine.variants[strain] || 0) + 1;
    n.impurity = Math.min(150, n.impurity + 5);
    n.crossStrainCourses++;
    const cleansed = noteCleansing(n);
    return R(`💉🧬🎓✨ *CROSS-STRAIN BOOSTER COURSE — ${POISON_STRAINS[teacher[0]][1]} mastery schools ${variant[1]} to variant ${n.vaccine.variants[strain]}/${VARIANT_BOOSTER_MAX}* (impurity +5 → ${n.impurity}). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (variant +${Math.round(variantResistance(n, strain) * 100)}% incl. cross-resistance — .poisoncraft strike composes the strain).${cleansed}`,
      ['.royaltyaudit', '.poisoncraft']);
  }
  const patents = Object.values(w.patents);
  return R(`☠️📜🔍💉🧬🎓 *COMPULSORY-ROYALTY AUDITS / CROSS-STRAIN COURSES* — audits by you ${n.royaltyAudits} · courses taken ${n.crossStrainCourses} · vaccine Lv${n.vaccine.level}/3\n` +
    (patents.length
      ? patents.map(pt => `📜 ${pt.name} — ${pt.ownerName} · royalties ${pt.royalties || 0} · compulsory licenses ${pt.compulsoryCount || 0}${pt.compulsoryLicensees?.[ctx.from] ? ` · you may audit (rebate ${royaltyAuditRebate(pt.royalties)}): .royaltyaudit audit ${pt.name}` : ''}`).join('\n') + '\n'
      : 'No patents standing. Register one: .poisonpatent patent <name>\n') +
    Object.entries(POISON_STRAINS).map(([id, [icon, label]]) =>
      `${icon} ${id} ${label} — variant ${(n.vaccine.variants?.[id] || 0)}/${VARIANT_BOOSTER_MAX} · resistance vs strain ${Math.round(poisonResistanceFor(n, id) * 100)}%`).join('\n') +
    `\nAudit a compulsory license's royalties (10% rebate): .royaltyaudit audit <patent>\nCross-strain course (${CROSS_STRAIN_COURSE_HERBS} herbs, completed course teaches): .royaltyaudit course <strain>`,
    ['.royaltyaudit audit', '.royaltyaudit course rot', '.patentcompulsory']);
}, ['compulsoryroyalty', 'boostercourse']);

// ── Gen10 stud syndicates + dividend buybacks ────────────────────────────
cmd('gen10syndicate', 'Pet gen10 origin-void stud syndicates + dividend buybacks', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'list') {
    const price = parseInt(ctx.args[1]) || 0;
    const o = n.offspring.filter(x => x.gen === 10).at(-1);
    if (!o) return R('🐾🌌🕳️ Only gen10 origin-void blood stands in a gen10 syndicate. Fuse void + origin: .petgen10 fuse <name>');
    const floor = pedigreeStudFloor(o);
    if (price < floor)
      return R(`🐾 Pedigree prices this blood: ${o.name} is worth ${pedigreeValue(o)}, gen10 syndicate hire floor ${floor} stones (you asked ${price}).`);
    if (w.studSyndicates.some(l => l.owner === ctx.from && l.stud.name === o.name))
      return R(`🐾 ${o.name} already stands in a syndicate. Close: .petsource syndicate close <lot>`);
    const lot = { id: w.seq++, owner: ctx.from, ownerName: ctx.u.name, price,
      members: { [ctx.from]: ctx.u.name }, hires: 0, gen10: true,
      stud: { name: o.name, form: o.form, gen: 10, lineage: o.lineage,
        power: o.power, parents: o.parents, mutation: o.mutation || null,
        pedigree: pedigreeValue(o) },
      at: Date.now() };
    w.studSyndicates.push(lot); n.gen10Syndicates++;
    return R(`🐾🌌🕳️🤝 *GEN10 STUD SYNDICATE lot #${lot.id} — ${o.name}* (${o.form}, gen 10, power ${o.power}, pedigree ${lot.stud.pedigree}) stands at stud for ${price} stones a hire. Shareholders buy in (${GEN10_SYNDICATE_SHARE} stones) and split every hire weighted: .gen10syndicate join ${lot.id} · buyers mate a gen9 void beast: .gen10syndicate hire ${lot.id}`,
      ['.gen10syndicate']);
  }
  if (sub === 'join') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot) return R('Usage: .gen10syndicate join <lot> — syndicates: .gen10syndicate');
    if (lot.members[ctx.from]) return R(`🐾🤝 Already a shareholder in syndicate #${lot.id} (${Object.keys(lot.members).length} members, ${lot.hires} hires).`);
    if (j.stones < GEN10_SYNDICATE_SHARE)
      return stoneGate(j, GEN10_SYNDICATE_SHARE, `Gen10 syndicate #${lot.id} share`, `.gen10syndicate join ${lot.id}`);
    j.stones -= GEN10_SYNDICATE_SHARE;
    const owner = ctx.peace.db.users[lot.owner];
    if (owner) ensureJ(owner).stones += GEN10_SYNDICATE_SHARE;
    lot.members[ctx.from] = ctx.u.name; n.syndicateShares++;
    return R(`🐾🤝 *SYNDICATE SHARE BOUGHT — ${ctx.u.name} joins syndicate #${lot.id}* (${lot.stud.name}, ${Object.keys(lot.members).length} shareholders). Paid ${GEN10_SYNDICATE_SHARE} stones to ${lot.ownerName}; hire fees split by weight (yours ×${syndicateWeightFor(lot, ctx.from)}). Buyers: .gen10syndicate hire ${lot.id}`,
      ['.gen10syndicate']);
  }
  if (sub === 'hire') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot) return R('Usage: .gen10syndicate hire <lot> — syndicates: .gen10syndicate');
    if (!lot.gen10 && lot.stud.gen !== 10)
      return R(`🐾 Syndicate #${lot.id} stands gen${lot.stud.gen} blood — hire it through .petsource syndicate hire ${lot.id}. Gen10 lots hire here.`);
    if (lot.members[ctx.from]) return R('🐾🤝 Shareholders do not hire their own syndicate stud. Fuse your own circle: .petgen10 fuse <name>');
    const mate = n.offspring.filter(o => o.gen === 9).at(-1);
    if (!mate)
      return R('🐾🌌🕳️ Gen10 syndicate breeding needs your own gen9 void beast to mate. Fuse gen8 dao beasts: .petvoid fuse <name>');
    if (j.stones < lot.price)
      return priceGate(j, lot.price,
        `Gen10 syndicate hire #${lot.id} (${lot.stud.name}, pedigree ${lot.stud.pedigree})`,
        `.gen10syndicate hire ${lot.id}`,
        'The fee splits among shareholders by weight; your gen9 mates gen10 blood.');
    j.stones -= lot.price; lot.hires++;
    const members = Object.keys(lot.members);
    const shares = Object.fromEntries(members.map(id =>
      [id, syndicateWeightedShare(lot.price, lot, id, members)]));
    lot.dividendPool = (lot.dividendPool || 0)
      + (lot.price - Object.values(shares).reduce((a, b) => a + b, 0));
    for (const id of members) {
      const payee = syndicateSeatPayee(lot, id);
      const mu = ctx.peace.db.users[payee];
      const fee = payee !== id && lot.seatLoans?.[id]?.fee
        ? seatLendingFee(shares[id]) : 0;
      if (mu) ensureJ(mu).stones += shares[id] - fee;
      if (fee) {
        const lender = ctx.peace.db.users[id];
        if (lender) {
          ensureJ(lender).stones += fee;
          ensureNovel(lender).seatLendingFees += fee;
        }
      }
      if (lot.seatLoans?.[id]) delete lot.seatLoans[id];
    }
    const child = { name: `${mate.name}×${lot.stud.name}`,
      form: gen10Form(mate.lineage, lot.stud.lineage), gen: 10,
      lineage: `${mate.lineage}+${lot.stud.lineage}`,
      parents: [mate.name, lot.stud.name],
      power: gen10StudPower(mate.power, lot.stud.power),
      xp: 0, evolutions: 0, branch2: 'originvoid',
      ...(mate.mutation || lot.stud.mutation
        ? { mutation: mate.mutation || lot.stud.mutation } : {}) };
    n.offspring.push(child); syncOffspring(j, n);
    n.originVoidBeasts++; n.fame += 15;
    w.chronicle2.unshift(`🐾🌌🕳️ Gen10 syndicate breeding birthed ${child.name}`);
    return R(`🐾🌌🕳️🤝👑 *GEN10 SYNDICATE BREEDING — a tenth-generation origin-void beast is born: ${child.name}, the ${child.form}!* Power ${child.power} (stud-bred: parents survive), pedigree ${pedigreeValue(child)}. Paid ${lot.price} stones split ${members.map(id => shares[id]).join('/')} to ${members.length} shareholders (hire #${lot.hires}; dividend pool ${lot.dividendPool} — draw: .petvoid dividend claim ${lot.id} · buyback: .gen10syndicate buyback ${lot.id}), fame +15.`,
      ['.gen10syndicate', '.petgen10']);
  }
  if (sub === 'buyback' || sub === 'sell') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.members[ctx.from]
          && x.owner !== ctx.from && (x.dividendPool || 0) > 0);
    if (!lot)
      return R('Usage: .gen10syndicate buyback <syndicateLot#> — the syndicate buys your share out of its dividend pool. Syndicates: .gen10syndicate');
    if (!lot.members[ctx.from])
      return R(`🐾💎 You hold no share in syndicate #${lot.id} to buy back.`);
    if (lot.owner === ctx.from)
      return R('🐾💎 The syndicate owner is not bought back — close the lot instead: .petsource syndicate close ' + lot.id);
    const price = dividendBuybackPrice(lot, ctx.from);
    if ((lot.dividendPool || 0) < price)
      return R(`🐾💎 Buyback of your syndicate #${lot.id} share prices ${price} stones (share ${GEN10_SYNDICATE_SHARE} + dividend share + reinvested weight); the dividend pool holds ${lot.dividendPool || 0}. Hires fill it: .gen10syndicate hire ${lot.id}`);
    lot.dividendPool -= price;
    delete lot.members[ctx.from];
    if (lot.reinvested) delete lot.reinvested[ctx.from];
    j.stones += price;
    n.dividendBuybacks++; n.syndicateShares = Math.max(0, n.syndicateShares - 1);
    return R(`🐾💎↩️✨ *DIVIDEND BUYBACK — syndicate #${lot.id} (${lot.stud.name}) buys ${ctx.u.name} out for ${price} stones* from its dividend pool (left ${lot.dividendPool}). Your seat and hire-split weight leave every later split (.petsource syndicate hire composes the remaining members); ${Object.keys(lot.members).length} shareholders remain.`,
      ['.gen10syndicate', '.petsource syndicate']);
  }
  const lots = w.studSyndicates.filter(l => l.gen10 || l.stud.gen === 10);
  const myLots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🌌🕳️🤝💎 *GEN10 SYNDICATES / DIVIDEND BUYBACKS* — gen10 beasts of yours ${n.offspring.filter(o => o.gen === 10).length} · syndicates listed by you ${n.gen10Syndicates} · buybacks taken ${n.dividendBuybacks} · shares held ${n.syndicateShares}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} — ${l.stud.form} · gen 10 · power ${l.stud.power} · pedigree ${l.stud.pedigree} · ${l.price} stones/hire · ${Object.keys(l.members).length} shareholders · ${l.hires} hires · dividend pool ${l.dividendPool || 0} · owner ${l.ownerName}`).join('\n') + '\n'
      : 'No gen10 syndicates standing. Origin-void blood pools first: .gen10syndicate list <stones>\n') +
    (myLots.length
      ? myLots.map(l => `💎 Your seat #${l.id} ${l.stud.name} — weight ×${syndicateWeightFor(l, ctx.from)} · buyback prices ${dividendBuybackPrice(l, ctx.from)} (pool ${l.dividendPool || 0}): .gen10syndicate buyback ${l.id}`).join('\n') + '\n'
      : '') +
    `List gen10 blood (floor = pedigree/5): .gen10syndicate list <stones> · share (${GEN10_SYNDICATE_SHARE}): .gen10syndicate join <lot> · hire (your gen9 mates): .gen10syndicate hire <lot> · buyback: .gen10syndicate buyback <lot>`,
    ['.gen10syndicate list 5000', '.petgen10']);
}, ['originvoidsyndicate', 'dividendbuyback']);

// ── Hall tier-3 capstones + pool solvency reports ────────────────────────
cmd('hallcapstone', 'Hunter guild hall tier-3 capstones + pool solvency reports', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'capstone' || sub === 'build' || sub === 'tier') {
    if (!n.hunterGuild) return R('🎯🏛️👑 Hall capstones are guild work. Join: .hunterguild join');
    const id = (ctx.args[1] || '').toLowerCase(), upgrade = HALL_UPGRADES[id];
    if (!upgrade)
      return R('Usage: .hallcapstone capstone <' + Object.keys(HALL_UPGRADES).join('|') + '> — crown a tier-2 facility with its tier-3 capstone');
    const [cost, level, icon, label, desc] = upgrade;
    const tier = hallUpgradeTier(hall, id);
    if (tier >= HALL_CAPSTONE_TIER)
      return R(`🎯🏛️👑 ${icon} *${label}* already wears its tier-3 capstone. ${desc}, tripled (.vendettaboard claim composes the tier).`);
    if (tier < 2)
      return R(`🎯🏛️👑 The ${label} capstone crowns tier 2 (it stands tier ${tier}). Build/deepen first: .hallpool upgrade ${id} · .halltier upgrade ${id}`);
    if (hall.level < level + 2)
      return R(`🎯🏛️👑 The ${label} capstone needs guild hall Lv${level + 2} (hall is Lv${hall.level}). Raise it: .hunterhall contribute <stones>`);
    const price = capstoneCost(id);
    if (j.stones < price)
      return stoneGate(j, price, `The ${label} capstone`, `.hallcapstone capstone ${id}`);
    j.stones -= price;
    hall.upgrades[id] = HALL_CAPSTONE_TIER;
    n.hallCapstones++; n.hunterPts += 8; w.hunterGuild.pts += 8;
    w.chronicle2.unshift(`🎯🏛️👑 Guild hall ${label} crowned with its capstone`);
    return R(`🎯🏛️👑✨ *HALL CAPSTONE — ${icon} ${label} tier 3* crowns the Lv${hall.level} guild hall for ${price} stones. Its claim effect triples (${desc} — .vendettaboard claim composes the tier). Hunter standing +8. The hall builds no deeper; it builds prouder.`,
      ['.hallcapstone', '.hunterhall']);
  }
  if (sub === 'solvency' || sub === 'report') {
    const action = (ctx.args[1] || '').toLowerCase();
    const ratio = poolSolvencyRatio(pool, w.bounties);
    const grade = poolSolvencyGrade(ratio);
    const assets = poolSolvencyAssets(pool);
    const obligations = poolSolvencyObligations(w.bounties);
    if (action === 'file') {
      if (!n.hunterGuild) return R('🎯🛡️📊 Solvency reports are guild work. Join: .hunterguild join');
      // Wave 15: report stamps stay monotonic so a same-ms refile
      // still opens a fresh dividend round.
      pool.solvencyReport = { ratio, grade, assets, obligations,
        by: ctx.from, byName: ctx.u.name,
        at: Math.max(Date.now(), (pool.solvencyReport?.at || 0) + 1) };
      n.solvencyReports++; n.hunterPts += 2; w.hunterGuild.pts += 2;
      w.chronicle2.unshift(`🎯🛡️📊 Pool solvency report filed: ${grade} (${ratio})`);
      return R(`🎯🛡️📊${grade === 'insolvent' ? '📉' : '✨'} *POOL SOLVENCY REPORT FILED — ${grade.toUpperCase()} (ratio ${ratio})* by ${ctx.u.name}: assets ${assets} stones (pool ${pool.balance}${pool.reinsurance ? ` + reinsurance cover ${pool.reinsurance.cover}` : ''}) against outstanding cover ${obligations}. ${grade === 'insolvent'
        ? 'An insolvent report bars new pool cover (.hallpool pool underwrite composes it) until the pool is funded and a solvent report filed.'
        : 'The pool may underwrite on (.hallpool pool underwrite composes the report).'} Standing +2.`,
        ['.hallpool', '.hallcapstone solvency']);
    }
    const filed = pool.solvencyReport;
    return R(`🎯🛡️📊 *POOL SOLVENCY — assets ${assets} stones* (pool ${pool.balance}${pool.reinsurance ? ` + reinsurance ${pool.reinsurance.cover} by ${pool.reinsurance.name}` : ', no reinsurance'}) *against outstanding cover ${obligations}* · live ratio ${ratio} (${grade})${filed ? ` · filed report: ${filed.grade} (${filed.ratio}) by ${filed.byName}${filed.ratio < 1 ? ' 📉 new pool cover BARRED until a solvent report replaces it' : ''}` : ' · no report filed'}\n` +
      `File the report (guild): .hallcapstone solvency file · fund the pool: .hallpool pool contribute <stones> · reinsure: .halltier reinsure <stones>`,
      ['.hallcapstone solvency file', '.hallpool']);
  }
  return R(`🎯🏛️👑🛡️📊 *HALL CAPSTONES / POOL SOLVENCY* — hall Lv${hall.level}/5 · pool ${pool.balance} stones · solvency ratio ${poolSolvencyRatio(pool, w.bounties)} (${poolSolvencyGrade(poolSolvencyRatio(pool, w.bounties))})${pool.solvencyReport ? ` · filed ${pool.solvencyReport.grade} (${pool.solvencyReport.ratio})` : ''} · capstones built by you ${n.hallCapstones} · reports filed ${n.solvencyReports}\n` +
    Object.entries(HALL_UPGRADES).map(([id, [cost, level, icon, label, desc]]) => {
      const tier = hallUpgradeTier(hall, id);
      return `${tier >= HALL_CAPSTONE_TIER ? '👑' : tier === 2 ? '⬆️' : tier ? '✅' : '▫️'} ${icon} ${label} — tier ${tier}/${HALL_CAPSTONE_TIER} · ${desc}${tier === 2 ? ` · capstone: ${capstoneCost(id)} stones + hall Lv${level + 2}` : tier >= HALL_CAPSTONE_TIER ? ' · capstone worn' : ` · deepen: .halltier upgrade ${id}`}`;
    }).join('\n') +
    `\nCrown a tier-2 facility: .hallcapstone capstone <id> · solvency: .hallcapstone solvency [file]`,
    ['.hallcapstone capstone infirmary', '.hallcapstone solvency file', '.halltier']);
}, ['tier3capstone', 'poolsolvency']);

// ── Treaty renewal votes + auth trial panels ─────────────────────────────
cmd('treatyrenewal', 'Heir-war treaty renewal votes + authentication trial panels', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'renew' || sub === 'vote') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️🔄 No live treaty to renew. Propose and sign peace first: .heirpact treaty propose → other camp accepts');
    if (!n.heirFaction)
      return R('👑🌑🕊️🔄 Renewal is succession-camp business. Join: .heirfaction join true|rival');
    treaty.renewalVotes ??= {};
    if (treaty.renewalVotes[n.heirFaction])
      return R(`👑🌑🕊️🔄 The ${HEIR_FACTIONS[n.heirFaction][1]} already voted to renew (by ${treaty.renewalVotes[n.heirFaction].name}). The other camp seals it: .treatyrenewal renew`);
    treaty.renewalVotes[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    const camps = Object.keys(treaty.renewalVotes);
    if (camps.length < 2)
      return R(`👑🌑🕊️🔄🗳️ *RENEWAL VOTED BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} moves to renew the peace* (1/2 camps). The ${HEIR_FACTIONS[n.heirFaction === 'true' ? 'rival' : 'true'][1]} renews to extend it +${TREATY_RENEWAL_DAYS} days${treaty.sunsetAt ? ' and clear the sunset' : ''}: .treatyrenewal renew`,
        ['.treatyrenewal renew', '.heirpact']);
    const wasSunsetting = !!treaty.sunsetAt;
    treaty.until += TREATY_RENEWAL_DAYS * DAY;
    treaty.renewals = (treaty.renewals || 0) + 1;
    treaty.sunsetAt = null; treaty.sunsetVotes = {};
    treaty.sunsetBy = null; treaty.sunsetByName = null;
    for (const camp of camps) {
      const voter = ctx.peace.db.users[treaty.renewalVotes[camp].by];
      if (voter) {
        const vn = ensureNovel(voter);
        vn.treatyRenewals++; vn.fame += 4; vn.legacyPts += 2;
      }
    }
    treaty.renewalVotes = {};
    w.chronicle2.unshift('👑🌑🕊️🔄 Heir-war treaty renewed by both camps');
    return R(`👑🌑🕊️🔄✨ *TREATY RENEWED — both camps vote the peace onward!* ${treaty.trueName} × ${treaty.rivalName} now holds until ${new Date(treaty.until).toDateString()} (+${TREATY_RENEWAL_DAYS} days, renewal #${treaty.renewals}${wasSunsetting ? ', sunset cleared' : ''}), breaches fine ${treatyFinePts(treaty)} camp pts (.treatylaw enforce), renewers fame +4 and legacy +2. War stays barred (.heirwar declare composes the renewed peace).`,
      ['.heirpact', '.treatyratify']);
  }
  if (sub === 'auth' || sub === 'panel') {
    const action = sub === 'auth' ? (ctx.args[1] || '').toLowerCase() : 'panel';
    const argAt = sub === 'auth' ? 2 : 1;
    if (action === 'panel' || action === 'open') {
      if (!n.authGuild) return R('🕊️🔏⚖️ Trial panels judge guild members. Join: .heirpact join');
      const next = n.authRankTier + 1;
      if (next >= AUTH_RANKS.length)
        return R(`🕊️🔏⚖️👑 *${AUTH_RANKS[n.authRankTier][1]}* — the guild has no higher chair to panel for.`);
      if (n.authTrialCredit >= next)
        return R(`🕊️🔏⚖️ Your trial credit for *${AUTH_RANKS[next][1]}* already stands. Promote: .treatyratify auth promote`);
      if (w.authTrialPanels[ctx.from])
        return R(`🕊️🔏⚖️ Your trial panel already stands (${Object.keys(w.authTrialPanels[ctx.from].votes).length}/${AUTH_TRIAL_PANEL} judges voted). Guild judges: .treatyrenewal auth judge @you approve|reject`);
      w.authTrialPanels[ctx.from] = { candidate: ctx.from,
        candidateName: ctx.u.name, next, votes: {}, at: Date.now() };
      return R(`🕊️🔏⚖️📜 *AUTH TRIAL PANEL OPEN — ${ctx.u.name} stands for ${AUTH_RANKS[next][1]}* (stamps ${n.authentications}, guild score ${authenticationScore(j, n)}, solo trial line ${authTrialScoreFor(next)}). ${AUTH_TRIAL_PANEL} guild judges vote, ${AUTH_TRIAL_PANEL_APPROVALS} approvals bank the trial credit promotion reads (.treatyratify auth promote): .treatyrenewal auth judge @${ctx.u.name} approve|reject`,
        ['.treatyrenewal auth judge approve', '.treatysunset auth trial']);
    }
    if (action === 'judge' || action === 'vote') {
      const verdict = (ctx.args[argAt] || ctx.args[argAt + 1] || '').toLowerCase();
      const targetId = ctx.mentions[0]
        || Object.keys(w.authTrialPanels).find(id => id !== ctx.from);
      const panel = targetId ? w.authTrialPanels[targetId] : null;
      if (!panel)
        return R('Usage: .treatyrenewal auth judge @candidate approve|reject — a candidate opens their panel first: .treatyrenewal auth panel');
      if (!n.authGuild) return R('🕊️🔏⚖️ Trial judges are guild members. Join: .heirpact join');
      if (panel.candidate === ctx.from)
        return R('🕊️🔏⚖️ Candidates do not judge their own trial panel.');
      if (!['approve', 'reject'].includes(verdict))
        return R(`Usage: .treatyrenewal auth judge @${panel.candidateName} approve|reject`);
      if (panel.votes[ctx.from])
        return R(`🕊️🔏⚖️ Already judged ${panel.candidateName}'s panel (${Object.keys(panel.votes).length}/${AUTH_TRIAL_PANEL}).`);
      panel.votes[ctx.from] = verdict;
      const votes = Object.values(panel.votes);
      if (votes.length < AUTH_TRIAL_PANEL)
        return R(`🗳️🔏⚖️ Panel verdict recorded (${verdict}) for ${panel.candidateName}: ${votes.length}/${AUTH_TRIAL_PANEL} judges in. Guild judges: .treatyrenewal auth judge @${panel.candidateName} approve|reject`,
          ['.treatyrenewal auth judge approve']);
      delete w.authTrialPanels[panel.candidate];
      const approvals = votes.filter(v => v === 'approve').length;
      const candidate = ctx.peace.db.users[panel.candidate];
      if (approvals >= AUTH_TRIAL_PANEL_APPROVALS && candidate) {
        const cn = ensureNovel(candidate);
        cn.authTrialCredit = panel.next; cn.authTrialWins++;
        cn.authPanelWins++; cn.fame += 5;
        for (const id of Object.keys(panel.votes)) {
          const judge = ctx.peace.db.users[id];
          if (judge) ensureNovel(judge).fame += 2;
        }
        w.chronicle2.unshift(`🕊️🔏⚖️ ${panel.candidateName} passed the ${AUTH_RANKS[panel.next][1]} trial panel`);
        return R(`🕊️🔏⚖️🏆 *AUTH TRIAL PANEL PASSED — ${panel.candidateName} banks trial credit for ${AUTH_RANKS[panel.next][1]}* (${approvals}/${AUTH_TRIAL_PANEL} approvals; guild score deepens +2 a trial won, now ${authenticationScore(ensureJ(candidate), cn)}). Judges fame +2. Promote when stamps reach ${AUTH_RANKS[panel.next][0]}: .treatyratify auth promote`,
          ['.treatyratify auth promote', '.heirpact']);
      }
      if (candidate) ensureNovel(candidate).fame =
        Math.max(0, ensureNovel(candidate).fame - 2);
      // Wave 13 auth panel appeals (.renewalratify) answer this.
      w.authPanelRejections[panel.candidate] = {
        candidate: panel.candidate, candidateName: panel.candidateName,
        next: panel.next, approvals, at: Date.now() };
      return R(`🕊️🔏⚖️ *AUTH TRIAL PANEL REJECTED — ${panel.candidateName} does not take ${AUTH_RANKS[panel.next][1]}* (${approvals}/${AUTH_TRIAL_PANEL} approvals, needed ${AUTH_TRIAL_PANEL_APPROVALS}). The solo trial still stands at score ${authTrialScoreFor(panel.next)}+: .treatysunset auth trial · or deepen stamps and panel again.`,
        ['.treatysunset auth trial', '.heirpact']);
    }
    return R(`🕊️🔏⚖️ *AUTH TRIAL PANELS* — ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} · stamps ${n.authentications} · score ${authenticationScore(j, n)} · panel wins ${n.authPanelWins}` : 'not a member (.heirpact join)'}\nOpen your panel: .treatyrenewal auth panel · judge a candidate: .treatyrenewal auth judge @candidate approve|reject (${AUTH_TRIAL_PANEL} judges, ${AUTH_TRIAL_PANEL_APPROVALS} approvals bank trial credit)`,
      ['.treatyrenewal auth panel', '.treatysunset auth trial']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  const panels = Object.values(w.authTrialPanels);
  return R(`👑🌑🕊️🔄🔏⚖️ *TREATY RENEWALS / AUTH TRIAL PANELS* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · renewals by you ${n.treatyRenewals} · auth guild ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} (score ${authenticationScore(j, n)}, panel wins ${n.authPanelWins})` : 'not joined (.heirpact join)'}\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — ${treaty.ratified ? 'ratified' : 'provisional'}${treaty.sunsetAt ? ' 🌇 sunsetting (renewal clears it)' : ''}${treaty.renewals ? ` · renewals ${treaty.renewals}` : ''}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    (panels.length
      ? panels.map(pn => `⚖️ Panel: ${pn.candidateName} for ${AUTH_RANKS[pn.next][1]} (${Object.keys(pn.votes).length}/${AUTH_TRIAL_PANEL} judged) — judge: .treatyrenewal auth judge @${pn.candidateName} approve|reject`).join('\n') + '\n'
      : '') +
    `Renew the peace (both camps, +${TREATY_RENEWAL_DAYS} days): .treatyrenewal renew · auth panel: .treatyrenewal auth panel`,
    ['.treatyrenewal renew', '.treatyrenewal auth panel', '.heirpact']);
}, ['renewaltreaty', 'authtrialpanel']);
}
