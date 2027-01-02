// Novel wave-110 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerymachicolation, claimmachicolation, ultimatemachicolation, endowmentmachicolation, releasemachicolation, graduationmachicolation, dividendmachicolation, yieldmachicolation, panelmachicolation.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave110(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 110: forgery machicolations, claim machicolations, ultimate
// machicolations, endowment machicolations, release machicolations,
// graduation machicolations, dividend machicolations, yield machicolations,
// panel machicolations.
// compound-auction machicolation precedents + buyback compounding,
// claim machicolation precedents + dissent compounding, ultimate
// machicolation precedents + lock compounding, endowment machicolation
// precedents + forfeit compounding, release machicolation precedents
// + reprieve compounding, graduation machicolation precedents +
// royalty compounding, dividend machicolation precedents + reunion
// compounding, yield machicolation precedents + resonance
// compounding, panel machicolation precedents + sunset compounding.
// All composed into wave 1–109 state: the machicolation cites the
// wave-108 barbican skim pool by 15%), first-in-pair compounding
// marks that barbican skim pool (+10% growth atop each new
// wave 108 barbican skim pools. Machicolation-suffixed law/mark aliases
// and counters complement wave 109's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican law/mark aliases already
// route to the older commands. Machicolation-family names complement
// wave 109's first-in-pair half (plain 'tablet' already

cmd('forgerymachicolation', 'Provenance forgery-compound-auction-compound-auction machicolation precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerymachicolation', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'buybackCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionmachicolationlaw', 'buybackcompoundauctioncompoundauctionmachicolationmark']);

cmd('claimmachicolation', 'Precedent claim-compound-auction-compound-auction machicolation precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimmachicolation', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'dissentCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'claimCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionmachicolationlaw', 'dissentcompoundauctioncompoundauctionmachicolationmark']);

cmd('ultimatemachicolation', 'Raid ultimate-compound-auction-compound-auction machicolation precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatemachicolation', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'lockCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionmachicolationlaw', 'lockcompoundauctioncompoundauctionmachicolationmark']);

cmd('endowmentmachicolation', 'Regent endowment-compound-auction-compound-auction machicolation precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentmachicolation', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionmachicolationlaw', 'forfeitcompoundauctioncompoundauctionmachicolationmark']);

cmd('releasemachicolation', 'Stable league release-compound-auction-compound-auction machicolation precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasemachicolation', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'releaseCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionmachicolationlaw', 'reprievecompoundauctioncompoundauctionmachicolationmark']);

cmd('graduationmachicolation', 'Lineage graduation-compound-auction-compound-auction machicolation precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationmachicolation', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'graduationCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionmachicolationlaw', 'royaltycompoundauctioncompoundauctionmachicolationmark']);

cmd('dividendmachicolation', 'Pet syndicate dividend-compound-auction-compound-auction machicolation precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendmachicolation', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'reunionCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'dividendCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionmachicolationlaw', 'reunioncompoundauctioncompoundauctionmachicolationmark']);

cmd('yieldmachicolation', 'Hunter guild hall yield-compound-auction-compound-auction machicolation precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldmachicolation', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'yieldCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionmachicolationlaw', 'resonancecompoundauctioncompoundauctionmachicolationmark']);

cmd('panelmachicolation', 'Heir-war panel-compound-auction-compound-auction machicolation precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelmachicolation', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'panelCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionmachicolationlaw', 'sunsetcompoundauctioncompoundauctionmachicolationmark']);
}
