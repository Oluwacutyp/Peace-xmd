// Novel wave-109 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackmachicolation, dissentmachicolation, lockmachicolation, forfeitmachicolation, reprievemachicolation, royaltymachicolation, reunionmachicolation, resonancemachicolation, sunsetmachicolation.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave109(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 109: buyback machicolations, dissent machicolations, lock
// machicolations, forfeit machicolations, reprieve machicolations, royalty
// machicolations, reunion machicolations, resonance machicolations, sunset
// machicolations.
// Compound-auction-compound-auction machicolation precedents /
// compound-auction machicolation precedents + forgery compounding,
// dissent machicolation precedents + claim compounding, lock machicolation
// precedents + ultimate compounding, forfeit machicolation precedents
// + endowment compounding, reprieve machicolation precedents +
// release compounding, royalty machicolation precedents + graduation
// compounding, reunion machicolation precedents + dividend
// compounding, resonance machicolation precedents + yield
// compounding, sunset machicolation precedents + panel compounding.
// All composed into wave 1–108 state: the machicolation cites the
// wave-107 barbican skim pool by 15%), partner compounding marks
// that barbican skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 107
// barbican skim pools. Machicolation-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican law/mark aliases already
// route to the older commands. No machicolation-family name existed
// 'machicolation'/'machicolations'/'sectmachicolation' stay free.

cmd('buybackmachicolation', 'Provenance buyback-compound-auction-compound-auction machicolation precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackmachicolation', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'buybackCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionmachicolationlaw', 'forgerycompoundauctioncompoundauctionmachicolationmark']);

cmd('dissentmachicolation', 'Precedent dissent-compound-auction-compound-auction machicolation precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentmachicolation', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'claimCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'dissentCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionmachicolationlaw', 'claimcompoundauctioncompoundauctionmachicolationmark']);

cmd('lockmachicolation', 'Raid lock-compound-auction-compound-auction machicolation precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockmachicolation', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'lockCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionmachicolationlaw', 'ultimatecompoundauctioncompoundauctionmachicolationmark']);

cmd('forfeitmachicolation', 'Regent forfeit-compound-auction-compound-auction machicolation precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitmachicolation', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionmachicolationlaw', 'endowmentcompoundauctioncompoundauctionmachicolationmark']);

cmd('reprievemachicolation', 'Stable league reprieve-compound-auction-compound-auction machicolation precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievemachicolation', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'releaseCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionmachicolationlaw', 'releasecompoundauctioncompoundauctionmachicolationmark']);

cmd('royaltymachicolation', 'Patent royalty-compound-auction-compound-auction machicolation precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltymachicolation', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'graduationCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionmachicolationlaw', 'graduationcompoundauctioncompoundauctionmachicolationmark']);

cmd('reunionmachicolation', 'Pet syndicate reunion-compound-auction-compound-auction machicolation precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionmachicolation', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'dividendCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'reunionCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionmachicolationlaw', 'dividendcompoundauctioncompoundauctionmachicolationmark']);

cmd('resonancemachicolation', 'Hunter guild hall resonance-compound-auction-compound-auction machicolation precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancemachicolation', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'yieldCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionmachicolationlaw', 'yieldcompoundauctioncompoundauctionmachicolationmark']);

cmd('sunsetmachicolation', 'Heir-war sunset-compound-auction-compound-auction machicolation precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetmachicolation', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', compoundCounter: 'panelCompoundAuctionCompoundAuctionMachicolationMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionMachicolationRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MACHICOLATION', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionMachicolationPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MACHICOLATION_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionmachicolationlaw', 'panelcompoundauctioncompoundauctionmachicolationmark']);
}
