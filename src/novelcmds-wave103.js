// Novel wave-103 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackkeep, dissentkeep, lockkeep, forfeitkeep, reprievekeep, royaltykeep, reunionkeep, resonancekeep, sunsetkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave103(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 103: buyback keeps, dissent keeps, lock
// keeps, forfeit keeps, reprieve keeps, royalty
// keeps, reunion keeps, resonance keeps, sunset
// keeps.
// Compound-auction-compound-auction keep precedents /
// compound-auction keep precedents + forgery compounding,
// dissent keep precedents + claim compounding, lock keep
// precedents + ultimate compounding, forfeit keep precedents
// + endowment compounding, reprieve keep precedents +
// release compounding, royalty keep precedents + graduation
// compounding, reunion keep precedents + dividend
// compounding, resonance keep precedents + yield
// compounding, sunset keep precedents + panel compounding.
// All composed into wave 1–102 state: the keep cites the
// wave-101 bailey skim pool by 15%), partner compounding marks
// that bailey skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 101
// bailey skim pools. Keep-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey law/mark aliases already
// route to the older commands. No keep-family name existed
// 'keep'/'keeps'/'sectkeep' stay free.

cmd('buybackkeep', 'Provenance buyback-compound-auction-compound-auction keep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionkeeplaw', 'forgerycompoundauctioncompoundauctionkeepmark']);

cmd('dissentkeep', 'Precedent dissent-compound-auction-compound-auction keep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionkeeplaw', 'claimcompoundauctioncompoundauctionkeepmark']);

cmd('lockkeep', 'Raid lock-compound-auction-compound-auction keep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionkeeplaw', 'ultimatecompoundauctioncompoundauctionkeepmark']);

cmd('forfeitkeep', 'Regent forfeit-compound-auction-compound-auction keep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionkeeplaw', 'endowmentcompoundauctioncompoundauctionkeepmark']);

cmd('reprievekeep', 'Stable league reprieve-compound-auction-compound-auction keep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievekeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionkeeplaw', 'releasecompoundauctioncompoundauctionkeepmark']);

cmd('royaltykeep', 'Patent royalty-compound-auction-compound-auction keep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltykeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionkeeplaw', 'graduationcompoundauctioncompoundauctionkeepmark']);

cmd('reunionkeep', 'Pet syndicate reunion-compound-auction-compound-auction keep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionkeeplaw', 'dividendcompoundauctioncompoundauctionkeepmark']);

cmd('resonancekeep', 'Hunter guild hall resonance-compound-auction-compound-auction keep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancekeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionkeeplaw', 'yieldcompoundauctioncompoundauctionkeepmark']);

cmd('sunsetkeep', 'Heir-war sunset-compound-auction-compound-auction keep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionKeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionKeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionKeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionkeeplaw', 'panelcompoundauctioncompoundauctionkeepmark']);
}
