// Novel wave-15 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryprecedent, dissentprecedent, overridelock, forfeitappeal, reprievebond, royaltyprecedent, splitreunion, synergyresonance, sunsetappeal.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave15(cmd, deps) {
  const { CAPSTONE_SYNERGY_TIER2_FACILITIES, CHAIN_CITATION_ROYALTY, DAY, DISSENT_APPEAL_BOND, DISSENT_PRECEDENT_DISCOUNT, DISSENT_PRECEDENT_ROYALTY, FORFEIT_APPEAL_VOTES, FORGERY_APPEAL_BOND, FORGERY_PRECEDENT_DISCOUNT, FORGERY_PRECEDENT_ROYALTY, HALL_UPGRADES, HEIR_FACTIONS, OVERRIDE_LOCK_VOTES, PANEL_PRECEDENT_ROYALTY, POISON_STRAINS, R, RAID_CURSES, REGALIA, REGIONS, REPRIEVE_BOND_MIN, ROYALTY_PRECEDENT_DISCOUNT, ROYALTY_PRECEDENT_ROYALTY, SUNSET_PRECEDENT_BONUS_DAYS, ULTIMATE_CHARGE, WHISTLE_STIPEND, capstoneCount, capstoneSynergyRate, citizenTier, counterBidFloor, dissentAppealBondFor, dowryCompoundTierInterest, energyWall, ensureJ, ensureNovel, escrowGate, fmt, forfeitAppealRefund, forfeitAppealRefundFor, forgeryAppealBondFor, poisonResistanceFor, poolSolvencyDividend, poolSolvencyGrade, poolSolvencyRatio, reinvestmentYield, reprieveBondReturn, reserveBuyoutPrice, royaltyCompoundGrowth, royaltyGate, spendEnergy, stipendEndowmentBonus, syndicateWeightFor, treatyFinePts, whistleProtected, whistleStipendFor, world } = deps;
// ── Wave 15: forgery precedents, dissent precedents, override ───────
// locks, forfeit appeals, reprieve bonds, royalty precedents,
// split reunions, synergy resonance, sunset appeals.
// Forgery-appeal precedents + buyout counter-bids, dissent-appeal
// precedents + royalty-pool compounding, counter-override locks +
// ultimate combo chains, bond-forfeit appeals + whistleblower
// stipends, reprieve bonds + dowry compound tiers, royalty-appeal
// precedents + master teaching lineages, split-off reunions +
// seat-lending fees, synergy resonance + reinvestment yields,
// renewal-sunset appeals + panel-precedent royalties. All composed
// into wave 1–14 state: cited precedents discount appeal bonds,
// counter-bids lift buyouts, compounding pools grow on citation,
// locked curses pick/seal past vetoes, chains ride ultimates,
// forfeit refunds leave treasuries, stipends pay the protected,
// reprieve bonds settle in the race, tier-2 dowries release
// deeper, lineages resist, reunions split hires whole, lending
// fees skim to lenders, resonance fattens claim bonds, yields
// deepen dividends, sunset appeals restore fines, panel royalties
// pay candidates. VIP dormant, gear combat-only (races/raids/

// ── Forgery-appeal precedents + buyout counter-bids ──────────────────────
cmd('forgeryprecedent', 'Provenance forgery-appeal precedents + reserve buyout counter-bids', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'cite' || sub === 'precedent') {
    if (!w.forgeryAppealPrecedents.length)
      return R('👑🏺⚖️↩️📜 No forgery-appeal precedent stands to cite. An upheld forgery appeal writes one: .forgeryappeal appeal <piece>');
    if (!Object.keys(w.forgeryVerdicts).some(k => k.startsWith(ctx.from + ':')))
      return R('👑🏺⚖️↩️📜 Precedent citation discounts a struck holder\'s forgery appeal bond. A proven forgery verdict must stand against you first: .provenancetrial');
    // Wave 16 forgery-precedent royalties (.forgeryroyalty):
    // citing forgery law pays its holder a royalty.
    if (j.stones < FORGERY_PRECEDENT_ROYALTY)
      return royaltyGate(j, FORGERY_PRECEDENT_ROYALTY, 'Citing forgery precedent (royalty to its holder)', '.forgeryprecedent cite');
    j.stones -= FORGERY_PRECEDENT_ROYALTY;
    const latestForgery = w.forgeryAppealPrecedents.at(-1);
    latestForgery.royaltyPool = (latestForgery.royaltyPool || 0)
      + FORGERY_PRECEDENT_ROYALTY
      // Wave 17 forgery-royalty compounding (.forgerycompound).
      + (latestForgery.royaltyCompound
          ? royaltyCompoundGrowth(latestForgery.royaltyPool || 0) : 0);
    n.forgeryPrecedentCited = true; n.forgeryPrecedents++; n.fame += 2;
    const bond = forgeryAppealBondFor(w, true);
    return R(`👑🏺⚖️↩️📜✨ *FORGERY-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.forgeryAppealPrecedents.length} upheld forgery appeal${w.forgeryAppealPrecedents.length === 1 ? '' : 's'}* (latest ${w.forgeryAppealPrecedents.at(-1).holderName}'s ${REGALIA[w.forgeryAppealPrecedents.at(-1).piece][1]}). Your forgery appeal bond falls to ${bond} stones (.forgeryappeal appeal composes the citation), fame +2. Restored chains pave the road back.`,
      ['.forgeryappeal appeal', '.provenancetrial']);
  }
  if (sub === 'counterbid' || sub === 'counter') {
    const lot = w.relicSetAuctions.find(x => x.id === parseInt(ctx.args[1]));
    const amount = parseInt(ctx.args[2]);
    if (!lot || !amount)
      return R('Usage: .forgeryprecedent counterbid <lot#> <stones> — outbid the buyout price on a reserve lot. Lots: .forgeryappeal');
    if (!lot.reserve)
      return R(`👑🏺🔨↩️ Set escrow #${lot.id} carries no reserve — counter-bids answer reserve buyouts. Bid/close: .relicprovenance set bid|close ${lot.id}`);
    if (lot.seller === ctx.from) return R('👑🏺🔨↩️ No counter-bidding your own set.');
    const floor = lot.counterBid ? Math.ceil(lot.counterBid * 1.1)
      : counterBidFloor(lot);
    if (amount < floor)
      return R(`👑🏺🔨↩️ A counter-bid must clear the buyout road: at least ${floor} stones on lot #${lot.id} (buyout now ${reserveBuyoutPrice(lot)} — .forgeryappeal buyout ${lot.id}).`);
    const credit = lot.counterBidder === ctx.from ? lot.counterBid : 0;
    if (j.stones < amount - credit)
      return escrowGate(j, amount - credit, `The counter-bid (escrows ${amount}${credit ? `, your ${credit} standing counter-bid credited` : ''})`, '.forgeryprecedent');
    if (lot.counterBidder && lot.counterBidder !== ctx.from) {
      const prev = ctx.peace.db.users[lot.counterBidder];
      if (prev) ensureJ(prev).stones += lot.counterBid;
    }
    j.stones -= amount - credit;
    lot.counterBid = amount; lot.counterBidder = ctx.from;
    lot.counterBidderName = ctx.u.name;
    n.buyoutCounterBids++; n.fame += 3;
    w.chronicle2.unshift(`👑🏺🔨↩️ ${ctx.u.name} counter-bid a reserve buyout`);
    return R(`👑🏺🔨↩️✨ *BUYOUT COUNTER-BID — ${ctx.u.name} stakes ${amount} stones against the buyout of reserve lot #${lot.id}* (${lot.pieces.map(id => REGALIA[id][1]).join(' · ')}). The buyout price lifts to ${reserveBuyoutPrice(lot)} stones (.forgeryappeal buyout composes the counter-bid; a buyout refunds you whole), fame +3. Cheap buyouts die here.`,
      ['.forgeryappeal buyout ' + lot.id, '.forgeryappeal']);
  }
  return R(`👑🏺⚖️↩️📜🔨 *FORGERY PRECEDENTS / COUNTER-BIDS* — precedents on record ${w.forgeryAppealPrecedents.length} · cited by you ${n.forgeryPrecedents} · cited appeal bond ${forgeryAppealBondFor(w, true)} (uncited ${FORGERY_APPEAL_BOND}) · counter-bids by you ${n.buyoutCounterBids}\n` +
    (w.forgeryAppealPrecedents.length
      ? w.forgeryAppealPrecedents.map(x => `📜 ${x.holderName}'s ${REGALIA[x.piece][1]} provenance restored on appeal`).join('\n') + '\n'
      : 'No precedent yet — an upheld forgery appeal writes one (.forgeryappeal appeal).\n') +
    (w.relicSetAuctions.filter(l => l.reserve).length
      ? w.relicSetAuctions.filter(l => l.reserve).map(l => `🔨 Reserve lot #${l.id} · buyout ${reserveBuyoutPrice(l)}${l.counterBid ? ` · counter-bid ${l.counterBid} by ${l.counterBidderName}` : ''} — counter-bid: .forgeryprecedent counterbid ${l.id} <stones>`).join('\n') + '\n'
      : '') +
    `Cite precedent (struck holders, bond -${FORGERY_PRECEDENT_DISCOUNT} each): .forgeryprecedent cite · counter-bid a buyout: .forgeryprecedent counterbid <lot> <stones>`,
    ['.forgeryprecedent cite', '.forgeryappeal']);
}, ['appealprecedent', 'counterbid']);

// ── Dissent-appeal precedents + royalty-pool compounding ─────────────────
cmd('dissentprecedent', 'Precedent dissent-appeal precedents + royalty-pool compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'cite' || sub === 'precedent') {
    if (!w.dissentAppealPrecedents.length)
      return R('👑⚖️📜↩️📜 No dissent-appeal precedent stands to cite. A restored dissent writes one: .dissentappeal appeal <lot>');
    const overruled = Object.values(w.arbitrationRulings)
      .some(r => r.dissent?.overruled && r.dissent.by === ctx.from);
    if (!overruled)
      return R('👑⚖️📜↩️📜 Precedent citation discounts an overruled dissenter\'s appeal bond. Your dissent must stand overruled first: .dissentoverrule');
    // Wave 16 dissent-precedent royalties (.dissentroyalty).
    if (j.stones < DISSENT_PRECEDENT_ROYALTY)
      return royaltyGate(j, DISSENT_PRECEDENT_ROYALTY, 'Citing dissent precedent (royalty to its dissenter)', '.dissentprecedent cite');
    j.stones -= DISSENT_PRECEDENT_ROYALTY;
    const latestDissent = w.dissentAppealPrecedents.at(-1);
    latestDissent.royaltyPool = (latestDissent.royaltyPool || 0)
      + DISSENT_PRECEDENT_ROYALTY
      // Wave 17 dissent-royalty compounding (.dissentcompound).
      + (latestDissent.royaltyCompound
          ? royaltyCompoundGrowth(latestDissent.royaltyPool || 0) : 0);
    n.dissentPrecedentCited = true; n.dissentPrecedents++; n.fame += 2;
    const bond = dissentAppealBondFor(w, true);
    return R(`👑⚖️📜↩️📜✨ *DISSENT-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.dissentAppealPrecedents.length} restored dissent${w.dissentAppealPrecedents.length === 1 ? '' : 's'}* (latest lot #${w.dissentAppealPrecedents.at(-1).lot}). Your dissent appeal bond falls to ${bond} stones (.dissentappeal appeal composes the citation), fame +2. Minorities that won once argue cheaper forever.`,
      ['.dissentappeal appeal', '.dissentoverrule']);
  }
  if (sub === 'compound' || sub === 'grow') {
    const lotId = parseInt(ctx.args[1]);
    const precedent = w.precedents.find(x => x.chained
      && (x.appellant === ctx.from || x.appellantName === ctx.u.name)
      && (!lotId || x.lot === lotId));
    if (!precedent)
      return R('Usage: .dissentprecedent compound [lot#] — the chain appellant marks their royalty pool compounding. Pools: .dissentappeal');
    if (precedent.royaltyCompound)
      return R(`👑⚖️⛓️💎📈 Your lot #${precedent.lot} royalty pool (${precedent.royaltyPool || 0} stones) already compounds — each citation grows it 10% on top of the royalty (.dissentoverrule cite composes the growth). Claim: .dissentappeal royalty ${precedent.lot}`);
    precedent.royaltyCompound = true;
    n.royaltyCompounds++; n.fame += 2;
    return R(`👑⚖️⛓️💎📈✨ *ROYALTY-POOL COMPOUNDING — ${ctx.u.name}'s lot #${precedent.lot} chain pool (${precedent.royaltyPool || 0} stones) now compounds*: every citation pays the ${CHAIN_CITATION_ROYALTY}-stone royalty plus 10% growth on the standing pool (.dissentoverrule cite composes it), fame +2. Law left unclaimed earns interest. Claim: .dissentappeal royalty ${precedent.lot}`,
      ['.dissentoverrule cite ' + precedent.lot, '.dissentappeal royalty']);
  }
  const pools = w.precedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑⚖️📜↩️⛓️💎📈 *DISSENT PRECEDENTS / POOL COMPOUNDING* — precedents on record ${w.dissentAppealPrecedents.length} · cited by you ${n.dissentPrecedents} · cited appeal bond ${dissentAppealBondFor(w, true)} (uncited ${DISSENT_APPEAL_BOND}) · pools compounded by you ${n.royaltyCompounds}\n` +
    (pools.length
      ? pools.map(x => `⛓️ Chain law lot #${x.lot} pool ${x.royaltyPool} for ${x.appellantName}${x.royaltyCompound ? ' 📈 compounding (+10% a citation)' : ' — appellant compounds: .dissentprecedent compound ' + x.lot}`).join('\n') + '\n'
      : 'No royalty pool standing. Citations fill them: .dissentoverrule cite <lot>\n') +
    `Cite precedent (overruled dissenters, bond -${DISSENT_PRECEDENT_DISCOUNT} each): .dissentprecedent cite · compound your pool: .dissentprecedent compound [lot]`,
    ['.dissentprecedent cite', '.dissentappeal']);
}, ['dissentlaw', 'poolcompound']);

// ── Counter-override locks + ultimate combo chains ───────────────────────
cmd('overridelock', 'Raid counter-override locks + ultimate combo chains', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'lock' || sub === 'seal') {
    if (!raid) return R('🏷️🌕↩️🔒 No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕↩️🔒 Override locks land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕↩️🔒 Only party members lock curses. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .overridelock lock <' + Object.keys(RAID_CURSES).join('|') + '> — lock a counter-override-restored curse past vetoes');
    if (!(raid.overriddenCurses || []).includes(id)
      || (raid.vetoedCurses || []).includes(id))
      return R(`🏷️🌕↩️🔒 The ${curse[1]} does not stand restored by override law — locks seal a restored curse. Veto/override road: .curseveto · .curseoverride · .counterveto · .counteroverride`);
    raid.lockedCurses ??= [];
    if (raid.lockedCurses.includes(id))
      return R(`🏷️🌕↩️🔒 The ${curse[1]} already stands locked — no veto or counter-veto strikes it. Pick/seal it: .cursefusion pick ${id} · .raiddraft curse ${id}`);
    raid.overrideLockVotes ??= {};
    raid.overrideLockVotes[id] ??= {};
    if (raid.overrideLockVotes[id][ctx.from])
      return R(`🏷️🌕↩️🔒 Your lock voice already stands on the ${curse[1]} (${Object.keys(raid.overrideLockVotes[id]).length}/${OVERRIDE_LOCK_VOTES}).`);
    raid.overrideLockVotes[id][ctx.from] = ctx.u.name;
    const votes = Object.keys(raid.overrideLockVotes[id]).length;
    if (votes < OVERRIDE_LOCK_VOTES)
      return R(`🗳️🌕↩️🔒 *OVERRIDE-LOCK VOICE — ${ctx.u.name} moves to lock the restored ${curse[1]}* (${votes}/${OVERRIDE_LOCK_VOTES}). One more party member seals it past vetoes: .overridelock lock ${id}`,
        ['.overridelock lock ' + id, '.counteroverride']);
    raid.lockedCurses.push(id);
    delete raid.overrideLockVotes[id];
    n.overrideLocks++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕↩️🔒 Override lock: the ${curse[1]} sealed past vetoes`);
    return R(`🏷️🌕↩️🔒✨ *COUNTER-OVERRIDE LOCKED — the ${curse[1]} is sealed past vetoes!* ${OVERRIDE_LOCK_VOTES} party voices locked the restored curse: no veto (.curseveto) or counter-veto (.counterveto) strikes it now — it picks (.cursefusion pick ${id}) and seals (.raiddraft curse ${id}) freely, locker fame +2. The argument ends; the curse stands.`,
      ['.cursefusion pick ' + id, '.raiddraft']);
  }
  if (sub === 'chain' || sub === 'chains') {
    if (!raid) return R('🏷️🌟⛓️ No raid open. S-tag leader: .guildraid open');
    const chain = raid.comboChain || 0;
    return R(`🏷️🌟⛓️ *ULTIMATE COMBO CHAIN — ${chain} link${chain === 1 ? '' : 's'} standing* (+${Math.min(15, chain * 3)}% on the next ultimate — .raiddraft ultimate composes the chain). Prime a combo behind the charge (.curseoverride combo · .counterveto triple · .counteroverride quadruple) and unleash to extend it; a plain ultimate ends the chain. Chains ridden by you: ${n.comboChains}.`,
      ['.raiddraft ultimate', '.curseoverride combo']);
  }
  return R(`🏷️🌕↩️🔒🌟⛓️ *OVERRIDE LOCKS / COMBO CHAINS* — locks by you ${n.overrideLocks} · chains ridden ${n.comboChains}\n` +
    (raid?.draft
      ? `Draft: vetoed ${(raid.vetoedCurses || []).join(', ') || 'none'} · restored ${(raid.overriddenCurses || []).join(', ') || 'none'} · 🔒 locked ${(raid.lockedCurses || []).join(', ') || 'none'} · combo chain ${raid.comboChain || 0} link(s) · charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Lock a restored curse (${OVERRIDE_LOCK_VOTES} party voices, past vetoes): .overridelock lock <id> · chain standing: .overridelock chain · unleash: .raiddraft ultimate`,
    ['.overridelock chain', '.counteroverride']);
}, ['curselock', 'combochain']);

// ── Bond-forfeit appeals + whistleblower stipends ────────────────────────
cmd('forfeitappeal', 'Regent bond-forfeit appeals + whistleblower stipends', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'appeal' || sub === 'file') {
    const record = town.lastBondForfeit;
    if (!record)
      return R('🏛️👑⚖️💎🔥↩️ No forfeited removal bond stands to appeal. Forfeits: .bondforfeit forfeit');
    if (record.regent !== ctx.from)
      return R(`🏛️👑⚖️💎🔥↩️ Only the forfeited regent (${record.regentName}) appeals the forfeit.`);
    if (record.appeal)
      return R(`🏛️👑⚖️💎🔥↩️ Your forfeit appeal already stands. Citizens decide: .forfeitappeal vote refund|uphold`);
    // Wave 16 forfeit-appeal precedents (.forfeitprecedent): a
    // cited precedent raises the refund share on this appeal.
    record.appeal = { votes: {}, at: Date.now(),
      cited: !!n.forfeitPrecedentCited };
    n.forfeitPrecedentCited = false;
    n.forfeitAppeals++;
    return R(`🏛️👑⚖️💎🔥↩️📜 *BOND-FORFEIT APPEAL FILED — ${ctx.u.name} appeals the ${record.forfeit}-stone forfeit* to the ${REGIONS[region].name} treasury. ${FORFEIT_APPEAL_VOTES} citizen voices refunding returns half (${forfeitAppealRefund(record.forfeit)} stones) from the treasury; upholding keeps it whole: .forfeitappeal vote refund|uphold`,
      ['.forfeitappeal vote refund', '.bondforfeit']);
  }
  if (sub === 'vote' || sub === 'judge') {
    const side = ctx.args.map(a => a.toLowerCase())
      .find(a => ['refund', 'uphold'].includes(a));
    const record = town.lastBondForfeit;
    if (!record?.appeal || !side)
      return R('Usage: .forfeitappeal vote refund|uphold — the forfeited regent appeals first: .forfeitappeal appeal');
    if (record.regent === ctx.from)
      return R('🏛️👑⚖️💎🔥↩️ The forfeited regent does not judge their own appeal. Citizens decide.');
    if (citizenTier(n.citizen.lifetime) < 1)
      return R('🏛️👑⚖️💎🔥↩️ Forfeit appeal voices are Resident+ citizens.');
    if (record.appeal.votes[ctx.from])
      return R('🏛️👑⚖️💎🔥↩️ Your voice already stands on the forfeit appeal.');
    record.appeal.votes[ctx.from] = side;
    const votes = Object.values(record.appeal.votes);
    const refunds = votes.filter(v => v === 'refund').length;
    const upholds = votes.filter(v => v === 'uphold').length;
    if (refunds >= FORFEIT_APPEAL_VOTES) {
      const refund = Math.min(treasury.balance,
        forfeitAppealRefundFor(record.forfeit, record.appeal.cited));
      treasury.balance -= refund;
      treasury.ledger.unshift(`💎↩️ Forfeit appeal refund ${fmt(refund)} to ${record.regentName}`);
      const appellant = ctx.peace.db.users[record.regent];
      if (appellant) {
        ensureJ(appellant).stones += refund;
        ensureNovel(appellant).fame += 3;
      }
      town.lastBondForfeit = null;
      n.fame += 2;
      // Wave 16: the upheld forfeit appeal becomes precedent law.
      w.forfeitAppealPrecedents ??= [];
      w.forfeitAppealPrecedents.push({ regent: record.regent,
        regentName: record.regentName, forfeit: record.forfeit,
        region, at: Date.now() });
      w.chronicle2.unshift(`🏛️👑⚖️💎🔥↩️ Forfeit appeal refunded in ${REGIONS[region].name}`);
      return R(`🏛️👑⚖️💎🔥↩️🏆 *FORFEIT APPEAL UPHELD — ${record.regentName} recovers ${refund} stones* (half the forfeit) from the ${REGIONS[region].name} treasury (balance ${fmt(treasury.balance)} — .mayorbudget composes it), fame +3. The seat was lost; half the stake was not.`,
        ['.bondforfeit', '.regentappeal ledger']);
    }
    if (upholds >= FORFEIT_APPEAL_VOTES) {
      town.lastBondForfeit = null;
      return R(`🏛️👑⚖️💎🔥↩️ *FORFEIT APPEAL REJECTED — the ${record.forfeit}-stone forfeit stands whole* in the ${REGIONS[region].name} treasury (${upholds} citizens uphold). A taken seat pays the town in full (.bondforfeit).`,
        ['.bondforfeit']);
    }
    return R(`🗳️👑⚖️💎🔥↩️ Forfeit appeal voice recorded (${side}): ${refunds} refund / ${upholds} uphold. Citizens: .forfeitappeal vote refund|uphold`,
      ['.forfeitappeal vote refund']);
  }
  if (sub === 'stipend' || sub === 'claim') {
    if (!whistleProtected(town, ctx.from))
      return R(`🏛️👑📖🔔💎 Stipends pay a protected whistleblower. Blow the whistle and claim protection first: .removalbond whistle → .bondforfeit protect`);
    const today = new Date().toDateString();
    if (town.whistleStipendAt === today)
      return R(`🏛️👑📖🔔💎 Today's whistleblower stipend already paid. The town pays again tomorrow while protection stands.`);
    // Wave 16 stipend tiers (.forfeitprecedent): the tier sets
    // the daily amount.
    // Wave 17 stipend endowments (.forfeitroyalty): an endowed
    const endowed = (town.stipendEndowment || 0) >= whistleStipendFor(town);
    const stipend = whistleStipendFor(town)
      + (endowed ? stipendEndowmentBonus(whistleStipendFor(town)) : 0);
    if (treasury.balance + (town.stipendEndowment || 0) < stipend)
      return R(`🏛️👑📖🔔💎 The ${REGIONS[region].name} treasury (${fmt(treasury.balance)}) cannot cover the ${stipend}-stone stipend. Budgets refill it: .mayorbudget`);
    const fromEndowment = Math.min(town.stipendEndowment || 0, stipend);
    town.stipendEndowment = (town.stipendEndowment || 0) - fromEndowment;
    treasury.balance -= stipend - fromEndowment;
    treasury.ledger.unshift(`🔔💎 Whistleblower stipend ${stipend} to ${ctx.u.name}`);
    town.whistleStipendAt = today;
    j.stones += stipend;
    n.whistleStipends++; n.citizen.pts += 2; n.citizen.lifetime += 2;
    return R(`🏛️👑📖🔔💎✨ *WHISTLEBLOWER STIPEND — ${REGIONS[region].name} pays ${ctx.u.name} ${stipend} stones* for standing protected over the public books (treasury ${fmt(treasury.balance)} — .mayorbudget composes it), citizen pts +2. Truth-telling is town work, and town work is paid.`,
      ['.bondforfeit protect', '.regentaudit audit']);
  }
  const record = town.lastBondForfeit;
  return R(`🏛️👑⚖️💎🔥↩️📖🔔💎 *FORFEIT APPEALS / WHISTLEBLOWER STIPENDS — ${REGIONS[region].name}* · treasury ${fmt(treasury.balance)} · forfeit appeals by you ${n.forfeitAppeals} · stipends taken ${n.whistleStipends}\n` +
    (record
      ? `⚖️ Forfeited bond: ${record.regentName} lost ${record.forfeit} stones${record.appeal ? ' · appeal stands — citizens: .forfeitappeal vote refund|uphold' : ' — regent appeals: .forfeitappeal appeal'}\n`
      : 'No forfeited bond standing (.bondforfeit forfeit).\n') +
    (town.whistleblower
      ? `🔔 Whistleblower ${town.whistleblower}${whistleProtected(town, town.whistleblowerId) ? ` 🛡️ protected — daily stipend ${WHISTLE_STIPEND}: .forfeitappeal stipend` : ' — protection unclaimed: .bondforfeit protect'}\n`
      : '') +
    `Appeal a forfeit (half back, ${FORFEIT_APPEAL_VOTES} citizens): .forfeitappeal appeal · claim stipend (protected, daily): .forfeitappeal stipend`,
    ['.forfeitappeal stipend', '.bondforfeit']);
}, ['forfeitrefund', 'whistlestipend']);

// ── Reprieve bonds + dowry compound tiers ────────────────────────────────
cmd('reprievebond', 'Stable league reprieve bonds + dowry compound tiers', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'bond' || sub === 'stake') {
    const amount = parseInt(ctx.args[1]);
    if (!amount || amount < REPRIEVE_BOND_MIN)
      return R(`Usage: .reprievebond bond <stones ${REPRIEVE_BOND_MIN}+> — stake a bond on your reprieve. A relegated rider bonds before the race: .reprieve join`);
    if (!n.reprievePending)
      return R('🐎⬆️🕊️💎 Reprieve bonds stake on a pending reprieve. Relegation writes one: .playoffrelegation race');
    if (n.reprieveBond)
      return R(`🐎⬆️🕊️💎 Your ${n.reprieveBond}-stone reprieve bond already stands. Win the reprieve race and it returns +10%: .reprieve race`);
    if (j.stones < amount)
      return escrowGate(j, amount, `The reprieve bond`, '.reprievebond');
    j.stones -= amount; n.reprieveBond = amount; n.reprieveBonds++;
    return R(`🐎⬆️🕊️💎✨ *REPRIEVE BOND STAKED — ${ctx.u.name} bonds ${amount} stones on the reprieve* (+${n.reprievePending} league pts pending). Winning the reprieve playoff returns ${reprieveBondReturn(amount)} (+10% — .reprieve race composes the bond); losing forfeits half into the next reprieve pool. Enter and race: .reprieve join → .reprieve race`,
      ['.reprieve join', '.reprieve race']);
  }
  if (sub === 'dowry' || sub === 'tier') {
    const mine = w.dowryEscrows[ctx.from];
    const waiting = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
    const esc = mine || waiting;
    if (!esc)
      return R('🧎💍💰📈⬆️ No dowry escrow touches your house to tier up. Escrow and compound one: .leagueplayoff dowry escrow <stones> → .reprieve dowry compound');
    if (!esc.compound)
      return R(`🧎💍💰📈⬆️ The ${esc.amount}-stone escrow does not compound yet — tier 2 stands on compounding. Mark it: .reprieve dowry compound`);
    if ((esc.compoundTier || 1) >= 2)
      return R(`🧎💍💰📈⬆️ The ${esc.amount}-stone dowry already compounds at tier 2 (accrued ${dowryCompoundTierInterest(esc.amount, esc.at, 2)} stones, 1.5%/day cap 25% — release pays it: .leagueplayoff dowry release).`);
    esc.compoundTier = 2; n.dowryCompoundTiers++;
    return R(`🧎💍💰📈⬆️✨ *DOWRY COMPOUND TIER 2 — the ${esc.amount}-stone escrow from ${esc.fromHouse} to ${esc.toHouse} now compounds at 1.5% a day, capped 25%* (accrued ${dowryCompoundTierInterest(esc.amount, esc.at, 2)} stones vs ${dowryCompoundTierInterest(esc.amount, esc.at, 1)} at tier 1). Release pays the deeper interest into the dowry total household training reads: .leagueplayoff dowry release`,
      ['.leagueplayoff dowry release', '.reprieve dowry compound']);
  }
  return R(`🐎⬆️🕊️💎🧎💍💰📈⬆️ *REPRIEVE BONDS / DOWRY TIERS* — your ${n.leaguePts} league pts${n.reprievePending ? ` · 🕊️ reprieve pending +${n.reprievePending} pts` : ''}${n.reprieveBond ? ` · 💎 bond ${n.reprieveBond} standing (win returns ${reprieveBondReturn(n.reprieveBond)})` : ''} · bonds staked ${n.reprieveBonds} · dowry tiers raised ${n.dowryCompoundTiers}\n` +
    `Stake a reprieve bond (${REPRIEVE_BOND_MIN}+, win +10%): .reprievebond bond <stones> · raise a compound dowry to tier 2 (1.5%/day cap 25%): .reprievebond dowry tier`,
    ['.reprievebond bond 100', '.reprieve join']);
}, ['reprievestake', 'dowrytier']);

// ── Royalty-appeal precedents + master teaching lineages ─────────────────
cmd('royaltyprecedent', 'Patent royalty-appeal precedents + master teaching lineages', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'cite' || sub === 'precedent') {
    if (!w.royaltyAppealPrecedents.length)
      return R('☠️📜⚖️↩️📜 No royalty-appeal precedent stands to cite. An upheld royalty appeal writes one: .royaltyappeal appeal <patent>');
    const suited = Object.values(w.patents).some(pt => pt.owner === ctx.from
      && Object.keys(pt.royaltySuits || {}).length);
    if (!suited)
      return R('☠️📜⚖️↩️📜 Precedent citation discounts a sued holder\'s royalty appeal bond. A settled suit must stand under your patent first: .royaltysuit');
    // Wave 16 royalty-precedent royalties (.lineageschool).
    if (j.stones < ROYALTY_PRECEDENT_ROYALTY)
      return royaltyGate(j, ROYALTY_PRECEDENT_ROYALTY, 'Citing royalty precedent (royalty to its holder)', '.royaltyprecedent cite');
    j.stones -= ROYALTY_PRECEDENT_ROYALTY;
    const latestRoyalty = w.royaltyAppealPrecedents.at(-1);
    latestRoyalty.royaltyPool = (latestRoyalty.royaltyPool || 0)
      + ROYALTY_PRECEDENT_ROYALTY
      // Wave 17 royalty-royalty compounding (.royaltycompound).
      + (latestRoyalty.royaltyCompound
          ? royaltyCompoundGrowth(latestRoyalty.royaltyPool || 0) : 0);
    n.royaltyPrecedentCited = true; n.royaltyPrecedents++; n.fame += 2;
    return R(`☠️📜⚖️↩️📜✨ *ROYALTY-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.royaltyAppealPrecedents.length} upheld royalty appeal${w.royaltyAppealPrecedents.length === 1 ? '' : 's'}* (latest ${w.royaltyAppealPrecedents.at(-1).patent}). Your next royalty appeal bond falls by ${ROYALTY_PRECEDENT_DISCOUNT} a precedent, floored at half the damages (.royaltyappeal appeal composes the citation), fame +2.`,
      ['.royaltyappeal appeal', '.royaltysuit']);
  }
  if (sub === 'lineage' || sub === 'pass') {
    const strain = ctx.args.map(a => a.toLowerCase())
      .find(a => POISON_STRAINS[a]);
    const studentId = ctx.mentions[0];
    const student = studentId ? ctx.peace.db.users[studentId] : null;
    if (!strain || !student || studentId === ctx.from)
      return R('Usage: .royaltyprecedent lineage @student <' + Object.keys(POISON_STRAINS).join('|') + '> — pass your teaching lineage to a student of the strain');
    const variant = POISON_STRAINS[strain];
    const mine = n.vaccine.lineage?.[strain];
    if (!mine && !n.vaccine.masters?.[strain])
      return R(`💉🧬👑🎓🌿 You carry no ${variant[1]} lineage to pass. Be taught by a master (.royaltyappeal teach) or master the course (.royaltysuit master ${strain}) first.`);
    const sn = ensureNovel(student);
    if (!sn.vaccine.level)
      return R(`💉🧬👑🎓🌿 ${student.name} has no vaccine course to root a lineage in. Vaccinate first: .patentsuit vaccine`);
    sn.vaccine.lineage ??= {};
    if (sn.vaccine.lineage[strain])
      return R(`💉🧬👑🎓🌿 ${student.name} already stands in a ${variant[1]} lineage (depth ${sn.vaccine.lineage[strain].depth}, teacher ${sn.vaccine.lineage[strain].teacherName}).`);
    if (!spendEnergy(j, 10)) return energyWall(ctx, j, 10, 'Pass a lineage');
    const depth = (mine?.depth || 0) + 1;
    sn.vaccine.lineage[strain] = { teacher: ctx.from,
      teacherName: ctx.u.name, depth, at: Date.now() };
    n.teachingLineages++; n.fame += 3;
    w.chronicle2.unshift(`💉🧬👑🎓🌿 ${ctx.u.name} passed ${variant[1]} lineage to ${student.name}`);
    return R(`💉🧬👑🎓🌿✨ *TEACHING LINEAGE PASSED — ${student.name} joins ${ctx.u.name}'s ${variant[1]} lineage at depth ${depth}.* Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(sn, strain) * 100)}% total (+2% lineage — .poisoncraft strike composes it); they can teach (.royaltyappeal teach) and pass it deeper in turn, fame +3. Mastery becomes a family tree.`,
      ['.royaltyappeal teach', '.poisoncraft']);
  }
  const lineages = Object.entries(n.vaccine.lineage || {});
  return R(`☠️📜⚖️↩️📜💉🧬👑🎓🌿 *ROYALTY PRECEDENTS / TEACHING LINEAGES* — precedents on record ${w.royaltyAppealPrecedents.length} · cited by you ${n.royaltyPrecedents} · lineages passed ${n.teachingLineages} · your masteries ${Object.keys(n.vaccine.masters || {}).join(', ') || 'none'}${lineages.length ? ` · your lineages ${lineages.map(([id, l]) => `${id} depth ${l.depth} (${l.teacherName})`).join(', ')}` : ''}\n` +
    `Cite precedent (sued holders, bond -${ROYALTY_PRECEDENT_DISCOUNT} each): .royaltyprecedent cite · pass a lineage: .royaltyprecedent lineage @student <strain> · teach a variant: .royaltyappeal teach @student <strain>`,
    ['.royaltyprecedent cite', '.royaltyappeal teach']);
}, ['royaltylaw', 'teachinglineage']);

// ── Split-off reunions + seat-lending fees ───────────────────────────────
cmd('splitreunion', 'Pet syndicate split-off reunions + seat-lending fees', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'reunite' || sub === 'reunion' || sub === 'merge') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.owner === ctx.from && x.splitFrom);
    if (!lot)
      return R('Usage: .splitreunion reunite <splitLot#> — fold your split-off syndicate back into its parent. Splits: .syndicatesplit');
    if (lot.owner !== ctx.from)
      return R(`🐾🤝✂️↩️ Only the split-off founder (${lot.ownerName}) reunites syndicate #${lot.id}.`);
    const parent = w.studSyndicates.find(x => x.id === lot.splitFrom);
    if (!parent)
      return R(`🐾🤝✂️↩️ Syndicate #${lot.id}'s parent (#${lot.splitFrom || 'none'}) no longer stands — the split is its own house now.`);
    if (parent.members[ctx.from])
      return R(`🐾🤝✂️↩️ You already hold a seat in parent syndicate #${parent.id} again.`);
    for (const [id, name] of Object.entries(lot.members))
      if (!parent.members[id]) parent.members[id] = name;
    parent.dividendPool = (parent.dividendPool || 0) + (lot.dividendPool || 0);
    parent.hires = (parent.hires || 0) + (lot.hires || 0);
    parent.reinvested ??= {};
    for (const [id, weight] of Object.entries(lot.reinvested || {}))
      parent.reinvested[id] = (parent.reinvested[id] || 0) + weight;
    parent.price = Math.max(parent.price, lot.price);
    // Wave 16 reunion dividends (.reuniondividend) answer this.
    parent.reunited = true; parent.reunionDividendPaid = false;
    w.studSyndicates = w.studSyndicates.filter(x => x !== lot);
    n.syndicateReunions++; n.fame += 5;
    w.chronicle2.unshift(`🐾🤝✂️↩️ ${ctx.u.name} reunited syndicate #${lot.id} into #${parent.id}`);
    return R(`🐾🤝✂️↩️✨ *SYNDICATE REUNION — split-off #${lot.id} folds back into parent #${parent.id} (${parent.stud.name})!* Seats union to ${Object.keys(parent.members).length} shareholders, dividend pool ${parent.dividendPool}, hire price ${parent.price} — every hire split composes the reunited seats (.gen10syndicate hire), fame +5. Two circles, one blood again.`,
      ['.gen10syndicate hire ' + parent.id, '.syndicatesplit']);
  }
  if (sub === 'lendfee' || sub === 'fee' || sub === 'lend') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    const borrowerId = ctx.mentions[0];
    const borrower = borrowerId ? ctx.peace.db.users[borrowerId] : null;
    if (!lot || !borrower || borrowerId === ctx.from)
      return R('Usage: .splitreunion lendfee <syndicateLot#> @borrower — lend your seat for a 10% fee skimmed from the borrower split');
    if (!lot.members[ctx.from])
      return R(`🐾🤝🪑💎 You hold no seat in syndicate #${lot.id} to lend. Buy in: .gen10syndicate join ${lot.id}`);
    if (lot.members[borrowerId])
      return R(`🐾🤝🪑💎 ${borrower.name} already holds a seat in syndicate #${lot.id} — fee lending pays a non-member.`);
    lot.seatLoans ??= {};
    if (lot.seatLoans[ctx.from])
      return R(`🐾🤝🪑💎 Your seat in syndicate #${lot.id} already stands lent to ${lot.seatLoans[ctx.from].borrowerName} for the next hire.`);
    lot.seatLoans[ctx.from] = { borrower: borrowerId,
      borrowerName: borrower.name, fee: true, at: Date.now() };
    n.seatLoans++; n.fame += 2;
    return R(`🐾🤝🪑💎✨ *SEAT LENT FOR A FEE — ${ctx.u.name} lends their syndicate #${lot.id} seat (${lot.stud.name}, weight ×${syndicateWeightFor(lot, ctx.from)}) to ${borrower.name} for the next hire.* That hire's split pays ${borrower.name} minus a 10% lending fee skimmed back to ${ctx.u.name} (both syndicate hire paths compose the fee), then the seat returns, fame +2. Buyers: .gen10syndicate hire ${lot.id}`,
      ['.gen10syndicate hire ' + lot.id, '.syndicatesplit']);
  }
  const lots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🤝✂️↩️🪑💎 *SPLIT REUNIONS / LENDING FEES* — reunions by you ${n.syndicateReunions} · lending fees earned ${n.seatLendingFees} stones · seats lent ${n.seatLoans}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · ${Object.keys(l.members).length} shareholders · pool ${l.dividendPool || 0}${l.splitFrom ? ` · split from #${l.splitFrom} — reunite: .splitreunion reunite ${l.id}` : ''}${l.seatLoans?.[ctx.from] ? ` · 🪑 seat lent to ${l.seatLoans[ctx.from].borrowerName}${l.seatLoans[ctx.from].fee ? ' (10% fee)' : ''}` : ''}`).join('\n') + '\n'
      : 'You hold no syndicate seat. Pool blood: .gen10syndicate\n') +
    `Reunite a split-off into its parent: .splitreunion reunite <lot> · lend a seat for a 10% fee: .splitreunion lendfee <lot> @borrower`,
    ['.splitreunion reunite', '.syndicatesplit']);
}, ['reunion', 'lendingfee']);

// ── Synergy resonance + reinvestment yields ──────────────────────────────
cmd('synergyresonance', 'Hunter guild hall synergy resonance + reinvestment yields', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'resonate' || sub === 'resonance' || sub === 'wake') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼🔔 Synergy resonance is guild work. Join: .hunterguild join');
    const count = capstoneCount(hall);
    if ((hall.capstoneSynergyTier || 1) < 2 || count < CAPSTONE_SYNERGY_TIER2_FACILITIES)
      return R(`🎯🏛️👑🎼🔔 Resonance stands on a tier-2 synergy (all ${CAPSTONE_SYNERGY_TIER2_FACILITIES} capstones, +10%). Wake it first: .capstonesynergy synergy → .synergytier tier`);
    if (hall.capstoneResonance)
      return R(`🎯🏛️👑🎼🔔 The hall already resonates (${count} tier-3 facilities, +${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus — .vendettaboard claim composes it).`);
    hall.capstoneResonance = true;
    n.synergyResonances++; n.hunterPts += 8; w.hunterGuild.pts += 8;
    w.chronicle2.unshift('🎯🏛️👑🎼🔔 Guild hall synergy began to resonate');
    return R(`🎯🏛️👑🎼🔔✨ *SYNERGY RESONANCE — all ${count} tier-3 facilities resonate in the Lv${hall.level} guild hall!* Claimed hunts now bank +15% bond bonus (was +10% at tier 2 — .vendettaboard claim composes the resonance). Hunter standing +8. The chord learned to ring.`,
      ['.hallcapstone', '.synergytier']);
  }
  if (sub === 'yield' || sub === 'yields') {
    const stake = pool.contributors?.[ctx.from] || 0;
    const prior = pool.reinvestedBy?.[ctx.from] || 0;
    const filed = pool.solvencyReport;
    const totalStake = Object.values(pool.contributors || {})
      .reduce((a, b) => a + b, 0);
    const base = stake && filed?.grade === 'sound'
      ? poolSolvencyDividend(pool, w.bounties, stake, totalStake) : 0;
    return R(`🎯🛡️💎📈 *REINVESTMENT YIELDS* — your stake ${stake} · reinvestments ${prior} · yields earned ${n.reinvestmentYields} stones${base ? ` · next dividend ${base} + ${reinvestmentYield(base, prior)} yield` : ''}. A prior reinvestment yields +10% on the next dividend, drawn or folded (.capstonesynergy dividend / .synergytier reinvest compose it). Reinvest from a sound report: .synergytier reinvest`,
      ['.synergytier reinvest', '.capstonesynergy dividend']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼🔔🛡️💎📈 *SYNERGY RESONANCE / REINVESTMENT YIELDS* — hall Lv${hall.level}/5 · capstones ${capstoneCount(hall)}/${Object.keys(HALL_UPGRADES).length} · synergy ${hall.capstoneSynergy ? `tier ${hall.capstoneSynergyTier || 1}${hall.capstoneResonance ? ' 🔔 RESONATING' : ''} (+${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus)` : 'silent (.capstonesynergy synergy)'} · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)}) · your stake ${pool.contributors?.[ctx.from] || 0} · reinvestments ${pool.reinvestedBy?.[ctx.from] || 0} · yields earned ${n.reinvestmentYields}\n` +
    `Resonate a tier-2 synergy (+15%): .synergyresonance resonate · yield standing: .synergyresonance yield · reinvest: .synergytier reinvest`,
    ['.synergyresonance resonate', '.synergyresonance yield', '.synergytier']);
}, ['resonance', 'reinvestyield']);

// ── Renewal-sunset appeals + panel-precedent royalties ───────────────────
cmd('sunsetappeal', 'Heir-war renewal-sunset appeals + auth panel-precedent royalties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'appeal' || sub === 'restore') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️🔄📜🌇↩️ No live treaty to appeal a sunset of. Propose, renew, ratify and sunset peace first: .heirpact treaty propose → .renewalratify ratify → .renewalsunset sunset');
    if (!treaty.lastRenewalSunset || treaty.renewalRatified)
      return R('👑🌑🕊️🔄📜🌇↩️ No sunset renewal stands to appeal — the ratified renewal still holds or never fell. Sunset it first: .renewalsunset sunset');
    if (!n.heirFaction)
      return R('👑🌑🕊️🔄📜🌇↩️ Sunset appeals are succession-camp business. Join: .heirfaction join true|rival');
    treaty.sunsetAppealVotes ??= {};
    if (treaty.sunsetAppealVotes[n.heirFaction])
      return R(`👑🌑🕊️🔄📜🌇↩️ The ${HEIR_FACTIONS[n.heirFaction][1]} already appealed the sunset. The other camp seals the restoration: .sunsetappeal appeal`);
    treaty.sunsetAppealVotes[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    const camps = Object.keys(treaty.sunsetAppealVotes);
    if (camps.length < 2)
      return R(`👑🌑🕊️🔄📜🌇↩️🗳️ *RENEWAL-SUNSET APPEAL BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} moves to restore the sunset renewal* (1/2 camps). The ${HEIR_FACTIONS[n.heirFaction === 'true' ? 'rival' : 'true'][1]} answers to restore it: .sunsetappeal appeal`,
        ['.sunsetappeal appeal', '.renewalsunset']);
    treaty.until += treaty.lastRenewalSunset.extension;
    // Wave 16 sunset-appeal precedents (.sunsetprecedent): a
    // cited precedent restores a further day.
    if (treaty.sunsetPrecedentCited) {
      treaty.until += SUNSET_PRECEDENT_BONUS_DAYS * DAY;
      treaty.sunsetPrecedentCited = false;
    }
    treaty.renewalRatified = true;
    const appealVotes = treaty.sunsetAppealVotes;
    treaty.sunsetAppealVotes = {};
    treaty.lastRenewalSunset = null;
    for (const camp of camps) {
      const voter = ctx.peace.db.users[appealVotes[camp]?.by];
      if (voter) { const vn = ensureNovel(voter); vn.sunsetAppeals++; vn.fame += 3; }
    }
    // Wave 16: the upheld sunset appeal becomes precedent law.
    w.sunsetAppealPrecedents ??= [];
    w.sunsetAppealPrecedents.push({ trueName: treaty.trueName,
      rivalName: treaty.rivalName,
      trueBy: appealVotes.true?.by, rivalBy: appealVotes.rival?.by,
      at: Date.now() });
    w.chronicle2.unshift('👑🌑🕊️🔄📜🌇↩️ Heir-war treaty renewal restored on sunset appeal');
    return R(`👑🌑🕊️🔄📜🌇↩️✨ *RENEWAL-SUNSET APPEAL UPHELD — both camps restore the ratified renewal!* ${treaty.trueName} × ${treaty.rivalName} now holds until ${new Date(treaty.until).toDateString()}, breaches fine ${treatyFinePts(treaty)} camp pts again (.treatylaw enforce composes the restored fine), appellants fame +3. The crown that set rises.`,
      ['.heirpact', '.renewalratify']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.authPanelPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.candidate === ctx.from || x.candidateName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`🕊️🔏⚖️↩️📜💎 No panel-precedent royalties wait in your name. Citations of your panel law pay ${PANEL_PRECEDENT_ROYALTY} stones each into its pool: .renewalsunset precedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.panelRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`🕊️🔏⚖️↩️📜💎 ${ctx.u.name} claimed panel-precedent royalties`);
    return R(`🕊️🔏⚖️↩️📜💎✨ *PANEL-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited panel precedent${mine.length === 1 ? '' : 's'} (${PANEL_PRECEDENT_ROYALTY} a citation — .renewalsunset precedent cite composes the royalty), fame +2. Law that is cited pays its author.`,
      ['.renewalsunset precedent cite', '.treatyrenewal auth panel']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  const royalties = w.authPanelPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑🌑🕊️🔄📜🌇↩️🔏⚖️💎 *SUNSET APPEALS / PANEL ROYALTIES* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · sunset appeals by you ${n.sunsetAppeals} · panel royalties collected ${n.panelRoyalties} stones\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — ${treaty.renewalRatified ? '📜 renewal RATIFIED' : treaty.lastRenewalSunset ? '🌇 renewal SUNSET — appeal it: .sunsetappeal appeal' : 'renewal unratified'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    (royalties.length
      ? royalties.map(x => `📜 Panel law by ${x.candidateName} royalty pool ${x.royaltyPool} — candidate claims: .sunsetappeal royalty`).join('\n') + '\n'
      : '') +
    `Appeal a sunset (both camps restore): .sunsetappeal appeal · claim panel royalties: .sunsetappeal royalty`,
    ['.sunsetappeal appeal', '.sunsetappeal royalty', '.renewalsunset']);
}, ['sunsetrestore', 'panelroyalty']);
}
