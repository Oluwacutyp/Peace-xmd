// Novel wave-80 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerymegalith, claimmegalith, ultimatemegalith, endowmentmegalith, releasemegalith, graduationmegalith, dividendmegalith, yieldmegalith, panelmegalith.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave80(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 80: forgery megaliths, claim megaliths, ultimate
// megaliths, endowment megaliths, release megaliths,
// graduation megaliths, dividend megaliths, yield megaliths,
// panel megaliths.
// compound-auction megalith precedents + buyback compounding,
// claim megalith precedents + dissent compounding, ultimate
// megalith precedents + lock compounding, endowment megalith
// precedents + forfeit compounding, release megalith
// precedents + reprieve compounding, graduation megalith
// precedents + royalty compounding, dividend megalith
// precedents + reunion compounding, yield megalith precedents
// + resonance compounding, panel megalith precedents + sunset
// compounding.
// All composed into wave 1–79 state: the megalith cites the
// wave-78 tumulus skim pool by 15%), first-in-pair compounding
// marks that tumulus skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 78
// counters complement wave 79's: the plain compound-auction-
// cromlech/cairn/trilithon/henge/barrow/tumulus law/mark aliases already route
// to the older commands. No megalith-family name existed
// in the registry before wave 79 (plain 'tablet' already

cmd('forgerymegalith', 'Provenance forgery-compound-auction-compound-auction megalith precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerymegalith', icon: '👑🏺🗿💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'buybackCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionmegalithlaw', 'buybackcompoundauctioncompoundauctionmegalithmark']);

cmd('claimmegalith', 'Precedent claim-compound-auction-compound-auction megalith precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimmegalith', icon: '👑⚖️⛓️📈💎🗿🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'dissentCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'claimCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionmegalithlaw', 'dissentcompoundauctioncompoundauctionmegalithmark']);

cmd('ultimatemegalith', 'Raid ultimate-compound-auction-compound-auction megalith precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatemegalith', icon: '🏷️🌕🔒💥🔨🗿', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'lockCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionmegalithlaw', 'lockcompoundauctioncompoundauctionmegalithmark']);

cmd('endowmentmegalith', 'Regent endowment-compound-auction-compound-auction megalith precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentmegalith', icon: '🏛️👑⚖️🔨🗿💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionmegalithlaw', 'forfeitcompoundauctioncompoundauctionmegalithmark']);

cmd('releasemegalith', 'Stable league release-compound-auction-compound-auction megalith precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasemegalith', icon: '🐎⬆️🕊️🔨💎🗿', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'releaseCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionmegalithlaw', 'reprievecompoundauctioncompoundauctionmegalithmark']);

cmd('graduationmegalith', 'Lineage graduation-compound-auction-compound-auction megalith precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationmegalith', icon: '💉🎓🗿🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'graduationCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionmegalithlaw', 'royaltycompoundauctioncompoundauctionmegalithmark']);

cmd('dividendmegalith', 'Pet syndicate dividend-compound-auction-compound-auction megalith precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendmegalith', icon: '🐾🤝🪑🔨💎🗿', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'reunionCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'dividendCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionmegalithlaw', 'reunioncompoundauctioncompoundauctionmegalithmark']);

cmd('yieldmegalith', 'Hunter guild hall yield-compound-auction-compound-auction megalith precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldmegalith', icon: '🎯🏛️👑🎼🔔🗿🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'yieldCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionmegalithlaw', 'resonancecompoundauctioncompoundauctionmegalithmark']);

cmd('panelmegalith', 'Heir-war panel-compound-auction-compound-auction megalith precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelmegalith', icon: '🕊️🔏🗿💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'panelCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionmegalithlaw', 'sunsetcompoundauctioncompoundauctionmegalithmark']);
}
