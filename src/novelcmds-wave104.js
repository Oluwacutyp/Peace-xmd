// Novel wave-104 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerykeep, claimkeep, ultimatekeep, endowmentkeep, releasekeep, graduationkeep, dividendkeep, yieldkeep, panelkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave104(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 104: forgery keeps, claim keeps, ultimate
// keeps, endowment keeps, release keeps, graduation
// keeps, dividend keeps, yield keeps, panel keeps.
// compound-auction keep precedents + buyback compounding,
// claim keep precedents + dissent compounding, ultimate keep
// precedents + lock compounding, endowment keep precedents
// + forfeit compounding, release keep precedents +
// reprieve compounding, graduation keep precedents + royalty
// compounding, dividend keep precedents + reunion
// compounding, yield keep precedents + resonance
// compounding, panel keep precedents + sunset compounding.
// All composed into wave 1–103 state: the keep cites the
// wave-102 bailey skim pool by 15%), first-in-pair compounding
// marks that bailey skim pool (+10% growth atop each new
// wave 102 bailey skim pools. Keep-suffixed law/mark aliases
// and counters complement wave 103's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey law/mark aliases already
// in the registry before wave 103 (plain 'tablet' already

cmd('forgerykeep', 'Provenance forgery-compound-auction-compound-auction keep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerykeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionkeeplaw', 'buybackcompoundauctioncompoundauctionkeepmark']);

cmd('claimkeep', 'Precedent claim-compound-auction-compound-auction keep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionkeeplaw', 'dissentcompoundauctioncompoundauctionkeepmark']);

cmd('ultimatekeep', 'Raid ultimate-compound-auction-compound-auction keep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatekeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionkeeplaw', 'lockcompoundauctioncompoundauctionkeepmark']);

cmd('endowmentkeep', 'Regent endowment-compound-auction-compound-auction keep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionkeeplaw', 'forfeitcompoundauctioncompoundauctionkeepmark']);

cmd('releasekeep', 'Stable league release-compound-auction-compound-auction keep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasekeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionkeeplaw', 'reprievecompoundauctioncompoundauctionkeepmark']);

cmd('graduationkeep', 'Lineage graduation-compound-auction-compound-auction keep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionkeeplaw', 'royaltycompoundauctioncompoundauctionkeepmark']);

cmd('dividendkeep', 'Pet syndicate dividend-compound-auction-compound-auction keep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionkeeplaw', 'reunioncompoundauctioncompoundauctionkeepmark']);

cmd('yieldkeep', 'Hunter guild hall yield-compound-auction-compound-auction keep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionkeeplaw', 'resonancecompoundauctioncompoundauctionkeepmark']);

cmd('panelkeep', 'Heir-war panel-compound-auction-compound-auction keep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionkeeplaw', 'sunsetcompoundauctioncompoundauctionkeepmark']);
}
