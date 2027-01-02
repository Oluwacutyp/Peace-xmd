// Novel wave-28 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryseal, claimseal, ultimateseal, endowmentseal, releaseseal, graduationseal, dividendseal, yieldseal, panelseal.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave28(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 28: forgery seals, claim seals, ultimate seals,
// endowment seals, release seals, graduation seals, dividend
// seals, yield seals, panel seals.
// swapped back per pair: forgery-compound-auction-compound
// precedents + buyback-auction compounding, claim-compound-
// auction-compound precedents + dissent-auction compounding,
// ultimate-compound-auction-compound precedents + lock-auction
// compounding, endowment-compound-auction-compound precedents +
// forfeit-auction compounding, release-compound-auction-
// compound precedents + reprieve-auction compounding,
// graduation-compound-auction-compound precedents + royalty-
// auction compounding, dividend-compound-auction-compound
// precedents + reunion-auction compounding, yield-compound-
// auction-compound precedents + resonance-auction compounding,
// panel-compound-auction-compound precedents + sunset-auction
// compounding. All composed into wave 1–27 state: partner
// auction compounding marks the second-in-pair compound-auction
// wave 23 compoundPrecedentCmd body over wave 26 skim pools.

cmd('forgeryseal', 'Provenance forgery-compound-auction-compound precedents + buyback-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryseal', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND PRECEDENTS / BUYBACK-AUCTION COMPOUNDING',
  skimList: 'forgeryCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-AUCTION', compoundCounter: 'buybackAuctionCompoundMarks',
  royaltyCounter: 'forgeryCompoundAuctionRoyalties', precedentList: 'forgeryCompoundAuctionCompoundPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'forgeryCompoundAuctionCompoundPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.forgerygavel auction close' }),
  ['forgerycompoundauctioncompoundlaw', 'buybackauctioncompoundmark']);

cmd('claimseal', 'Precedent claim-compound-auction-compound precedents + dissent-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimseal', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND PRECEDENTS / DISSENT-AUCTION COMPOUNDING',
  skimList: 'claimCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-AUCTION', compoundCounter: 'dissentAuctionCompoundMarks',
  royaltyCounter: 'claimCompoundAuctionRoyalties', precedentList: 'claimCompoundAuctionCompoundPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'claimCompoundAuctionCompoundPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.claimgavel auction close' }),
  ['claimcompoundauctioncompoundlaw', 'dissentauctioncompoundmark']);

cmd('ultimateseal', 'Raid ultimate-compound-auction-compound precedents + lock-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateseal', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND PRECEDENTS / LOCK-AUCTION COMPOUNDING',
  skimList: 'ultimateCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-AUCTION', compoundCounter: 'lockAuctionCompoundMarks',
  royaltyCounter: 'ultimateCompoundAuctionRoyalties', precedentList: 'ultimateCompoundAuctionCompoundPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'ultimateCompoundAuctionCompoundPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.ultimategavel auction close' }),
  ['ultimatecompoundauctioncompoundlaw', 'lockauctioncompoundmark']);

cmd('endowmentseal', 'Regent endowment-compound-auction-compound precedents + forfeit-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentseal', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND PRECEDENTS / FORFEIT-AUCTION COMPOUNDING',
  skimList: 'endowmentCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-AUCTION', compoundCounter: 'forfeitAuctionCompoundMarks',
  royaltyCounter: 'endowmentCompoundAuctionRoyalties', precedentList: 'endowmentCompoundAuctionCompoundPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'endowmentCompoundAuctionCompoundPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.endowmentgavel auction close' }),
  ['endowmentcompoundauctioncompoundlaw', 'forfeitauctioncompoundmark']);

cmd('releaseseal', 'Stable league release-compound-auction-compound precedents + reprieve-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseseal', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND PRECEDENTS / REPRIEVE-AUCTION COMPOUNDING',
  skimList: 'releaseCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-AUCTION', compoundCounter: 'reprieveAuctionCompoundMarks',
  royaltyCounter: 'releaseCompoundAuctionRoyalties', precedentList: 'releaseCompoundAuctionCompoundPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'releaseCompoundAuctionCompoundPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.releasegavel auction close' }),
  ['releasecompoundauctioncompoundlaw', 'reprieveauctioncompoundmark']);

cmd('graduationseal', 'Lineage graduation-compound-auction-compound precedents + royalty-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationseal', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND PRECEDENTS / ROYALTY-AUCTION COMPOUNDING',
  skimList: 'graduationCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-AUCTION', compoundCounter: 'royaltyAuctionCompoundMarks',
  royaltyCounter: 'graduationCompoundAuctionRoyalties', precedentList: 'graduationCompoundAuctionCompoundPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'graduationCompoundAuctionCompoundPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.graduationgavel auction close' }),
  ['graduationcompoundauctioncompoundlaw', 'royaltyauctioncompoundmark']);

cmd('dividendseal', 'Pet syndicate dividend-compound-auction-compound precedents + reunion-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendseal', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND PRECEDENTS / REUNION-AUCTION COMPOUNDING',
  skimList: 'dividendCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-AUCTION', compoundCounter: 'reunionAuctionCompoundMarks',
  royaltyCounter: 'dividendCompoundAuctionRoyalties', precedentList: 'dividendCompoundAuctionCompoundPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'dividendCompoundAuctionCompoundPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.dividendgavel auction close' }),
  ['dividendcompoundauctioncompoundlaw', 'reunionauctioncompoundmark']);

cmd('yieldseal', 'Hunter guild hall yield-compound-auction-compound precedents + resonance-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldseal', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND PRECEDENTS / RESONANCE-AUCTION COMPOUNDING',
  skimList: 'yieldCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-AUCTION', compoundCounter: 'resonanceAuctionCompoundMarks',
  royaltyCounter: 'yieldCompoundAuctionRoyalties', precedentList: 'yieldCompoundAuctionCompoundPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'yieldCompoundAuctionCompoundPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.yieldgavel auction close' }),
  ['yieldcompoundauctioncompoundlaw', 'resonanceauctioncompoundmark']);

cmd('panelseal', 'Heir-war panel-compound-auction-compound precedents + sunset-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelseal', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND PRECEDENTS / SUNSET-AUCTION COMPOUNDING',
  skimList: 'panelCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-AUCTION', compoundCounter: 'sunsetAuctionCompoundMarks',
  royaltyCounter: 'panelCompoundAuctionRoyalties', precedentList: 'panelCompoundAuctionCompoundPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'panelCompoundAuctionCompoundPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.panelgavel auction close' }),
  ['panelcompoundauctioncompoundlaw', 'sunsetauctioncompoundmark']);
}
