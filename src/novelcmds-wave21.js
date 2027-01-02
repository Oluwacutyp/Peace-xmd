// Novel wave-21 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybid, dissentauction, lockbid, forfeitbid, reprievelaw, royaltybid, reunionbid, resonancelaw, sunsetbid.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave21(cmd, deps) {
  const { BUYBACK_CLAIM_PRECEDENT_ROYALTY, DIVIDEND_CLAIM_PRECEDENT_ROYALTY, ENDOWMENT_CLAIM_PRECEDENT_ROYALTY, GRADUATION_CLAIM_PRECEDENT_ROYALTY, R, REGIONS, REPRIEVE_CLAIM_PRECEDENT_ROYALTY, RESONANCE_CLAIM_PRECEDENT_ROYALTY, ULTIMATE_CLAIM_PRECEDENT_ROYALTY, citeClaimPrecedent, claimRoyaltyPools, ensureJ, ensureNovel, poolAuction, world } = deps;
// ── Wave 21: forgery bids, dissent auctions, lock bids, forfeit
// bids, reprieve law, royalty bids, reunion bids, resonance law,
// sunset bids.
// Forgery-auction royalties + buyback-claim precedents, dissent-
// claim auctions + claim-royalty compounding, lock-claim auctions
// + ultimate-claim precedents, forfeit-claim auctions + endowment-
// claim precedents, reprieve-claim precedents + release-royalty
// auctions, royalty-auction royalties + graduation-claim
// precedents, reunion-auction royalties + dividend-claim
// precedents, resonance-claim precedents + yield-auction
// royalties, sunset-auction royalties + panel-claim auctions.
// All composed into wave 1–20 state. VIP dormant, gear

// ── Forgery-auction royalties + buyback-claim precedents ─────────────────
cmd('forgerybid', 'Provenance forgery-auction royalties + buyback-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.forgeryAuctionRoyaltyPools ??= []; w.buybackClaimPrecedents ??= [];
  w.buybackRoyaltyPools ??= [];
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.buybackClaimPrecedents,
      royalty: BUYBACK_CLAIM_PRECEDENT_ROYALTY, label: 'BUYBACK-CLAIM',
      holderNameKey: 'holderName', flag: 'buybackClaimPrecedentCited',
      counter: 'buybackClaimPrecedents', icon: '👑🏺🔨↩️💎📜',
      emptyMsg: '👑🏺🔨↩️💎📜 No buyback-claim precedent stands to cite. A forgery-law royalty claim writes one: .forgerylaw royalty',
      standing: w.buybackRoyaltyPools.some(x => (x.royaltyPool || 0) > 0
        && (x.seller === ctx.from || x.sellerName === ctx.u.name)),
      standingMsg: '👑🏺🔨↩️💎📜 Precedent citation deepens a standing buyback skim claim. A buyback auction writes one: .forgeryclaim auction close <lot>',
      effect: 'Your next forgery-law royalty claim pays a further 15% (.forgerylaw royalty composes the citation)',
      buttons: ['.forgerylaw royalty', '.forgerybid royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'FORGERY-AUCTION',
      counter: 'forgeryAuctionRoyalties', icon: '👑🏺📜💎📈🔨💎',
      pools: [
        { list: w.forgeryAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.buybackClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: `👑🏺📜💎📈🔨💎 No forgery-auction or buyback-claim royalties wait in your name. Forgery-claim auctions skim 5% for the opener (.buybackcompound auction close); citations pay ${BUYBACK_CLAIM_PRECEDENT_ROYALTY} each (.forgerybid precedent cite).`,
      note: '5% forgery-auction skim + buyback-claim citations',
      buttons: ['.forgerybid precedent cite', '.forgerylaw royalty'] });
  return R(`👑🏺🔨💎📜🔨↩️ *FORGERY-AUCTION ROYALTIES / BUYBACK-CLAIM PRECEDENTS* — royalties collected ${n.forgeryAuctionRoyalties} stones · buyback-claim precedents on record ${w.buybackClaimPrecedents.length} · cited by you ${n.buybackClaimPrecedents}\n` +
    `Cite buyback-claim precedent (+15% claim): .forgerybid precedent cite · claim forgery-auction/buyback-claim royalties: .forgerybid royalty`,
    ['.forgerybid precedent cite', '.forgerylaw royalty']);
}, ['forgeryauctionroyalty', 'buybackclaimlaw']);

// ── Dissent-claim auctions + claim-royalty compounding ───────────────────
cmd('dissentauction', 'Precedent dissent-claim auctions + claim-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.dissentClaimPrecedents ??= []; w.claimAuctionRoyaltyPools ??= [];
  if (sub === 'compound' || sub === 'grow') {
    const mine = w.claimAuctionRoyaltyPools.find(x =>
      x.holder === ctx.from || x.holderName === ctx.u.name);
    if (!mine)
      return R('👑⚖️⛓️📈💎🔨💎📈 Claim-royalty compounding marks your own claim-auction skim pool. A claim-royalty auction writes one: .dissentbid auction close');
    if (mine.royaltyCompound)
      return R(`👑⚖️⛓️📈💎🔨💎📈 Your claim skim pool (${mine.royaltyPool || 0} stones) already compounds — each new skim grows it 10% atop the 5% (.dissentbid auction close composes the growth). Claim: .claimbid royalty`);
    mine.royaltyCompound = true;
    n.claimRoyaltyCompounds++; n.fame += 2;
    return R(`👑⚖️⛓️📈💎🔨💎📈✨ *CLAIM-ROYALTY COMPOUNDING — ${ctx.u.name}'s claim skim pool (${mine.royaltyPool || 0} stones) now compounds*: every claim-royalty auction skim pays 5% plus 10% growth on the standing pool (.dissentbid auction close composes it), fame +2. Claim: .claimbid royalty · auction dissent-claim law: .dissentauction auction open`,
      ['.claimbid royalty', '.dissentauction auction open']);
  }
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.dissentClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'DISSENT-CLAIM',
      cmdName: 'dissentauction', counter: 'dissentClaimAuctions',
      skimPools: w.dissentAuctionRoyaltyPools ??= [],
      icon: '👑⚖️📜💎📈🔨' });
  return R(`👑⚖️📜🔨💎📈 *DISSENT-CLAIM AUCTIONS / CLAIM-ROYALTY COMPOUNDING* — auctions ${n.dissentClaimAuctions} · skim pools compounded by you ${n.claimRoyaltyCompounds} · dissent-claim precedents on record ${w.dissentClaimPrecedents.length}\n` +
    `Auction a dissent-claim pool: .dissentauction auction open|bid|close [stones] · compound your claim skim pool: .dissentauction compound`,
    ['.dissentauction auction open', '.claimbid royalty']);
}, ['dissentclaimauction', 'claimroyaltycompound']);

// ── Lock-claim auctions + ultimate-claim precedents ──────────────────────
cmd('lockbid', 'Raid lock-claim auctions + ultimate-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.lockClaimPrecedents ??= []; w.ultimateClaimPrecedents ??= [];
  w.reinvestmentUltimatePrecedents ??= [];
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.ultimateClaimPrecedents,
      royalty: ULTIMATE_CLAIM_PRECEDENT_ROYALTY, label: 'ULTIMATE-CLAIM',
      holderNameKey: 'holderName', flag: 'ultimateClaimPrecedentCited',
      counter: 'ultimateClaimPrecedents', icon: '🏷️🌟⛓️↩️📜💎',
      emptyMsg: '🏷️🌟⛓️↩️📜💎 No ultimate-claim precedent stands to cite. A reinvestment-ultimate royalty claim writes one: .lockcompound royalty',
      standing: w.reinvestmentUltimatePrecedents.some(x =>
        (x.royaltyPool || 0) > 0
        && (x.holder === ctx.from || x.holderName === ctx.u.name)),
      standingMsg: '🏷️🌟⛓️↩️📜💎 Precedent citation deepens a standing ultimate royalty claim. Citations fill one: .lockcompound precedent cite',
      effect: 'Your next reinvestment-ultimate royalty claim pays a further 15% (.lockcompound royalty composes the citation)',
      buttons: ['.lockcompound royalty', '.lockbid royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'ULTIMATE-CLAIM',
      counter: 'lockPrecedentRoyalties', icon: '🏷️🌟⛓️↩️📜💎💎',
      pools: [{ list: w.ultimateClaimPrecedents, ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      emptyMsg: `🏷️🌟⛓️↩️📜💎💎 No ultimate-claim royalties wait in your name. Citations pay ${ULTIMATE_CLAIM_PRECEDENT_ROYALTY} each: .lockbid precedent cite`,
      note: `${ULTIMATE_CLAIM_PRECEDENT_ROYALTY} a citation`,
      buttons: ['.lockbid precedent cite', '.lockcompound royalty'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.lockClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'LOCK-CLAIM',
      cmdName: 'lockbid', counter: 'lockClaimAuctions',
      icon: '🏷️🌕🔒💥📜💎🔨' });
  return R(`🏷️🔒📜🔨🌟📜 *LOCK-CLAIM AUCTIONS / ULTIMATE-CLAIM PRECEDENTS* — auctions ${n.lockClaimAuctions} · ultimate-claim precedents on record ${w.ultimateClaimPrecedents.length} · cited by you ${n.ultimateClaimPrecedents}\n` +
    `Auction a lock-claim pool: .lockbid auction open|bid|close [stones] · cite ultimate-claim precedent (+15% claim): .lockbid precedent cite · claim its royalties: .lockbid royalty`,
    ['.lockbid auction open', '.lockcompound royalty']);
}, ['lockclaimauction', 'ultimateclaimlaw']);

// ── Forfeit-claim auctions + endowment-claim precedents ──────────────────
cmd('forfeitbid', 'Regent forfeit-claim auctions + endowment-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const town = w.mayors[j.region];
  w.forfeitClaimPrecedents ??= []; w.endowmentClaimPrecedents ??= [];
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.endowmentClaimPrecedents,
      royalty: ENDOWMENT_CLAIM_PRECEDENT_ROYALTY,
      label: 'ENDOWMENT-CLAIM', holderNameKey: 'holderName',
      flag: 'endowmentClaimPrecedentCited',
      counter: 'endowmentClaimPrecedents', icon: '🏛️👑🔔💎🏦📜',
      emptyMsg: '🏛️👑🔔💎🏦📜 No endowment-claim precedent stands to cite. An endowment yield claim writes one: .forfeitcompound yield',
      standing: (town?.endowmentBy?.[ctx.from] || 0) > 0,
      standingMsg: '🏛️👑🔔💎🏦📜 Precedent citation deepens an endower\'s next yield. Endow first: .forfeitroyalty endow <stones>',
      effect: 'Your next endowment yield pays a further 15% (.forfeitcompound yield composes the citation)',
      buttons: ['.forfeitcompound yield', '.forfeitbid royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'ENDOWMENT-CLAIM',
      counter: 'forfeitRoyalties', icon: '🏛️👑🔔💎🏦📜💎',
      pools: [{ list: w.endowmentClaimPrecedents, ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      emptyMsg: `🏛️👑🔔💎🏦📜💎 No endowment-claim royalties wait in your name. Citations pay ${ENDOWMENT_CLAIM_PRECEDENT_ROYALTY} each: .forfeitbid precedent cite`,
      note: `${ENDOWMENT_CLAIM_PRECEDENT_ROYALTY} a citation`,
      buttons: ['.forfeitbid precedent cite', '.forfeitcompound yield'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.forfeitClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'FORFEIT-CLAIM',
      cmdName: 'forfeitbid', counter: 'forfeitClaimAuctions',
      icon: '🏛️👑⚖️📜💎📈🔨' });
  return R(`🏛️⚖️📜🔨🔔📜 *FORFEIT-CLAIM AUCTIONS / ENDOWMENT-CLAIM PRECEDENTS — ${REGIONS[j.region].name}* · auctions ${n.forfeitClaimAuctions} · endowment-claim precedents on record ${w.endowmentClaimPrecedents.length} · cited by you ${n.endowmentClaimPrecedents}\n` +
    `Auction a forfeit-claim pool: .forfeitbid auction open|bid|close [stones] · cite endowment-claim precedent (+15% yield): .forfeitbid precedent cite · claim its royalties: .forfeitbid royalty`,
    ['.forfeitbid auction open', '.forfeitcompound yield']);
}, ['forfeitclaimauction', 'endowmentclaimlaw']);

// ── Reprieve-claim precedents + release-royalty auctions ─────────────────
cmd('reprievelaw', 'Stable league reprieve-claim precedents + release-royalty auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.reprieveClaimPrecedents ??= []; w.releaseClaimPrecedents ??= [];
  w.reprieveBondPools ??= {};
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.reprieveClaimPrecedents,
      royalty: REPRIEVE_CLAIM_PRECEDENT_ROYALTY, label: 'REPRIEVE-CLAIM',
      holderNameKey: 'holderName', flag: 'reprieveClaimPrecedentCited',
      counter: 'reprieveClaimPrecedents', icon: '🐎⬆️🕊️💎🤝📜',
      emptyMsg: '🐎⬆️🕊️💎🤝📜 No reprieve-claim precedent stands to cite. Settling a compound share writes one: .reprieveclaim claim',
      standing: Object.values(w.reprieveBondPools).some(bp =>
        bp.compound && bp.contributors[ctx.from]),
      standingMsg: '🐎⬆️🕊️💎🤝📜 Precedent citation deepens a standing compound share. Pool and compound first: .reprievepool pool @rider <stones> → .reprievecompound compound',
      effect: 'Your next reprieve-compound claim pays a further 15% of the share (.reprieveclaim claim composes the citation)',
      buttons: ['.reprieveclaim claim', '.reprievelaw royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'REPRIEVE-CLAIM',
      counter: 'releasePrecedentRoyalties', icon: '🐎⬆️🕊️💎🤝📜💎',
      pools: [{ list: w.reprieveClaimPrecedents, ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      emptyMsg: `🐎⬆️🕊️💎🤝📜💎 No reprieve-claim royalties wait in your name. Citations pay ${REPRIEVE_CLAIM_PRECEDENT_ROYALTY} each: .reprievelaw precedent cite`,
      note: `${REPRIEVE_CLAIM_PRECEDENT_ROYALTY} a citation`,
      buttons: ['.reprievelaw precedent cite', '.reprieveclaim claim'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.releaseClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'RELEASE-ROYALTY',
      cmdName: 'reprievelaw', counter: 'releaseRoyaltyAuctions',
      skimPools: w.releaseAuctionRoyaltyPools ??= [],
      icon: '🧎💍💰📜💎🔨' });
  return R(`🐎📜🧎💍🔨 *REPRIEVE-CLAIM PRECEDENTS / RELEASE-ROYALTY AUCTIONS* — reprieve-claim precedents on record ${w.reprieveClaimPrecedents.length} · cited by you ${n.reprieveClaimPrecedents} · auctions ${n.releaseRoyaltyAuctions}\n` +
    `Cite reprieve-claim precedent (+15% claim): .reprievelaw precedent cite · claim its royalties: .reprievelaw royalty · auction a release-royalty pool: .reprievelaw auction open|bid|close [stones]`,
    ['.reprievelaw precedent cite', '.reprieveclaim claim']);
}, ['reprieveclaimlaw', 'releaseroyaltyauction']);

// ── Royalty-auction royalties + graduation-claim precedents ──────────────
cmd('royaltybid', 'Patent royalty-auction royalties + graduation-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.royaltyAuctionRoyaltyPools ??= []; w.graduationClaimPrecedents ??= [];
  w.graduationCoursePrecedents ??= [];
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.graduationClaimPrecedents,
      royalty: GRADUATION_CLAIM_PRECEDENT_ROYALTY,
      label: 'GRADUATION-CLAIM', holderNameKey: 'holderName',
      flag: 'graduationClaimPrecedentCited',
      counter: 'graduationClaimPrecedents', icon: '💉🧬🏫🎓📜💎',
      emptyMsg: '💉🧬🏫🎓📜💎 No graduation-claim precedent stands to cite. A graduation-course royalty claim writes one: .graduationlaw royalty',
      standing: w.graduationCoursePrecedents.some(x =>
        (x.royaltyPool || 0) > 0
        && (x.holder === ctx.from || x.holderName === ctx.u.name)),
      standingMsg: '💉🧬🏫🎓📜💎 Precedent citation deepens a standing graduation royalty claim. Citations fill one: .graduationlaw precedent cite',
      effect: 'Your next graduation-course royalty claim pays a further 15% (.graduationlaw royalty composes the citation)',
      buttons: ['.graduationlaw royalty', '.royaltybid royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'ROYALTY-AUCTION',
      counter: 'royaltyAuctionRoyalties', icon: '☠️📜⚖️💎📈🔨💎',
      pools: [
        { list: w.royaltyAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.graduationClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: `☠️📜⚖️💎📈🔨💎 No royalty-auction or graduation-claim royalties wait in your name. Royalty-claim auctions skim 5% for the opener (.graduationlaw auction close); citations pay ${GRADUATION_CLAIM_PRECEDENT_ROYALTY} each (.royaltybid precedent cite).`,
      note: '5% royalty-auction skim + graduation-claim citations',
      buttons: ['.royaltybid precedent cite', '.graduationlaw royalty'] });
  return R(`☠️🔨💎💉🎓📜 *ROYALTY-AUCTION ROYALTIES / GRADUATION-CLAIM PRECEDENTS* — royalties collected ${n.royaltyAuctionRoyalties} stones · graduation-claim precedents on record ${w.graduationClaimPrecedents.length} · cited by you ${n.graduationClaimPrecedents}\n` +
    `Cite graduation-claim precedent (+15% claim): .royaltybid precedent cite · claim royalty-auction/graduation-claim royalties: .royaltybid royalty`,
    ['.royaltybid precedent cite', '.graduationlaw royalty']);
}, ['royaltyauctionroyalty', 'graduationclaimlaw']);

// ── Reunion-auction royalties + dividend-claim precedents ────────────────
cmd('reunionbid', 'Pet syndicate reunion-auction royalties + dividend-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.reunionAuctionRoyaltyPools ??= []; w.dividendClaimPrecedents ??= [];
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.dividendClaimPrecedents,
      royalty: DIVIDEND_CLAIM_PRECEDENT_ROYALTY, label: 'DIVIDEND-CLAIM',
      holderNameKey: 'holderName', flag: 'dividendClaimPrecedentCited',
      counter: 'dividendClaimPrecedents', icon: '🐾🤝🪑🔨💎📜',
      emptyMsg: '🐾🤝🪑🔨💎📜 No dividend-claim precedent stands to cite. Claiming auction dividends writes one: .reunioncompound dividend <lot>',
      standing: w.studSyndicates.some(l => l.members[ctx.from]
        && (l.royaltyAuctionDividendPool || 0) > 0),
      standingMsg: '🐾🤝🪑🔨💎📜 Precedent citation deepens a standing auction-dividend share. Royalty auctions fill one: .reunionyield auction open <lot>',
      effect: 'Your next auction-dividend share pays a further 15% (.reunioncompound dividend composes the citation)',
      buttons: ['.reunioncompound dividend', '.reunionbid royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'REUNION-AUCTION',
      counter: 'reunionAuctionRoyalties', icon: '🐾🤝↩️🔨💎💎',
      pools: [
        { list: w.reunionAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.dividendClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: `🐾🤝↩️🔨💎💎 No reunion-auction or dividend-claim royalties wait in your name. Syndicate royalty auctions pool 5% atop the bid for the opener (.reunionyield auction close); citations pay ${DIVIDEND_CLAIM_PRECEDENT_ROYALTY} each (.reunionbid precedent cite).`,
      note: '5% reunion-auction royalty + dividend-claim citations',
      buttons: ['.reunionbid precedent cite', '.reunioncompound dividend'] });
  return R(`🐾🔨💎🪑📜 *REUNION-AUCTION ROYALTIES / DIVIDEND-CLAIM PRECEDENTS* — royalties collected ${n.reunionAuctionRoyalties} stones · dividend-claim precedents on record ${w.dividendClaimPrecedents.length} · cited by you ${n.dividendClaimPrecedents}\n` +
    `Cite dividend-claim precedent (+15% share): .reunionbid precedent cite · claim reunion-auction/dividend-claim royalties: .reunionbid royalty`,
    ['.reunionbid precedent cite', '.reunioncompound dividend']);
}, ['reunionauctionroyalty', 'dividendclaimlaw']);

// ── Resonance-claim precedents + yield-auction royalties ─────────────────
cmd('resonancelaw', 'Hunter guild hall resonance-claim precedents + yield-auction royalties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const pool = w.underwritingPool;
  w.resonanceClaimPrecedents ??= []; w.yieldAuctionRoyaltyPools ??= [];
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.resonanceClaimPrecedents,
      royalty: RESONANCE_CLAIM_PRECEDENT_ROYALTY,
      label: 'RESONANCE-CLAIM', holderNameKey: 'holderName',
      flag: 'resonanceClaimPrecedentCited',
      counter: 'resonanceClaimPrecedents', icon: '🎯🏛️👑🎼🔔📜',
      emptyMsg: '🎯🏛️👑🎼🔔📜 No resonance-claim precedent stands to cite. A resonance-compound claim writes one: .resonanceclaim claim',
      standing: !!n.hunterGuild && (pool.contributors?.[ctx.from] || 0) > 0
        && !!pool.resonanceCompoundBy?.[ctx.from],
      standingMsg: '🎯🏛️👑🎼🔔📜 Precedent citation deepens a compound-marked resonance stake. Compound it: .resonancecompound compound',
      effect: 'Your next resonance-compound claim pays a further 15% (.resonanceclaim claim composes the citation)',
      buttons: ['.resonanceclaim claim', '.resonancelaw royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'YIELD-AUCTION',
      counter: 'yieldAuctionRoyalties', icon: '🎯🛡️💎📈🔨💎',
      pools: [
        { list: w.yieldAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.resonanceClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: `🎯🛡️💎📈🔨💎 No yield-auction or resonance-claim royalties wait in your name. Resonance-royalty auctions skim 5% for the opener (.yieldlaw auction close); citations pay ${RESONANCE_CLAIM_PRECEDENT_ROYALTY} each (.resonancelaw precedent cite).`,
      note: '5% yield-auction skim + resonance-claim citations',
      buttons: ['.resonancelaw precedent cite', '.resonanceclaim claim'] });
  return R(`🎯🔔📜🛡️🔨💎 *RESONANCE-CLAIM PRECEDENTS / YIELD-AUCTION ROYALTIES* — resonance-claim precedents on record ${w.resonanceClaimPrecedents.length} · cited by you ${n.resonanceClaimPrecedents} · royalties collected ${n.yieldAuctionRoyalties} stones\n` +
    `Cite resonance-claim precedent (+15% claim): .resonancelaw precedent cite · claim yield-auction/resonance-claim royalties: .resonancelaw royalty`,
    ['.resonancelaw precedent cite', '.resonanceclaim claim']);
}, ['resonanceclaimlaw', 'yieldauctionroyalty']);

// ── Sunset-auction royalties + panel-claim auctions ──────────────────────
cmd('sunsetbid', 'Heir-war sunset-auction royalties + panel-claim auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.sunsetAuctionRoyaltyPools ??= []; w.panelClaimPrecedents ??= [];
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'SUNSET-AUCTION',
      counter: 'sunsetAuctionRoyalties', icon: '👑🌑🕊️🌇🔨💎',
      pools: [{ list: w.sunsetAuctionRoyaltyPools, ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      emptyMsg: '👑🌑🕊️🌇🔨💎 No sunset-auction royalties wait in your name. Panel-claim auctions skim 5% for the opener (.sunsetbid auction close).',
      note: '5% sunset-auction skim',
      buttons: ['.sunsetbid auction open', '.sunsetclaim claim'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.panelClaimPrecedents,
      ownerKey: 'candidate', ownerNameKey: 'candidateName',
      ownerLabel: 'candidate', label: 'PANEL-CLAIM',
      cmdName: 'sunsetbid', counter: 'panelClaimAuctions',
      skimPools: w.sunsetAuctionRoyaltyPools,
      icon: '🕊️🔏📜💎📈🔨' });
  return R(`👑🌇🔨💎🕊️🔏📜🔨 *SUNSET-AUCTION ROYALTIES / PANEL-CLAIM AUCTIONS* — royalties collected ${n.sunsetAuctionRoyalties} stones · auctions ${n.panelClaimAuctions} · panel-claim precedents on record ${w.panelClaimPrecedents.length}\n` +
    `Auction a panel-claim pool: .sunsetbid auction open|bid|close [stones] · claim sunset-auction royalties: .sunsetbid royalty`,
    ['.sunsetbid auction open', '.sunsetclaim claim']);
}, ['sunsetauctionroyalty', 'panelclaimauction']);
}
