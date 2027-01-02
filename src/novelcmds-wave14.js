// Novel wave-14 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryappeal, dissentappeal, counteroverride, bondforfeit, reprieve, royaltyappeal, syndicatesplit, synergytier, renewalsunset.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave14(cmd, deps) {
  const { AUTH_PANEL_APPEAL_BOND, AUTH_PANEL_PRECEDENT_DISCOUNT, AUTH_RANKS, CAPSTONE_SYNERGY_FACILITIES, CAPSTONE_SYNERGY_TIER2_FACILITIES, CHAIN_CITATION_ROYALTY, COUNTER_OVERRIDE_VOTES, DAY, DISSENT_APPEAL_BOND, DISSENT_APPEAL_VOTES, DISSENT_BOND_DISCOUNT, FORGERY_APPEAL_BOND, FORGERY_APPEAL_VOTES, HALL_UPGRADES, HEIR_FACTIONS, LEAGUE_DIVISIONS, MASTER_TEACH_HERBS, PANEL_PRECEDENT_ROYALTY, POISON_STRAINS, R, RAID_CURSES, RAID_ULTIMATES, REGALIA, REGIONS, REPRIEVE_PTS, ROYALTY_APPEAL_VOTES, TREATY_RENEWAL_DAYS, TREATY_RENEWAL_RATIFY_DAYS, ULTIMATE_CHARGE, VARIANT_BOOSTER_MAX, WHISTLE_PROTECTION_DAYS, authPanelAppealBondFor, capstoneCount, capstoneSynergyRate, citizenTier, dissentAppealBondFor, dowryCompoundInterest, dowryEscrowInterest, energyWall, ensureJ, ensureNovel, escrowGate, fmt, forgeryAppealBondFor, leagueDivisionFor, leagueEntryFor, leagueRacePrize, mountRaceSpeed, noteCleansing, panelRoyaltyCompound, poisonResistanceFor, poolSolvencyDividend, poolSolvencyGrade, poolSolvencyObligations, poolSolvencyRatio, raidSynergies, recordProvenance, regaliaPower, reinvestmentYield, removalBondForfeit, reprieveBondReturn, reprieveRoyaltyReturnFor, reserveBuyoutPrice, royaltyAppealBondFor, royaltyGate, setEscrowNet, spendEnergy, syndicateSplitSeed, syndicateWeightFor, treatyFinePts, whistleProtected, world } = deps;
// ── Wave 14: forgery appeals, dissent appeals, counter-overrides, ──────
// bond forfeits, reprieves, royalty appeals, syndicate splits,
// synergy tiers, renewal sunsets. Forgery-trial appeals +
// reserve-auction buyouts, dissent-overrule appeals + chain-citation
// royalties, counter-veto overrides-of-counter + quadruple combos,
// removal-bond forfeits + whistleblower protection, relegation
// reprieves + dowry interest compounding, royalty-suit appeals +
// master-course teaching, syndicate split-offs + seat lending,
// capstone synergy tiers + dividend reinvestment, renewal-
// ratification sunsets + panel-appeal precedents. All composed into
// wave 1–13 state: restored stamps sing in heir power, buyouts pass
// sets whole, restored dissents discount appeal bonds, royalties pay
// chain appellants, restored curses pick/seal, quadruples ride
// ultimates, forfeited bonds fill treasuries, protected voices
// recall heavier, reprieves restore divisions, compounded dowries
// train deeper, refunded suits balance ledgers, taught variants
// resist, split syndicates split hires, lent seats pay borrowers,
// tier-2 synergies fatten claim bonds, reinvested dividends deepen
// stakes, sunset renewals soften fines, cited precedents discount
// panel appeal bonds. VIP dormant, gear combat-only (races/raids/
// duels grade the body), body levels.

// ── Forgery-trial appeals + reserve-auction buyouts ──────────────────────
cmd('forgeryappeal', 'Provenance forgery-trial appeals + reserve-auction buyouts', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'appeal' || sub === 'file') {
    const id = ctx.args.map(a => a.toLowerCase()).find(a => REGALIA[a]);
    const verdict = id ? w.forgeryVerdicts[`${ctx.from}:${id}`] : null;
    if (!verdict)
      return R('Usage: .forgeryappeal appeal <piece> — the holder of a proven-forgery verdict appeals it. Trials: .provenancetrial trial @holder <piece>');
    if (w.forgeryAppeals[`${ctx.from}:${id}`])
      return R(`👑🏺⚖️↩️ Your forgery appeal on the ${REGALIA[id][1]} already stands. Eligible voices: .forgeryappeal vote @${ctx.u.name} ${id} restore|uphold`);
    // Wave 15 forgery-appeal precedents (.forgeryprecedent): a
    // cited precedent discounts this appeal bond.
    const bond = forgeryAppealBondFor(w, n.forgeryPrecedentCited);
    n.forgeryPrecedentCited = false;
    if (j.stones < bond)
      return escrowGate(j, bond, `A forgery appeal`, '.forgeryappeal');
    j.stones -= bond; n.forgeryAppeals++;
    w.forgeryAppeals[`${ctx.from}:${id}`] = { ...verdict,
      bond, votes: {}, at: Date.now() };
    return R(`👑🏺⚖️↩️📜 *FORGERY-TRIAL APPEAL FILED — ${ctx.u.name} appeals the struck ${REGALIA[id][1]} provenance* (challenger ${verdict.challengerName}; appeal bond ${bond} escrowed). ${FORGERY_APPEAL_VOTES} eligible voices restoring re-stamps the chain — their names join it and the +10 heir power returns (regalia power composes it): .forgeryappeal vote @${ctx.u.name} ${id} restore|uphold`,
      ['.forgeryappeal vote ' + id + ' restore', '.provenancetrial']);
  }
  if (sub === 'vote' || sub === 'judge') {
    const id = ctx.args.map(a => a.toLowerCase()).find(a => REGALIA[a]);
    const side = ctx.args.map(a => a.toLowerCase())
      .find(a => ['restore', 'uphold'].includes(a));
    const key = ctx.mentions[0] && id ? `${ctx.mentions[0]}:${id}`
      : Object.keys(w.forgeryAppeals).find(k =>
          w.forgeryAppeals[k].holder !== ctx.from
          && w.forgeryAppeals[k].challenger !== ctx.from);
    const appeal = key ? w.forgeryAppeals[key] : null;
    if (!appeal || !side)
      return R('Usage: .forgeryappeal vote @holder <piece> restore|uphold — a proven-forgery holder appeals first: .forgeryappeal appeal <piece>');
    if (appeal.holder === ctx.from || appeal.challenger === ctx.from)
      return R('👑🏺⚖️↩️ Holder and challenger do not judge the forgery appeal. Eligible voices decide.');
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('👑🏺⚖️↩️ Forgery appeal voices are native-sect heirs or Resident+ citizens, same as panelists.');
    if (appeal.votes[ctx.from])
      return R(`👑🏺⚖️↩️ Your voice already stands on the ${REGALIA[appeal.piece][1]} appeal.`);
    appeal.votes[ctx.from] = { side, name: ctx.u.name };
    const votes = Object.values(appeal.votes);
    const restores = votes.filter(v => v.side === 'restore').length;
    const upholds = votes.filter(v => v.side === 'uphold').length;
    const holder = ctx.peace.db.users[appeal.holder];
    const challenger = ctx.peace.db.users[appeal.challenger];
    if (restores >= FORGERY_APPEAL_VOTES) {
      delete w.forgeryAppeals[key];
      delete w.forgeryVerdicts[key];
      let power = 0;
      if (holder) {
        const hn = ensureNovel(holder);
        for (const v of votes.filter(x => x.side === 'restore'))
          recordProvenance(hn, appeal.piece, v.name);
        if (!hn.provenanceVerified.includes(appeal.piece))
          hn.provenanceVerified.push(appeal.piece);
        hn.fame += 5; power = regaliaPower(hn);
        ensureJ(holder).stones += appeal.bond;
      }
      n.fame += 3;
      // Wave 15: the upheld forgery appeal becomes precedent law.
      w.forgeryAppealPrecedents ??= [];
      w.forgeryAppealPrecedents.push({ holder: appeal.holder,
        holderName: appeal.holderName, piece: appeal.piece,
        at: Date.now() });
      w.chronicle2.unshift(`👑🏺⚖️↩️ ${appeal.holderName}'s ${REGALIA[appeal.piece][1]} provenance restored on appeal`);
      return R(`👑🏺⚖️↩️🏆 *FORGERY APPEAL UPHELD — ${appeal.holderName}'s ${REGALIA[appeal.piece][1]} provenance is restored!* ${restores} voices vouched the chain and their names now stand in it; the stamp and its +10 heir power return (regalia power ${power} — duels compose the restored chain), appeal bond ${appeal.bond} returned, fame +5. The trial struck; the appeal re-forged trust.`,
        ['.relicprovenance', '.sectregalia']);
    }
    if (upholds >= FORGERY_APPEAL_VOTES) {
      delete w.forgeryAppeals[key];
      delete w.forgeryVerdicts[key];
      if (challenger) ensureJ(challenger).stones += appeal.bond;
      w.chronicle2.unshift(`👑🏺⚖️↩️ Forgery verdict on ${appeal.holderName}'s ${REGALIA[appeal.piece][1]} stands`);
      return R(`👑🏺⚖️↩️ *FORGERY APPEAL REJECTED — the struck ${REGALIA[appeal.piece][1]} chain stays struck* (${upholds} voices uphold the trial; appeal bond ${appeal.bond} forfeits to challenger ${appeal.challengerName}). A real chain is earned holder by holder: .relicprovenance stamp ${appeal.piece}`,
        ['.relicprovenance']);
    }
    return R(`🗳️🏺⚖️↩️ Forgery appeal voice recorded (${side}) on ${appeal.holderName}'s ${REGALIA[appeal.piece][1]}: ${restores} restore / ${upholds} uphold. Eligible voices: .forgeryappeal vote @${appeal.holderName} ${appeal.piece} restore|uphold`,
      ['.forgeryappeal vote ' + appeal.piece + ' restore']);
  }
  if (sub === 'buyout' || sub === 'buy') {
    const lot = w.relicSetAuctions.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot)
      return R('Usage: .forgeryappeal buyout <lot#> — end a reserve auction at once at 120% of reserve. Lots: .provenancetrial');
    if (!lot.reserve)
      return R(`👑🏺🔨 Set escrow #${lot.id} carries no reserve — buyouts answer reserve auctions. Bid/close: .relicprovenance set bid|close ${lot.id}`);
    if (lot.seller === ctx.from) return R('👑🏺🔨 No buying out your own set.');
    if (lot.pieces.some(id => n.regalia.includes(id)))
      return R(`👑🏺🔨 You already wear part of that set (regalia power ${regaliaPower(n)}) — a second piece sings no louder.`);
    const price = reserveBuyoutPrice(lot);
    // Wave 15 counter-bids (.forgeryprecedent): the counter-bidder
    // is credited/refunded whole when the lifted buyout lands.
    const credit = (lot.bidder === ctx.from ? lot.price : 0)
      + (lot.counterBidder === ctx.from ? lot.counterBid : 0);
    if (j.stones < price - credit)
      return escrowGate(j, price - credit, `The buyout (buyout ${price}${credit ? `, your ${credit} escrowed bid credited` : ''})`, '.forgeryappeal');
    if (lot.bidder && lot.bidder !== ctx.from) {
      const prev = ctx.peace.db.users[lot.bidder];
      if (prev) ensureJ(prev).stones += lot.price;
    }
    if (lot.counterBidder && lot.counterBidder !== ctx.from) {
      const prev = ctx.peace.db.users[lot.counterBidder];
      if (prev) ensureJ(prev).stones += lot.counterBid;
    }
    j.stones -= price - credit;
    w.relicSetAuctions = w.relicSetAuctions.filter(x => x !== lot);
    const net = setEscrowNet(price);
    const seller = ctx.peace.db.users[lot.seller];
    if (seller) { ensureJ(seller).stones += net; ensureNovel(seller).fame += 6; }
    n.relicProvenance ??= {};
    for (const id of lot.pieces) {
      if (!n.regalia.includes(id)) n.regalia.push(id);
      const chain = [...(lot.provenance[id] || [lot.sellerName])];
      if (chain.at(-1) !== ctx.u.name) chain.push(ctx.u.name);
      n.relicProvenance[id] = chain;
    }
    n.reserveBuyouts++; n.relicsWon += lot.pieces.length; n.fame += 8;
    w.chronicle2.unshift(`👑🏺🔨 ${ctx.u.name} bought out a reserve set auction`);
    return R(`👑🏺🔨✨ *RESERVE BUYOUT — ${lot.pieces.map(id => REGALIA[id][1]).join(' · ')} pass whole to ${ctx.u.name}* for ${price} stones (120% of the ${lot.reserve} reserve; seller ${lot.sellerName} nets ${net}${lot.bidder && lot.bidder !== ctx.from ? `, ${lot.bidderName}'s bid refunded whole` : ''}). Regalia power ${regaliaPower(n)} with the set bonus — heir duels compose it, provenance chains pass with every piece.`,
      ['.relicprovenance', '.sectregalia']);
  }
  const verdicts = Object.values(w.forgeryVerdicts);
  return R(`👑🏺⚖️↩️🔨 *FORGERY APPEALS / RESERVE BUYOUTS* — appeals by you ${n.forgeryAppeals} · buyouts taken ${n.reserveBuyouts} · your regalia power ${regaliaPower(n)}\n` +
    (verdicts.length
      ? verdicts.map(v => `⚖️ Verdict: ${v.holderName}'s ${REGALIA[v.piece][1]} struck (challenger ${v.challengerName}) — holder appeals: .forgeryappeal appeal ${v.piece}`).join('\n') + '\n'
      : 'No forgery verdict standing. Trials: .provenancetrial trial @holder <piece>\n') +
    (w.relicSetAuctions.filter(l => l.reserve).length
      ? w.relicSetAuctions.filter(l => l.reserve).map(l => `🔨 Reserve lot #${l.id} ${l.pieces.map(id => REGALIA[id][1]).join(' · ')} · reserve ${l.reserve} · buyout ${reserveBuyoutPrice(l)} — .forgeryappeal buyout ${l.id}`).join('\n') + '\n'
      : '') +
    `Appeal a verdict (bond ${FORGERY_APPEAL_BOND}): .forgeryappeal appeal <piece> · voices: .forgeryappeal vote @holder <piece> restore|uphold\nBuy out a reserve lot (120%): .forgeryappeal buyout <lot>`,
    ['.forgeryappeal buyout', '.provenancetrial']);
}, ['trialappeal', 'reservebuyout']);

// ── Dissent-overrule appeals + chain-citation royalties ──────────────────
cmd('dissentappeal', 'Precedent dissent-overrule appeals + chain-citation royalties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'appeal' || sub === 'file') {
    const lotId = parseInt(ctx.args[1]);
    const ruling = w.arbitrationRulings[lotId];
    if (!ruling?.dissent?.overruled)
      return R('Usage: .dissentappeal appeal <lot#> — the dissenter appeals an overruled dissent. Dissents: .dissentoverrule');
    if (ruling.dissent.by !== ctx.from)
      return R(`👑⚖️📜↩️ Only the dissenter (${ruling.dissent.name}) appeals the lot #${lotId} overruling.`);
    if (ruling.dissent.appeal)
      return R(`👑⚖️📜↩️ Your dissent appeal on lot #${lotId} already stands. Eligible voices: .dissentappeal vote ${lotId} restore|uphold`);
    // Wave 15 dissent-appeal precedents (.dissentprecedent): a
    const bond = dissentAppealBondFor(w, n.dissentPrecedentCited);
    n.dissentPrecedentCited = false;
    if (j.stones < bond)
      return escrowGate(j, bond, `A dissent appeal`, '.dissentappeal');
    j.stones -= bond; n.dissentAppeals++;
    ruling.dissent.appeal = { bond, votes: {}, at: Date.now() };
    return R(`👑⚖️📜↩️ *DISSENT-OVERRULE APPEAL FILED — ${ctx.u.name} appeals the striking of their lot #${lotId} dissent* (bond ${bond} escrowed). ${DISSENT_APPEAL_VOTES} eligible voices restoring revives the ${DISSENT_BOND_DISCOUNT}-stone appeal-bond discount (.sectregalia appeal composes the restored dissent): .dissentappeal vote ${lotId} restore|uphold`,
      ['.dissentappeal vote ' + lotId + ' restore', '.dissentoverrule']);
  }
  if (sub === 'vote' || sub === 'judge') {
    const lotId = parseInt(ctx.args[1]);
    const side = ctx.args.map(a => a.toLowerCase())
      .find(a => ['restore', 'uphold'].includes(a));
    const ruling = w.arbitrationRulings[lotId];
    const appeal = ruling?.dissent?.appeal;
    if (!appeal || !side)
      return R('Usage: .dissentappeal vote <lot#> restore|uphold — the dissenter appeals first: .dissentappeal appeal <lot>');
    if (ruling.dissent.by === ctx.from || ruling.loser === ctx.from || ruling.winner === ctx.from)
      return R('👑⚖️📜↩️ Dissenter and parties do not judge the dissent appeal. Eligible voices decide.');
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('👑⚖️📜↩️ Dissent appeal voices are native-sect heirs or Resident+ citizens, same as panelists.');
    if (appeal.votes[ctx.from])
      return R(`👑⚖️📜↩️ Your voice already stands on the lot #${lotId} dissent appeal.`);
    appeal.votes[ctx.from] = side;
    const votes = Object.values(appeal.votes);
    const restores = votes.filter(v => v === 'restore').length;
    const upholds = votes.filter(v => v === 'uphold').length;
    const dissenter = ctx.peace.db.users[ruling.dissent.by];
    if (restores >= DISSENT_APPEAL_VOTES) {
      ruling.dissent.overruled = false;
      ruling.dissent.overruleVotes = {};
      delete ruling.dissent.appeal;
      if (dissenter) { ensureJ(dissenter).stones += appeal.bond; ensureNovel(dissenter).fame += 4; }
      n.fame += 3;
      // Wave 15: the restored dissent becomes precedent law.
      w.dissentAppealPrecedents ??= [];
      w.dissentAppealPrecedents.push({ lot: lotId,
        dissenter: ruling.dissent.by, dissenterName: ruling.dissent.name,
        at: Date.now() });
      w.chronicle2.unshift(`👑⚖️📜↩️ Lot #${lotId} dissent restored on appeal`);
      return R(`👑⚖️📜↩️🏆 *DISSENT RESTORED — ${ruling.dissent.name}'s minority opinion on lot #${lotId} stands in the law again!* ${restores} voices answered the overruling; ${ruling.loserName}'s appeal bond regains its ${DISSENT_BOND_DISCOUNT}-stone dissent discount (.sectregalia appeal composes it), bond ${appeal.bond} returned, dissenter fame +4. The minority persuaded after all.`,
        ['.sectregalia appeal ' + lotId, '.dissentoverrule']);
    }
    if (upholds >= DISSENT_APPEAL_VOTES) {
      delete ruling.dissent.appeal;
      const winner = ctx.peace.db.users[ruling.winner];
      if (winner) ensureJ(winner).stones += appeal.bond;
      return R(`👑⚖️📜↩️ *DISSENT APPEAL REJECTED — the lot #${lotId} dissent stays struck* (${upholds} voices uphold the overruling; bond ${appeal.bond} forfeits to ${ruling.winnerName}). No discount rides the appeal bond (.sectregalia appeal composes live dissents only).`,
        ['.dissentoverrule']);
    }
    return R(`🗳️⚖️📜↩️ Dissent appeal voice recorded (${side}) on lot #${lotId}: ${restores} restore / ${upholds} uphold. Eligible voices: .dissentappeal vote ${lotId} restore|uphold`,
      ['.dissentappeal vote ' + lotId + ' restore']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    const lotId = parseInt(ctx.args[1]);
    const mine = w.precedents.filter(x => (x.royaltyPool || 0) > 0
      && (x.appellant === ctx.from || x.appellantName === ctx.u.name)
      && (!lotId || x.lot === lotId));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`👑⚖️⛓️💎 No chain-citation royalties wait in your name. Citations of your chain law pay ${CHAIN_CITATION_ROYALTY} stones each into its pool: .dissentoverrule cite <lot>`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.chainRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️⛓️💎 ${ctx.u.name} claimed chain-citation royalties`);
    return R(`👑⚖️⛓️💎✨ *CHAIN-CITATION ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited chain precedent${mine.length === 1 ? '' : 's'} (${CHAIN_CITATION_ROYALTY} a citation — .dissentoverrule cite composes the royalty). Law that is cited pays its author; fame +2.`,
      ['.dissentoverrule cite', '.precedentchain']);
  }
  const overruled = Object.values(w.arbitrationRulings)
    .filter(r => r.dissent?.overruled);
  const royalties = w.precedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑⚖️📜↩️⛓️💎 *DISSENT APPEALS / CITATION ROYALTIES* — dissent appeals by you ${n.dissentAppeals} · royalties collected ${n.chainRoyalties} stones\n` +
    (overruled.length
      ? overruled.map(r => `📜 Lot #${r.lot} dissent by ${r.dissent.name} OVERRULED${r.dissent.appeal ? ' · appeal stands — vote: .dissentappeal vote ' + r.lot + ' restore|uphold' : ' — dissenter appeals: .dissentappeal appeal ' + r.lot}`).join('\n') + '\n'
      : 'No overruled dissent standing. Overrulings: .dissentoverrule\n') +
    (royalties.length
      ? royalties.map(x => `⛓️ Chain law lot #${x.lot} royalty pool ${x.royaltyPool} for ${x.appellantName} — appellant claims: .dissentappeal royalty ${x.lot}`).join('\n') + '\n'
      : '') +
    `Appeal an overruling (bond ${DISSENT_APPEAL_BOND}, dissenter): .dissentappeal appeal <lot> · voices: .dissentappeal vote <lot> restore|uphold\nClaim citation royalties: .dissentappeal royalty [lot]`,
    ['.dissentappeal royalty', '.dissentoverrule']);
}, ['overruleappeal', 'chainroyalty']);

// ── Counter-veto overrides-of-counter + quadruple combos ─────────────────
cmd('counteroverride', 'Raid counter-veto overrides + quadruple ultimate combos', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'override' || sub === 'restore') {
    if (!raid) return R('🏷️🌕↩️↩️ No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕↩️↩️ Counter-overrides land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕↩️↩️ Only party members counter-override. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .counteroverride override <' + Object.keys(RAID_CURSES).join('|') + '> — restore a counter-vetoed curse to the pick phase');
    if (!(raid.counterVetoedCurses || []).includes(id)
      || !(raid.vetoedCurses || []).includes(id))
      return R(`🏷️🌕↩️↩️ The ${curse[1]} was not counter-vetoed — there is no counter to override. Veto/override law: .curseveto · .curseoverride · .counterveto`);
    raid.counterOverrides ??= {};
    raid.counterOverrides[id] ??= {};
    if (raid.counterOverrides[id][ctx.from])
      return R(`🏷️🌕↩️↩️ Your counter-override voice already stands on the ${curse[1]} (${Object.keys(raid.counterOverrides[id]).length}/${COUNTER_OVERRIDE_VOTES}).`);
    raid.counterOverrides[id][ctx.from] = ctx.u.name;
    const votes = Object.keys(raid.counterOverrides[id]).length;
    if (votes < COUNTER_OVERRIDE_VOTES)
      return R(`🗳️🌕↩️↩️ *COUNTER-OVERRIDE VOICE — ${ctx.u.name} moves to restore the counter-vetoed ${curse[1]}* (${votes}/${COUNTER_OVERRIDE_VOTES}). One more party member answers the counter-veto: .counteroverride override ${id}`,
        ['.counteroverride override ' + id, '.counterveto']);
    raid.vetoedCurses = raid.vetoedCurses.filter(c => c !== id);
    raid.counterVetoedCurses = raid.counterVetoedCurses.filter(c => c !== id);
    delete raid.counterOverrides[id];
    raid.overriddenCurses ??= [];
    if (!raid.overriddenCurses.includes(id)) raid.overriddenCurses.push(id);
    n.counterOverrides++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕↩️↩️ Counter-override: the ${curse[1]} restored again`);
    return R(`🏷️🌕↩️↩️✨ *COUNTER-VETO OVERRIDDEN — the ${curse[1]} returns to the pick phase again!* ${COUNTER_OVERRIDE_VOTES} party voices answered the counter-veto: it can be picked (.cursefusion pick ${id}) and sealed (.raiddraft curse ${id} composes the restored list), counter-overrider fame +2. Veto, override, counter, counter-override — the party argues in law until the seal.`,
      ['.cursefusion pick ' + id, '.raiddraft']);
  }
  if (sub === 'quadruple' || sub === 'prime') {
    if (!raid) return R('🏷️🌟🎼🎼🎼 No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌟🎼🎼🎼 Only party members prime quadruple combos. Join: .guildraid join');
    if (!raid.tripleCombo)
      return R('🏷️🌟🎼🎼🎼 A quadruple combo stands behind a primed triple. Prime combo then triple first: .curseoverride combo <kind> · .counterveto triple <kind>');
    const id = (ctx.args[1] || '').toLowerCase(), ult = RAID_ULTIMATES[id];
    if (!ult) return R('Usage: .counteroverride quadruple <' + Object.keys(RAID_ULTIMATES).join('|') + '> — prime a fourth synergy kind behind the triple (+5% more)\n' +
      Object.entries(RAID_ULTIMATES).map(([k, [icon, label, syn]]) => `${icon} ${k} — ${label} (${syn} synergy)`).join('\n'));
    if (raid.ultimateCombo?.ultId === id || raid.tripleCombo.ultId === id)
      return R(`🏷️🌟🎼🎼🎼 ${ult[1]} already rides in the combo/triple — the quadruple is a FOURTH voice.`);
    if ((raid.bannedUltimates || []).includes(id))
      return R(`🏷️🌟🎼🎼🎼🚫 ${ult[1]} was banned in the draft ban phase (.raidbanphase) — a banned kind primes no quadruple.`);
    const synergies = raidSynergies(raid.roles || {}).map(([s]) => s);
    if (!synergies.includes(ult[2]))
      return R(`🏷️🌟🎼🎼🎼 A ${ult[1]} quadruple needs the ${ult[2]} synergy live (roles: ${Object.values(raid.roles || {}).join(', ') || 'none'}). Compose roles first: .raidrole`);
    if (raid.quadrupleCombo)
      return R(`🏷️🌟🎼🎼🎼 The ${raid.quadrupleCombo.label} quadruple already stands primed by ${raid.quadrupleCombo.byName}. Unleash it: .raiddraft ultimate`);
    raid.quadrupleCombo = { ultId: id, label: ult[1], synergy: ult[2],
      by: ctx.from, byName: ctx.u.name, at: Date.now() };
    return R(`🏷️🌟🎼🎼🎼✨ *QUADRUPLE COMBO PRIMED — ${ult[0]} ${ult[1]}* stands fourth behind the ${raid.tripleCombo.label} triple (+5% more, stacking with combo, triple and fusion — .raiddraft ultimate composes all four). Charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}: synergy strikes charge it (.guildraid strike), then unleash.`,
      ['.raiddraft ultimate', '.guildraid strike']);
  }
  return R(`🏷️🌕↩️↩️🌟🎼🎼🎼 *COUNTER-OVERRIDES / QUADRUPLE COMBOS* — counter-overrides by you ${n.counterOverrides} · quadruple combos unleashed ${n.quadrupleCombos}\n` +
    (raid?.draft
      ? `Draft: stage ${raid.draft.stage} · curse ${raid.draft.curse || 'unsealed'}${raid.draft.fusedCurse ? ' + fused ' + raid.draft.fusedCurse : ''} · vetoed ${(raid.vetoedCurses || []).join(', ') || 'none'} · counter-vetoed ${(raid.counterVetoedCurses || []).join(', ') || 'none'} · combo ${raid.ultimateCombo ? raid.ultimateCombo.label + ' primed' : 'none'} · triple ${raid.tripleCombo ? raid.tripleCombo.label + ' primed' : 'none'} · quadruple ${raid.quadrupleCombo ? raid.quadrupleCombo.label + ' primed' : 'none'} · charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Override a counter-veto (${COUNTER_OVERRIDE_VOTES} party voices restore): .counteroverride override <id>\nPrime a quadruple (behind a triple, +5%): .counteroverride quadruple <${Object.keys(RAID_ULTIMATES).join('|')}> · unleash: .raiddraft ultimate`,
    ['.counteroverride quadruple trinitynova', '.counterveto']);
}, ['overridecounter', 'quadruplecombo']);

// ── Removal-bond forfeits + whistleblower protection ─────────────────────
cmd('bondforfeit', 'Regent removal-bond forfeits + whistleblower protection', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'forfeit' || sub === 'claim') {
    const removal = town.lastRegentRemoval;
    if (!removal?.bond)
      return R('🏛️👑⚖️💎🔥 No bonded removal appeal stands to forfeit. Bonds: .removalbond bond <stones>');
    if (!town.regent || town.regent === removal.regent)
      return R(`🏛️👑⚖️💎🔥 The ${REGIONS[region].name} seat stands vacant — ${removal.regentName}'s bonded appeal can still reseat them (.regentappeal support). Forfeit lands only when another regent takes the seat.`);
    const forfeit = removalBondForfeit(removal.bond);
    treasury.balance += forfeit;
    treasury.ledger.unshift(`💎🔥 Removal bond forfeited ${fmt(forfeit)} by ${removal.regentName}`);
    const appellant = ctx.peace.db.users[removal.regent];
    if (appellant) { const an = ensureNovel(appellant); an.bondForfeits++; an.fame = Math.max(0, an.fame - 3); }
    // Wave 15 bond-forfeit appeals (.forfeitappeal) answer this.
    town.lastBondForfeit = { regent: removal.regent,
      regentName: removal.regentName, forfeit, appeal: null,
      at: Date.now() };
    town.lastRegentRemoval = null;
    w.chronicle2.unshift(`🏛️👑⚖️💎🔥 Removal bond forfeited in ${REGIONS[region].name}`);
    return R(`🏛️👑⚖️💎🔥 *REMOVAL BOND FORFEITED — ${removal.regentName}'s ${forfeit}-stone appeal bond falls to the ${REGIONS[region].name} treasury* (balance ${fmt(treasury.balance)}): ${town.regentName} holds the seat the appeal staked on, so the stake pays the town (.mayorbudget composes the treasury), appellant fame -3. Reseating would have returned bond +10% (.removalbond); a taken seat returns nothing.`,
      ['.removalbond', '.regentappeal ledger']);
  }
  if (sub === 'withdraw') {
    const removal = town.lastRegentRemoval;
    if (!removal?.appealed || removal.regent !== ctx.from)
      return R('🏛️👑⚖️💎 Only a removed regent with a standing appeal withdraws it. File: .regentappeal appeal');
    const bond = removal.bond || 0;
    const forfeit = Math.ceil(bond / 2);
    if (bond) {
      treasury.balance += forfeit;
      treasury.ledger.unshift(`💎🔥 Withdrawn appeal bond forfeited ${fmt(forfeit)} by ${ctx.u.name}`);
      j.stones += bond - forfeit;
      n.bondForfeits++;
    }
    removal.appealed = false; removal.support = {}; removal.bond = 0;
    return R(`🏛️👑⚖️💎 *REMOVAL APPEAL WITHDRAWN — ${ctx.u.name} stands down*${bond ? `: half the ${bond}-stone bond (${forfeit}) forfeits to the treasury (balance ${fmt(treasury.balance)}), ${bond - forfeit} stones return` : ''}. The removal stands on record; a fresh appeal may file while the seat is vacant: .regentappeal appeal`,
      ['.regentappeal', '.removalbond']);
  }
  if (sub === 'protect' || sub === 'protection') {
    if (town.whistleblowerId !== ctx.from)
      return R(`🏛️👑📖🔔🛡️ Protection shields the town whistleblower${town.whistleblower ? ` (${town.whistleblower})` : ''}. Blow the whistle first: .removalbond whistle`);
    if (whistleProtected(town, ctx.from))
      return R(`🏛️👑📖🔔🛡️ Your whistleblower protection already stands until ${new Date(town.whistleProtection.until).toDateString()} — your recall voice weighs +1 (.regentrecall recall composes it).`);
    town.whistleProtection = { id: ctx.from, name: ctx.u.name,
      until: Date.now() + WHISTLE_PROTECTION_DAYS * DAY };
    n.whistleProtections++; n.fame += 3;
    n.citizen.pts += 5; n.citizen.lifetime += 5;
    w.chronicle2.unshift(`🏛️👑📖🔔🛡️ Whistleblower protected in ${REGIONS[region].name}`);
    return R(`🏛️👑📖🔔🛡️✨ *WHISTLEBLOWER PROTECTION — ${REGIONS[region].name} shields ${ctx.u.name} for ${WHISTLE_PROTECTION_DAYS} days* (until ${new Date(town.whistleProtection.until).toDateString()}), fame +3, citizen pts +5. The regent cannot silence the voice that read the books: your recall vote weighs +1 while protected (.regentrecall recall composes the shield), and the audit still claws home: .regentaudit audit`,
      ['.regentrecall recall', '.regentaudit audit']);
  }
  const removal = town.lastRegentRemoval;
  return R(`🏛️👑⚖️💎🔥📖🔔🛡️ *BOND FORFEITS / WHISTLEBLOWER PROTECTION — ${REGIONS[region].name}* · regent ${town.regent ? `*${town.regentName}*` : 'none'} · treasury ${fmt(treasury.balance)} · forfeits by you ${n.bondForfeits} · protections taken ${n.whistleProtections}\n` +
    (removal?.bond
      ? `⚖️ Bonded appeal: ${removal.regentName} stakes ${removal.bond} stones${town.regent && town.regent !== removal.regent ? ' — seat taken, forfeit it: .bondforfeit forfeit' : ' — seat vacant, citizens decide: .regentappeal support'}\n`
      : 'No bonded removal appeal standing (.removalbond bond).\n') +
    (town.whistleblower
      ? `🔔 Whistleblower ${town.whistleblower}${whistleProtected(town, town.whistleblowerId) ? ` 🛡️ protected until ${new Date(town.whistleProtection.until).toDateString()}` : ' — protection unclaimed: .bondforfeit protect'}\n`
      : '') +
    `Forfeit a taken-seat bond to the treasury: .bondforfeit forfeit · withdraw your appeal (half forfeits): .bondforfeit withdraw\nClaim whistleblower protection (${WHISTLE_PROTECTION_DAYS} days, recall +1): .bondforfeit protect`,
    ['.bondforfeit protect', '.removalbond whistle']);
}, ['appealforfeit', 'whistleprotection']);

// ── Relegation reprieves + dowry interest compounding ────────────────────
cmd('reprieve', 'Stable league relegation reprieves + dowry interest compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const playoff = w.reprievePlayoff;
  const myMount = () => n.offspring.filter(o => o.mount)
    .sort((a, b) => mountRaceSpeed(b, j) - mountRaceSpeed(a, j))[0];
  if (sub === 'join' || sub === 'enter') {
    const mount = myMount();
    if (!mount) return R('🐎⬆️🕊️ No mount in your stable. A mutated beast takes saddle form: .mutlineage mount');
    if (playoff.entries[ctx.from])
      return R(`🐎⬆️🕊️ Already entered in the reprieve playoff (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool} stones). Race it: .reprieve race`);
    const entry = leagueEntryFor(n.leaguePts);
    const division = LEAGUE_DIVISIONS[leagueDivisionFor(n.leaguePts)][1];
    if (j.stones < entry)
      return escrowGate(j, entry, `Reprieve entry (${division})`, '.reprieve');
    j.stones -= entry; playoff.pool += entry;
    playoff.entries[ctx.from] = { name: ctx.u.name, mountName: mount.name,
      division, entry, pts: n.leaguePts, at: Date.now() };
    return R(`🐎⬆️🕊️ *REPRIEVE PLAYOFF ENTRY — ${ctx.u.name} on ${mount.name}* (speed ${mountRaceSpeed(mount, j)}, ${division}, ${n.leaguePts} league pts${n.reprievePending ? `, reprieve pending +${n.reprievePending} pts` : ''}) enters reprieve playoff ${playoff.season} for ${entry} escrowed stones (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool}). A relegated rider winning restores the ${REPRIEVE_PTS} pts relegation took (.leaguedivision composes the division); losing spends the reprieve. Any entrant starts: .reprieve race`,
      ['.reprieve race', '.leaguedivision']);
  }
  if (sub === 'race' || sub === 'run') {
    const ids = Object.keys(playoff.entries).filter(id => ctx.peace.db.users[id]);
    if (ids.length < 2)
      return R(`🐎⬆️🕊️ A reprieve playoff needs two riders (entered ${ids.length}). Riders join: .reprieve join`);
    if (!playoff.entries[ctx.from])
      return R('🐎⬆️🕊️ Only entered riders start the reprieve playoff. Join: .reprieve join');
    const rows = ids.map(id => {
      const u = ctx.peace.db.users[id], uj = ensureJ(u), un = ensureNovel(u);
      const mount = un.offspring.filter(o => o.mount)
        .sort((a, b) => mountRaceSpeed(b, uj) - mountRaceSpeed(a, uj))[0];
      return { id, name: playoff.entries[id].name, mount,
        speed: mount ? Math.round(mountRaceSpeed(mount, uj) * (0.9 + ctx.peace.rng() * 0.2)) : 0 };
    }).sort((a, b) => b.speed - a.speed);
    const winner = rows[0];
    const wn = ensureNovel(ctx.peace.db.users[winner.id]);
    const winnerBefore = LEAGUE_DIVISIONS[leagueDivisionFor(wn.leaguePts)][1];
    const prize = leagueRacePrize(playoff.pool);
    for (const row of rows) {
      const un = ensureNovel(ctx.peace.db.users[row.id]);
      un.leagueRaces++; un.mountRaces++;
      if (row.id !== winner.id && un.reprievePending) un.reprievePending = 0;
    }
    let reprieveNote = '';
    if (wn.reprievePending) {
      wn.leaguePts += wn.reprievePending;
      reprieveNote = ` *REPRIEVED: +${wn.reprievePending} league pts restored* (${winnerBefore} → ${LEAGUE_DIVISIONS[leagueDivisionFor(wn.leaguePts)][1]}, entry now ${leagueEntryFor(wn.leaguePts)} stones — .stableleague join composes the restored division)`;
      wn.reprievePending = 0; wn.reprieves++;
    } else wn.leaguePts += 1;
    wn.leagueWins++; wn.mountRaceWins++; wn.fame += 6;
    ensureJ(ctx.peace.db.users[winner.id]).stones += prize;
    // Wave 15 reprieve bonds (.reprievebond): the winner's bond
    // returns +10%; losers forfeit half into the next pool.
    let bondNote = '', bondForfeits = 0;
    for (const row of rows) {
      const un = ensureNovel(ctx.peace.db.users[row.id]);
      if (!un.reprieveBond) continue;
      if (row.id === winner.id) {
        const back = reprieveBondReturn(un.reprieveBond);
        ensureJ(ctx.peace.db.users[row.id]).stones += back;
        bondNote = ` Reprieve bond ${un.reprieveBond} returns ${back} (+10% — .reprievebond).`;
      } else {
        const lost = Math.ceil(un.reprieveBond / 2);
        bondForfeits += lost;
        ensureJ(ctx.peace.db.users[row.id]).stones += un.reprieveBond - lost;
      }
      un.reprieveBond = 0;
    }
    // Wave 16 reprieve-bond pools (.reprievepool): backers of the
    // winner return +10%; backers of a loser halve into the next
    // pool and take the other half back.
    let poolNote = '';
    w.reprieveBondPools ??= {};
    for (const row of rows) {
      const bondPool = w.reprieveBondPools[row.id];
      if (!bondPool) continue;
      delete w.reprieveBondPools[row.id];
      for (const [backer, amount] of Object.entries(bondPool.contributors)) {
        const bu = ctx.peace.db.users[backer];
        if (!bu) continue;
        ensureJ(bu).stones += row.id === winner.id
          // Wave 17 reprieve-pool dividends (.reprievedividend).
          // Wave 20 reprieve-royalty compounding (.releaselaw).
          ? reprieveRoyaltyReturnFor(amount, bondPool)
          : Math.floor(amount / 2);
      }
      if (row.id === winner.id)
        poolNote = ` Reprieve-bond pool ${bondPool.total} returns +${bondPool.royaltyCompound ? 25 : bondPool.compound ? 20 : bondPool.dividend ? 15 : 10}% to its backers (.reprievepool).`;
      else bondForfeits += bondPool.total
        - Object.values(bondPool.contributors)
          .reduce((sum, amount) => sum + Math.floor(amount / 2), 0);
    }
    if (poolNote) bondNote += poolNote;
    const season = playoff.season;
    playoff.entries = {}; playoff.pool = bondForfeits; playoff.season++;
    w.chronicle2.unshift(`🐎⬆️🕊️ ${winner.name} won reprieve playoff ${season}`);
    return R(`🐎⬆️🕊️🏁 *REPRIEVE PLAYOFF ${season} — ${winner.name}${winner.mount ? `'s ${winner.mount.name}` : ''} takes the course!*\n${rows.map((r, i) => `${i + 1}. ${r.name} — speed ${r.speed}`).join('\n')}\nWinner prize ${prize} stones (90% pool), fame +6.${bondNote}${reprieveNote || ` League pts +1 (${wn.leaguePts}).`} Reprieve playoff ${playoff.season} entries open: .reprieve join`,
      ['.reprieve join', '.playoffrelegation join']);
  }
  if (sub === 'dowry' || sub === 'compound') {
    const mine = w.dowryEscrows[ctx.from];
    const waiting = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
    const esc = mine || waiting;
    if (!esc)
      return R('🧎💍💰📈 No dowry escrow touches your house to compound. Escrow one: .leagueplayoff dowry escrow <stones>');
    if (esc.compound)
      return R(`🧎💍💰📈 The ${esc.amount}-stone dowry escrow already compounds (accrued ${dowryCompoundInterest(esc.amount, esc.at)} stones, 1%/day compounded cap 15% — release pays it: .leagueplayoff dowry release).`);
    esc.compound = true; n.dowryCompounds++;
    return R(`🧎💍💰📈✨ *DOWRY INTEREST COMPOUNDING — the ${esc.amount}-stone escrow from ${esc.fromHouse} to ${esc.toHouse} now compounds* at 1% a day on the growing sum, capped 15% (accrued ${dowryCompoundInterest(esc.amount, esc.at)} stones vs ${dowryEscrowInterest(esc.amount, esc.at)} simple). Release pays the compounded interest into the dowry total household training reads: .leagueplayoff dowry release`,
      ['.leagueplayoff dowry release', '.mountrace household train']);
  }
  const division = leagueDivisionFor(n.leaguePts);
  return R(`🐎⬆️🕊️🧎💍💰📈 *RELEGATION REPRIEVES / DOWRY COMPOUNDING* — reprieve playoff ${playoff.season} · pool ${playoff.pool} stones · riders ${Object.keys(playoff.entries).length} · your ${n.leaguePts} league pts (*${LEAGUE_DIVISIONS[division][1]}*)${n.reprievePending ? ` · 🕊️ reprieve pending +${n.reprievePending} pts` : ''} · reprieves won ${n.reprieves}\n` +
    (Object.values(playoff.entries).length
      ? Object.values(playoff.entries).map(e => `🐎 ${e.name} on ${e.mountName} (${e.division})`).join('\n') + '\n'
      : 'No riders entered this reprieve playoff.\n') +
    `Enter: .reprieve join · race: .reprieve race (relegated winner restores ${REPRIEVE_PTS} pts)\nCompound a dowry escrow (1%/day compounded, cap 15%): .reprieve dowry compound`,
    ['.reprieve join', '.reprieve dowry compound', '.playoffrelegation']);
}, ['relegationreprieve', 'dowrycompound']);

// ── Royalty-suit appeals + master-course teaching ────────────────────────
cmd('royaltyappeal', 'Patent royalty-suit appeals + master-course teaching', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'appeal' || sub === 'file') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt => pt.owner === ctx.from
          && Object.keys(pt.royaltySuits || {}).length);
    if (!patent)
      return R('Usage: .royaltyappeal appeal <patent name> — the holder appeals a settled royalty suit. Suits: .royaltysuit suit <patent>');
    if (patent.owner !== ctx.from)
      return R(`☠️📜⚖️↩️ Only the holder (${patent.ownerName}) appeals a royalty suit under *${patent.name}*.`);
    patent.royaltySuitAppeals ??= {};
    const entry = Object.entries(patent.royaltySuits || {})
      .find(([licensee]) => !patent.royaltySuitAppeals[licensee]);
    if (!entry)
      return R(`☠️📜⚖️↩️ No settled royalty suit under *${patent.name}* stands unappealed. Audits and suits: .royaltyaudit · .royaltysuit`);
    const [licensee, damages] = entry;
    // Wave 15 royalty-appeal precedents (.royaltyprecedent): a
    const bond = royaltyAppealBondFor(damages, w, n.royaltyPrecedentCited);
    n.royaltyPrecedentCited = false;
    if (j.stones < bond)
      return escrowGate(j, bond, `Appealing the ${damages}-stone suit`, '.royaltyappeal');
    j.stones -= bond; n.royaltySuitAppeals++;
    const licenseeUser = ctx.peace.db.users[licensee];
    patent.royaltySuitAppeals[licensee] = { licensee,
      licenseeName: licenseeUser?.name || 'licensee', damages,
      bond, votes: {}, at: Date.now() };
    return R(`☠️📜⚖️↩️ *ROYALTY-SUIT APPEAL FILED — ${ctx.u.name} appeals the ${damages}-stone suit under ${patent.name}* (bond ${bond} escrowed). ${ROYALTY_APPEAL_VOTES} eligible voices refunding returns the damages and the bond; upholding forfeits the bond to the licensee: .royaltyappeal vote refund|uphold ${patent.name}`,
      ['.royaltyappeal vote refund ' + patent.name, '.royaltysuit']);
  }
  if (sub === 'vote' || sub === 'judge') {
    const side = (ctx.args[1] || '').toLowerCase();
    const name = ctx.args.slice(2).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt =>
          Object.keys(pt.royaltySuitAppeals || {}).length);
    const appealEntry = patent
      ? Object.entries(patent.royaltySuitAppeals || {})[0] : null;
    if (!patent || !appealEntry || !['refund', 'uphold'].includes(side))
      return R('Usage: .royaltyappeal vote refund|uphold <patent name> — the holder appeals first: .royaltyappeal appeal <patent>');
    const [licensee, appeal] = appealEntry;
    if (patent.owner === ctx.from || licensee === ctx.from)
      return R('☠️📜⚖️↩️ Holder and licensee do not judge the royalty appeal. Eligible voices decide.');
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('☠️📜⚖️↩️ Royalty appeal voices are native-sect heirs or Resident+ citizens, same as panelists.');
    if (appeal.votes[ctx.from])
      return R(`☠️📜⚖️↩️ Your voice already stands on the *${patent.name}* royalty appeal.`);
    appeal.votes[ctx.from] = side;
    const votes = Object.values(appeal.votes);
    const refunds = votes.filter(v => v === 'refund').length;
    const upholds = votes.filter(v => v === 'uphold').length;
    const holder = ctx.peace.db.users[patent.owner];
    const licenseeUser = ctx.peace.db.users[licensee];
    if (refunds >= ROYALTY_APPEAL_VOTES) {
      delete patent.royaltySuitAppeals[licensee];
      delete patent.royaltySuits[licensee];
      const back = licenseeUser
        ? Math.min(ensureJ(licenseeUser).stones, appeal.damages) : 0;
      if (licenseeUser) ensureJ(licenseeUser).stones -= back;
      if (holder) { ensureJ(holder).stones += appeal.bond + back; ensureNovel(holder).fame += 4; }
      n.fame += 3;
      // Wave 15: the upheld royalty appeal becomes precedent law.
      w.royaltyAppealPrecedents ??= [];
      w.royaltyAppealPrecedents.push({ patent: patent.name,
        holder: patent.owner, holderName: patent.ownerName,
        damages: appeal.damages, at: Date.now() });
      w.chronicle2.unshift(`☠️📜⚖️↩️ Royalty suit under ${patent.name} refunded on appeal`);
      return R(`☠️📜⚖️↩️🏆 *ROYALTY-SUIT APPEAL UPHELD — ${patent.name}*: ${refunds} voices refund the suit; ${patent.ownerName} recovers ${back} stones damages + the ${appeal.bond}-stone bond, fame +4. The audit rebate stands, the double damages fall — compulsory licenses stay royalty-free in the furnace (.antidote brew composes the license).`,
        ['.royaltyaudit', '.patentcompulsory']);
    }
    if (upholds >= ROYALTY_APPEAL_VOTES) {
      delete patent.royaltySuitAppeals[licensee];
      if (licenseeUser) ensureJ(licenseeUser).stones += appeal.bond;
      return R(`☠️📜⚖️↩️ *ROYALTY-SUIT APPEAL REJECTED — ${patent.name}*: ${upholds} voices uphold the suit; the ${appeal.bond}-stone bond forfeits to ${appeal.licenseeName} atop the ${appeal.damages} damages. Holders who pad royalties pay twice, then stake the appeal too.`,
        ['.royaltysuit']);
    }
    return R(`🗳️📜⚖️↩️ Royalty appeal voice recorded (${side}) on *${patent.name}*: ${refunds} refund / ${upholds} uphold. Eligible voices: .royaltyappeal vote refund|uphold ${patent.name}`,
      ['.royaltyappeal vote refund ' + patent.name]);
  }
  if (sub === 'teach' || sub === 'school') {
    const strain = ctx.args.map(a => a.toLowerCase())
      .find(a => POISON_STRAINS[a]);
    const studentId = ctx.mentions[0];
    const student = studentId ? ctx.peace.db.users[studentId] : null;
    if (!strain || !student || studentId === ctx.from)
      return R('Usage: .royaltyappeal teach @student <' + Object.keys(POISON_STRAINS).join('|') + '> — a strain master schools a student variant up a step');
    const variant = POISON_STRAINS[strain];
    if (!n.vaccine.masters?.[strain])
      return R(`💉🧬👑🎓 Only a ${variant[1]} master teaches it. Master the completed course first: .royaltysuit master ${strain}`);
    const sn = ensureNovel(student), sj = ensureJ(student);
    if (!sn.vaccine.level)
      return R(`💉🧬👑🎓 ${student.name} has no vaccine course to school. Vaccinate first: .patentsuit vaccine`);
    sn.vaccine.variants ??= {};
    if ((sn.vaccine.variants[strain] || 0) >= VARIANT_BOOSTER_MAX)
      return R(`💉🧬👑🎓 ${student.name}'s ${variant[1]} variant course already stands complete (${VARIANT_BOOSTER_MAX}/${VARIANT_BOOSTER_MAX}).`);
    if (sj.mats.herbs < MASTER_TEACH_HERBS)
      return R(`🎓 *Master teaching* — wants ${MASTER_TEACH_HERBS} of the student's herbs; ${student.name} holds ${sj.mats.herbs}, ${MASTER_TEACH_HERBS - sj.mats.herbs} more. Their herbs, their gathering: ${student.name} gathers (.profession work · .explore), then you teach again.`,
        ['.royaltyappeal teach']);
    if (!spendEnergy(j, 10)) return energyWall(ctx, j, 10, 'Teach');
    sj.mats.herbs -= MASTER_TEACH_HERBS;
    j.mats.herbs += MASTER_TEACH_HERBS - 5;
    sn.vaccine.variants[strain] = (sn.vaccine.variants[strain] || 0) + 1;
    sn.impurity = Math.min(150, sn.impurity + 3);
    // Wave 15 teaching lineages (.royaltyprecedent): the student
    // joins the teacher's lineage, one depth deeper.
    sn.vaccine.lineage ??= {};
    sn.vaccine.lineage[strain] = { teacher: ctx.from,
      teacherName: ctx.u.name,
      depth: (n.vaccine.lineage?.[strain]?.depth || 0) + 1,
      at: Date.now() };
    n.masterTeachings++; n.fame += 3;
    const cleansed = noteCleansing(sn);
    w.chronicle2.unshift(`💉🧬👑🎓 ${ctx.u.name} taught ${variant[1]} mastery to ${student.name}`);
    return R(`💉🧬👑🎓✨ *MASTER-COURSE TEACHING — ${ctx.u.name} schools ${student.name} in ${variant[1]}* to variant ${sn.vaccine.variants[strain]}/${VARIANT_BOOSTER_MAX} (student herbs -${MASTER_TEACH_HERBS}, impurity +3; teacher herbs +${MASTER_TEACH_HERBS - 5}, fame +3). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(sn, strain) * 100)}% total (.poisoncraft strike composes the taught strain). Mastery that cannot teach is only half a course.${cleansed}`,
      ['.royaltysuit', '.poisoncraft']);
  }
  const patents = Object.values(w.patents);
  return R(`☠️📜⚖️↩️💉🧬👑🎓 *ROYALTY APPEALS / MASTER TEACHING* — suit appeals by you ${n.royaltySuitAppeals} · teachings given ${n.masterTeachings} · your masteries ${Object.keys(n.vaccine.masters || {}).join(', ') || 'none'}\n` +
    (patents.length
      ? patents.map(pt => `📜 ${pt.name} — ${pt.ownerName} · suits settled ${Object.keys(pt.royaltySuits || {}).length}${Object.keys(pt.royaltySuitAppeals || {}).length ? ' · appeal stands — vote: .royaltyappeal vote refund|uphold ' + pt.name : pt.owner === ctx.from && Object.keys(pt.royaltySuits || {}).length ? ' · appeal it: .royaltyappeal appeal ' + pt.name : ''}`).join('\n') + '\n'
      : 'No patents standing. Register one: .poisonpatent patent <name>\n') +
    `Appeal a settled suit (holder, bond = damages): .royaltyappeal appeal <patent> · voices: .royaltyappeal vote refund|uphold <patent>\nTeach a mastered strain (${MASTER_TEACH_HERBS} student herbs): .royaltyappeal teach @student <strain>`,
    ['.royaltyappeal teach', '.royaltysuit']);
}, ['suitappeal', 'masterteach']);

// ── Syndicate split-offs + seat lending ──────────────────────────────────
cmd('syndicatesplit', 'Pet syndicate split-offs + shareholder seat lending', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'split' || sub === 'splitoff') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot)
      return R('Usage: .syndicatesplit split <syndicateLot#> — a shareholder splits off with their dividend share as seed pool. Syndicates: .gen10syndicate');
    if (!lot.members[ctx.from])
      return R(`🐾🤝✂️ You hold no seat in syndicate #${lot.id} to split off with. Buy in: .gen10syndicate join ${lot.id}`);
    if (lot.owner === ctx.from)
      return R('🐾🤝✂️ The founding owner does not split off — close the lot: .petsource syndicate close ' + lot.id);
    if (Object.keys(lot.members).length < 3)
      return R(`🐾🤝✂️ Syndicate #${lot.id} holds ${Object.keys(lot.members).length} seats — a split-off needs 3+ so the parent survives.`);
    const seed = syndicateSplitSeed(lot);
    lot.dividendPool = (lot.dividendPool || 0) - seed;
    delete lot.members[ctx.from];
    const reinvested = lot.reinvested?.[ctx.from] || 0;
    if (lot.reinvested) delete lot.reinvested[ctx.from];
    if (lot.seatLoans) delete lot.seatLoans[ctx.from];
    const split = { id: w.seq++, owner: ctx.from, ownerName: ctx.u.name,
      price: lot.price, members: { [ctx.from]: ctx.u.name }, hires: 0,
      gen10: !!lot.gen10, dividendPool: seed,
      reinvested: reinvested ? { [ctx.from]: reinvested } : {},
      stud: { ...lot.stud }, splitFrom: lot.id, at: Date.now() };
    w.studSyndicates.push(split);
    n.syndicateSplits++; n.fame += 5;
    w.chronicle2.unshift(`🐾🤝✂️ ${ctx.u.name} split off syndicate #${split.id} from #${lot.id}`);
    return R(`🐾🤝✂️✨ *SYNDICATE SPLIT-OFF — ${ctx.u.name} leaves syndicate #${lot.id} and founds #${split.id} on the same ${lot.stud.name} blood!* Seed dividend pool ${seed} stones (your share of the parent pool, left ${lot.dividendPool}), hire price ${split.price}, weight ×${syndicateWeightFor(split, ctx.from)} carried over. Both syndicates now split their own hires (.gen10syndicate hire composes each seat list), fame +5. One circle becomes two.`,
      ['.gen10syndicate', '.syndicatemerger']);
  }
  if (sub === 'lend' || sub === 'loan') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    const borrowerId = ctx.mentions[0];
    const borrower = borrowerId ? ctx.peace.db.users[borrowerId] : null;
    if (!lot || !borrower || borrowerId === ctx.from)
      return R('Usage: .syndicatesplit lend <syndicateLot#> @borrower — lend your seat\'s next hire split to a non-member');
    if (!lot.members[ctx.from])
      return R(`🐾🤝🪑 You hold no seat in syndicate #${lot.id} to lend. Buy in: .gen10syndicate join ${lot.id}`);
    if (lot.members[borrowerId])
      return R(`🐾🤝🪑 ${borrower.name} already holds a seat in syndicate #${lot.id} — lending pays a non-member.`);
    lot.seatLoans ??= {};
    if (lot.seatLoans[ctx.from])
      return R(`🐾🤝🪑 Your seat in syndicate #${lot.id} already stands lent to ${lot.seatLoans[ctx.from].borrowerName} for the next hire.`);
    lot.seatLoans[ctx.from] = { borrower: borrowerId,
      borrowerName: borrower.name, at: Date.now() };
    n.seatLoans++; n.fame += 2;
    return R(`🐾🤝🪑✨ *SEAT LENT — ${ctx.u.name} lends their syndicate #${lot.id} seat (${lot.stud.name}, weight ×${syndicateWeightFor(lot, ctx.from)}) to ${borrower.name} for the next hire.* That hire's split for your seat pays ${borrower.name} whole, then the seat returns (both syndicate hire paths compose the loan), fame +2. Buyers: .gen10syndicate hire ${lot.id}`,
      ['.gen10syndicate hire ' + lot.id, '.gen10syndicate']);
  }
  const lots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🤝✂️🪑 *SYNDICATE SPLIT-OFFS / SEAT LENDING* — splits by you ${n.syndicateSplits} · seats lent ${n.seatLoans} · shares held ${n.syndicateShares}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · ${Object.keys(l.members).length} shareholders · pool ${l.dividendPool || 0} · your split seed ${syndicateSplitSeed(l)}${l.seatLoans?.[ctx.from] ? ` · 🪑 seat lent to ${l.seatLoans[ctx.from].borrowerName}` : ''}${l.splitFrom ? ` · split from #${l.splitFrom}` : ''}`).join('\n') + '\n'
      : 'You hold no syndicate seat. Pool blood: .gen10syndicate\n') +
    `Split off with your dividend share (3+ seats): .syndicatesplit split <lot>\nLend your seat's next hire split: .syndicatesplit lend <lot> @borrower`,
    ['.syndicatesplit split', '.gen10syndicate']);
}, ['splitoff', 'seatlending']);

// ── Capstone synergy tiers + dividend reinvestment ───────────────────────
cmd('synergytier', 'Hunter guild hall capstone synergy tiers + dividend reinvestment', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'tier' || sub === 'activate' || sub === 'wake') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼⬆️ Synergy tiers are guild work. Join: .hunterguild join');
    const count = capstoneCount(hall);
    if (!hall.capstoneSynergy)
      return R(`🎯🏛️👑🎼⬆️ Wake the tier-1 synergy first (${CAPSTONE_SYNERGY_FACILITIES} capstones): .capstonesynergy synergy`);
    if ((hall.capstoneSynergyTier || 1) >= 2)
      return R(`🎯🏛️👑🎼⬆️ The capstone synergy already sings at tier 2 (${count} tier-3 facilities, +10% claim bond bonus — .vendettaboard claim composes it).`);
    if (count < CAPSTONE_SYNERGY_TIER2_FACILITIES)
      return R(`🎯🏛️👑🎼⬆️ Synergy tier 2 needs all ${CAPSTONE_SYNERGY_TIER2_FACILITIES} facilities crowned (hall wears ${count}). Crown the last: .hallcapstone capstone <id>`);
    hall.capstoneSynergyTier = 2;
    n.synergyTiers++; n.hunterPts += 6; w.hunterGuild.pts += 6;
    w.chronicle2.unshift('🎯🏛️👑🎼⬆️ Guild hall capstone synergy reached tier 2');
    return R(`🎯🏛️👑🎼⬆️✨ *CAPSTONE SYNERGY TIER 2 — all ${count} tier-3 facilities sing as one in the Lv${hall.level} guild hall!* Claimed hunts now bank +10% bond bonus (was +5% — .vendettaboard claim composes the tier). Hunter standing +6. The hall is a chord, not rooms.`,
      ['.hallcapstone', '.capstonesynergy']);
  }
  if (sub === 'reinvest' || sub === 'compound') {
    if (!n.hunterGuild) return R('🎯🛡️💎↩️ Dividend reinvestment is guild work. Join: .hunterguild join');
    const stake = pool.contributors?.[ctx.from] || 0;
    if (!stake)
      return R('🎯🛡️💎↩️ Only pool contributors reinvest dividends. Fund the pool: .hallpool pool contribute <stones>');
    const filed = pool.solvencyReport;
    if (!filed || filed.grade !== 'sound')
      return R(`🎯🛡️💎↩️ Reinvestment pays from a SOUND filed solvency report (filed: ${filed ? `${filed.grade} ${filed.ratio}` : 'none'}). Fund and file: .hallcapstone solvency file`);
    pool.dividendClaims ??= {};
    if (pool.dividendClaims[ctx.from] === filed.at)
      return R('🎯🛡️💎↩️ Your dividend on this solvency report already settled. A fresh sound report opens the next: .hallcapstone solvency file');
    const totalStake = Object.values(pool.contributors).reduce((a, b) => a + b, 0);
    const baseDividend = poolSolvencyDividend(pool, w.bounties, stake, totalStake);
    // reinvestment yields +10% more stake on this fold-back.
    const yieldBonus = reinvestmentYield(baseDividend,
      pool.reinvestedBy?.[ctx.from] || 0,
      !!pool.yieldCompoundBy?.[ctx.from]);
    const dividend = baseDividend + yieldBonus;
    if (dividend < 1)
      return R(`🎯🛡️💎↩️ The pool surplus pays no dividend yet (pool ${pool.balance}, cover ${poolSolvencyObligations(w.bounties)}).`);
    pool.dividendClaims[ctx.from] = filed.at;
    pool.contributors[ctx.from] = stake + dividend;
    pool.reinvestedBy ??= {};
    pool.reinvestedBy[ctx.from] = (pool.reinvestedBy[ctx.from] || 0) + 1;
    if (yieldBonus) n.reinvestmentYields += yieldBonus;
    n.solvencyReinvested++; n.hunterPts += 2; w.hunterGuild.pts += 2;
    w.chronicle2.unshift(`🎯🛡️💎↩️ ${ctx.u.name} reinvested a solvency dividend`);
    return R(`🎯🛡️💎↩️✨ *DIVIDEND REINVESTED — ${ctx.u.name} folds a ${dividend}-stone solvency dividend back into the pool* instead of drawing it: stake ${stake} → ${pool.contributors[ctx.from]} (pool stays ${pool.balance}, ratio ${poolSolvencyRatio(pool, w.bounties)}). The next sound report's dividend share deepens with the stake (.capstonesynergy dividend composes it), standing +2.`,
      ['.hallpool', '.capstonesynergy dividend']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼⬆️🛡️💎↩️ *SYNERGY TIERS / DIVIDEND REINVESTMENT* — hall Lv${hall.level}/5 · capstones ${capstoneCount(hall)}/${Object.keys(HALL_UPGRADES).length} · synergy ${hall.capstoneSynergy ? `tier ${hall.capstoneSynergyTier || 1} (+${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus)` : 'silent (.capstonesynergy synergy)'} · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)}) · your stake ${pool.contributors?.[ctx.from] || 0} · tiers woken ${n.synergyTiers} · dividends reinvested ${n.solvencyReinvested}\n` +
    `Raise the synergy to tier 2 (all ${CAPSTONE_SYNERGY_TIER2_FACILITIES} capstones, +10%): .synergytier tier\nReinvest a solvency dividend into stake: .synergytier reinvest`,
    ['.synergytier tier', '.synergytier reinvest', '.capstonesynergy']);
}, ['capstonetier', 'solvencyreinvest']);

// ── Renewal-ratification sunsets + panel-appeal precedents ───────────────
cmd('renewalsunset', 'Heir-war renewal-ratification sunsets + auth panel-appeal precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'sunset' || sub === 'invoke') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️🔄📜🌇 No live treaty to sunset a renewal of. Propose, sign, renew and ratify peace first: .heirpact treaty propose → .treatyrenewal renew → .renewalratify ratify');
    if (!treaty.renewalRatified)
      return R('👑🌑🕊️🔄📜🌇 This peace carries no ratified renewal to sunset. Ratify the renewal first: .renewalratify ratify · plain sunsets: .treatysunset sunset');
    if (!n.heirFaction)
      return R('👑🌑🕊️🔄📜🌇 Renewal sunsets are succession-camp business. Join: .heirfaction join true|rival');
    treaty.renewalSunsetVotes ??= {};
    if (treaty.renewalSunsetVotes[n.heirFaction])
      return R(`👑🌑🕊️🔄📜🌇 The ${HEIR_FACTIONS[n.heirFaction][1]} already invoked the renewal sunset. The other camp seals it: .renewalsunset sunset`);
    treaty.renewalSunsetVotes[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    const camps = Object.keys(treaty.renewalSunsetVotes);
    if (camps.length < 2)
      return R(`👑🌑🕊️🔄📜🌇🗳️ *RENEWAL SUNSET INVOKED BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} moves to unwind the ratified renewal* (1/2 camps). The ${HEIR_FACTIONS[n.heirFaction === 'true' ? 'rival' : 'true'][1]} answers to sunset it: .renewalsunset sunset`,
        ['.renewalsunset sunset', '.renewalratify']);
    const extension = (TREATY_RENEWAL_DAYS + TREATY_RENEWAL_RATIFY_DAYS) * DAY;
    treaty.until = Math.max(Date.now() + DAY, treaty.until - extension);
    treaty.renewalRatified = false;
    // Wave 15 renewal-sunset appeals (.sunsetappeal) answer this.
    treaty.lastRenewalSunset = { extension, at: Date.now() };
    const sunsetVotes = treaty.renewalSunsetVotes;
    treaty.renewalSunsetVotes = {};
    for (const camp of camps) {
      const voter = ctx.peace.db.users[sunsetVotes[camp]?.by];
      if (voter) { const vn = ensureNovel(voter); vn.renewalSunsets++; vn.fame += 3; }
    }
    w.chronicle2.unshift('👑🌑🕊️🔄📜🌇 Heir-war treaty renewal sunset by both camps');
    return R(`👑🌑🕊️🔄📜🌇✨ *RENEWAL SUNSET — both camps unwind the ratified renewal!* ${treaty.trueName} × ${treaty.rivalName} now holds until ${new Date(treaty.until).toDateString()} (the renewal extension falls away), breaches fine ${treatyFinePts(treaty)} camp pts again (.treatylaw enforce composes the softened fine), invokers fame +3. The base peace stands; its ratified crown sets.`,
      ['.heirpact', '.treatysunset sunset']);
  }
  if (sub === 'precedent' || sub === 'cite') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'cite' || sub === 'cite') {
      if (!w.authPanelPrecedents.length)
        return R('🕊️🔏⚖️↩️📜 No panel-appeal precedent stands to cite. An upheld panel appeal writes one: .renewalratify auth appeal');
      if (!w.authPanelRejections[ctx.from])
        return R('🕊️🔏⚖️↩️📜 Precedent citation discounts a rejected candidate\'s panel appeal bond. Stand a panel first: .treatyrenewal auth panel');
      // Wave 15 panel-precedent royalties (.sunsetappeal): citing
      // panel law pays its candidate a royalty into their pool.
      if (j.stones < PANEL_PRECEDENT_ROYALTY)
        return royaltyGate(j, PANEL_PRECEDENT_ROYALTY, 'Citing panel precedent (royalty to its candidate)', '.renewalsunset precedent cite');
      j.stones -= PANEL_PRECEDENT_ROYALTY;
      const latest = w.authPanelPrecedents.at(-1);
      // Wave 16 panel-royalty compounding (.sunsetprecedent): a
      // compound-marked pool grows 10% on citation.
      latest.royaltyPool = (latest.royaltyPool || 0)
        + PANEL_PRECEDENT_ROYALTY
        + (latest.royaltyCompound
            ? panelRoyaltyCompound(latest.royaltyPool || 0) : 0);
      n.authPrecedentCited = true; n.panelPrecedents++; n.fame += 2;
      const bond = authPanelAppealBondFor(w, true);
      return R(`🕊️🔏⚖️↩️📜✨ *PANEL-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.authPanelPrecedents.length} upheld panel appeal${w.authPanelPrecedents.length === 1 ? '' : 's'}* (latest ${w.authPanelPrecedents.at(-1).candidateName}). Your panel appeal bond falls to ${bond} stones (.renewalratify auth appeal composes the citation), fame +2. Those who won the appeal road pave it.`,
        ['.renewalratify auth appeal', '.treatyrenewal auth panel']);
    }
    return R(`🕊️🔏⚖️↩️📜 *PANEL-APPEAL PRECEDENTS* — ${w.authPanelPrecedents.length} on record · cited by you ${n.panelPrecedents} · cited appeal bond ${authPanelAppealBondFor(w, true)} stones (uncited ${AUTH_PANEL_APPEAL_BOND})\n` +
      (w.authPanelPrecedents.length
        ? w.authPanelPrecedents.map(x => `📜 ${x.candidateName} won the ${AUTH_RANKS[x.next][1]} panel appeal`).join('\n') + '\n'
        : 'No precedent yet — an upheld panel appeal writes one (.renewalratify auth appeal).\n') +
      `Cite precedent (rejected candidates, bond -${AUTH_PANEL_PRECEDENT_DISCOUNT} each): .renewalsunset precedent cite`,
      ['.renewalsunset precedent cite', '.renewalratify auth appeal']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  return R(`👑🌑🕊️🔄📜🌇🔏⚖️↩️ *RENEWAL SUNSETS / PANEL PRECEDENTS* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · renewal sunsets by you ${n.renewalSunsets} · panel precedents ${w.authPanelPrecedents.length} (cited ${n.panelPrecedents})\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — renewals ${treaty.renewals || 0}${treaty.renewalRatified ? ' 📜 renewal RATIFIED — sunset it: .renewalsunset sunset' : ' · renewal unratified'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    `Sunset the ratified renewal (both camps): .renewalsunset sunset · cite panel precedent: .renewalsunset precedent cite`,
    ['.renewalsunset sunset', '.renewalsunset precedent cite', '.renewalratify']);
}, ['ratificationsunset', 'panelprecedent']);
}
