// Novel wave-20 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcompound, claimbid, ultimatelaw, endowmentlaw, releaselaw, graduationlaw, dividendcompound, yieldlaw, panellaw.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave20(cmd, deps) {
  const { DISSENT_CLAIM_PRECEDENT_ROYALTY, FORFEIT_CLAIM_PRECEDENT_ROYALTY, GRADUATION_COURSE_PRECEDENT_ROYALTY, LOCK_CLAIM_PRECEDENT_ROYALTY, R, REGIONS, REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY, RELEASE_CLAIM_PRECEDENT_ROYALTY, REUNION_CLAIM_PRECEDENT_ROYALTY, SUNSET_CLAIM_PRECEDENT_ROYALTY, citeClaimPrecedent, claimRoyaltyPools, ensureJ, ensureNovel, poolAuction, poolSolvencyGrade, poolSolvencyRatio, reprieveRoyaltyReturnFor, world } = deps;
// ── Wave 20: buyback compounding, claim bids, ultimate law, ─────
// endowment law, release law, graduation law, dividend
// compounding, yield law, panel law.
// Buyback-royalty compounding + forgery-claim auctions, claim-
// auction royalties + dissent-claim precedents, ultimate-royalty
// compounding + lock-claim precedents, endowment-royalty
// compounding + forfeit-claim precedents, release-claim precedents
// + reprieve-royalty compounding, graduation-course precedents +
// royalty-claim auctions, auction-dividend compounding + reunion-
// claim precedents, yield-claim compounding + resonance-royalty
// auctions, panel-auction royalties + sunset-claim precedents.
// All composed into wave 1–19 state. VIP dormant, gear

// ── Buyback-royalty compounding + forgery-claim auctions ─────────────────
cmd('buybackcompound', 'Provenance buyback-royalty compounding + forgery-claim auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.buybackRoyaltyPools ??= []; w.forgeryClaimPrecedents ??= [];
  if (sub === 'compound' || sub === 'grow') {
    const mine = w.buybackRoyaltyPools.find(x =>
      x.seller === ctx.from || x.sellerName === ctx.u.name);
    if (!mine)
      return R('👑🏺🔨↩️💎📈 Buyback-royalty compounding marks your own buyback skim pool. A buyback auction writes one: .forgeryclaim auction close <lot>');
    if (mine.royaltyCompound)
      return R(`👑🏺🔨↩️💎📈 Your buyback skim pool (${mine.royaltyPool || 0} stones) already compounds — each new skim grows it 10% atop the 5% (.forgeryclaim auction close composes the growth). Claim: .forgerylaw royalty`);
    mine.royaltyCompound = true;
    n.buybackRoyaltyCompounds++; n.fame += 2;
    return R(`👑🏺🔨↩️💎📈✨ *BUYBACK-ROYALTY COMPOUNDING — ${ctx.u.name}'s buyback skim pool (${mine.royaltyPool || 0} stones) now compounds*: every buyback-auction skim pays 5% plus 10% growth on the standing pool (.forgeryclaim auction close composes it), fame +2. Claim: .forgerylaw royalty · auction forgery-claim law: .buybackcompound auction open`,
      ['.forgerylaw royalty', '.buybackcompound auction open']);
  }
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.forgeryClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'FORGERY-CLAIM',
      cmdName: 'buybackcompound', counter: 'forgeryClaimAuctions',
      skimPools: w.forgeryAuctionRoyaltyPools ??= [],
      icon: '👑🏺📜💎📈🔨' });
  return R(`👑🏺🔨↩️💎📈📜🔨 *BUYBACK COMPOUNDING / FORGERY-CLAIM AUCTIONS* — skim pools compounded by you ${n.buybackRoyaltyCompounds} · auctions ${n.forgeryClaimAuctions} · forgery-claim precedents on record ${w.forgeryClaimPrecedents.length}\n` +
    `Compound your buyback skim pool: .buybackcompound compound · auction a forgery-claim pool: .buybackcompound auction open|bid|close [stones]`,
    ['.buybackcompound compound', '.forgerylaw royalty']);
}, ['buybackgrow', 'forgeryclaimauction']);

// ── Claim-auction royalties + dissent-claim precedents ───────────────────
cmd('claimbid', 'Precedent claim-auction royalties + dissent-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.claimAuctionRoyaltyPools ??= []; w.dissentClaimPrecedents ??= [];
  w.claimCompoundPrecedents ??= [];
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.dissentClaimPrecedents,
      royalty: DISSENT_CLAIM_PRECEDENT_ROYALTY, label: 'DISSENT-CLAIM',
      holderNameKey: 'holderName', flag: 'dissentClaimPrecedentCited',
      counter: 'dissentClaimPrecedents', icon: '👑⚖️📜💎📈📜',
      emptyMsg: '👑⚖️📜💎📈📜 No dissent-claim precedent stands to cite. A dissent-compound claim writes one: .dissentclaim claim',
      standing: w.dissentAppealPrecedents.some(x => x.royaltyCompound
        && (x.royaltyPool || 0) > 0
        && (x.dissenter === ctx.from || x.dissenterName === ctx.u.name)),
      standingMsg: '👑⚖️📜💎📈📜 Precedent citation deepens a standing compound dissent claim. Compound a dissent pool first: .dissentcompound compound',
      effect: 'Your next dissent-compound claim bonus rises to 15% (.dissentclaim claim composes the citation)',
      buttons: ['.dissentclaim claim', '.claimbid royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'CLAIM-AUCTION',
      counter: 'claimAuctionRoyalties', icon: '👑⚖️⛓️📈💎🔨💎',
      pools: [
        { list: w.claimAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.dissentClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.claimCompoundPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      citedFlag: 'claimCompoundPrecedentCited',
      writeList: w.claimCompoundPrecedents,
      emptyMsg: `👑⚖️⛓️📈💎🔨💎 No claim-auction or dissent-claim royalties wait in your name. Claim-royalty auctions skim 5% for the opener (.dissentbid auction close); citations pay ${DISSENT_CLAIM_PRECEDENT_ROYALTY} each (.claimbid precedent cite).`,
      note: '5% claim-auction skim + dissent-claim citations',
      buttons: ['.claimbid precedent cite', '.dissentclaim claim'] });
  return R(`👑⚖️⛓️📈💎🔨💎📜 *CLAIM-AUCTION ROYALTIES / DISSENT-CLAIM PRECEDENTS* — royalties collected ${n.claimAuctionRoyalties} stones · dissent-claim precedents on record ${w.dissentClaimPrecedents.length} · cited by you ${n.dissentClaimPrecedents}\n` +
    `Cite dissent-claim precedent (bonus 15%): .claimbid precedent cite · claim claim-auction/dissent-claim royalties: .claimbid royalty`,
    ['.claimbid precedent cite', '.dissentclaim claim']);
}, ['claimauctionroyalty', 'dissentclaimlaw']);

// ── Ultimate-royalty compounding + lock-claim precedents ─────────────────
cmd('ultimatelaw', 'Raid ultimate-royalty compounding + lock-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.reinvestmentUltimatePrecedents ??= []; w.lockClaimPrecedents ??= [];
  w.lockBreakPrecedents ??= [];
  if (sub === 'compound' || sub === 'grow') {
    const mine = w.reinvestmentUltimatePrecedents.find(x =>
      x.holder === ctx.from || x.holderName === ctx.u.name);
    if (!mine)
      return R('🏷️🌟⛓️↩️🌟📜💎📈 Ultimate-royalty compounding marks your own reinvestment-ultimate law. Unleash one first: .lockroyalty ultimate → .raiddraft ultimate');
    if (mine.royaltyCompound)
      return R(`🏷️🌟⛓️↩️🌟📜💎📈 Your ultimate pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.lockcompound precedent cite composes the growth). Claim: .lockcompound royalty`);
    mine.royaltyCompound = true;
    n.ultimateRoyaltyCompounds++; n.fame += 2;
    return R(`🏷️🌟⛓️↩️🌟📜💎📈✨ *ULTIMATE-ROYALTY COMPOUNDING — ${ctx.u.name}'s ultimate pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.lockcompound precedent cite composes it), fame +2. Claim: .lockcompound royalty`,
      ['.lockcompound precedent cite', '.lockcompound royalty']);
  }
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.lockClaimPrecedents,
      royalty: LOCK_CLAIM_PRECEDENT_ROYALTY, label: 'LOCK-CLAIM',
      holderNameKey: 'holderName', flag: 'lockClaimPrecedentCited',
      counter: 'lockClaimPrecedents', icon: '🏷️🌕🔒💥📜💎📜',
      emptyMsg: '🏷️🌕🔒💥📜💎📜 No lock-claim precedent stands to cite. A lock-royalty claim writes one: .lockroyalty royalty',
      standing: w.lockBreakPrecedents.some(x => x.royaltyCompound
        && (x.royaltyPool || 0) > 0
        && (x.breaker === ctx.from || x.breakerName === ctx.u.name)),
      standingMsg: '🏷️🌕🔒💥📜💎📜 Precedent citation deepens a standing compound lock claim. Compound a lock pool first: .lockcompound compound',
      effect: 'Your next lock-royalty claim pays a further 15% (.lockroyalty royalty composes the citation)',
      buttons: ['.lockroyalty royalty', '.ultimatelaw royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'LOCK-CLAIM',
      counter: 'lockPrecedentRoyalties', icon: '🏷️🌕🔒💥📜💎📜💎',
      pools: [{ list: w.lockClaimPrecedents, ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      emptyMsg: `🏷️🌕🔒💥📜💎📜💎 No lock-claim royalties wait in your name. Citations pay ${LOCK_CLAIM_PRECEDENT_ROYALTY} each: .ultimatelaw precedent cite`,
      note: `${LOCK_CLAIM_PRECEDENT_ROYALTY} a citation`,
      buttons: ['.ultimatelaw precedent cite', '.lockroyalty royalty'] });
  return R(`🏷️🌟📜💎📈🔒📜 *ULTIMATE COMPOUNDING / LOCK-CLAIM PRECEDENTS* — ultimate pools compounded by you ${n.ultimateRoyaltyCompounds} · lock-claim precedents on record ${w.lockClaimPrecedents.length} · cited by you ${n.lockClaimPrecedents}\n` +
    `Compound your ultimate pool: .ultimatelaw compound · cite lock-claim precedent (+15% claim): .ultimatelaw precedent cite · claim its royalties: .ultimatelaw royalty`,
    ['.ultimatelaw compound', '.lockcompound royalty']);
}, ['ultimategrow', 'lockclaimlaw']);

// ── Endowment-royalty compounding + forfeit-claim precedents ─────────────
cmd('endowmentlaw', 'Regent endowment-royalty compounding + forfeit-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  w.forfeitClaimPrecedents ??= [];
  if (sub === 'compound' || sub === 'grow') {
    const share = town.endowmentBy?.[ctx.from] || 0;
    if (!share)
      return R('🏛️👑🔔💎🏦📈📈 Endowment-royalty compounding marks your own endowed share. Endow first: .forfeitroyalty endow <stones>');
    town.endowmentRoyaltyCompoundBy ??= {};
    if (town.endowmentRoyaltyCompoundBy[ctx.from])
      return R(`🏛️👑🔔💎🏦📈📈 Your endowed share (${share} stones) already compounds its royalty — each yield pays +10% and the growth folds into your share (.forfeitcompound yield composes it).`);
    town.endowmentRoyaltyCompoundBy[ctx.from] = true;
    n.endowmentRoyaltyCompounds++; n.fame += 2;
    return R(`🏛️👑🔔💎🏦📈📈✨ *ENDOWMENT-ROYALTY COMPOUNDING — ${ctx.u.name}'s ${share}-stone endowed share of ${REGIONS[region].name}'s stipend fund now compounds its royalty*: each daily yield pays 5% +10% and the growth folds into your share and the fund (.forfeitcompound yield composes the compounding), fame +2.`,
      ['.forfeitcompound yield', '.forfeitclaim auction open']);
  }
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.forfeitClaimPrecedents,
      royalty: FORFEIT_CLAIM_PRECEDENT_ROYALTY, label: 'FORFEIT-CLAIM',
      holderNameKey: 'holderName', flag: 'forfeitClaimPrecedentCited',
      counter: 'forfeitClaimPrecedents', icon: '🏛️👑⚖️📜💎📈📜',
      emptyMsg: '🏛️👑⚖️📜💎📈📜 No forfeit-claim precedent stands to cite. A forfeit-compound claim writes one: .forfeitclaim claim',
      standing: w.forfeitAppealPrecedents.some(x => x.royaltyCompound
        && (x.royaltyPool || 0) > 0
        && (x.regent === ctx.from || x.regentName === ctx.u.name)),
      standingMsg: '🏛️👑⚖️📜💎📈📜 Precedent citation deepens a standing compound forfeit claim. Compound a forfeit pool first: .forfeitcompound compound',
      effect: 'Your next forfeit-compound claim bonus rises to 15% (.forfeitclaim claim composes the citation)',
      buttons: ['.forfeitclaim claim', '.endowmentlaw royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'FORFEIT-CLAIM',
      counter: 'forfeitRoyalties', icon: '🏛️👑⚖️📜💎📈📜💎',
      pools: [{ list: w.forfeitClaimPrecedents, ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      emptyMsg: `🏛️👑⚖️📜💎📈📜💎 No forfeit-claim royalties wait in your name. Citations pay ${FORFEIT_CLAIM_PRECEDENT_ROYALTY} each: .endowmentlaw precedent cite`,
      note: `${FORFEIT_CLAIM_PRECEDENT_ROYALTY} a citation`,
      buttons: ['.endowmentlaw precedent cite', '.forfeitclaim claim'] });
  return R(`🏛️👑🔔🏦📈📈⚖️📜 *ENDOWMENT COMPOUNDING / FORFEIT-CLAIM PRECEDENTS — ${REGIONS[region].name}* · shares compounded by you ${n.endowmentRoyaltyCompounds} · your share ${town.endowmentBy?.[ctx.from] || 0} · forfeit-claim precedents on record ${w.forfeitClaimPrecedents.length}\n` +
    `Compound your endowed share: .endowmentlaw compound · cite forfeit-claim precedent (bonus 15%): .endowmentlaw precedent cite · claim its royalties: .endowmentlaw royalty`,
    ['.endowmentlaw compound', '.forfeitcompound yield']);
}, ['endowmentgrow', 'forfeitclaimlaw']);

// ── Release-claim precedents + reprieve-royalty compounding ──────────────
cmd('releaselaw', 'Stable league release-claim precedents + reprieve-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.releaseClaimPrecedents ??= []; w.dowryReleasePrecedents ??= [];
  w.reprieveBondPools ??= {};
  if (sub === 'compound' || sub === 'grow') {
    const riderId = ctx.mentions[0];
    const bondPool = riderId ? w.reprieveBondPools[riderId]
      : Object.values(w.reprieveBondPools)
          .find(bp => bp.contributors[ctx.from]);
    if (!bondPool || !bondPool.contributors[ctx.from])
      return R('Usage: .releaselaw compound [@rider] — a backer compounds the royalty on their compound pool (+25% win, +15% early settle). Pool and compound first: .reprievepool pool @rider <stones> → .reprievecompound compound');
    if (!bondPool.compound)
      return R(`🐎⬆️🕊️💎🤝📈💎📈 Royalty compounding stands on a compound pool behind ${bondPool.riderName}. Compound it first: .reprievecompound compound`);
    if (bondPool.royaltyCompound)
      return R(`🐎⬆️🕊️💎🤝📈💎📈 The pool behind ${bondPool.riderName} (${bondPool.total} stones) already compounds its royalty — a win returns +25%, early settle +15% (.reprieve race / .reprieveclaim claim compose it).`);
    bondPool.royaltyCompound = true;
    n.reprieveRoyaltyCompounds++; n.fame += 2;
    return R(`🐎⬆️🕊️💎🤝📈💎📈✨ *REPRIEVE-ROYALTY COMPOUNDING — the ${bondPool.total}-stone pool behind ${bondPool.riderName} now compounds its royalty*: a reprieve win returns every backer +25% instead of +20% (your ${bondPool.contributors[ctx.from]} → ${reprieveRoyaltyReturnFor(bondPool.contributors[ctx.from], bondPool)} — .reprieve race composes it; early settle pays +15%: .reprieveclaim claim), fame +2.`,
      ['.reprieve race', '.reprieveclaim claim']);
  }
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.releaseClaimPrecedents,
      royalty: RELEASE_CLAIM_PRECEDENT_ROYALTY, label: 'RELEASE-CLAIM',
      holderNameKey: 'holderName', flag: 'releaseClaimPrecedentCited',
      counter: 'releaseClaimPrecedents', icon: '🧎💍💰📜💎📜',
      emptyMsg: '🧎💍💰📜💎📜 No release-claim precedent stands to cite. A release-royalty claim writes one: .reprievecompound royalty',
      standing: w.dowryReleasePrecedents.some(x => x.royaltyCompound
        && (x.royaltyPool || 0) > 0
        && (x.to === ctx.from || x.from === ctx.from
          || x.toName === ctx.u.name || x.fromName === ctx.u.name)),
      standingMsg: '🧎💍💰📜💎📜 Precedent citation deepens a standing compound release claim. Compound a release pool first: .reprieveclaim compound',
      effect: 'Your next release-royalty claim pays a further 15% (.reprievecompound royalty composes the citation)',
      buttons: ['.reprievecompound royalty', '.releaselaw royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'RELEASE-CLAIM',
      counter: 'releasePrecedentRoyalties', icon: '🧎💍💰📜💎📜💎',
      pools: [{ list: w.releaseClaimPrecedents, ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      emptyMsg: `🧎💍💰📜💎📜💎 No release-claim royalties wait in your name. Citations pay ${RELEASE_CLAIM_PRECEDENT_ROYALTY} each: .releaselaw precedent cite`,
      note: `${RELEASE_CLAIM_PRECEDENT_ROYALTY} a citation`,
      buttons: ['.releaselaw precedent cite', '.reprievecompound royalty'] });
  return R(`🧎💍📜💎📜🐎💎📈 *RELEASE-CLAIM PRECEDENTS / REPRIEVE-ROYALTY COMPOUNDING* — release-claim precedents on record ${w.releaseClaimPrecedents.length} · cited by you ${n.releaseClaimPrecedents} · royalty pools compounded by you ${n.reprieveRoyaltyCompounds}\n` +
    `Cite release-claim precedent (+15% claim): .releaselaw precedent cite · claim its royalties: .releaselaw royalty · compound a pool royalty (+25% win): .releaselaw compound [@rider]`,
    ['.releaselaw precedent cite', '.reprievecompound royalty']);
}, ['releaseclaimlaw', 'reprieveroyaltygrow']);

// ── Graduation-course precedents + royalty-claim auctions ────────────────
cmd('graduationlaw', 'Lineage graduation-course precedents + royalty-claim auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.graduationCoursePrecedents ??= []; w.royaltyClaimPrecedents ??= [];
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.graduationCoursePrecedents,
      royalty: GRADUATION_COURSE_PRECEDENT_ROYALTY,
      label: 'GRADUATION-COURSE', holderNameKey: 'holderName',
      flag: 'graduationCoursePrecedentCited',
      counter: 'graduationCoursePrecedents', icon: '💉🧬🏫🎓📚📜',
      emptyMsg: '💉🧬🏫🎓📚📜 No graduation-course precedent stands to cite. Studying a graduation course writes one: .royaltyclaimlaw course <strain>',
      standing: Object.values(n.vaccine.schoolGraduate || {}).some(Boolean),
      standingMsg: '💉🧬🏫🎓📚📜 Precedent citation deepens a graduate\'s next course. Graduate first: .royaltyclaim graduate <strain>',
      effect: 'Your next graduation course grants a further level (.royaltyclaimlaw course composes the citation)',
      buttons: ['.royaltyclaimlaw course venom', '.graduationlaw royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'GRADUATION-COURSE',
      counter: 'royaltyRoyalties', icon: '💉🧬🏫🎓📚📜💎',
      pools: [{ list: w.graduationCoursePrecedents, ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      citedFlag: 'graduationClaimPrecedentCited',
      writeList: w.graduationClaimPrecedents ??= [],
      emptyMsg: `💉🧬🏫🎓📚📜💎 No graduation-course royalties wait in your name. Citations pay ${GRADUATION_COURSE_PRECEDENT_ROYALTY} each: .graduationlaw precedent cite`,
      note: `${GRADUATION_COURSE_PRECEDENT_ROYALTY} a citation`,
      buttons: ['.graduationlaw precedent cite', '.royaltyclaimlaw course venom'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.royaltyClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'ROYALTY-CLAIM',
      cmdName: 'graduationlaw', counter: 'royaltyClaimAuctions',
      skimPools: w.royaltyAuctionRoyaltyPools ??= [],
      icon: '☠️📜⚖️💎📈🔨' });
  return R(`💉🏫🎓📚📜☠️📜🔨 *GRADUATION-COURSE PRECEDENTS / ROYALTY-CLAIM AUCTIONS* — course precedents on record ${w.graduationCoursePrecedents.length} · cited by you ${n.graduationCoursePrecedents} · auctions ${n.royaltyClaimAuctions}\n` +
    `Cite graduation-course precedent (+1 course level): .graduationlaw precedent cite · claim its royalties: .graduationlaw royalty · auction a royalty-claim pool: .graduationlaw auction open|bid|close [stones]`,
    ['.graduationlaw precedent cite', '.royaltyclaimlaw course venom']);
}, ['graduationprecedent', 'royaltyclaimauction']);

// ── Auction-dividend compounding + reunion-claim precedents ──────────────
cmd('dividendcompound', 'Pet syndicate auction-dividend compounding + reunion-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.reunionClaimPrecedents ??= [];
  if (sub === 'compound' || sub === 'grow') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.members[ctx.from]);
    if (!lot)
      return R('Usage: .dividendcompound compound <syndicateLot#> — mark your auction-dividend share compounding (+10%). Hold a seat first: .gen10syndicate join <lot>');
    if (!lot.members[ctx.from])
      return R(`🐾🤝🪑🔨💎💎📈 You hold no seat in syndicate #${lot.id}. Buy in: .gen10syndicate join ${lot.id}`);
    lot.auctionDividendCompoundBy ??= {};
    if (lot.auctionDividendCompoundBy[ctx.from])
      return R(`🐾🤝🪑🔨💎💎📈 Your auction dividend in syndicate #${lot.id} already compounds (pool ${lot.royaltyAuctionDividendPool || 0} — each split pays your share +10%: .reunioncompound dividend ${lot.id}).`);
    lot.auctionDividendCompoundBy[ctx.from] = true;
    n.auctionDividendCompounds++; n.fame += 2;
    return R(`🐾🤝🪑🔨💎💎📈✨ *AUCTION-DIVIDEND COMPOUNDING — ${ctx.u.name}'s auction-dividend share in syndicate #${lot.id} (${lot.stud.name}) now compounds*: each dividend split pays your share a further 10% atop the split (.reunioncompound dividend ${lot.id} composes the compounding), fame +2.`,
      ['.reunioncompound dividend ' + lot.id, '.gen10syndicate hire ' + lot.id]);
  }
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.reunionClaimPrecedents,
      royalty: REUNION_CLAIM_PRECEDENT_ROYALTY, label: 'REUNION-CLAIM',
      holderNameKey: 'holderName', flag: 'reunionClaimPrecedentCited',
      counter: 'reunionClaimPrecedents', icon: '🐾🤝↩️💎📈📜',
      emptyMsg: '🐾🤝↩️💎📈📜 No reunion-claim precedent stands to cite. A reunion-yield dividend claim writes one: .reunionyield dividend <lot>',
      standing: w.studSyndicates.some(l => l.members[ctx.from]
        && (l.reinvested?.[ctx.from] || 0) > 0),
      standingMsg: '🐾🤝↩️💎📈📜 Precedent citation deepens a standing reinvested reunion weight. Fold a reunion share first: .reunionreinvest reinvest <lot>',
      effect: 'Your next reunion-yield dividend pays a further 10% (.reunionyield dividend composes the citation)',
      buttons: ['.reunionyield dividend', '.dividendcompound royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'REUNION-CLAIM',
      counter: 'royaltyAuctionDividends', icon: '🐾🤝↩️💎📈📜💎',
      pools: [{ list: w.reunionClaimPrecedents, ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      emptyMsg: `🐾🤝↩️💎📈📜💎 No reunion-claim royalties wait in your name. Citations pay ${REUNION_CLAIM_PRECEDENT_ROYALTY} each: .dividendcompound precedent cite`,
      note: `${REUNION_CLAIM_PRECEDENT_ROYALTY} a citation`,
      buttons: ['.dividendcompound precedent cite', '.reunionyield dividend'] });
  const lots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🤝🪑🔨💎💎📈↩️📜 *AUCTION-DIVIDEND COMPOUNDING / REUNION-CLAIM PRECEDENTS* — shares compounded by you ${n.auctionDividendCompounds} · reunion-claim precedents on record ${w.reunionClaimPrecedents.length} · cited by you ${n.reunionClaimPrecedents}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · auction dividend pool ${l.royaltyAuctionDividendPool || 0}${l.auctionDividendCompoundBy?.[ctx.from] ? ' 📈 dividend compounding' : ''}`).join('\n') + '\n'
      : 'You hold no syndicate seat. Pool blood: .gen10syndicate\n') +
    `Compound your auction dividend: .dividendcompound compound <lot> · cite reunion-claim precedent (+10% yield): .dividendcompound precedent cite · claim its royalties: .dividendcompound royalty`,
    ['.dividendcompound compound', '.reunioncompound dividend']);
}, ['auctiondividendgrow', 'reunionclaimlaw']);

// ── Yield-claim compounding + resonance-royalty auctions ─────────────────
cmd('yieldlaw', 'Hunter guild hall yield-claim compounding + resonance-royalty auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  w.yieldClaimPrecedents ??= [];
  if (sub === 'compound' || sub === 'grow') {
    if (!n.hunterGuild) return R('🎯🛡️💎📈💎📈 Yield-claim compounding is guild work. Join: .hunterguild join');
    const stake = pool.contributors?.[ctx.from] || 0;
    if (!stake || !pool.yieldCompoundBy?.[ctx.from])
      return R('🎯🛡️💎📈💎📈 Yield-claim compounding stands on a compound-marked yield. Compound it first: .resonancetier compound');
    pool.yieldClaimCompoundBy ??= {};
    if (pool.yieldClaimCompoundBy[ctx.from])
      return R(`🎯🛡️💎📈💎📈 Your yield claim already compounds (stake ${stake} — each claim pays +10% and folds the growth into stake: .resonancedividend claim).`);
    pool.yieldClaimCompoundBy[ctx.from] = true;
    n.yieldClaimCompounds++; n.hunterPts += 2; w.hunterGuild.pts += 2;
    return R(`🎯🛡️💎📈💎📈✨ *YIELD-CLAIM COMPOUNDING — ${ctx.u.name}'s yield claim now compounds* on the ${stake}-stone stake: each yield-compound claim pays a further 10% and folds the growth into stake (.resonancedividend claim composes the compounding). Standing +2.`,
      ['.resonancedividend claim', '.resonancecompound precedent cite']);
  }
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.yieldClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'RESONANCE-ROYALTY',
      cmdName: 'yieldlaw', counter: 'resonanceRoyaltyAuctions',
      skimPools: w.yieldAuctionRoyaltyPools ??= [],
      icon: '🎯🏛️👑🎼🔔💎🔨' });
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🛡️💎📈💎📈🔔💎🔨 *YIELD-CLAIM COMPOUNDING / RESONANCE-ROYALTY AUCTIONS* — hall Lv${hall.level}/5 · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)}) · your stake ${pool.contributors?.[ctx.from] || 0}${pool.yieldClaimCompoundBy?.[ctx.from] ? ' 📈 yield claim compounding' : ''} · claims compounded ${n.yieldClaimCompounds} · auctions ${n.resonanceRoyaltyAuctions}\n` +
    `Compound your yield claim (+10%, folds into stake): .yieldlaw compound · auction a resonance-royalty pool: .yieldlaw auction open|bid|close [stones]`,
    ['.yieldlaw compound', '.resonancedividend claim']);
}, ['yieldclaimcompound', 'resonanceroyaltyauction']);

// ── Panel-auction royalties + sunset-claim precedents ────────────────────
cmd('panellaw', 'Heir-war panel-auction royalties + sunset-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.panelAuctionRoyaltyPools ??= []; w.sunsetClaimPrecedents ??= [];
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.sunsetClaimPrecedents,
      royalty: SUNSET_CLAIM_PRECEDENT_ROYALTY, label: 'SUNSET-CLAIM',
      holderNameKey: 'holderName', flag: 'sunsetClaimPrecedentCited',
      counter: 'sunsetClaimPrecedents', icon: '👑🌑🕊️🌇📜💎📈📜',
      emptyMsg: '👑🌑🕊️🌇📜💎📈📜 No sunset-claim precedent stands to cite. A sunset-compound claim writes one: .sunsetclaim claim',
      standing: w.sunsetAppealPrecedents.some(x => x.royaltyCompound
        && (x.royaltyPool || 0) > 0
        && (x.trueBy === ctx.from || x.rivalBy === ctx.from
          || x.trueName === ctx.u.name || x.rivalName === ctx.u.name)),
      standingMsg: '👑🌑🕊️🌇📜💎📈📜 Precedent citation deepens a standing compound sunset claim. Compound a sunset pool first: .sunsetcompound compound',
      effect: 'Your next sunset-compound claim bonus rises to 15% (.sunsetclaim claim composes the citation)',
      buttons: ['.sunsetclaim claim', '.panellaw royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'PANEL-AUCTION',
      counter: 'panelAuctionRoyalties', icon: '🕊️🔏📜💎📈💎🔨💎',
      pools: [
        { list: w.panelAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.sunsetClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: `🕊️🔏📜💎📈💎🔨💎 No panel-auction or sunset-claim royalties wait in your name. Panel-royalty auctions skim 5% for the opener (.sunsetclaim auction close); citations pay ${SUNSET_CLAIM_PRECEDENT_ROYALTY} each (.panellaw precedent cite).`,
      note: '5% panel-auction skim + sunset-claim citations',
      buttons: ['.panellaw precedent cite', '.sunsetclaim claim'] });
  return R(`🕊️🔏💎🔨💎🌇📜 *PANEL-AUCTION ROYALTIES / SUNSET-CLAIM PRECEDENTS* — royalties collected ${n.panelAuctionRoyalties} stones · sunset-claim precedents on record ${w.sunsetClaimPrecedents.length} · cited by you ${n.sunsetClaimPrecedents}\n` +
    `Cite sunset-claim precedent (bonus 15%): .panellaw precedent cite · claim panel-auction/sunset-claim royalties: .panellaw royalty`,
    ['.panellaw precedent cite', '.sunsetclaim claim']);
}, ['panelauctionroyalty', 'sunsetclaimlaw']);
}
