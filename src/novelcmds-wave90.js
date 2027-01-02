// Novel wave-90 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryquern, claimquern, ultimatequern, endowmentquern, releasequern, graduationquern, dividendquern, yieldquern, panelquern.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave90(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 90: forgery querns, claim querns, ultimate
// querns, endowment querns, release querns,
// graduation querns, dividend querns, yield querns,
// panel querns.
// compound-auction quern precedents + buyback compounding,
// claim quern precedents + dissent compounding, ultimate
// quern precedents + lock compounding, endowment quern
// precedents + forfeit compounding, release quern
// precedents + reprieve compounding, graduation quern
// precedents + royalty compounding, dividend quern
// precedents + reunion compounding, yield quern precedents
// + resonance compounding, panel quern precedents + sunset
// compounding.
// All composed into wave 1–89 state: the quern cites the
// wave-88 lintel skim pool by 15%), first-in-pair compounding
// marks that lintel skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 88
// counters complement wave 89's: the plain compound-auction-
// cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel law/mark aliases already route
// to the older commands. No quern-family name existed
// in the registry before wave 89 (plain 'tablet' already

cmd('forgeryquern', 'Provenance forgery-compound-auction-compound-auction quern precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryquern', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionquernlaw', 'buybackcompoundauctioncompoundauctionquernmark']);

cmd('claimquern', 'Precedent claim-compound-auction-compound-auction quern precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimquern', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'claimCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionquernlaw', 'dissentcompoundauctioncompoundauctionquernmark']);

cmd('ultimatequern', 'Raid ultimate-compound-auction-compound-auction quern precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatequern', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'lockCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionquernlaw', 'lockcompoundauctioncompoundauctionquernmark']);

cmd('endowmentquern', 'Regent endowment-compound-auction-compound-auction quern precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentquern', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionquernlaw', 'forfeitcompoundauctioncompoundauctionquernmark']);

cmd('releasequern', 'Stable league release-compound-auction-compound-auction quern precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasequern', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionquernlaw', 'reprievecompoundauctioncompoundauctionquernmark']);

cmd('graduationquern', 'Lineage graduation-compound-auction-compound-auction quern precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationquern', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionquernlaw', 'royaltycompoundauctioncompoundauctionquernmark']);

cmd('dividendquern', 'Pet syndicate dividend-compound-auction-compound-auction quern precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendquern', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionquernlaw', 'reunioncompoundauctioncompoundauctionquernmark']);

cmd('yieldquern', 'Hunter guild hall yield-compound-auction-compound-auction quern precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldquern', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionquernlaw', 'resonancecompoundauctioncompoundauctionquernmark']);

cmd('panelquern', 'Heir-war panel-compound-auction-compound-auction quern precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelquern', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'panelCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionquernlaw', 'sunsetcompoundauctioncompoundauctionquernmark']);
}
