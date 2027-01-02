// Novel wave-206 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerypostern, claimpostern, ultimatepostern, endowmentpostern, releasepostern, graduationpostern, dividendpostern, yieldpostern, panelpostern.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave206(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 206: forgery posterns, claim posterns, ultimate
// posterns, endowment posterns, release posterns, graduation
// posterns, dividend posterns, yield posterns, panel posterns.
// compound-auction postern precedents + buyback compounding,
// claim postern precedents + dissent compounding, ultimate
// postern precedents + lock compounding, endowment postern
// precedents + forfeit compounding, release postern precedents
// + reprieve compounding, graduation postern precedents +
// royalty compounding, dividend postern precedents + reunion
// compounding, yield postern precedents + resonance
// compounding, panel postern precedents + sunset compounding.
// All composed into wave 1–205 state: the postern cites the
// wave-204 sallyport skim pool by 15%), first-in-pair compounding
// marks that sallyport skim pool (+10% growth atop each new
// wave-204 sallyport skim pools. Postern-suffixed law/mark aliases
// and counters complement wave 205's first-in-pair half: the
// route to the older commands. Postern-family names complement
// wave 205's first-in-pair half, closing the postern family
// (plain 'tablet' already

cmd('forgerypostern', 'Provenance forgery-compound-auction-compound-auction postern precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerypostern', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionposternlaw', 'buybackcompoundauctioncompoundauctionposternmark']);

cmd('claimpostern', 'Precedent claim-compound-auction-compound-auction postern precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimpostern', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'claimCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionposternlaw', 'dissentcompoundauctioncompoundauctionposternmark']);

cmd('ultimatepostern', 'Raid ultimate-compound-auction-compound-auction postern precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatepostern', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'lockCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionposternlaw', 'lockcompoundauctioncompoundauctionposternmark']);

cmd('endowmentpostern', 'Regent endowment-compound-auction-compound-auction postern precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentpostern', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionposternlaw', 'forfeitcompoundauctioncompoundauctionposternmark']);

cmd('releasepostern', 'Stable league release-compound-auction-compound-auction postern precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasepostern', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionposternlaw', 'reprievecompoundauctioncompoundauctionposternmark']);

cmd('graduationpostern', 'Lineage graduation-compound-auction-compound-auction postern precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationpostern', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionposternlaw', 'royaltycompoundauctioncompoundauctionposternmark']);

cmd('dividendpostern', 'Pet syndicate dividend-compound-auction-compound-auction postern precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendpostern', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionposternlaw', 'reunioncompoundauctioncompoundauctionposternmark']);

cmd('yieldpostern', 'Hunter guild hall yield-compound-auction-compound-auction postern precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldpostern', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionposternlaw', 'resonancecompoundauctioncompoundauctionposternmark']);

cmd('panelpostern', 'Heir-war panel-compound-auction-compound-auction postern precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelpostern', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'panelCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionposternlaw', 'sunsetcompoundauctioncompoundauctionposternmark']);
}
