// Novel wave-19 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerylaw, dissentbid, lockcompound, forfeitclaim, reprieveclaim, royaltyclaimlaw, reunioncompound, resonanceclaim, sunsetclaim.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave19(cmd, deps) {
  const { CLAIM_PRECEDENT_ROYALTY, FORGERY_CLAIM_PRECEDENT_ROYALTY, GRADUATION_COURSE_HERBS, GRADUATION_COURSE_MAX, LOCK_PRECEDENT_ROYALTY, POISON_STRAINS, R, REGIONS, REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY, RELEASE_PRECEDENT_ROYALTY, ROYALTY_CLAIM_PRECEDENT_ROYALTY, YIELD_CLAIM_PRECEDENT_ROYALTY, citedClaimBonusFor, claimAuctionRoyalty, claimRoyaltyCompoundGrowth, compoundClaimBonusFor, endowmentAuctionNet, energyWall, ensureJ, ensureNovel, escrowGate, foldSkimPool, noteCleansing, panelAuctionRoyalty, poisonResistanceFor, poolSolvencyGrade, poolSolvencyRatio, reprieveCompoundClaimFor, reprieveRoyaltyClaimFor, resonanceCompoundClaimFor, riteGate, royaltyCompoundGrowth, royaltyGate, royaltyPoolAuctionNet, spendEnergy, world } = deps;
// ── Wave 19: forgery law, dissent bids, lock compounding, ───────
// forfeit claims, reprieve claims, royalty law, reunion
// compounding, resonance claims, sunset claims.
// Forgery-claim precedents + buyback-auction royalties, dissent-
// claim compounding + claim-royalty auctions, lock-royalty
// compounding + reinvestment-ultimate precedents, forfeit-
// compound claims + endowment auctions, reprieve-compound claims
// + release-royalty compounding, royalty-claim precedents +
// graduation courses, reunion-yield compounding + royalty-
// auction dividends, resonance-compound claims + yield-royalty
// compounding, sunset-compound claims + panel-royalty auctions.
// All composed into wave 1–18 state. VIP dormant, gear

// ── Forgery-claim precedents + buyback-auction royalties ─────────────────
cmd('forgerylaw', 'Provenance forgery-claim precedents + buyback-auction royalties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'precedent' || sub === 'cite') {
    w.forgeryClaimPrecedents ??= [];
    if (!w.forgeryClaimPrecedents.length)
      return R('👑🏺📜💎📈📜 No forgery-claim precedent stands to cite. A forgery-compound claim writes one: .forgeryclaim claim');
    const mine = w.forgeryAppealPrecedents.some(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    if (!mine)
      return R('👑🏺📜💎📈📜 Precedent citation deepens a standing compound forgery claim. Compound a forgery pool first: .forgerycompound compound');
    if (j.stones < FORGERY_CLAIM_PRECEDENT_ROYALTY)
      return royaltyGate(j, FORGERY_CLAIM_PRECEDENT_ROYALTY, 'Citing forgery-claim precedent (royalty to its holder)', '.forgerylaw precedent cite');
    j.stones -= FORGERY_CLAIM_PRECEDENT_ROYALTY;
    const latest = w.forgeryClaimPrecedents.at(-1);
    latest.royaltyPool = (latest.royaltyPool || 0)
      + FORGERY_CLAIM_PRECEDENT_ROYALTY;
    n.forgeryClaimPrecedentCited = true;
    n.forgeryClaimPrecedents++; n.fame += 2;
    return R(`👑🏺📜💎📈📜✨ *FORGERY-CLAIM PRECEDENT CITED — ${ctx.u.name} cites ${w.forgeryClaimPrecedents.length} forgery-compound claim${w.forgeryClaimPrecedents.length === 1 ? '' : 's'}* (latest ${latest.holderName}). Your next forgery-compound claim bonus rises to 15% (.forgeryclaim claim composes the citation), fame +2.`,
      ['.forgeryclaim claim', '.forgerycompound compound']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    w.forgeryClaimPrecedents ??= []; w.buybackRoyaltyPools ??= [];
    const law = w.forgeryClaimPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    const skim = w.buybackRoyaltyPools.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.seller === ctx.from || x.sellerName === ctx.u.name));
    const total = [...law, ...skim]
      .reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`👑🏺📜💎📈🔨↩️💎 No forgery-claim or buyback-auction royalties wait in your name. Citations pay ${FORGERY_CLAIM_PRECEDENT_ROYALTY} each (.forgerylaw precedent cite); buyback auctions skim 5% for the original seller (.forgeryclaim auction close).`);
    // Wave 21 buyback-claim precedents (.forgerybid): a cited
    const citedBonus = n.buybackClaimPrecedentCited
      ? citedClaimBonusFor(total) : 0;
    n.buybackClaimPrecedentCited = false;
    w.buybackClaimPrecedents ??= [];
    w.buybackClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool: total, bonus: citedBonus,
      at: Date.now() });
    for (const x of [...law, ...skim]) x.royaltyPool = 0;
    j.stones += total + citedBonus;
    n.buybackAuctionRoyalties += total + citedBonus;
    n.forgeryRoyalties += total + citedBonus; n.fame += 2;
    w.chronicle2.unshift(`👑🏺📜💎📈🔨↩️💎 ${ctx.u.name} claimed forgery-law royalties`);
    return R(`👑🏺📜💎📈🔨↩️💎✨ *FORGERY-LAW ROYALTIES — ${ctx.u.name} collects ${total + citedBonus} stones*${citedBonus ? ` (${total} pool + ${citedBonus} cited buyback-claim bonus)` : ''} (${law.length} cited forgery-claim precedent${law.length === 1 ? '' : 's'} at ${FORGERY_CLAIM_PRECEDENT_ROYALTY} a citation + ${skim.length} buyback-auction skim${skim.length === 1 ? '' : 's'} at 5% — .forgeryclaim auction composes the royalty), fame +2. Provenance keeps paying its first owner.`,
      ['.forgerylaw precedent cite', '.forgeryclaim claim']);
  }
  return R(`👑🏺📜💎📈📜🔨↩️💎 *FORGERY LAW / BUYBACK ROYALTIES* — claim precedents on record ${(w.forgeryClaimPrecedents || []).length} · cited by you ${n.forgeryClaimPrecedents} · royalties collected ${n.buybackAuctionRoyalties} stones\n` +
    `Cite forgery-claim precedent (bonus 15%): .forgerylaw precedent cite · claim claim/buyback royalties: .forgerylaw royalty`,
    ['.forgerylaw precedent cite', '.forgeryclaim claim']);
}, ['forgeryclaimlaw', 'buybackroyalty']);

// ── Dissent-claim compounding + claim-royalty auctions ───────────────────
cmd('dissentbid', 'Precedent dissent-claim compounding + claim-royalty auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.compoundClaimPrecedents ??= [];
  if (sub === 'compound' || sub === 'grow') {
    const mine = w.compoundClaimPrecedents.find(x =>
      x.appellant === ctx.from || x.appellantName === ctx.u.name);
    if (!mine)
      return R('👑⚖️⛓️📈💎📈 Dissent-claim compounding marks your own compound-claim law. Claim a compound pool first: .dissentroyalty compoundclaim');
    if (mine.royaltyCompound)
      return R(`👑⚖️⛓️📈💎📈 Your claim pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.dissentcompound precedent cite composes the growth). Claim: .dissentclaim royalty`);
    mine.royaltyCompound = true;
    n.dissentClaimCompounds++; n.fame += 2;
    return R(`👑⚖️⛓️📈💎📈✨ *DISSENT-CLAIM COMPOUNDING — ${ctx.u.name}'s claim pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${CLAIM_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.dissentcompound precedent cite composes it), fame +2. Claim: .dissentclaim royalty · auction it: .dissentbid auction open`,
      ['.dissentcompound precedent cite', '.dissentclaim royalty']);
  }
  if (sub === 'auction' || sub === 'bid') {
    const action = (ctx.args[1] || '').toLowerCase();
    const law = w.compoundClaimPrecedents.find(x => x.royaltyAuction)
      || w.compoundClaimPrecedents.find(x => (x.royaltyPool || 0) > 0
          && (x.appellant === ctx.from || x.appellantName === ctx.u.name));
    if (!law || !['open', 'bid', 'close'].includes(action))
      return R('Usage: .dissentbid auction open|bid|close [stones] — the appellant auctions their claim-royalty pool; the winner takes the pool, the opener nets 95% of the bid. Royalties: .dissentclaim royalty');
    if (action === 'open') {
      if (law.appellant !== ctx.from && law.appellantName !== ctx.u.name)
        return R(`👑⚖️⛓️📈💎🔨 Only the appellant (${law.appellantName}) auctions this claim-royalty pool.`);
      if (!(law.royaltyPool > 0))
        return R('👑⚖️⛓️📈💎🔨 The claim-royalty pool stands empty. Citations fill it: .dissentcompound precedent cite');
      if (law.royaltyAuction)
        return R(`👑⚖️⛓️📈💎🔨 A claim-royalty auction already stands (${law.royaltyAuction.openerName}). Bid: .dissentbid auction bid <stones>`);
      law.royaltyAuction = { opener: ctx.from, openerName: ctx.u.name,
        pool: law.royaltyPool, bid: 0, bidder: null, bidderName: null,
        at: Date.now() };
      n.claimRoyaltyAuctions++; n.fame += 2;
      return R(`👑⚖️⛓️📈💎🔨✨ *CLAIM-ROYALTY AUCTION OPEN — ${ctx.u.name} auctions a ${law.royaltyPool}-stone claim-royalty pool*. Bids escrow whole: .dissentbid auction bid <stones> · opener closes: .dissentbid auction close. The winner takes the pool; the opener nets 95% of the bid.`,
        ['.dissentbid auction bid ' + law.royaltyPool, '.dissentclaim royalty']);
    }
    const auction = law.royaltyAuction;
    if (!auction)
      return R('👑⚖️⛓️📈💎🔨 No claim-royalty auction stands. The appellant opens one: .dissentbid auction open');
    if (action === 'bid') {
      const amount = parseInt(ctx.args[2]);
      if (!amount || amount < 1)
        return R(`Usage: .dissentbid auction bid <stones> — pool ${auction.pool}`);
      if (auction.opener === ctx.from)
        return R('👑⚖️⛓️📈💎🔨 No bidding on your own claim-royalty auction.');
      if (auction.bid && amount <= auction.bid)
        return R(`👑⚖️⛓️📈💎🔨 A claim-royalty bid must beat the standing ${auction.bid} stones.`);
      const credit = auction.bidder === ctx.from ? auction.bid : 0;
      if (j.stones < amount - credit)
        return escrowGate(j, amount - credit, `The bid (escrows ${amount}${credit ? `, your ${credit} standing bid credited` : ''})`, '.dissentbid');
      if (auction.bidder && auction.bidder !== ctx.from) {
        const prev = ctx.peace.db.users[auction.bidder];
        if (prev) ensureJ(prev).stones += auction.bid;
      }
      j.stones -= amount - credit;
      auction.bid = amount; auction.bidder = ctx.from;
      auction.bidderName = ctx.u.name; n.fame += 2;
      return R(`👑⚖️⛓️📈💎🔨 *CLAIM-ROYALTY BID — ${ctx.u.name} bids ${amount} stones* for the ${auction.pool}-stone claim-royalty pool. ${auction.openerName} closes: .dissentbid auction close`,
        ['.dissentbid auction close']);
    }
    if (auction.opener !== ctx.from)
      return R(`👑⚖️⛓️📈💎🔨 Only the opener (${auction.openerName}) closes the claim-royalty auction.`);
    if (!auction.bidder) {
      law.royaltyAuction = null;
      return R('👑⚖️⛓️📈💎🔨 The claim-royalty auction closes unbid — the pool stays for the appellant: .dissentclaim royalty');
    }
    const winner = ctx.peace.db.users[auction.bidder];
    if (!winner) return R('👑⚖️⛓️📈💎🔨 The high bidder has left Galaxy.');
    const net = royaltyPoolAuctionNet(auction.bid);
    const poolPaid = law.royaltyPool || 0;
    law.royaltyPool = 0; law.royaltyAuction = null;
    j.stones += net;
    ensureJ(winner).stones += poolPaid;
    // Wave 20 claim-auction royalties (.claimbid): the 5% skim
    // pools for the opener as a royalty.
    w.claimAuctionRoyaltyPools ??= [];
    // Wave 21 claim-royalty compounding (.dissentauction): a
    const compoundSkim = w.claimAuctionRoyaltyPools.find(x =>
      x.royaltyCompound && (x.holder === auction.opener
        || x.holderName === auction.openerName));
    if (compoundSkim)
      compoundSkim.royaltyPool = (compoundSkim.royaltyPool || 0)
        + claimAuctionRoyalty(auction.bid)
        + claimRoyaltyCompoundGrowth(compoundSkim.royaltyPool || 0);
    else w.claimAuctionRoyaltyPools.push({ holder: auction.opener,
      holderName: auction.openerName,
      royaltyPool: claimAuctionRoyalty(auction.bid),
      at: Date.now() });
    const wn = ensureNovel(winner);
    wn.claimRoyaltyAuctions++; n.fame += 3; wn.fame += 3;
    w.chronicle2.unshift(`👑⚖️⛓️📈💎🔨 ${auction.bidderName} won a claim-royalty auction`);
    return R(`👑⚖️⛓️📈💎🔨✨ *CLAIM-ROYALTY AUCTION CLOSED — ${auction.bidderName} takes the ${poolPaid}-stone claim-royalty pool at ${auction.bid} stones* (${ctx.u.name} nets ${net} at 95%), fame +3 both. The minority opinion, auctioned, still pays.`,
      ['.dissentcompound precedent cite', '.dissentclaim claim']);
  }
  return R(`👑⚖️⛓️📈💎📈🔨 *DISSENT-CLAIM COMPOUNDING / CLAIM-ROYALTY AUCTIONS* — pools compounded by you ${n.dissentClaimCompounds} · auctions ${n.claimRoyaltyAuctions} · claim precedents on record ${w.compoundClaimPrecedents.length}\n` +
    `Compound your claim pool: .dissentbid compound · auction a claim-royalty pool: .dissentbid auction open|bid|close [stones]`,
    ['.dissentbid compound', '.dissentclaim royalty']);
}, ['dissentclaimcompound', 'claimroyaltyauction']);

// ── Lock-royalty compounding + reinvestment-ultimate precedents ──────────
cmd('lockcompound', 'Raid lock-royalty compounding + reinvestment-ultimate precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  w.lockBreakPrecedents ??= []; w.reinvestmentUltimatePrecedents ??= [];
  if (sub === 'compound' || sub === 'grow') {
    const mine = w.lockBreakPrecedents.find(x =>
      x.breaker === ctx.from || x.breakerName === ctx.u.name);
    if (!mine)
      return R('🏷️🌕🔒💥📜💎📈 Lock-royalty compounding marks your own lock-break law. Break a lock first: .lockbreak break <id>');
    if (mine.royaltyCompound)
      return R(`🏷️🌕🔒💥📜💎📈 Your lock pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.lockprecedent cite composes the growth). Claim: .lockroyalty royalty`);
    mine.royaltyCompound = true;
    n.lockRoyaltyCompounds++; n.fame += 2;
    return R(`🏷️🌕🔒💥📜💎📈✨ *LOCK-ROYALTY COMPOUNDING — ${ctx.u.name}'s lock pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${LOCK_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.lockprecedent cite composes it), fame +2. Claim: .lockroyalty royalty`,
      ['.lockprecedent cite', '.lockroyalty royalty']);
  }
  if (sub === 'precedent' || sub === 'cite') {
    if (!w.reinvestmentUltimatePrecedents.length)
      return R('🏷️🌟⛓️↩️🌟📜 No reinvestment-ultimate precedent stands to cite. Unleashing a reinvestment ultimate writes one: .lockroyalty ultimate → .raiddraft ultimate');
    if (!raid) return R('🏷️🌟⛓️↩️🌟📜 No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined)
      return R('🏷️🌟⛓️↩️🌟📜 Only party members cite reinvestment-ultimate law. Join: .guildraid join');
    if (!(raid.comboChain || 0))
      return R('🏷️🌟⛓️↩️🌟📜 Precedent citation deepens a standing combo chain. Build one, then cite before priming: .lockroyalty ultimate');
    if (raid.reinvestmentUltimatePrecedentCited)
      return R('🏷️🌟⛓️↩️🌟📜 Reinvestment-ultimate precedent already cited — priming folds one link deeper: .lockroyalty ultimate');
    if (j.stones < REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY)
      return royaltyGate(j, REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY, 'Citing reinvestment-ultimate precedent (royalty to its holder)', '.lockcompound precedent cite');
    j.stones -= REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY;
    const latest = w.reinvestmentUltimatePrecedents.at(-1);
    latest.royaltyPool = (latest.royaltyPool || 0)
      + REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY
      // Wave 20 ultimate-royalty compounding (.ultimatelaw).
      + (latest.royaltyCompound
          ? royaltyCompoundGrowth(latest.royaltyPool || 0) : 0);
    raid.reinvestmentUltimatePrecedentCited = true;
    n.reinvestmentUltimatePrecedents++; n.fame += 2;
    return R(`🏷️🌟⛓️↩️🌟📜✨ *REINVESTMENT-ULTIMATE PRECEDENT CITED — ${ctx.u.name} cites ${w.reinvestmentUltimatePrecedents.length} reinvestment ultimate${w.reinvestmentUltimatePrecedents.length === 1 ? '' : 's'}* (latest ${latest.holderName}, ${latest.links} links). Priming now folds one link deeper (.lockroyalty ultimate composes the citation), fame +2.`,
      ['.lockroyalty ultimate', '.raiddraft ultimate']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.reinvestmentUltimatePrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`🏷️🌟⛓️↩️🌟📜💎 No reinvestment-ultimate royalties wait in your name. Citations pay ${REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY} each: .lockcompound precedent cite`);
    // Wave 21 ultimate-claim precedents (.lockbid): a cited
    const citedBonus = n.ultimateClaimPrecedentCited
      ? citedClaimBonusFor(total) : 0;
    n.ultimateClaimPrecedentCited = false;
    w.ultimateClaimPrecedents ??= [];
    w.ultimateClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool: total, bonus: citedBonus,
      at: Date.now() });
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total + citedBonus;
    n.lockPrecedentRoyalties += total + citedBonus; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌟⛓️↩️🌟📜💎 ${ctx.u.name} claimed reinvestment-ultimate royalties`);
    return R(`🏷️🌟⛓️↩️🌟📜💎✨ *REINVESTMENT-ULTIMATE ROYALTIES — ${ctx.u.name} collects ${total + citedBonus} stones*${citedBonus ? ` (${total} pool + ${citedBonus} cited ultimate-claim bonus)` : ''} from ${mine.length} cited reinvestment ultimate${mine.length === 1 ? '' : 's'} (${REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY} a citation — .lockcompound precedent cite composes the royalty), fame +2.`,
      ['.lockcompound precedent cite', '.lockroyalty ultimate']);
  }
  return R(`🏷️🌕🔒💥📜💎📈🌟📜 *LOCK COMPOUNDING / ULTIMATE PRECEDENTS* — pools compounded by you ${n.lockRoyaltyCompounds} · ultimate precedents on record ${w.reinvestmentUltimatePrecedents.length} · cited by you ${n.reinvestmentUltimatePrecedents}\n` +
    `Compound your lock pool: .lockcompound compound · cite ultimate precedent (+1 link primed): .lockcompound precedent cite · claim its royalties: .lockcompound royalty`,
    ['.lockcompound compound', '.lockroyalty royalty']);
}, ['lockgrow', 'ultimateprecedent']);

// ── Forfeit-compound claims + endowment auctions ─────────────────────────
cmd('forfeitclaim', 'Regent forfeit-compound claims + stipend endowment auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'claim' || sub === 'compoundclaim') {
    const mine = w.forfeitAppealPrecedents.filter(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.regent === ctx.from || x.regentName === ctx.u.name));
    const pool = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!pool)
      return R('Usage: .forfeitclaim claim — claim a compound-marked forfeit pool with its 10% compound bonus. Compound one: .forfeitcompound compound');
    // Wave 20 forfeit-claim precedents (.endowmentlaw): a cited
    const bonus = compoundClaimBonusFor(pool,
      n.forfeitClaimPrecedentCited);
    n.forfeitClaimPrecedentCited = false;
    w.forfeitClaimPrecedents ??= [];
    w.forfeitClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool, bonus, at: Date.now() });
    for (const x of mine) x.royaltyPool = 0;
    j.stones += pool + bonus;
    n.forfeitCompoundClaims++; n.forfeitRoyalties += pool + bonus; n.fame += 2;
    w.chronicle2.unshift(`🏛️👑⚖️📜💎📈💎 ${ctx.u.name} claimed a compound forfeit pool`);
    return R(`🏛️👑⚖️📜💎📈💎✨ *FORFEIT-COMPOUND CLAIM — ${ctx.u.name} collects ${pool + bonus} stones* (${pool} pool + ${bonus} compound bonus at 10% — .forfeitcompound compound grew it on every citation), fame +2. Forfeit law left compounding pays twice.`,
      ['.forfeitcompound compound', '.forfeitroyalty royalty']);
  }
  if (sub === 'auction' || sub === 'bid') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (!['open', 'bid', 'close'].includes(action))
      return R('Usage: .forfeitclaim auction open|bid|close [stones] — an endower auctions their endowed share (yield rights); the winner takes the share, the opener nets 95%, the skim returns to the treasury. Endow: .forfeitroyalty endow <stones>');
    if (action === 'open') {
      const share = town.endowmentBy?.[ctx.from] || 0;
      if (!share)
        return R('🏛️👑🔔💎🏦🔨 Endowment auctions stand on an endowed share. Endow first: .forfeitroyalty endow <stones>');
      if (town.endowmentAuction)
        return R(`🏛️👑🔔💎🏦🔨 An endowment auction already stands (${town.endowmentAuction.openerName}, share ${town.endowmentAuction.share}). Bid: .forfeitclaim auction bid <stones>`);
      town.endowmentAuction = { opener: ctx.from, openerName: ctx.u.name,
        share, bid: 0, bidder: null, bidderName: null, at: Date.now() };
      n.endowmentAuctions++; n.fame += 2;
      return R(`🏛️👑🔔💎🏦🔨✨ *ENDOWMENT AUCTION OPEN — ${ctx.u.name} auctions a ${share}-stone endowed share of ${REGIONS[region].name}'s stipend fund* (daily yield rights ride with it: .forfeitcompound yield). Bids escrow whole: .forfeitclaim auction bid <stones> · opener closes: .forfeitclaim auction close.`,
        ['.forfeitclaim auction bid ' + share, '.forfeitcompound yield']);
    }
    const auction = town.endowmentAuction;
    if (!auction)
      return R('🏛️👑🔔💎🏦🔨 No endowment auction stands in this town. An endower opens one: .forfeitclaim auction open');
    if (action === 'bid') {
      const amount = parseInt(ctx.args[2]);
      if (!amount || amount < 1)
        return R(`Usage: .forfeitclaim auction bid <stones> — share ${auction.share}`);
      if (auction.opener === ctx.from)
        return R('🏛️👑🔔💎🏦🔨 No bidding on your own endowment auction.');
      if (auction.bid && amount <= auction.bid)
        return R(`🏛️👑🔔💎🏦🔨 An endowment bid must beat the standing ${auction.bid} stones.`);
      const credit = auction.bidder === ctx.from ? auction.bid : 0;
      if (j.stones < amount - credit)
        return escrowGate(j, amount - credit, `The bid (escrows ${amount}${credit ? `, your ${credit} standing bid credited` : ''})`, '.forfeitclaim');
      if (auction.bidder && auction.bidder !== ctx.from) {
        const prev = ctx.peace.db.users[auction.bidder];
        if (prev) ensureJ(prev).stones += auction.bid;
      }
      j.stones -= amount - credit;
      auction.bid = amount; auction.bidder = ctx.from;
      auction.bidderName = ctx.u.name; n.fame += 2;
      return R(`🏛️👑🔔💎🏦🔨 *ENDOWMENT BID — ${ctx.u.name} bids ${amount} stones* for the ${auction.share}-stone endowed share. ${auction.openerName} closes: .forfeitclaim auction close`,
        ['.forfeitclaim auction close']);
    }
    if (auction.opener !== ctx.from)
      return R(`🏛️👑🔔💎🏦🔨 Only the opener (${auction.openerName}) closes the endowment auction.`);
    if (!auction.bidder) {
      town.endowmentAuction = null;
      return R('🏛️👑🔔💎🏦🔨 The endowment auction closes unbid — the share stays endowed in your name: .forfeitcompound yield');
    }
    const winner = ctx.peace.db.users[auction.bidder];
    if (!winner) return R('🏛️👑🔔💎🏦🔨 The high bidder has left Galaxy.');
    if ((town.endowmentBy?.[ctx.from] || 0) < auction.share)
      return R('🏛️👑🔔💎🏦🔨 Your endowed share no longer stands whole — the auction cannot close.');
    const net = endowmentAuctionNet(auction.bid);
    const skim = auction.bid - net;
    town.endowmentBy[ctx.from] -= auction.share;
    town.endowmentBy[auction.bidder] =
      (town.endowmentBy[auction.bidder] || 0) + auction.share;
    town.endowmentAuction = null;
    j.stones += net;
    treasury.balance += skim;
    treasury.ledger.unshift(`🔔🔨 Endowment auction skim ${skim}`);
    const wn = ensureNovel(winner);
    wn.endowmentAuctions++; n.fame += 3; wn.fame += 3;
    w.chronicle2.unshift(`🏛️👑🔔💎🏦🔨 ${auction.bidderName} won an endowment auction share`);
    return R(`🏛️👑🔔💎🏦🔨✨ *ENDOWMENT AUCTION CLOSED — ${auction.bidderName} takes the ${auction.share}-stone endowed share at ${auction.bid} stones* (${ctx.u.name} nets ${net} at 95%, ${skim} skim returns to the treasury; the fund itself stays ${town.stipendEndowment || 0} behind the stipend — .forfeitcompound yield composes the share), fame +3 both.`,
      ['.forfeitcompound yield', '.forfeitappeal stipend']);
  }
  return R(`🏛️👑⚖️📜💎📈💎🔔🏦🔨 *FORFEIT CLAIMS / ENDOWMENT AUCTIONS — ${REGIONS[region].name}* · compound claims ${n.forfeitCompoundClaims} · auctions ${n.endowmentAuctions} · stipend endowment ${town.stipendEndowment || 0} · your share ${town.endowmentBy?.[ctx.from] || 0}\n` +
    `Claim a compound forfeit pool (+10% bonus): .forfeitclaim claim · auction your endowed share: .forfeitclaim auction open|bid|close [stones]`,
    ['.forfeitclaim claim', '.forfeitcompound compound']);
}, ['forfeitclaimpool', 'endowmentauction']);

// ── Reprieve-compound claims + release-royalty compounding ───────────────
cmd('reprieveclaim', 'Stable league reprieve-compound claims + dowry-release royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'claim' || sub === 'compoundclaim') {
    const riderId = ctx.mentions[0];
    w.reprieveBondPools ??= {};
    const bondPool = riderId ? w.reprieveBondPools[riderId]
      : Object.values(w.reprieveBondPools)
          .find(bp => bp.compound && bp.contributors[ctx.from]);
    if (!bondPool || !bondPool.compound || !bondPool.contributors[ctx.from])
      return R('Usage: .reprieveclaim claim [@rider] — a backer settles their compound share early at +10%, surrendering the +20% race return. Compound one: .reprievecompound compound');
    const amount = bondPool.contributors[ctx.from];
    // Wave 21 reprieve-claim precedents (.reprievelaw): a cited
    // precedent adds 15% of the share; the claim writes law.
    const citedBonus = n.reprieveClaimPrecedentCited
      ? citedClaimBonusFor(amount) : 0;
    n.reprieveClaimPrecedentCited = false;
    w.reprieveClaimPrecedents ??= [];
    w.reprieveClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool: amount, bonus: citedBonus,
      at: Date.now() });
    const payout = (bondPool.royaltyCompound
      ? reprieveRoyaltyClaimFor(amount)
      : reprieveCompoundClaimFor(amount)) + citedBonus;
    delete bondPool.contributors[ctx.from];
    bondPool.total -= amount;
    if (bondPool.total <= 0) {
      const key = Object.keys(w.reprieveBondPools)
        .find(k => w.reprieveBondPools[k] === bondPool);
      if (key) delete w.reprieveBondPools[key];
    }
    j.stones += payout;
    n.reprieveCompoundClaims++; n.fame += 2;
    w.chronicle2.unshift(`🐎⬆️🕊️💎🤝📈💎 ${ctx.u.name} settled a compound reprieve share`);
    return R(`🐎⬆️🕊️💎🤝📈💎✨ *REPRIEVE-COMPOUND CLAIM — ${ctx.u.name} settles a ${amount}-stone compound share behind ${bondPool.riderName} early for ${payout} stones* (+10% now instead of +20% on a win — .reprieve race composes what remains of the pool, ${Math.max(0, bondPool.total)} stones), fame +2. Certainty, compounded, cashed.`,
      ['.reprieve join', '.reprievecompound compound']);
  }
  if (sub === 'compound' || sub === 'grow') {
    w.dowryReleasePrecedents ??= [];
    const mine = w.dowryReleasePrecedents.find(x =>
      x.to === ctx.from || x.from === ctx.from
      || x.toName === ctx.u.name || x.fromName === ctx.u.name);
    if (!mine)
      return R('🧎💍💰📜💎📈 Release-royalty compounding marks your own dowry-release law. Release a dowry first: .leagueplayoff dowry release');
    if (mine.royaltyCompound)
      return R(`🧎💍💰📜💎📈 Your release pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.reprievedividend precedent cite composes the growth). Claim: .reprievecompound royalty`);
    mine.royaltyCompound = true;
    n.releaseRoyaltyCompounds++; n.fame += 2;
    return R(`🧎💍💰📜💎📈✨ *RELEASE-ROYALTY COMPOUNDING — ${ctx.u.name}'s release pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${RELEASE_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.reprievedividend precedent cite composes it), fame +2. Claim: .reprievecompound royalty`,
      ['.reprievedividend precedent cite', '.reprievecompound royalty']);
  }
  return R(`🐎⬆️🕊️💎🤝📈💎🧎💍📜💎📈 *REPRIEVE CLAIMS / RELEASE COMPOUNDING* — shares settled by you ${n.reprieveCompoundClaims} · pools compounded by you ${n.releaseRoyaltyCompounds} · release precedents on record ${(w.dowryReleasePrecedents || []).length}\n` +
    `Settle a compound share early (+10%): .reprieveclaim claim [@rider] · compound your release pool: .reprieveclaim compound`,
    ['.reprieveclaim claim', '.reprievecompound compound']);
}, ['reprieveclaimpool', 'releasegrow']);

// ── Royalty-claim precedents + graduation courses ────────────────────────
cmd('royaltyclaimlaw', 'Patent royalty-claim precedents + lineage school graduation courses', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'precedent' || sub === 'cite') {
    w.royaltyClaimPrecedents ??= [];
    if (!w.royaltyClaimPrecedents.length)
      return R('☠️📜⚖️💎📈📜 No royalty-claim precedent stands to cite. A royalty-compound claim writes one: .royaltyclaim claim');
    const mine = w.royaltyAppealPrecedents.some(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    if (!mine)
      return R('☠️📜⚖️💎📈📜 Precedent citation deepens a standing compound royalty claim. Compound a royalty pool first: .royaltycompound compound');
    if (j.stones < ROYALTY_CLAIM_PRECEDENT_ROYALTY)
      return royaltyGate(j, ROYALTY_CLAIM_PRECEDENT_ROYALTY, 'Citing royalty-claim precedent (royalty to its holder)', '.royaltyclaimlaw precedent cite');
    j.stones -= ROYALTY_CLAIM_PRECEDENT_ROYALTY;
    const latest = w.royaltyClaimPrecedents.at(-1);
    latest.royaltyPool = (latest.royaltyPool || 0)
      + ROYALTY_CLAIM_PRECEDENT_ROYALTY;
    n.royaltyClaimPrecedentCited = true;
    n.royaltyClaimPrecedents++; n.fame += 2;
    return R(`☠️📜⚖️💎📈📜✨ *ROYALTY-CLAIM PRECEDENT CITED — ${ctx.u.name} cites ${w.royaltyClaimPrecedents.length} royalty-compound claim${w.royaltyClaimPrecedents.length === 1 ? '' : 's'}* (latest ${latest.holderName}). Your next royalty-compound claim bonus rises to 15% (.royaltyclaim claim composes the citation), fame +2.`,
      ['.royaltyclaim claim', '.royaltycompound compound']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    w.royaltyClaimPrecedents ??= [];
    const mine = w.royaltyClaimPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`☠️📜⚖️💎📈📜💎 No royalty-claim royalties wait in your name. Citations pay ${ROYALTY_CLAIM_PRECEDENT_ROYALTY} each: .royaltyclaimlaw precedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.royaltyRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`☠️📜⚖️💎📈📜💎 ${ctx.u.name} claimed royalty-claim royalties`);
    return R(`☠️📜⚖️💎📈📜💎✨ *ROYALTY-CLAIM ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited royalty-claim precedent${mine.length === 1 ? '' : 's'} (${ROYALTY_CLAIM_PRECEDENT_ROYALTY} a citation — .royaltyclaimlaw precedent cite composes the royalty), fame +2.`,
      ['.royaltyclaimlaw precedent cite', '.royaltyclaim claim']);
  }
  if (sub === 'course' || sub === 'study') {
    const strain = ctx.args.map(a => a.toLowerCase())
      .find(a => POISON_STRAINS[a]);
    if (!strain)
      return R('Usage: .royaltyclaimlaw course <' + Object.keys(POISON_STRAINS).join('|') + '> — a school graduate studies a graduation course level (+1% resistance a level, max 3)');
    const variant = POISON_STRAINS[strain];
    if (!n.vaccine.schoolGraduate?.[strain])
      return R(`💉🧬🏫🎓📚 Graduation courses stand on a graduation. Graduate first: .royaltyclaim graduate ${strain}`);
    n.vaccine.graduationCourse ??= {};
    const level = n.vaccine.graduationCourse[strain] || 0;
    if (level >= GRADUATION_COURSE_MAX)
      return R(`💉🧬🏫🎓📚 Your ${variant[1]} graduation course stands complete (${GRADUATION_COURSE_MAX}/${GRADUATION_COURSE_MAX}; resistance ${Math.round(poisonResistanceFor(n, strain) * 100)}% total — .poisoncraft strike composes it).`);
    if (j.mats.herbs < GRADUATION_COURSE_HERBS)
      return riteGate(j, `A ${variant[1]} graduation course`, `.royaltyclaimlaw course ${strain}`, [
      { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: GRADUATION_COURSE_HERBS }], n);
    if (!spendEnergy(j, 10)) return energyWall(ctx, j, 10, 'Study');
    j.mats.herbs -= GRADUATION_COURSE_HERBS;
    // Wave 20 graduation-course precedents (.graduationlaw): a
    // cited precedent grants a further course level; studying
    // writes law for the next graduate.
    const newLevel = Math.min(GRADUATION_COURSE_MAX,
      level + 1 + (n.graduationCoursePrecedentCited ? 1 : 0));
    n.graduationCoursePrecedentCited = false;
    n.vaccine.graduationCourse[strain] = newLevel;
    w.graduationCoursePrecedents ??= [];
    w.graduationCoursePrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, strain, level: newLevel,
      at: Date.now() });
    n.impurity = Math.min(150, n.impurity + 2);
    n.graduationCourses++; n.fame += 2;
    const cleansed = noteCleansing(n);
    return R(`💉🧬🏫🎓📚✨ *GRADUATION COURSE — ${ctx.u.name} completes ${variant[1]} graduation course level ${newLevel}/${GRADUATION_COURSE_MAX}* (herbs -${GRADUATION_COURSE_HERBS}, impurity +2). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (+1% a course level — .poisoncraft strike composes it), fame +2.${cleansed}`,
      ['.royaltyclaim graduate ' + strain, '.poisoncraft']);
  }
  return R(`☠️📜⚖️💎📈📜💉🏫🎓📚 *ROYALTY LAW / GRADUATION COURSES* — claim precedents on record ${(w.royaltyClaimPrecedents || []).length} · cited by you ${n.royaltyClaimPrecedents} · graduation courses studied ${n.graduationCourses}\n` +
    `Cite royalty-claim precedent (bonus 15%): .royaltyclaimlaw precedent cite · claim its royalties: .royaltyclaimlaw royalty · study a graduation course: .royaltyclaimlaw course <strain>`,
    ['.royaltyclaimlaw precedent cite', '.royaltyclaim claim']);
}, ['royaltylawclaim', 'graduationcourse']);

// ── Reunion-yield compounding + royalty-auction dividends ────────────────
cmd('reunioncompound', 'Pet syndicate reunion-yield compounding + royalty-auction dividends', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'compound' || sub === 'grow') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.members[ctx.from]
          && (x.reinvested?.[ctx.from] || 0) > 0);
    if (!lot)
      return R('Usage: .reunioncompound compound <syndicateLot#> — mark your reunion yield compounding (+10%, folds into weight). Reinvest first: .reunionreinvest reinvest <lot>');
    if (!lot.members[ctx.from])
      return R(`🐾🤝↩️💎📈📈 You hold no seat in syndicate #${lot.id}. Buy in: .gen10syndicate join ${lot.id}`);
    if (!(lot.reinvested?.[ctx.from] > 0))
      return R(`🐾🤝↩️💎📈📈 No reinvested weight stands in your name in syndicate #${lot.id} to compound. Fold a reunion share: .reunionreinvest reinvest ${lot.id}`);
    lot.reunionYieldCompoundBy ??= {};
    if (lot.reunionYieldCompoundBy[ctx.from])
      return R(`🐾🤝↩️💎📈📈 Your reunion yield in syndicate #${lot.id} already compounds (weight ${lot.reinvested[ctx.from]} — each draw pays +10% and folds into weight: .reunionyield dividend ${lot.id}).`);
    lot.reunionYieldCompoundBy[ctx.from] = true;
    n.reunionYieldCompounds++; n.fame += 2;
    return R(`🐾🤝↩️💎📈📈✨ *REUNION-YIELD COMPOUNDING — ${ctx.u.name}'s reunion yield in syndicate #${lot.id} (${lot.stud.name}) now compounds* on ${lot.reinvested[ctx.from]} reinvested weight: each daily draw pays 10% +10% and folds the yield into weight (.reunionyield dividend ${lot.id} composes the compounding; hire splits read the weight), fame +2. Coming home, compounding twice.`,
      ['.reunionyield dividend ' + lot.id, '.gen10syndicate hire ' + lot.id]);
  }
  if (sub === 'dividend' || sub === 'claim') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.members[ctx.from]
          && (x.royaltyAuctionDividendPool || 0) > 0);
    if (!lot || !(lot.royaltyAuctionDividendPool > 0))
      return R('Usage: .reunioncompound dividend [syndicateLot#] — seat holders claim the royalty-auction dividend pool (5% atop winning royalty-auction bids). Auctions: .reunionyield auction open <lot>');
    if (!lot.members[ctx.from])
      return R(`🐾🤝🪑🔨💎💎 You hold no seat in syndicate #${lot.id} to claim its auction dividends. Buy in: .gen10syndicate join ${lot.id}`);
    const members = Object.keys(lot.members);
    const share = Math.floor(lot.royaltyAuctionDividendPool
      / Math.max(1, members.length));
    if (share < 1)
      return R(`🐾🤝🪑🔨💎💎 The royalty-auction dividend pool (${lot.royaltyAuctionDividendPool}) is too thin to split. Royalty auctions fill it: .reunionyield auction open ${lot.id}`);
    // Wave 20 auction-dividend compounding (.dividendcompound):
    // a marked seat's dividend share pays a further 10%.
    const compoundSeats = members.filter(id =>
      lot.auctionDividendCompoundBy?.[id]);
    const extraPaid = Math.floor(share * 0.1);
    lot.royaltyAuctionDividendPool -= share * members.length;
    for (const id of members) {
      const member = ctx.peace.db.users[id];
      if (member) ensureJ(member).stones += share
        + (compoundSeats.includes(id) ? extraPaid : 0);
    }
    // Wave 21 dividend-claim precedents (.reunionbid): a cited
    // precedent adds 15% to the citer's share; the claim writes law.
    const citedBonus = n.dividendClaimPrecedentCited
      ? citedClaimBonusFor(share) : 0;
    n.dividendClaimPrecedentCited = false;
    if (citedBonus) j.stones += citedBonus;
    w.dividendClaimPrecedents ??= [];
    w.dividendClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, lot: lot.id, pool: share,
      bonus: citedBonus, at: Date.now() });
    n.royaltyAuctionDividends += share; n.fame += 2;
    w.chronicle2.unshift(`🐾🤝🪑🔨💎💎 Syndicate #${lot.id} paid royalty-auction dividends`);
    return R(`🐾🤝🪑🔨💎💎✨ *ROYALTY-AUCTION DIVIDENDS — syndicate #${lot.id} (${lot.stud.name}) pays ${share} stones to each of ${members.length} seat holders* (5% atop winning royalty-auction bids; remainder ${lot.royaltyAuctionDividendPool} stays pooled — .reunionyield auction close composes the dividend), fame +2.`,
      ['.reunionyield auction open ' + lot.id, '.gen10syndicate hire ' + lot.id]);
  }
  const lots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🤝↩️💎📈📈🪑🔨💎💎 *REUNION COMPOUNDING / AUCTION DIVIDENDS* — yields compounded by you ${n.reunionYieldCompounds} · auction dividends taken ${n.royaltyAuctionDividends} stones\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · your weight ${l.reinvested?.[ctx.from] || 0}${l.reunionYieldCompoundBy?.[ctx.from] ? ' 📈 yield compounding' : ''} · auction dividend pool ${l.royaltyAuctionDividendPool || 0}`).join('\n') + '\n'
      : 'You hold no syndicate seat. Pool blood: .gen10syndicate\n') +
    `Compound your reunion yield: .reunioncompound compound <lot> · claim auction dividends: .reunioncompound dividend [lot]`,
    ['.reunioncompound compound', '.reunionyield dividend']);
}, ['reunionyieldcompound', 'auctiondividend']);

// ── Resonance-compound claims + yield-royalty compounding ────────────────
cmd('resonanceclaim', 'Hunter guild hall resonance-compound claims + yield-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'claim' || sub === 'compoundclaim') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼🔔💎📈💎 Resonance-compound claims are guild work. Join: .hunterguild join');
    const stake = pool.contributors?.[ctx.from] || 0;
    if (!stake || !pool.resonanceCompoundBy?.[ctx.from])
      return R('🎯🏛️👑🎼🔔💎📈💎 Resonance-compound claims stand on a compound-marked resonance dividend. Compound it: .resonancecompound compound');
    const today = new Date().toDateString();
    if (n.resonanceCompoundClaimAt === today)
      return R('🎯🏛️👑🎼🔔💎📈💎 Today\'s resonance-compound claim already paid. The chord settles again tomorrow.');
    const basePayout = resonanceCompoundClaimFor(stake);
    // Wave 21 resonance-claim precedents (.resonancelaw): a cited
    // precedent adds 15%; the claim writes law. The bonus draws on
    // the pool, not the stake.
    const citedBonus = n.resonanceClaimPrecedentCited
      ? citedClaimBonusFor(basePayout) : 0;
    const payout = basePayout + citedBonus;
    if (basePayout < 1 || pool.balance < payout)
      return R(`🎯🏛️👑🎼🔔💎📈💎 The pool (${pool.balance} stones) cannot cover a ${payout}-stone compound claim on your ${stake} stake. Contributions refill it: .hallpool pool contribute <stones>`);
    n.resonanceClaimPrecedentCited = false;
    w.resonanceClaimPrecedents ??= [];
    w.resonanceClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool: basePayout, bonus: citedBonus,
      at: Date.now() });
    pool.balance -= payout;
    pool.contributors[ctx.from] = stake - basePayout;
    j.stones += payout;
    n.resonanceCompoundClaimAt = today;
    n.resonanceCompoundClaims++; n.hunterPts += 2; w.hunterGuild.pts += 2;
    w.chronicle2.unshift(`🎯🏛️👑🎼🔔💎📈💎 ${ctx.u.name} claimed compounded resonance stake`);
    return R(`🎯🏛️👑🎼🔔💎📈💎✨ *RESONANCE-COMPOUND CLAIM — ${ctx.u.name} draws ${payout} stones of compounded stake* (10% of the ${stake}-stone stake; stake now ${pool.contributors[ctx.from]}, pool ${pool.balance} — .resonancedividend dividend keeps folding what remains). Standing +2. The chord returns its growth.`,
      ['.resonancedividend dividend', '.hallpool']);
  }
  if (sub === 'compound' || sub === 'grow') {
    w.yieldClaimPrecedents ??= [];
    const mine = w.yieldClaimPrecedents.find(x =>
      x.holder === ctx.from || x.holderName === ctx.u.name);
    if (!mine)
      return R('🎯🛡️💎📈💎📜💎📈 Yield-royalty compounding marks your own yield-claim law. Claim a compounded yield first: .resonancedividend claim');
    if (mine.royaltyCompound)
      return R(`🎯🛡️💎📈💎📜💎📈 Your yield pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.resonancecompound precedent cite composes the growth). Claim: .resonancecompound royalty`);
    mine.royaltyCompound = true;
    n.yieldRoyaltyCompounds++; n.hunterPts += 2; w.hunterGuild.pts += 2;
    return R(`🎯🛡️💎📈💎📜💎📈✨ *YIELD-ROYALTY COMPOUNDING — ${ctx.u.name}'s yield pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${YIELD_CLAIM_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.resonancecompound precedent cite composes it). Standing +2. Claim: .resonancecompound royalty`,
      ['.resonancecompound precedent cite', '.resonancecompound royalty']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼🔔💎📈💎🛡️📜💎📈 *RESONANCE CLAIMS / YIELD COMPOUNDING* — hall Lv${hall.level}/5 · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)}) · your stake ${pool.contributors?.[ctx.from] || 0}${pool.resonanceCompoundBy?.[ctx.from] ? ' 📈 dividend compounding' : ''} · claims ${n.resonanceCompoundClaims} · yield pools compounded ${n.yieldRoyaltyCompounds}\n` +
    `Claim compounded stake (10%, daily): .resonanceclaim claim · compound your yield pool: .resonanceclaim compound`,
    ['.resonanceclaim claim', '.resonancecompound compound']);
}, ['resonanceclaimpool', 'yieldgrow']);

// ── Sunset-compound claims + panel-royalty auctions ──────────────────────
cmd('sunsetclaim', 'Heir-war sunset-compound claims + panel-royalty auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'claim' || sub === 'compoundclaim') {
    const mine = w.sunsetAppealPrecedents.filter(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.trueBy === ctx.from || x.rivalBy === ctx.from
        || x.trueName === ctx.u.name || x.rivalName === ctx.u.name));
    const pool = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!pool)
      return R('Usage: .sunsetclaim claim — claim a compound-marked sunset pool with its 10% compound bonus. Compound one: .sunsetcompound compound');
    // Wave 20 sunset-claim precedents (.panellaw): a cited
    // precedent raises the bonus to 15%.
    const bonus = compoundClaimBonusFor(pool,
      n.sunsetClaimPrecedentCited);
    n.sunsetClaimPrecedentCited = false;
    for (const x of mine) x.royaltyPool = 0;
    w.sunsetClaimPrecedents ??= [];
    w.sunsetClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, pool, bonus, at: Date.now() });
    j.stones += pool + bonus;
    n.sunsetCompoundClaims++; n.sunsetRoyalties += pool + bonus; n.fame += 2;
    w.chronicle2.unshift(`👑🌑🕊️🌇📜💎📈💎 ${ctx.u.name} claimed a compound sunset pool`);
    return R(`👑🌑🕊️🌇📜💎📈💎✨ *SUNSET-COMPOUND CLAIM — ${ctx.u.name} collects ${pool + bonus} stones* (${pool} pool + ${bonus} compound bonus at 10% — .sunsetcompound compound grew it on every citation), fame +2. Sunset law left compounding pays twice.`,
      ['.sunsetcompound compound', '.sunsetroyalty royalty']);
  }
  if (sub === 'auction' || sub === 'bid') {
    const action = (ctx.args[1] || '').toLowerCase();
    w.panelClaimPrecedents ??= [];
    const law = w.panelClaimPrecedents.find(x => x.royaltyAuction)
      || w.panelClaimPrecedents.find(x => (x.royaltyPool || 0) > 0
          && (x.candidate === ctx.from || x.candidateName === ctx.u.name));
    if (!law || !['open', 'bid', 'close'].includes(action))
      return R('Usage: .sunsetclaim auction open|bid|close [stones] — the candidate auctions their panel-royalty pool; the winner takes the pool, the opener nets 95% of the bid. Royalties: .sunsetcompound royalty');
    if (action === 'open') {
      if (law.candidate !== ctx.from && law.candidateName !== ctx.u.name)
        return R(`🕊️🔏📜💎📈💎🔨 Only the candidate (${law.candidateName}) auctions this panel-royalty pool.`);
      if (!(law.royaltyPool > 0))
        return R('🕊️🔏📜💎📈💎🔨 The panel-royalty pool stands empty. Citations fill it: .sunsetcompound precedent cite');
      if (law.royaltyAuction)
        return R(`🕊️🔏📜💎📈💎🔨 A panel-royalty auction already stands (${law.royaltyAuction.openerName}). Bid: .sunsetclaim auction bid <stones>`);
      law.royaltyAuction = { opener: ctx.from, openerName: ctx.u.name,
        pool: law.royaltyPool, bid: 0, bidder: null, bidderName: null,
        at: Date.now() };
      n.panelRoyaltyAuctions++; n.fame += 2;
      return R(`🕊️🔏📜💎📈💎🔨✨ *PANEL-ROYALTY AUCTION OPEN — ${ctx.u.name} auctions a ${law.royaltyPool}-stone panel-royalty pool*. Bids escrow whole: .sunsetclaim auction bid <stones> · opener closes: .sunsetclaim auction close. The winner takes the pool; the opener nets 95% of the bid.`,
        ['.sunsetclaim auction bid ' + law.royaltyPool, '.sunsetcompound royalty']);
    }
    const auction = law.royaltyAuction;
    if (!auction)
      return R('🕊️🔏📜💎📈💎🔨 No panel-royalty auction stands. The candidate opens one: .sunsetclaim auction open');
    if (action === 'bid') {
      const amount = parseInt(ctx.args[2]);
      if (!amount || amount < 1)
        return R(`Usage: .sunsetclaim auction bid <stones> — pool ${auction.pool}`);
      if (auction.opener === ctx.from)
        return R('🕊️🔏📜💎📈💎🔨 No bidding on your own panel-royalty auction.');
      if (auction.bid && amount <= auction.bid)
        return R(`🕊️🔏📜💎📈💎🔨 A panel-royalty bid must beat the standing ${auction.bid} stones.`);
      const credit = auction.bidder === ctx.from ? auction.bid : 0;
      if (j.stones < amount - credit)
        return escrowGate(j, amount - credit, `The bid (escrows ${amount}${credit ? `, your ${credit} standing bid credited` : ''})`, '.sunsetclaim');
      if (auction.bidder && auction.bidder !== ctx.from) {
        const prev = ctx.peace.db.users[auction.bidder];
        if (prev) ensureJ(prev).stones += auction.bid;
      }
      j.stones -= amount - credit;
      auction.bid = amount; auction.bidder = ctx.from;
      auction.bidderName = ctx.u.name; n.fame += 2;
      return R(`🕊️🔏📜💎📈💎🔨 *PANEL-ROYALTY BID — ${ctx.u.name} bids ${amount} stones* for the ${auction.pool}-stone panel-royalty pool. ${auction.openerName} closes: .sunsetclaim auction close`,
        ['.sunsetclaim auction close']);
    }
    if (auction.opener !== ctx.from)
      return R(`🕊️🔏📜💎📈💎🔨 Only the opener (${auction.openerName}) closes the panel-royalty auction.`);
    if (!auction.bidder) {
      law.royaltyAuction = null;
      return R('🕊️🔏📜💎📈💎🔨 The panel-royalty auction closes unbid — the pool stays for the candidate: .sunsetcompound royalty');
    }
    const winner = ctx.peace.db.users[auction.bidder];
    if (!winner) return R('🕊️🔏📜💎📈💎🔨 The high bidder has left Galaxy.');
    const net = royaltyPoolAuctionNet(auction.bid);
    const poolPaid = law.royaltyPool || 0;
    law.royaltyPool = 0; law.royaltyAuction = null;
    j.stones += net;
    ensureJ(winner).stones += poolPaid;
    // Wave 20 panel-auction royalties (.panellaw): the 5% skim
    w.panelAuctionRoyaltyPools ??= [];
    foldSkimPool(w.panelAuctionRoyaltyPools, auction.opener,
      auction.openerName, panelAuctionRoyalty(auction.bid));
    const wn = ensureNovel(winner);
    wn.panelRoyaltyAuctions++; n.fame += 3; wn.fame += 3;
    w.chronicle2.unshift(`🕊️🔏📜💎📈💎🔨 ${auction.bidderName} won a panel-royalty auction`);
    return R(`🕊️🔏📜💎📈💎🔨✨ *PANEL-ROYALTY AUCTION CLOSED — ${auction.bidderName} takes the ${poolPaid}-stone panel-royalty pool at ${auction.bid} stones* (${ctx.u.name} nets ${net} at 95%), fame +3 both. Panel law, auctioned, still pays.`,
      ['.sunsetcompound precedent cite', '.sunsetroyalty compoundclaim']);
  }
  return R(`👑🌑🕊️🌇📜💎📈💎🔏💎🔨 *SUNSET CLAIMS / PANEL-ROYALTY AUCTIONS* — compound claims ${n.sunsetCompoundClaims} · auctions ${n.panelRoyaltyAuctions} · sunset claim precedents on record ${(w.sunsetClaimPrecedents || []).length}\n` +
    `Claim a compound sunset pool (+10% bonus): .sunsetclaim claim · auction a panel-royalty pool: .sunsetclaim auction open|bid|close [stones]`,
    ['.sunsetclaim claim', '.sunsetcompound compound']);
}, ['sunsetclaimpool', 'panelroyaltyauction']);
}
