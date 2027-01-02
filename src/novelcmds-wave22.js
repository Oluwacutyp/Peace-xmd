// Novel wave-22 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbid, claimlaw, ultimatebid, endowmentbid, releasebid, graduationbid, dividendbid, yieldbid, panelbid.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave22(cmd, deps) {
  const { CLAIM_COMPOUND_PRECEDENT_ROYALTY, R, REGIONS, citeClaimPrecedent, claimRoyaltyPools, compoundSkimPool, ensureJ, ensureNovel, poolAuction, world } = deps;
// ── Wave 22: buyback bids, claim law, ultimate bids, endowment
// bids, release bids, graduation bids, dividend bids, yield bids,
// panel bids.
// Buyback-claim auctions + forgery-royalty compounding, dissent-
// auction royalties + claim-compound precedents, ultimate-claim
// auctions + lock-royalty compounding, endowment-claim auctions
// + forfeit-royalty compounding, release-auction royalties +
// reprieve-royalty compounding, graduation-claim auctions +
// royalty-royalty compounding, dividend-claim auctions + reunion-
// royalty compounding, yield-royalty compounding + resonance-
// auction royalties, panel-auction compounding + sunset-claim
// auctions. All composed into wave 1–21 state. VIP dormant, gear

// ── Buyback-claim auctions + forgery-royalty compounding ─────────────────
cmd('buybackbid', 'Provenance buyback-claim auctions + forgery-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.buybackClaimPrecedents ??= []; w.forgeryAuctionRoyaltyPools ??= [];
  if (sub === 'compound' || sub === 'grow')
    return compoundSkimPool(ctx, { list: w.forgeryAuctionRoyaltyPools,
      counter: 'forgeryAuctionRoyaltyCompounds',
      label: 'FORGERY-ROYALTY', icon: '👑🏺📜💎📈🔨💎📈',
      emptyMsg: '👑🏺📜💎📈🔨💎📈 Forgery-royalty compounding marks your own forgery-auction skim pool. A forgery-claim auction writes one: .buybackcompound auction close',
      source: '.buybackcompound auction close / .buybackbid auction close',
      claimCmd: '.forgerybid royalty',
      buttons: ['.forgerybid royalty', '.buybackbid auction open'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'FORGERY-AUCTION',
      counter: 'forgeryAuctionRoyalties', icon: '👑🏺📜💎📈🔨💎',
      pools: [
        { list: w.forgeryAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.buybackClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: '👑🏺📜💎📈🔨💎 No forgery-auction royalties wait in your name. Forgery/buyback-claim auctions skim 5% for the opener (.buybackcompound auction close).',
      note: '5% forgery/buyback auction skim, compounded where marked',
      buttons: ['.buybackbid compound', '.forgerylaw royalty'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.buybackClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'BUYBACK-CLAIM',
      cmdName: 'buybackbid', counter: 'buybackClaimAuctions',
      skimPools: w.forgeryAuctionRoyaltyPools,
      icon: '👑🏺🔨↩️💎📜🔨' });
  return R(`👑🏺🔨↩️📜🔨💎📈 *BUYBACK-CLAIM AUCTIONS / FORGERY-ROYALTY COMPOUNDING* — auctions ${n.buybackClaimAuctions} · skim pools compounded by you ${n.forgeryAuctionRoyaltyCompounds} · buyback-claim precedents on record ${w.buybackClaimPrecedents.length}\n` +
    `Auction a buyback-claim pool: .buybackbid auction open|bid|close [stones] · compound your forgery skim pool: .buybackbid compound · claim its royalties: .buybackbid royalty`,
    ['.buybackbid auction open', '.forgerybid royalty']);
}, ['buybackclaimauction', 'forgeryroyaltygrow']);

// ── Dissent-auction royalties + claim-compound precedents ─────────────────
cmd('claimlaw', 'Precedent dissent-auction royalties + claim-compound precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.dissentAuctionRoyaltyPools ??= []; w.claimCompoundPrecedents ??= [];
  w.claimAuctionRoyaltyPools ??= [];
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w.claimCompoundPrecedents,
      royalty: CLAIM_COMPOUND_PRECEDENT_ROYALTY,
      label: 'CLAIM-COMPOUND', holderNameKey: 'holderName',
      flag: 'claimCompoundPrecedentCited',
      counter: 'claimCompoundPrecedents', icon: '👑⚖️⛓️📈💎📜',
      emptyMsg: '👑⚖️⛓️📈💎📜 No claim-compound precedent stands to cite. A claim-auction royalty claim writes one: .claimbid royalty',
      standing: w.claimAuctionRoyaltyPools.some(x =>
        (x.royaltyPool || 0) > 0
        && (x.holder === ctx.from || x.holderName === ctx.u.name)),
      standingMsg: '👑⚖️⛓️📈💎📜 Precedent citation deepens a standing claim-auction skim claim. A claim-royalty auction writes one: .dissentbid auction close',
      effect: 'Your next claim-auction royalty claim pays a further 15% (.claimbid royalty composes the citation)',
      buttons: ['.claimbid royalty', '.claimlaw royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'DISSENT-AUCTION',
      counter: 'dissentAuctionRoyalties', icon: '👑⚖️📜🔨💎💎',
      pools: [
        { list: w.dissentAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.claimCompoundPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: `👑⚖️📜🔨💎💎 No dissent-auction or claim-compound royalties wait in your name. Dissent-claim auctions skim 5% for the opener (.dissentauction auction close); citations pay ${CLAIM_COMPOUND_PRECEDENT_ROYALTY} each (.claimlaw precedent cite).`,
      note: '5% dissent-auction skim + claim-compound citations',
      buttons: ['.claimlaw precedent cite', '.claimbid royalty'] });
  return R(`👑⚖️🔨💎⛓️📈📜 *DISSENT-AUCTION ROYALTIES / CLAIM-COMPOUND PRECEDENTS* — royalties collected ${n.dissentAuctionRoyalties} stones · claim-compound precedents on record ${w.claimCompoundPrecedents.length} · cited by you ${n.claimCompoundPrecedents}\n` +
    `Cite claim-compound precedent (+15% claim): .claimlaw precedent cite · claim dissent-auction/claim-compound royalties: .claimlaw royalty`,
    ['.claimlaw precedent cite', '.claimbid royalty']);
}, ['dissentauctionroyalty', 'claimcompoundlaw']);

// ── Ultimate-claim auctions + lock-royalty compounding ───────────────────
cmd('ultimatebid', 'Raid ultimate-claim auctions + lock-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.ultimateClaimPrecedents ??= []; w.lockAuctionRoyaltyPools ??= [];
  if (sub === 'compound' || sub === 'grow')
    return compoundSkimPool(ctx, { list: w.lockAuctionRoyaltyPools,
      counter: 'lockAuctionRoyaltyCompounds',
      label: 'LOCK-ROYALTY', icon: '🏷️🌕🔒💥📜💎📈',
      emptyMsg: '🏷️🌕🔒💥📜💎📈 Lock-royalty compounding marks your own ultimate-auction skim pool. An ultimate-claim auction writes one: .ultimatebid auction close',
      source: '.ultimatebid auction close',
      claimCmd: '.ultimatebid royalty',
      buttons: ['.ultimatebid royalty', '.lockcompound royalty'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'LOCK-AUCTION',
      counter: 'lockPrecedentRoyalties', icon: '🏷️🌟⛓️↩️🔨💎',
      pools: [
        { list: w.lockAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.ultimateClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: '🏷️🌟⛓️↩️🔨💎 No lock-auction royalties wait in your name. Ultimate-claim auctions skim 5% for the opener (.ultimatebid auction close).',
      note: '5% ultimate-claim auction skim, compounded where marked',
      buttons: ['.ultimatebid compound', '.lockbid royalty'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.ultimateClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'ULTIMATE-CLAIM',
      cmdName: 'ultimatebid', counter: 'ultimateClaimAuctions',
      skimPools: w.lockAuctionRoyaltyPools,
      icon: '🏷️🌟⛓️↩️📜💎🔨' });
  return R(`🏷️🌟📜🔨🔒💎📈 *ULTIMATE-CLAIM AUCTIONS / LOCK-ROYALTY COMPOUNDING* — auctions ${n.ultimateClaimAuctions} · skim pools compounded by you ${n.lockAuctionRoyaltyCompounds} · ultimate-claim precedents on record ${w.ultimateClaimPrecedents.length}\n` +
    `Auction an ultimate-claim pool: .ultimatebid auction open|bid|close [stones] · compound your lock skim pool: .ultimatebid compound · claim its royalties: .ultimatebid royalty`,
    ['.ultimatebid auction open', '.lockcompound royalty']);
}, ['ultimateclaimauction', 'lockroyaltygrow']);

// ── Endowment-claim auctions + forfeit-royalty compounding ───────────────
cmd('endowmentbid', 'Regent endowment-claim auctions + forfeit-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.endowmentClaimPrecedents ??= []; w.forfeitAuctionRoyaltyPools ??= [];
  if (sub === 'compound' || sub === 'grow')
    return compoundSkimPool(ctx, { list: w.forfeitAuctionRoyaltyPools,
      counter: 'forfeitAuctionRoyaltyCompounds',
      label: 'FORFEIT-ROYALTY', icon: '🏛️👑⚖️📜💎📈',
      emptyMsg: '🏛️👑⚖️📜💎📈 Forfeit-royalty compounding marks your own endowment-auction skim pool. An endowment-claim auction writes one: .endowmentbid auction close',
      source: '.endowmentbid auction close',
      claimCmd: '.endowmentbid royalty',
      buttons: ['.endowmentbid royalty', '.forfeitcompound yield'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'FORFEIT-AUCTION',
      counter: 'forfeitRoyalties', icon: '🏛️👑🔔💎🏦🔨💎',
      pools: [
        { list: w.forfeitAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.endowmentClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: '🏛️👑🔔💎🏦🔨💎 No forfeit-auction royalties wait in your name. Endowment-claim auctions skim 5% for the opener (.endowmentbid auction close).',
      note: '5% endowment-claim auction skim, compounded where marked',
      buttons: ['.endowmentbid compound', '.forfeitbid royalty'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.endowmentClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'ENDOWMENT-CLAIM',
      cmdName: 'endowmentbid', counter: 'endowmentClaimAuctions',
      skimPools: w.forfeitAuctionRoyaltyPools,
      icon: '🏛️👑🔔💎🏦📜🔨' });
  return R(`🏛️🔔📜🔨⚖️💎📈 *ENDOWMENT-CLAIM AUCTIONS / FORFEIT-ROYALTY COMPOUNDING — ${REGIONS[j.region].name}* · auctions ${n.endowmentClaimAuctions} · skim pools compounded by you ${n.forfeitAuctionRoyaltyCompounds} · endowment-claim precedents on record ${w.endowmentClaimPrecedents.length}\n` +
    `Auction an endowment-claim pool: .endowmentbid auction open|bid|close [stones] · compound your forfeit skim pool: .endowmentbid compound · claim its royalties: .endowmentbid royalty`,
    ['.endowmentbid auction open', '.forfeitcompound yield']);
}, ['endowmentclaimauction', 'forfeitroyaltygrow']);

// ── Release-auction royalties + reprieve-royalty compounding ─────────────
cmd('releasebid', 'Stable league release-auction royalties + reprieve-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.releaseAuctionRoyaltyPools ??= []; w.releaseClaimPrecedents ??= [];
  if (sub === 'compound' || sub === 'grow')
    return compoundSkimPool(ctx, { list: w.releaseAuctionRoyaltyPools,
      counter: 'reprieveAuctionRoyaltyCompounds',
      label: 'REPRIEVE-ROYALTY', icon: '🐎⬆️🕊️💎🤝📈',
      emptyMsg: '🐎⬆️🕊️💎🤝📈 Reprieve-royalty compounding marks your own release-auction skim pool. A release-royalty auction writes one: .reprievelaw auction close',
      source: '.reprievelaw auction close',
      claimCmd: '.releasebid royalty',
      buttons: ['.releasebid royalty', '.reprieveclaim claim'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'RELEASE-AUCTION',
      counter: 'releaseAuctionRoyalties', icon: '🧎💍💰📜🔨💎',
      pools: [{ list: w.releaseAuctionRoyaltyPools, ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      emptyMsg: '🧎💍💰📜🔨💎 No release-auction royalties wait in your name. Release-royalty auctions skim 5% for the opener (.reprievelaw auction close).',
      note: '5% release-auction skim, compounded where marked',
      buttons: ['.releasebid compound', '.reprievelaw royalty'] });
  return R(`🧎💍🔨💎🐎💎📈 *RELEASE-AUCTION ROYALTIES / REPRIEVE-ROYALTY COMPOUNDING* — royalties collected ${n.releaseAuctionRoyalties} stones · skim pools compounded by you ${n.reprieveAuctionRoyaltyCompounds} · release-claim precedents on record ${w.releaseClaimPrecedents.length}\n` +
    `Compound your release skim pool: .releasebid compound · claim release-auction royalties: .releasebid royalty · auction a release pool: .reprievelaw auction open`,
    ['.releasebid compound', '.reprievelaw auction open']);
}, ['releaseauctionroyalty', 'reprieveroyaltycompound']);

// ── Graduation-claim auctions + royalty-royalty compounding ──────────────
cmd('graduationbid', 'Lineage graduation-claim auctions + royalty-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.graduationClaimPrecedents ??= []; w.royaltyAuctionRoyaltyPools ??= [];
  if (sub === 'compound' || sub === 'grow')
    return compoundSkimPool(ctx, { list: w.royaltyAuctionRoyaltyPools,
      counter: 'royaltyAuctionRoyaltyCompounds',
      label: 'ROYALTY-ROYALTY', icon: '☠️📜⚖️💎📈🔨💎📈',
      emptyMsg: '☠️📜⚖️💎📈🔨💎📈 Royalty-royalty compounding marks your own royalty-auction skim pool. A royalty-claim auction writes one: .graduationlaw auction close',
      source: '.graduationlaw auction close / .graduationbid auction close',
      claimCmd: '.royaltybid royalty',
      buttons: ['.royaltybid royalty', '.graduationbid auction open'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'ROYALTY-AUCTION',
      counter: 'royaltyAuctionRoyalties', icon: '☠️📜⚖️💎📈🔨💎',
      pools: [
        { list: w.royaltyAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.graduationClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: '☠️📜⚖️💎📈🔨💎 No royalty-auction royalties wait in your name. Royalty/graduation-claim auctions skim 5% for the opener (.graduationlaw auction close).',
      note: '5% royalty/graduation auction skim, compounded where marked',
      buttons: ['.graduationbid compound', '.graduationlaw royalty'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.graduationClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'GRADUATION-CLAIM',
      cmdName: 'graduationbid', counter: 'graduationClaimAuctions',
      skimPools: w.royaltyAuctionRoyaltyPools,
      icon: '💉🧬🏫🎓📜💎🔨' });
  return R(`💉🎓📜🔨☠️💎📈 *GRADUATION-CLAIM AUCTIONS / ROYALTY-ROYALTY COMPOUNDING* — auctions ${n.graduationClaimAuctions} · skim pools compounded by you ${n.royaltyAuctionRoyaltyCompounds} · graduation-claim precedents on record ${w.graduationClaimPrecedents.length}\n` +
    `Auction a graduation-claim pool: .graduationbid auction open|bid|close [stones] · compound your royalty skim pool: .graduationbid compound · claim its royalties: .graduationbid royalty`,
    ['.graduationbid auction open', '.royaltybid royalty']);
}, ['graduationclaimauction', 'royaltyroyaltygrow']);

// ── Dividend-claim auctions + reunion-royalty compounding ────────────────
cmd('dividendbid', 'Pet syndicate dividend-claim auctions + reunion-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.dividendClaimPrecedents ??= []; w.reunionAuctionRoyaltyPools ??= [];
  if (sub === 'compound' || sub === 'grow')
    return compoundSkimPool(ctx, { list: w.reunionAuctionRoyaltyPools,
      counter: 'reunionAuctionRoyaltyCompounds',
      label: 'REUNION-ROYALTY', icon: '🐾🤝↩️🔨💎📈',
      emptyMsg: '🐾🤝↩️🔨💎📈 Reunion-royalty compounding marks your own reunion-auction royalty pool. A syndicate royalty auction writes one: .reunionyield auction close <lot>',
      source: '.reunionyield auction close / .dividendbid auction close',
      claimCmd: '.reunionbid royalty',
      buttons: ['.reunionbid royalty', '.dividendbid auction open'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'REUNION-AUCTION',
      counter: 'reunionAuctionRoyalties', icon: '🐾🤝↩️🔨💎💎',
      pools: [
        { list: w.reunionAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.dividendClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: '🐾🤝↩️🔨💎💎 No reunion-auction royalties wait in your name. Syndicate/dividend-claim auctions pool 5% for the opener (.reunionyield auction close).',
      note: '5% reunion/dividend auction royalty, compounded where marked',
      buttons: ['.dividendbid compound', '.reunioncompound dividend'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.dividendClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'DIVIDEND-CLAIM',
      cmdName: 'dividendbid', counter: 'dividendClaimAuctions',
      skimPools: w.reunionAuctionRoyaltyPools,
      icon: '🐾🤝🪑🔨💎📜🔨' });
  return R(`🐾🪑📜🔨↩️💎📈 *DIVIDEND-CLAIM AUCTIONS / REUNION-ROYALTY COMPOUNDING* — auctions ${n.dividendClaimAuctions} · royalty pools compounded by you ${n.reunionAuctionRoyaltyCompounds} · dividend-claim precedents on record ${w.dividendClaimPrecedents.length}\n` +
    `Auction a dividend-claim pool: .dividendbid auction open|bid|close [stones] · compound your reunion royalty pool: .dividendbid compound · claim its royalties: .dividendbid royalty`,
    ['.dividendbid auction open', '.reunionbid royalty']);
}, ['dividendclaimauction', 'reunionroyaltygrow']);

// ── Yield-royalty compounding + resonance-auction royalties ──────────────
cmd('yieldbid', 'Hunter guild hall yield-royalty compounding + resonance-auction royalties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.yieldAuctionRoyaltyPools ??= []; w.resonanceClaimPrecedents ??= [];
  w.resonanceAuctionRoyaltyPools ??= [];
  if (sub === 'compound' || sub === 'grow')
    return compoundSkimPool(ctx, { list: w.yieldAuctionRoyaltyPools,
      counter: 'yieldAuctionRoyaltyCompounds',
      label: 'YIELD-ROYALTY', icon: '🎯🛡️💎📈🔨💎📈',
      emptyMsg: '🎯🛡️💎📈🔨💎📈 Yield-royalty compounding marks your own yield-auction skim pool. A resonance-royalty auction writes one: .yieldlaw auction close',
      source: '.yieldlaw auction close',
      claimCmd: '.resonancelaw royalty',
      buttons: ['.resonancelaw royalty', '.yieldbid auction open'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'RESONANCE-AUCTION',
      counter: 'resonanceAuctionRoyalties', icon: '🎯🏛️👑🎼🔔🔨💎',
      pools: [
        { list: w.resonanceAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.resonanceClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: '🎯🏛️👑🎼🔔🔨💎 No resonance-auction royalties wait in your name. Resonance-claim auctions skim 5% for the opener (.yieldbid auction close).',
      note: '5% resonance-claim auction skim + resonance-claim citations',
      buttons: ['.yieldbid compound', '.resonanceclaim claim'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.resonanceClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'RESONANCE-CLAIM',
      cmdName: 'yieldbid', counter: 'resonanceClaimAuctions',
      skimPools: w.resonanceAuctionRoyaltyPools,
      icon: '🎯🏛️👑🎼🔔📜🔨' });
  return R(`🎯🛡️💎📈🔨🎼🔔🔨 *YIELD-ROYALTY COMPOUNDING / RESONANCE-AUCTION ROYALTIES* — skim pools compounded by you ${n.yieldAuctionRoyaltyCompounds} · royalties collected ${n.resonanceAuctionRoyalties} stones · auctions ${n.resonanceClaimAuctions}\n` +
    `Compound your yield skim pool: .yieldbid compound · auction a resonance-claim pool: .yieldbid auction open|bid|close [stones] · claim resonance-auction royalties: .yieldbid royalty`,
    ['.yieldbid compound', '.resonancelaw royalty']);
}, ['yieldroyaltygrow', 'resonanceauctionroyalty']);

// ── Panel-auction compounding + sunset-claim auctions ────────────────────
cmd('panelbid', 'Heir-war panel-auction compounding + sunset-claim auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  w.panelAuctionRoyaltyPools ??= []; w.sunsetClaimPrecedents ??= [];
  if (sub === 'compound' || sub === 'grow')
    return compoundSkimPool(ctx, { list: w.panelAuctionRoyaltyPools,
      counter: 'panelAuctionCompounds',
      label: 'PANEL-AUCTION', icon: '🕊️🔏📜💎📈🔨💎📈',
      emptyMsg: '🕊️🔏📜💎📈🔨💎📈 Panel-auction compounding marks your own panel-auction skim pool. A panel-royalty auction writes one: .sunsetclaim auction close',
      source: '.sunsetclaim auction close / .panelbid auction close',
      claimCmd: '.panellaw royalty',
      buttons: ['.panellaw royalty', '.panelbid auction open'] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: 'PANEL-AUCTION',
      counter: 'panelAuctionRoyalties', icon: '🕊️🔏📜💎📈🔨💎',
      pools: [
        { list: w.panelAuctionRoyaltyPools, ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w.sunsetClaimPrecedents, ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      emptyMsg: '🕊️🔏📜💎📈🔨💎 No panel-auction royalties wait in your name. Panel/sunset-claim auctions skim 5% for the opener (.sunsetclaim auction close).',
      note: '5% panel/sunset auction skim, compounded where marked',
      buttons: ['.panelbid compound', '.sunsetclaim claim'] });
  if (sub === 'auction' || sub === 'bid')
    return poolAuction(ctx, w, { list: w.sunsetClaimPrecedents,
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: 'holder', label: 'SUNSET-CLAIM',
      cmdName: 'panelbid', counter: 'sunsetClaimAuctions',
      skimPools: w.panelAuctionRoyaltyPools,
      icon: '👑🌑🕊️🌇📜💎🔨' });
  return R(`🕊️🔏🔨💎📈👑🌇📜🔨 *PANEL-AUCTION COMPOUNDING / SUNSET-CLAIM AUCTIONS* — skim pools compounded by you ${n.panelAuctionCompounds} · auctions ${n.sunsetClaimAuctions} · sunset-claim precedents on record ${w.sunsetClaimPrecedents.length}\n` +
    `Compound your panel skim pool: .panelbid compound · auction a sunset-claim pool: .panelbid auction open|bid|close [stones] · claim panel-auction royalties: .panelbid royalty`,
    ['.panelbid compound', '.panellaw royalty']);
}, ['panelauctiongrow', 'sunsetclaimauction']);
}
