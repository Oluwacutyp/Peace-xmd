// Novel wave-18 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryclaim, dissentclaim, lockroyalty, forfeitcompound, reprievecompound, royaltyclaim, reunionyield, resonancecompound, sunsetcompound.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave18(cmd, deps) {
  const { CLAIM_PRECEDENT_ROYALTY, FORFEIT_PRECEDENT_ROYALTY, LOCK_PRECEDENT_ROYALTY, PANEL_CLAIM_PRECEDENT_ROYALTY, POISON_STRAINS, R, REGALIA, REGIONS, RELEASE_PRECEDENT_ROYALTY, SCHOOL_COURSE_MAX, SUNSET_PRECEDENT_ROYALTY, ULTIMATE_CHARGE, YIELD_CLAIM_PRECEDENT_ROYALTY, buybackAuctionReserve, buybackAuctionRoyalty, capstoneSynergyRate, citedClaimBonusFor, compoundClaimBonusFor, endowmentYieldFor, energyWall, ensureJ, ensureNovel, escrowGate, fmt, foldSkimPool, noteCleansing, poisonResistanceFor, poolSolvencyGrade, poolSolvencyRatio, regaliaPower, reprievePoolReturnFor, reunionAuctionRoyalty, reunionYieldFor, royaltyAuctionDividend, royaltyAuctionShare, royaltyCompoundGrowth, royaltyGate, setBuybackAuctionNet, spendEnergy, world } = deps;
// ── Wave 18: forgery claims, dissent claims, lock royalties, ────
// forfeit compounding, reprieve compounding, royalty claims,
// reunion yields, resonance compounding, sunset compounding.
// Forgery-compound claims + buyback auctions, dissent-compound
// claims + claim-precedent royalties, lock-precedent royalties +
// reinvestment ultimates, forfeit-royalty compounding + endowment
// yields, reprieve-dividend compounding + release-precedent
// royalties, royalty-compound claims + school graduations,
// reunion-reinvestment dividends + royalty auctions, resonance-
// dividend compounding + yield-claim precedents, sunset-royalty
// compounding + panel-claim precedents. All composed into wave
// 1–17 state. VIP dormant, gear combat-only (races/raids/duels
// grade the body), body levels.

// ── Forgery-compound claims + buyback auctions ───────────────────────────
cmd('forgeryclaim', 'Provenance forgery-compound claims + buyback auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'claim' || sub === 'compoundclaim') {
    const mine = w.forgeryAppealPrecedents.filter(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    const pool = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!pool)
      return R('Usage: .forgeryclaim claim — claim a compound-marked forgery pool with its 10% compound bonus. Compound one: .forgerycompound compound');
    // Wave 19 forgery-claim precedents (.forgerylaw): a cited
    const bonus = compoundClaimBonusFor(pool,
      n.forgeryClaimPrecedentCited);
    n.forgeryClaimPrecedentCited = false;
    w.forgeryClaimPrecedents ??= [];
    w.forgeryClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool, bonus, at: Date.now() });
    for (const x of mine) x.royaltyPool = 0;
    j.stones += pool + bonus;
    n.forgeryCompoundClaims++; n.forgeryRoyalties += pool + bonus; n.fame += 2;
    w.chronicle2.unshift(`👑🏺📜💎📈💎 ${ctx.u.name} claimed a compound forgery pool`);
    return R(`👑🏺📜💎📈💎✨ *FORGERY-COMPOUND CLAIM — ${ctx.u.name} collects ${pool + bonus} stones* (${pool} pool + ${bonus} compound bonus at 10% — .forgerycompound compound grew it on every citation), fame +2. Forgery law left compounding pays twice.`,
      ['.forgerycompound compound', '.forgeryroyalty royalty']);
  }
  if (sub === 'auction' || sub === 'buyback') {
    const action = (ctx.args[1] || '').toLowerCase();
    const lotId = parseInt(ctx.args[2]);
    w.counterBidAuctionSales ??= [];
    const sale = w.counterBidAuctionSales.find(x => !lotId || x.lot === lotId);
    if (!sale || !['open', 'bid', 'close'].includes(action))
      return R('Usage: .forgeryclaim auction open|bid|close <lot#> [stones] — the counter-bid auction winner auctions the set back; reserve is the 110% buyback price. Sales: .forgerycompound');
    if (action === 'open') {
      if (sale.winner !== ctx.from)
        return R(`👑🏺🔨↩️🔨 Only the auction winner (${sale.winnerName}) opens a buyback auction on lot #${sale.lot}.`);
      if (sale.buybackAuction)
        return R(`👑🏺🔨↩️🔨 A buyback auction already stands on lot #${sale.lot} (reserve ${sale.buybackAuction.reserve}). Bid: .forgeryclaim auction bid ${sale.lot} <stones>`);
      if (!sale.pieces.every(id => n.regalia.includes(id)))
        return R('👑🏺🔨↩️🔨 You no longer hold the whole set — no buyback auction can open.');
      sale.buybackAuction = { opener: ctx.from, openerName: ctx.u.name,
        reserve: buybackAuctionReserve(sale.price), bid: 0,
        bidder: null, bidderName: null, at: Date.now() };
      n.buybackAuctions++; n.fame += 2;
      return R(`👑🏺🔨↩️🔨✨ *BUYBACK AUCTION OPEN — ${ctx.u.name} auctions ${sale.pieces.map(id => REGALIA[id][1]).join(' · ')} back* at a ${sale.buybackAuction.reserve}-stone reserve (110% of the ${sale.price}-stone counter-bid price). Bids escrow whole: .forgeryclaim auction bid ${sale.lot} <stones> · winner closes: .forgeryclaim auction close ${sale.lot}. The seller buying back is just the highest bid now.`,
        ['.forgeryclaim auction bid ' + sale.lot + ' ' + sale.buybackAuction.reserve, '.forgerycompound']);
    }
    const auction = sale.buybackAuction;
    if (!auction)
      return R(`👑🏺🔨↩️🔨 No buyback auction stands on lot #${sale.lot}. The winner opens one: .forgeryclaim auction open ${sale.lot}`);
    if (action === 'bid') {
      const amount = parseInt(ctx.args[3]);
      if (!amount)
        return R(`Usage: .forgeryclaim auction bid ${sale.lot} <stones> — reserve ${auction.reserve}`);
      if (auction.opener === ctx.from)
        return R('👑🏺🔨↩️🔨 No bidding on your own buyback auction.');
      const floor = auction.bid ? auction.bid + 1 : auction.reserve;
      if (amount < floor)
        return R(`👑🏺🔨↩️🔨 A buyback bid must clear ${floor} stones on lot #${sale.lot} (reserve ${auction.reserve}).`);
      const credit = auction.bidder === ctx.from ? auction.bid : 0;
      if (j.stones < amount - credit)
        return escrowGate(j, amount - credit, `The bid (escrows ${amount}${credit ? `, your ${credit} standing bid credited` : ''})`, '.forgeryclaim');
      if (auction.bidder && auction.bidder !== ctx.from) {
        const prev = ctx.peace.db.users[auction.bidder];
        if (prev) ensureJ(prev).stones += auction.bid;
      }
      j.stones -= amount - credit;
      auction.bid = amount; auction.bidder = ctx.from;
      auction.bidderName = ctx.u.name;
      n.fame += 2;
      return R(`👑🏺🔨↩️🔨 *BUYBACK BID — ${ctx.u.name} bids ${amount} stones* for the lot #${sale.lot} set (${sale.pieces.map(id => REGALIA[id][1]).join(' · ')}). ${auction.openerName} closes: .forgeryclaim auction close ${sale.lot}`,
        ['.forgeryclaim auction close ' + sale.lot]);
    }
    // close
    if (auction.opener !== ctx.from)
      return R(`👑🏺🔨↩️🔨 Only the opener (${auction.openerName}) closes the buyback auction on lot #${sale.lot}.`);
    if (!auction.bidder) {
      sale.buybackAuction = null;
      return R(`👑🏺🔨↩️🔨 The buyback auction on lot #${sale.lot} closes unbid — the set stays with ${ctx.u.name}. Direct buyback stands: .forgerycompound buyback ${sale.lot}`);
    }
    const buyer = ctx.peace.db.users[auction.bidder];
    if (!buyer) return R('👑🏺🔨↩️🔨 The high bidder has left Galaxy.');
    const bn = ensureNovel(buyer);
    const net = setBuybackAuctionNet(auction.bid);
    j.stones += net;
    n.regalia = n.regalia.filter(id => !sale.pieces.includes(id));
    bn.regalia ??= []; bn.relicProvenance ??= {};
    for (const id of sale.pieces) {
      if (!bn.regalia.includes(id)) bn.regalia.push(id);
      const chain = [...(n.relicProvenance?.[id] || [ctx.u.name])];
      if (chain.at(-1) !== auction.bidderName) chain.push(auction.bidderName);
      bn.relicProvenance[id] = chain;
    }
    const soldLot = sale.lot, soldPrice = auction.bid;
    // Wave 19 buyback-auction royalties (.forgerylaw): the 5%
    // skim pools for the original seller as a royalty.
    w.buybackRoyaltyPools ??= [];
    // Wave 20 buyback-royalty compounding (.buybackcompound): a
    // compound-marked skim pool grows 10% atop the new skim.
    const compoundSkim = w.buybackRoyaltyPools.find(x =>
      x.royaltyCompound && (x.seller === sale.seller
        || x.sellerName === sale.sellerName));
    if (compoundSkim)
      compoundSkim.royaltyPool = (compoundSkim.royaltyPool || 0)
        + buybackAuctionRoyalty(soldPrice)
        + royaltyCompoundGrowth(compoundSkim.royaltyPool || 0);
    else w.buybackRoyaltyPools.push({ seller: sale.seller,
      sellerName: sale.sellerName, lot: soldLot,
      royaltyPool: buybackAuctionRoyalty(soldPrice), at: Date.now() });
    w.counterBidAuctionSales = w.counterBidAuctionSales.filter(x => x !== sale);
    bn.buybackAuctions++; n.fame += 3; bn.fame += 3;
    w.chronicle2.unshift(`👑🏺🔨↩️🔨 ${auction.bidderName} won a buyback auction set`);
    return R(`👑🏺🔨↩️🔨✨ *BUYBACK AUCTION CLOSED — ${auction.bidderName} takes ${sale.pieces.map(id => REGALIA[id][1]).join(' · ')} whole at ${soldPrice} stones* (lot #${soldLot}; ${ctx.u.name} nets ${net} at 95%, provenance chains pass with every piece). Regalia power ${regaliaPower(bn)} — heir duels compose it, fame +3 both.`,
      ['.relicprovenance', '.forgerycompound']);
  }
  const royalties = w.forgeryAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑🏺📜💎📈💎🔨↩️ *FORGERY CLAIMS / BUYBACK AUCTIONS* — compound claims ${n.forgeryCompoundClaims} · buyback auctions ${n.buybackAuctions} · royalties collected ${n.forgeryRoyalties} stones\n` +
    (royalties.length
      ? royalties.map(x => `📜 ${x.holderName}'s ${REGALIA[x.piece][1]} law pool ${x.royaltyPool}${x.royaltyCompound ? ' 📈 compounding — claim with bonus: .forgeryclaim claim' : ''}`).join('\n') + '\n'
      : '') +
    ((w.counterBidAuctionSales || []).length
      ? w.counterBidAuctionSales.map(x => `🔨 Lot #${x.lot} held by ${x.winnerName} (sold ${x.price})${x.buybackAuction ? ` · buyback auction reserve ${x.buybackAuction.reserve}${x.buybackAuction.bid ? `, high bid ${x.buybackAuction.bid} by ${x.buybackAuction.bidderName}` : ''} — bid: .forgeryclaim auction bid ${x.lot} <stones>` : ` — winner opens: .forgeryclaim auction open ${x.lot}`}`).join('\n') + '\n'
      : '') +
    `Claim a compound forgery pool (+10% bonus): .forgeryclaim claim · auction a set back: .forgeryclaim auction open|bid|close <lot> [stones]`,
    ['.forgeryclaim claim', '.forgerycompound compound']);
}, ['forgeryclaimpool', 'setbuybackauction']);

// ── Dissent-compound claims + claim-precedent royalties ──────────────────
cmd('dissentclaim', 'Precedent dissent-compound claims + claim-precedent royalties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'claim' || sub === 'compoundclaim') {
    const mine = w.dissentAppealPrecedents.filter(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.dissenter === ctx.from || x.dissenterName === ctx.u.name));
    const pool = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!pool)
      return R('Usage: .dissentclaim claim — claim a compound-marked dissent pool with its 10% compound bonus. Compound one: .dissentcompound compound');
    // Wave 20 dissent-claim precedents (.claimbid): a cited
    const bonus = compoundClaimBonusFor(pool,
      n.dissentClaimPrecedentCited);
    n.dissentClaimPrecedentCited = false;
    w.dissentClaimPrecedents ??= [];
    w.dissentClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool, bonus, at: Date.now() });
    for (const x of mine) x.royaltyPool = 0;
    j.stones += pool + bonus;
    n.dissentCompoundClaims++; n.dissentRoyalties += pool + bonus; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️📜💎📈💎 ${ctx.u.name} claimed a compound dissent pool`);
    return R(`👑⚖️📜💎📈💎✨ *DISSENT-COMPOUND CLAIM — ${ctx.u.name} collects ${pool + bonus} stones* (${pool} pool + ${bonus} compound bonus at 10% — .dissentcompound compound grew it on every citation), fame +2. The minority opinion, compounded, pays twice.`,
      ['.dissentcompound compound', '.dissentroyalty royalty']);
  }
  if (sub === 'royalty' || sub === 'claimroyalty') {
    w.compoundClaimPrecedents ??= [];
    const mine = w.compoundClaimPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.appellant === ctx.from || x.appellantName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`👑⚖️⛓️📈📜💎 No claim-precedent royalties wait in your name. Citations of your compound-claim law pay ${CLAIM_PRECEDENT_ROYALTY} stones each into its pool: .dissentcompound precedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.claimPrecedentRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️⛓️📈📜💎 ${ctx.u.name} claimed claim-precedent royalties`);
    return R(`👑⚖️⛓️📈📜💎✨ *CLAIM-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited compound-claim precedent${mine.length === 1 ? '' : 's'} (${CLAIM_PRECEDENT_ROYALTY} a citation — .dissentcompound precedent cite composes the royalty), fame +2.`,
      ['.dissentcompound precedent cite', '.dissentroyalty compoundclaim']);
  }
  const royalties = w.dissentAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑⚖️📜💎📈💎⛓️ *DISSENT CLAIMS / CLAIM ROYALTIES* — compound claims ${n.dissentCompoundClaims} · claim royalties collected ${n.claimPrecedentRoyalties} stones · claim precedents on record ${(w.compoundClaimPrecedents || []).length}\n` +
    (royalties.length
      ? royalties.map(x => `📜 ${x.dissenterName}'s dissent law pool ${x.royaltyPool}${x.royaltyCompound ? ' 📈 compounding — claim with bonus: .dissentclaim claim' : ''}`).join('\n') + '\n'
      : '') +
    `Claim a compound dissent pool (+10% bonus): .dissentclaim claim · claim claim-precedent royalties: .dissentclaim royalty`,
    ['.dissentclaim claim', '.dissentcompound compound']);
}, ['dissentclaimpool', 'claimlawroyalty']);

// ── Lock-precedent royalties + reinvestment ultimates ────────────────────
cmd('lockroyalty', 'Raid lock-precedent royalties + reinvestment ultimates', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'royalty' || sub === 'claim') {
    w.lockBreakPrecedents ??= [];
    const mine = w.lockBreakPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.breaker === ctx.from || x.breakerName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`🏷️🌕🔒💥📜💎 No lock-precedent royalties wait in your name. Citations of your lock-break law pay ${LOCK_PRECEDENT_ROYALTY} stones each into its pool: .lockprecedent cite`);
    // Wave 20 lock-claim precedents (.ultimatelaw): a cited
    // precedent adds 15%; the claim writes law.
    const citedBonus = n.lockClaimPrecedentCited
      ? compoundClaimBonusFor(total, true) : 0;
    n.lockClaimPrecedentCited = false;
    w.lockClaimPrecedents ??= [];
    w.lockClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool: total, bonus: citedBonus,
      at: Date.now() });
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total + citedBonus;
    n.lockPrecedentRoyalties += total + citedBonus; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕🔒💥📜💎 ${ctx.u.name} claimed lock-precedent royalties`);
    return R(`🏷️🌕🔒💥📜💎✨ *LOCK-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total + citedBonus} stones*${citedBonus ? ` (${total} pool + ${citedBonus} cited lock-claim precedent bonus)` : ''} from ${mine.length} cited lock-break precedent${mine.length === 1 ? '' : 's'} (${LOCK_PRECEDENT_ROYALTY} a citation — .lockprecedent cite composes the royalty), fame +2. Broken seals keep paying their breaker.`,
      ['.lockprecedent cite', '.lockbreak break']);
  }
  if (sub === 'ultimate' || sub === 'prime' || sub === 'fold') {
    if (!raid) return R('🏷️🌟⛓️↩️🌟 No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined)
      return R('🏷️🌟⛓️↩️🌟 Only party members prime a reinvestment ultimate. Join: .guildraid join');
    if (raid.reinvestmentUltimate)
      return R(`🏷️🌟⛓️↩️🌟 A ${raid.reinvestmentUltimate}-link reinvestment ultimate already stands primed (+${Math.min(25, raid.reinvestmentUltimate * 5)}% — .raiddraft ultimate composes it).`);
    const chain = raid.comboChain || 0;
    if (!chain)
      return R('🏷️🌟⛓️↩️🌟 No combo chain stands to fold into an ultimate. Prime a combo and unleash an ultimate to build one: .curseoverride combo → .raiddraft ultimate');
    raid.comboChain = 0;
    // a cited precedent primes one link deeper.
    raid.reinvestmentUltimate = chain
      + (raid.reinvestmentUltimatePrecedentCited ? 1 : 0);
    raid.reinvestmentUltimatePrecedentCited = false;
    n.reinvestmentUltimates++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌟⛓️↩️🌟 ${ctx.u.name} primed a reinvestment ultimate`);
    return R(`🏷️🌟⛓️↩️🌟✨ *REINVESTMENT ULTIMATE PRIMED — ${ctx.u.name} folds the ${chain}-link chain into the next ultimate* (${raid.reinvestmentUltimate} links primed, +${Math.min(25, raid.reinvestmentUltimate * 5)}% damage at 5% a link; charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE} — .raiddraft ultimate composes the fold, the chain ends there), fame +2. Momentum, weaponised.`,
      ['.raiddraft ultimate', '.lockprecedent reinvest']);
  }
  return R(`🏷️🌕🔒💥📜💎🌟⛓️↩️ *LOCK ROYALTIES / REINVESTMENT ULTIMATES* — precedents on record ${(w.lockBreakPrecedents || []).length} · royalties collected ${n.lockPrecedentRoyalties} stones · ultimates primed ${n.reinvestmentUltimates}\n` +
    (raid?.draft
      ? `Draft: combo chain ${raid.comboChain || 0} link(s) · charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}${raid.reinvestmentUltimate ? ` · 🌟 reinvestment ultimate primed (${raid.reinvestmentUltimate} links)` : ''}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Claim lock royalties: .lockroyalty royalty · fold the chain into the next ultimate (+5%/link): .lockroyalty ultimate`,
    ['.lockroyalty royalty', '.lockprecedent cite']);
}, ['locklawroyalty', 'reinvestultimate']);

// ── Forfeit-royalty compounding + endowment yields ───────────────────────
cmd('forfeitcompound', 'Regent forfeit-royalty compounding + stipend endowment yields', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'compound' || sub === 'grow') {
    const mine = w.forfeitAppealPrecedents.find(x =>
      x.regent === ctx.from || x.regentName === ctx.u.name);
    if (!mine)
      return R('🏛️👑⚖️📜💎📈 Forfeit-royalty compounding marks your own forfeit law. Win a forfeit appeal first: .forfeitappeal appeal');
    if (mine.royaltyCompound)
      return R(`🏛️👑⚖️📜💎📈 Your forfeit pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.forfeitprecedent cite composes the growth). Claim: .forfeitroyalty royalty`);
    mine.royaltyCompound = true;
    n.forfeitRoyaltyCompounds++; n.fame += 2;
    return R(`🏛️👑⚖️📜💎📈✨ *FORFEIT-ROYALTY COMPOUNDING — ${ctx.u.name}'s forfeit pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${FORFEIT_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.forfeitprecedent cite composes it), fame +2. Claim: .forfeitroyalty royalty`,
      ['.forfeitprecedent cite', '.forfeitroyalty royalty']);
  }
  if (sub === 'yield' || sub === 'draw') {
    const endowedByMe = town.endowmentBy?.[ctx.from] || 0;
    if (!endowedByMe)
      return R('🏛️👑🔔💎🏦📈 Endowment yields pay the endowers. Endow the stipend fund first: .forfeitroyalty endow <stones>');
    const endowment = town.stipendEndowment || 0;
    if (endowment < 100)
      return R(`🏛️👑🔔💎🏦📈 The endowment (${endowment} stones) is too thin to yield. Yields stand on 100+ standing: .forfeitroyalty endow <stones>`);
    const today = new Date().toDateString();
    if (n.endowmentYieldAt === today)
      return R('🏛️👑🔔💎🏦📈 Today\'s endowment yield already paid. The fund yields again tomorrow.');
    // Wave 20 endowment-royalty compounding (.endowmentlaw): a
    // marked share yields +10% and the growth folds into it.
    const yieldCompound = !!town.endowmentRoyaltyCompoundBy?.[ctx.from];
    const basePayout = endowmentYieldFor(endowment, yieldCompound);
    // Wave 21 endowment-claim precedents (.forfeitbid): a cited
    const citedBonus = n.endowmentClaimPrecedentCited
      ? citedClaimBonusFor(basePayout) : 0;
    const payout = basePayout + citedBonus;
    if (treasury.balance < payout)
      return R(`🏛️👑🔔💎🏦📈 The treasury (${fmt(treasury.balance)}) cannot cover a ${payout}-stone endowment yield. Town income refills it.`);
    n.endowmentClaimPrecedentCited = false;
    w.endowmentClaimPrecedents ??= [];
    w.endowmentClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool: payout, bonus: citedBonus,
      at: Date.now() });
    treasury.balance -= payout;
    treasury.ledger.unshift(`🔔📈 Endowment yield ${payout} to ${ctx.u.name}`);
    j.stones += payout;
    if (yieldCompound) {
      const growth = basePayout - endowmentYieldFor(endowment);
      town.endowmentBy[ctx.from] = endowedByMe + growth;
      town.stipendEndowment = endowment + growth;
    }
    n.endowmentYieldAt = today;
    n.endowmentYields += payout; n.citizen.pts += 2; n.citizen.lifetime += 2; n.fame += 2;
    return R(`🏛️👑🔔💎🏦📈✨ *ENDOWMENT YIELD — ${REGIONS[region].name}'s ${endowment}-stone stipend endowment yields ${ctx.u.name} ${payout} stones* (5% of the standing fund, paid from the treasury — your ${endowedByMe} endowed stays at work behind the whistleblower stipend, .forfeitappeal stipend composes it), citizen pts +2, fame +2. Truth-telling, endowed, now yielding.`,
      ['.forfeitappeal stipend', '.forfeitroyalty endow 100']);
  }
  const royalties = w.forfeitAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`🏛️👑⚖️📜💎📈🔔🏦 *FORFEIT COMPOUNDING / ENDOWMENT YIELDS — ${REGIONS[region].name}* · precedents ${w.forfeitAppealPrecedents.length} · pools compounded by you ${n.forfeitRoyaltyCompounds} · stipend endowment ${town.stipendEndowment || 0} · yields taken ${n.endowmentYields} stones\n` +
    (royalties.length
      ? royalties.map(x => `📜 ${x.regentName}'s forfeit law pool ${x.royaltyPool}${x.royaltyCompound ? ' 📈 compounding' : ' — regent compounds: .forfeitcompound compound'}`).join('\n') + '\n'
      : '') +
    `Compound your forfeit pool: .forfeitcompound compound · draw an endowment yield (5%, daily): .forfeitcompound yield`,
    ['.forfeitcompound compound', '.forfeitroyalty royalty']);
}, ['forfeitgrow', 'endowmentyield']);

// ── Reprieve-dividend compounding + release-precedent royalties ──────────
cmd('reprievecompound', 'Stable league reprieve-dividend compounding + dowry-release royalties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'compound' || sub === 'grow') {
    const riderId = ctx.mentions[0];
    w.reprieveBondPools ??= {};
    const bondPool = riderId ? w.reprieveBondPools[riderId]
      : Object.values(w.reprieveBondPools)
          .find(bp => bp.contributors[ctx.from]);
    if (!bondPool)
      return R('Usage: .reprievecompound compound [@rider] — a backer compounds their dividend pool (+20% on a win). Pool first: .reprievepool pool @rider <stones>');
    if (!bondPool.contributors[ctx.from])
      return R(`🐎⬆️🕊️💎🤝📈📈 Only backers compound the pool behind ${bondPool.riderName}. Pool behind them: .reprievepool pool @rider <stones>`);
    if (bondPool.compound)
      return R(`🐎⬆️🕊️💎🤝📈📈 The pool behind ${bondPool.riderName} (${bondPool.total} stones) already compounds — a win returns +20% (.reprieve race composes it).`);
    bondPool.dividend = true;
    bondPool.compound = true;
    n.reprieveDividendCompounds++; n.fame += 2;
    return R(`🐎⬆️🕊️💎🤝📈📈✨ *REPRIEVE-DIVIDEND COMPOUNDING — the ${bondPool.total}-stone pool behind ${bondPool.riderName} now compounds its dividend*: a reprieve win returns every backer +20% instead of +15% (your ${bondPool.contributors[ctx.from]} → ${reprievePoolReturnFor(bondPool.contributors[ctx.from], true, true)} — .reprieve race composes the compounding), fame +2.`,
      ['.reprieve join', '.reprievepool']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    w.dowryReleasePrecedents ??= [];
    const mine = w.dowryReleasePrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.to === ctx.from || x.from === ctx.from
        || x.toName === ctx.u.name || x.fromName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`🧎💍💰📜💎 No release-precedent royalties wait for your house. Citations of your dowry-release law pay ${RELEASE_PRECEDENT_ROYALTY} stones each into its pool: .reprievedividend precedent cite`);
    // Wave 20 release-claim precedents (.releaselaw): a cited
    const citedBonus = n.releaseClaimPrecedentCited
      ? compoundClaimBonusFor(total, true) : 0;
    n.releaseClaimPrecedentCited = false;
    w.releaseClaimPrecedents ??= [];
    w.releaseClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool: total, bonus: citedBonus,
      at: Date.now() });
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total + citedBonus;
    n.releasePrecedentRoyalties += total + citedBonus; n.fame += 2;
    w.chronicle2.unshift(`🧎💍💰📜💎 ${ctx.u.name} claimed release-precedent royalties`);
    return R(`🧎💍💰📜💎✨ *RELEASE-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total + citedBonus} stones*${citedBonus ? ` (${total} pool + ${citedBonus} cited release-claim precedent bonus)` : ''} from ${mine.length} cited dowry-release precedent${mine.length === 1 ? '' : 's'} (${RELEASE_PRECEDENT_ROYALTY} a citation — .reprievedividend precedent cite composes the royalty), fame +2. Released dowries keep paying their houses.`,
      ['.reprievedividend precedent cite', '.leagueplayoff dowry release']);
  }
  return R(`🐎⬆️🕊️💎🤝📈📈🧎💍📜💎 *REPRIEVE COMPOUNDING / RELEASE ROYALTIES* — pools compounded by you ${n.reprieveDividendCompounds} · release precedents on record ${(w.dowryReleasePrecedents || []).length} · royalties collected ${n.releasePrecedentRoyalties} stones\n` +
    `Compound your dividend pool (+20% win): .reprievecompound compound [@rider] · claim release royalties: .reprievecompound royalty`,
    ['.reprievecompound compound', '.reprievedividend dividend']);
}, ['reprievegrow', 'releaseroyalty']);

// ── Royalty-compound claims + school graduations ─────────────────────────
cmd('royaltyclaim', 'Patent royalty-compound claims + lineage school graduations', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'claim' || sub === 'compoundclaim') {
    const mine = w.royaltyAppealPrecedents.filter(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    const pool = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!pool)
      return R('Usage: .royaltyclaim claim — claim a compound-marked royalty pool with its 10% compound bonus. Compound one: .royaltycompound compound');
    // Wave 19 royalty-claim precedents (.royaltyclaimlaw): a cited
    const bonus = compoundClaimBonusFor(pool,
      n.royaltyClaimPrecedentCited);
    n.royaltyClaimPrecedentCited = false;
    w.royaltyClaimPrecedents ??= [];
    w.royaltyClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool, bonus, at: Date.now() });
    for (const x of mine) x.royaltyPool = 0;
    j.stones += pool + bonus;
    n.royaltyCompoundClaims++; n.royaltyRoyalties += pool + bonus; n.fame += 2;
    w.chronicle2.unshift(`☠️📜⚖️💎📈💎 ${ctx.u.name} claimed a compound royalty pool`);
    return R(`☠️📜⚖️💎📈💎✨ *ROYALTY-COMPOUND CLAIM — ${ctx.u.name} collects ${pool + bonus} stones* (${pool} pool + ${bonus} compound bonus at 10% — .royaltycompound compound grew it on every citation), fame +2. Royalty law left compounding pays twice.`,
      ['.royaltycompound compound', '.lineageschool royalty']);
  }
  if (sub === 'graduate' || sub === 'graduation') {
    const strain = ctx.args.map(a => a.toLowerCase())
      .find(a => POISON_STRAINS[a]);
    if (!strain)
      return R('Usage: .royaltyclaim graduate <' + Object.keys(POISON_STRAINS).join('|') + '> — graduate a completed school course (+2% resistance)');
    const variant = POISON_STRAINS[strain];
    if (!n.vaccine.school?.[strain])
      return R(`💉🧬🏫🎓 Graduation stands on a school seat. Take one: .lineageschool school ${strain}`);
    const level = n.vaccine.schoolCourse?.[strain] || 0;
    if (level < SCHOOL_COURSE_MAX)
      return R(`💉🧬🏫🎓 Your ${variant[1]} course stands at ${level}/${SCHOOL_COURSE_MAX} — graduation needs the completed course: .royaltycompound course ${strain}`);
    n.vaccine.schoolGraduate ??= {};
    if (n.vaccine.schoolGraduate[strain])
      return R(`💉🧬🏫🎓 You already graduated ${n.vaccine.school[strain].founderName}'s ${variant[1]} school (resistance ${Math.round(poisonResistanceFor(n, strain) * 100)}% total — .poisoncraft strike composes it).`);
    if (!spendEnergy(j, 10)) return energyWall(ctx, j, 10, 'Graduate');
    n.vaccine.schoolGraduate[strain] = true;
    n.schoolGraduations++; n.fame += 5;
    const title = `${variant[1]} School Graduate`;
    if (!n.titles.includes(title)) n.titles.push(title);
    const cleansed = noteCleansing(n);
    return R(`💉🧬🏫🎓✨ *SCHOOL GRADUATION — ${ctx.u.name} graduates ${n.vaccine.school[strain].founderName}'s ${variant[1]} school* (course ${SCHOOL_COURSE_MAX}/${SCHOOL_COURSE_MAX} complete). Title earned: *${title}*. Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (+2% graduation — .poisoncraft strike composes it), fame +5.${cleansed}`,
      ['.lineageschool school ' + strain, '.poisoncraft']);
  }
  const royalties = w.royaltyAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`☠️📜⚖️💎📈💎💉🏫🎓 *ROYALTY CLAIMS / SCHOOL GRADUATIONS* — compound claims ${n.royaltyCompoundClaims} · graduations ${n.schoolGraduations} · royalties collected ${n.royaltyRoyalties} stones\n` +
    (royalties.length
      ? royalties.map(x => `📜 ${x.holderName}'s royalty law pool ${x.royaltyPool}${x.royaltyCompound ? ' 📈 compounding — claim with bonus: .royaltyclaim claim' : ''}`).join('\n') + '\n'
      : '') +
    `Claim a compound royalty pool (+10% bonus): .royaltyclaim claim · graduate a completed course: .royaltyclaim graduate <strain>`,
    ['.royaltyclaim claim', '.royaltycompound course venom']);
}, ['royaltyclaimpool', 'schoolgraduate']);

// ── Reunion-reinvestment dividends + royalty auctions ────────────────────
cmd('reunionyield', 'Pet syndicate reunion-reinvestment dividends + royalty auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'dividend' || sub === 'draw') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.members[ctx.from]
          && (x.reinvested?.[ctx.from] || 0) > 0);
    if (!lot)
      return R('Usage: .reunionyield dividend <syndicateLot#> — reinvested reunion weight pays a daily dividend. Reinvest first: .reunionreinvest reinvest <lot>');
    if (!lot.members[ctx.from])
      return R(`🐾🤝↩️💎📈 You hold no seat in syndicate #${lot.id}. Buy in: .gen10syndicate join ${lot.id}`);
    const reinvested = lot.reinvested?.[ctx.from] || 0;
    if (!reinvested)
      return R(`🐾🤝↩️💎📈 No reinvested weight stands in your name in syndicate #${lot.id}. Fold a reunion share: .reunionreinvest reinvest ${lot.id} → .reuniondividend dividend ${lot.id}`);
    const today = new Date().toDateString();
    lot.reunionYieldAt ??= {};
    if (lot.reunionYieldAt[ctx.from] === today)
      return R(`🐾🤝↩️💎📈 Today's reunion-reinvestment dividend on syndicate #${lot.id} already paid. Weight yields again tomorrow.`);
    // Wave 19 reunion-yield compounding (.reunioncompound): a
    // marked yield pays +10% and folds into reinvested weight.
    const yieldCompound = !!lot.reunionYieldCompoundBy?.[ctx.from];
    // Wave 20 reunion-claim precedents (.dividendcompound): a
    // cited precedent adds 10% to the yield claim.
    const citedBonus = n.reunionClaimPrecedentCited
      ? Math.floor(reunionYieldFor(reinvested, yieldCompound) * 0.1)
      : 0;
    const payout = reunionYieldFor(reinvested, yieldCompound)
      + citedBonus;
    if (payout < 1 || (lot.dividendPool || 0) < payout)
      return R(`🐾🤝↩️💎📈 The dividend pool (${lot.dividendPool || 0} stones) cannot cover a ${payout}-stone yield on your ${reinvested} reinvested weight. Hires fill it: .gen10syndicate hire ${lot.id}`);
    lot.dividendPool -= payout;
    n.reunionClaimPrecedentCited = false;
    w.reunionClaimPrecedents ??= [];
    w.reunionClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, lot: lot.id, amount: payout,
      at: Date.now() });
    if (yieldCompound) {
      lot.reinvested ??= {};
      lot.reinvested[ctx.from] = reinvested + payout;
    }
    lot.reunionYieldAt[ctx.from] = today;
    j.stones += payout;
    n.reunionReinvestmentDividends += payout; n.fame += 2;
    w.chronicle2.unshift(`🐾🤝↩️💎📈 Syndicate #${lot.id} paid a reunion-reinvestment dividend`);
    return R(`🐾🤝↩️💎📈✨ *REUNION-REINVESTMENT DIVIDEND — syndicate #${lot.id} (${lot.stud.name}) pays ${ctx.u.name} ${payout} stones* (10% of the ${reinvested} reinvested reunion weight${yieldCompound ? ` +10% compounding, folded into weight ${lot.reinvested[ctx.from]}` : ''}, daily; pool ${lot.dividendPool} — hire splits still read the weight, .gen10syndicate hire composes it), fame +2. Coming home, compounding, now yielding.`,
      ['.gen10syndicate hire ' + lot.id, '.reunionreinvest']);
  }
  if (sub === 'auction' || sub === 'royaltyauction') {
    const action = (ctx.args[1] || '').toLowerCase();
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[2]));
    if (!lot || !['open', 'bid', 'close'].includes(action))
      return R('Usage: .reunionyield auction open|bid|close <syndicateLot#> [stones] — auction the fee-royalty pool; the winning bid splits across seats');
    if (action === 'open') {
      if (!lot.members[ctx.from])
        return R(`🐾🤝🪑🔨💎🔨 You hold no seat in syndicate #${lot.id} to auction its royalties. Buy in: .gen10syndicate join ${lot.id}`);
      if (!(lot.feeRoyaltyPool > 0))
        return R(`🐾🤝🪑🔨💎🔨 Syndicate #${lot.id}'s fee-royalty pool stands empty. Fee auctions fill it: .reuniondividend auction open ${lot.id}`);
      if (lot.royaltyAuction)
        return R(`🐾🤝🪑🔨💎🔨 A royalty auction already stands on syndicate #${lot.id} (${lot.royaltyAuction.openerName}). Bid: .reunionyield auction bid ${lot.id} <stones>`);
      lot.royaltyAuction = { opener: ctx.from, openerName: ctx.u.name,
        pool: lot.feeRoyaltyPool, bid: 0, bidder: null,
        bidderName: null, at: Date.now() };
      n.royaltyAuctions++; n.fame += 2;
      return R(`🐾🤝🪑🔨💎🔨✨ *ROYALTY AUCTION OPEN — syndicate #${lot.id}'s ${lot.feeRoyaltyPool}-stone fee-royalty pool (${lot.stud.name}) stands for auction* by ${ctx.u.name}. Bids escrow whole: .reunionyield auction bid ${lot.id} <stones> · opener closes: .reunionyield auction close ${lot.id}. The winner takes the pool; the bid splits across every seat.`,
        ['.reunionyield auction bid ' + lot.id + ' ' + lot.feeRoyaltyPool, '.reunionreinvest royalty ' + lot.id]);
    }
    const auction = lot.royaltyAuction;
    if (!auction)
      return R(`🐾🤝🪑🔨💎🔨 No royalty auction stands on syndicate #${lot.id}. A seat holder opens one: .reunionyield auction open ${lot.id}`);
    if (action === 'bid') {
      const amount = parseInt(ctx.args[3]);
      if (!amount || amount < 1)
        return R(`Usage: .reunionyield auction bid ${lot.id} <stones> — pool ${auction.pool}`);
      if (auction.opener === ctx.from)
        return R('🐾🤝🪑🔨💎🔨 No bidding on your own royalty auction.');
      if (auction.bid && amount <= auction.bid)
        return R(`🐾🤝🪑🔨💎🔨 A royalty bid must beat the standing ${auction.bid} stones on syndicate #${lot.id}.`);
      const credit = auction.bidder === ctx.from ? auction.bid : 0;
      if (j.stones < amount - credit)
        return escrowGate(j, amount - credit, `The bid (escrows ${amount}${credit ? `, your ${credit} standing bid credited` : ''})`, '.reunionyield');
      if (auction.bidder && auction.bidder !== ctx.from) {
        const prev = ctx.peace.db.users[auction.bidder];
        if (prev) ensureJ(prev).stones += auction.bid;
      }
      j.stones -= amount - credit;
      auction.bid = amount; auction.bidder = ctx.from;
      auction.bidderName = ctx.u.name;
      n.fame += 2;
      return R(`🐾🤝🪑🔨💎🔨 *ROYALTY BID — ${ctx.u.name} bids ${amount} stones* for syndicate #${lot.id}'s ${auction.pool}-stone fee-royalty pool. ${auction.openerName} closes: .reunionyield auction close ${lot.id}`,
        ['.reunionyield auction close ' + lot.id]);
    }
    // close
    if (auction.opener !== ctx.from)
      return R(`🐾🤝🪑🔨💎🔨 Only the opener (${auction.openerName}) closes the royalty auction on syndicate #${lot.id}.`);
    if (!auction.bidder) {
      lot.royaltyAuction = null;
      return R(`🐾🤝🪑🔨💎🔨 The royalty auction on syndicate #${lot.id} closes unbid — the pool stays for seat holders: .reunionreinvest royalty ${lot.id}`);
    }
    const winner = ctx.peace.db.users[auction.bidder];
    if (!winner) return R('🐾🤝🪑🔨💎🔨 The high bidder has left Galaxy.');
    const members = Object.keys(lot.members);
    const share = royaltyAuctionShare(auction.bid, members.length);
    const remainder = auction.bid - share * members.length;
    const poolPaid = lot.feeRoyaltyPool || 0;
    lot.feeRoyaltyPool = 0;
    // Wave 19 royalty-auction dividends (.reunioncompound): 5%
    // atop the winning bid pools as a seat-holder dividend.
    lot.royaltyAuctionDividendPool = (lot.royaltyAuctionDividendPool || 0)
      + royaltyAuctionDividend(auction.bid);
    // Wave 21 reunion-auction royalties (.reunionbid): 5% atop the
    // winning bid pools for the opener as a royalty.
    w.reunionAuctionRoyaltyPools ??= [];
    foldSkimPool(w.reunionAuctionRoyaltyPools, auction.opener,
      auction.openerName, reunionAuctionRoyalty(auction.bid),
      { lot: lot.id });
    lot.royaltyAuction = null;
    ensureJ(winner).stones += poolPaid + remainder;
    for (const id of members) {
      const member = ctx.peace.db.users[id];
      if (member) ensureJ(member).stones += share;
    }
    const wn = ensureNovel(winner);
    wn.royaltyAuctions++; n.fame += 3; wn.fame += 3;
    w.chronicle2.unshift(`🐾🤝🪑🔨💎🔨 Syndicate #${lot.id} auctioned its royalty pool`);
    return R(`🐾🤝🪑🔨💎🔨✨ *ROYALTY AUCTION CLOSED — ${auction.bidderName} takes syndicate #${lot.id}'s ${poolPaid}-stone fee-royalty pool at ${auction.bid} stones*; the bid splits ${share} to each of ${members.length} seat holders${remainder ? ` (${remainder} remainder refunded)` : ''} — hire splits compose the seats as ever (.gen10syndicate hire ${lot.id}), fame +3 both.`,
      ['.reuniondividend auction open ' + lot.id, '.gen10syndicate hire ' + lot.id]);
  }
  const lots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🤝↩️💎📈🪑🔨💎 *REUNION YIELDS / ROYALTY AUCTIONS* — dividends taken ${n.reunionReinvestmentDividends} stones · royalty auctions ${n.royaltyAuctions}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · pool ${l.dividendPool || 0} · fee-royalty pool ${l.feeRoyaltyPool || 0} · your reinvested weight ${l.reinvested?.[ctx.from] || 0}${l.royaltyAuction ? ` · 🔨 royalty auction by ${l.royaltyAuction.openerName}` : ''}`).join('\n') + '\n'
      : 'You hold no syndicate seat. Pool blood: .gen10syndicate\n') +
    `Draw a reinvestment dividend (10% weight, daily): .reunionyield dividend <lot> · auction the royalty pool: .reunionyield auction open|bid|close <lot> [stones]`,
    ['.reunionyield dividend', '.reunionreinvest']);
}, ['reunionyielddividend', 'feeroyaltyauction']);

// ── Resonance-dividend compounding + yield-claim precedents ──────────────
cmd('resonancecompound', 'Hunter guild hall resonance-dividend compounding + yield-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'compound' || sub === 'grow') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼🔔💎📈 Resonance compounding is guild work. Join: .hunterguild join');
    if ((hall.capstoneResonanceTier || 1) < 2 || !hall.capstoneResonance)
      return R('🎯🏛️👑🎼🔔💎📈 Resonance compounding stands on tier-2 resonance. Deepen it: .synergyresonance resonate → .resonancetier tier');
    const stake = pool.contributors?.[ctx.from] || 0;
    if (!stake)
      return R('🎯🏛️👑🎼🔔💎📈 Only pool contributors compound resonance dividends. Fund the pool: .hallpool pool contribute <stones>');
    pool.resonanceCompoundBy ??= {};
    if (pool.resonanceCompoundBy[ctx.from])
      return R(`🎯🏛️👑🎼🔔💎📈 Your resonance dividend already compounds (stake ${stake} — each draw pays +10% and folds into stake: .resonancedividend dividend).`);
    pool.resonanceCompoundBy[ctx.from] = true;
    n.resonanceDividendCompounds++; n.hunterPts += 4; w.hunterGuild.pts += 4;
    return R(`🎯🏛️👑🎼🔔💎📈✨ *RESONANCE-DIVIDEND COMPOUNDING — ${ctx.u.name}'s resonance dividend now compounds* on the ${stake}-stone stake: each daily draw pays 5% +10% and folds the dividend into stake (.resonancedividend dividend composes the compounding; claim bonds still bank +${Math.round(capstoneSynergyRate(hall) * 100)}%). Standing +4. The chord reinvests in its contributors.`,
      ['.resonancedividend dividend', '.hallpool']);
  }
  if (sub === 'precedent' || sub === 'cite') {
    w.yieldClaimPrecedents ??= [];
    if (!w.yieldClaimPrecedents.length)
      return R('🎯🛡️💎📈💎📜 No yield-claim precedent stands to cite. A yield-compound claim writes one: .resonancedividend claim');
    if (!n.hunterGuild) return R('🎯🛡️💎📈💎📜 Yield-claim precedents are guild work. Join: .hunterguild join');
    const stake = pool.contributors?.[ctx.from] || 0;
    if (!stake || !pool.yieldCompoundBy?.[ctx.from])
      return R('🎯🛡️💎📈💎📜 Precedent citation deepens a standing compound yield. Compound it first: .resonancetier compound');
    if (j.stones < YIELD_CLAIM_PRECEDENT_ROYALTY)
      return royaltyGate(j, YIELD_CLAIM_PRECEDENT_ROYALTY, 'Citing yield-claim precedent (royalty to its holder)', '.resonancecompound precedent cite');
    j.stones -= YIELD_CLAIM_PRECEDENT_ROYALTY;
    const latestYield = w.yieldClaimPrecedents.at(-1);
    latestYield.royaltyPool = (latestYield.royaltyPool || 0)
      + YIELD_CLAIM_PRECEDENT_ROYALTY
      // Wave 19 yield-royalty compounding (.resonanceclaim).
      + (latestYield.royaltyCompound
          ? royaltyCompoundGrowth(latestYield.royaltyPool || 0) : 0);
    n.yieldClaimPrecedentCited = true;
    n.yieldClaimPrecedents++; n.hunterPts += 2; w.hunterGuild.pts += 2;
    return R(`🎯🛡️💎📈💎📜✨ *YIELD-CLAIM PRECEDENT CITED — ${ctx.u.name} cites ${w.yieldClaimPrecedents.length} yield-compound claim${w.yieldClaimPrecedents.length === 1 ? '' : 's'}* (latest ${latestYield.holderName}). Your next yield-compound claim pays a further +10% (.resonancedividend claim composes the citation). Standing +2.`,
      ['.resonancedividend claim', '.resonancetier compound']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    w.yieldClaimPrecedents ??= [];
    const mine = w.yieldClaimPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`🎯🛡️💎📈💎📜💎 No yield-claim royalties wait in your name. Citations of your yield-claim law pay ${YIELD_CLAIM_PRECEDENT_ROYALTY} stones each into its pool: .resonancecompound precedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.yieldClaimRoyalties += total;
    n.hunterPts += 2; w.hunterGuild.pts += 2;
    w.chronicle2.unshift(`🎯🛡️💎📈💎📜💎 ${ctx.u.name} claimed yield-claim royalties`);
    return R(`🎯🛡️💎📈💎📜💎✨ *YIELD-CLAIM ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited yield-claim precedent${mine.length === 1 ? '' : 's'} (${YIELD_CLAIM_PRECEDENT_ROYALTY} a citation — .resonancecompound precedent cite composes the royalty). Standing +2.`,
      ['.resonancecompound precedent cite', '.resonancedividend claim']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼🔔💎📈🛡️📜 *RESONANCE COMPOUNDING / YIELD PRECEDENTS* — hall Lv${hall.level}/5 · resonance ${hall.capstoneResonance ? `tier ${hall.capstoneResonanceTier || 1}` : 'silent'} · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)}) · your stake ${pool.contributors?.[ctx.from] || 0}${pool.resonanceCompoundBy?.[ctx.from] ? ' 📈 dividend compounding' : ''} · yield precedents on record ${(w.yieldClaimPrecedents || []).length}\n` +
    `Compound your resonance dividend (+10%, folds into stake): .resonancecompound compound · cite yield-claim precedent (+10% claim): .resonancecompound precedent cite · claim its royalties: .resonancecompound royalty`,
    ['.resonancecompound compound', '.resonancedividend dividend']);
}, ['resonancegrow', 'yieldprecedent']);

// ── Sunset-royalty compounding + panel-claim precedents ──────────────────
cmd('sunsetcompound', 'Heir-war sunset-royalty compounding + panel-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'compound' || sub === 'grow') {
    const mine = w.sunsetAppealPrecedents.find(x =>
      x.trueBy === ctx.from || x.rivalBy === ctx.from
      || x.trueName === ctx.u.name || x.rivalName === ctx.u.name);
    if (!mine)
      return R('👑🌑🕊️🌇📜💎📈 Sunset-royalty compounding marks your own sunset law. Win a sunset appeal first: .sunsetappeal appeal');
    if (mine.royaltyCompound)
      return R(`👑🌑🕊️🌇📜💎📈 Your sunset pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.sunsetprecedent cite composes the growth). Claim: .sunsetroyalty royalty`);
    mine.royaltyCompound = true;
    n.sunsetRoyaltyCompounds++; n.fame += 2;
    return R(`👑🌑🕊️🌇📜💎📈✨ *SUNSET-ROYALTY COMPOUNDING — ${ctx.u.name}'s sunset pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${SUNSET_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.sunsetprecedent cite composes it), fame +2. Claim: .sunsetroyalty royalty`,
      ['.sunsetprecedent cite', '.sunsetroyalty royalty']);
  }
  if (sub === 'precedent' || sub === 'cite') {
    w.panelClaimPrecedents ??= [];
    if (!w.panelClaimPrecedents.length)
      return R('🕊️🔏📜💎📈📜 No panel-claim precedent stands to cite. A panel-compound claim writes one: .sunsetroyalty compoundclaim');
    const mine = w.authPanelPrecedents.some(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.candidate === ctx.from || x.candidateName === ctx.u.name));
    if (!mine)
      return R('🕊️🔏📜💎📈📜 Precedent citation deepens a standing compound panel claim. Compound a panel pool first: .sunsetprecedent compound');
    if (j.stones < PANEL_CLAIM_PRECEDENT_ROYALTY)
      return royaltyGate(j, PANEL_CLAIM_PRECEDENT_ROYALTY, 'Citing panel-claim precedent (royalty to its candidate)', '.sunsetcompound precedent cite');
    j.stones -= PANEL_CLAIM_PRECEDENT_ROYALTY;
    const latestPanel = w.panelClaimPrecedents.at(-1);
    latestPanel.royaltyPool = (latestPanel.royaltyPool || 0)
      + PANEL_CLAIM_PRECEDENT_ROYALTY;
    n.panelClaimPrecedentCited = true;
    n.panelClaimPrecedents++; n.fame += 2;
    return R(`🕊️🔏📜💎📈📜✨ *PANEL-CLAIM PRECEDENT CITED — ${ctx.u.name} cites ${w.panelClaimPrecedents.length} panel-compound claim${w.panelClaimPrecedents.length === 1 ? '' : 's'}* (latest ${latestPanel.candidateName}). Your next panel-compound claim bonus rises to 15% (.sunsetroyalty compoundclaim composes the citation), fame +2.`,
      ['.sunsetroyalty compoundclaim', '.sunsetprecedent compound']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    w.panelClaimPrecedents ??= [];
    const mine = w.panelClaimPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.candidate === ctx.from || x.candidateName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`🕊️🔏📜💎📈📜💎 No panel-claim royalties wait in your name. Citations of your panel-claim law pay ${PANEL_CLAIM_PRECEDENT_ROYALTY} stones each into its pool: .sunsetcompound precedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.panelClaimRoyalties += total; n.panelRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`🕊️🔏📜💎📈📜💎 ${ctx.u.name} claimed panel-claim royalties`);
    return R(`🕊️🔏📜💎📈📜💎✨ *PANEL-CLAIM ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited panel-claim precedent${mine.length === 1 ? '' : 's'} (${PANEL_CLAIM_PRECEDENT_ROYALTY} a citation — .sunsetcompound precedent cite composes the royalty), fame +2.`,
      ['.sunsetcompound precedent cite', '.sunsetroyalty compoundclaim']);
  }
  const royalties = w.sunsetAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑🌑🕊️🌇📜💎📈🔏 *SUNSET COMPOUNDING / PANEL-CLAIM PRECEDENTS* — sunset precedents ${w.sunsetAppealPrecedents.length} · pools compounded by you ${n.sunsetRoyaltyCompounds} · panel-claim precedents on record ${(w.panelClaimPrecedents || []).length} · cited by you ${n.panelClaimPrecedents}\n` +
    (royalties.length
      ? royalties.map(x => `📜 Sunset law ${x.trueName} × ${x.rivalName} pool ${x.royaltyPool}${x.royaltyCompound ? ' 📈 compounding' : ' — camps compound: .sunsetcompound compound'}`).join('\n') + '\n'
      : '') +
    `Compound your sunset pool: .sunsetcompound compound · cite panel-claim precedent (bonus 15%): .sunsetcompound precedent cite · claim its royalties: .sunsetcompound royalty`,
    ['.sunsetcompound compound', '.sunsetroyalty royalty']);
}, ['sunsetgrow', 'panelclaimlaw']);
}
