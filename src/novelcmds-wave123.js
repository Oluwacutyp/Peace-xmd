// Novel wave-123 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackglacis, dissentglacis, lockglacis, forfeitglacis, reprieveglacis, royaltyglacis, reunionglacis, resonanceglacis, sunsetglacis.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave123(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 123: buyback glacises, dissent glacises, lock
// glacises, forfeit glacises, reprieve glacises, royalty
// glacises, reunion glacises, resonance glacises, sunset
// glacises.
// Compound-auction-compound-auction glacis precedents /
// compound-auction glacis precedents + forgery compounding,
// dissent glacis precedents + claim compounding, lock glacis
// precedents + ultimate compounding, forfeit glacis precedents
// + endowment compounding, reprieve glacis precedents +
// release compounding, royalty glacis precedents + graduation
// compounding, reunion glacis precedents + dividend
// compounding, resonance glacis precedents + yield
// compounding, sunset glacis precedents + panel compounding.
// All composed into wave 1–122 state: the glacis cites the
// wave-121 redoubt skim pool by 15%), partner compounding marks
// that redoubt skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-121
// redoubt skim pools. Glacis-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis law/mark aliases already
// route to the older commands. No glacis-family name existed
// 'glacis'/'glacises'/'sectglacis' stay free.

cmd('buybackglacis', 'Provenance buyback-compound-auction-compound-auction glacis precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackglacis', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'buybackCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionglacislaw', 'forgerycompoundauctioncompoundauctionglacismark']);

cmd('dissentglacis', 'Precedent dissent-compound-auction-compound-auction glacis precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentglacis', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'claimCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'dissentCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionglacislaw', 'claimcompoundauctioncompoundauctionglacismark']);

cmd('lockglacis', 'Raid lock-compound-auction-compound-auction glacis precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockglacis', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'lockCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionglacislaw', 'ultimatecompoundauctioncompoundauctionglacismark']);

cmd('forfeitglacis', 'Regent forfeit-compound-auction-compound-auction glacis precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitglacis', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionglacislaw', 'endowmentcompoundauctioncompoundauctionglacismark']);

cmd('reprieveglacis', 'Stable league reprieve-compound-auction-compound-auction glacis precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveglacis', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'releaseCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionglacislaw', 'releasecompoundauctioncompoundauctionglacismark']);

cmd('royaltyglacis', 'Patent royalty-compound-auction-compound-auction glacis precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyglacis', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'graduationCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionglacislaw', 'graduationcompoundauctioncompoundauctionglacismark']);

cmd('reunionglacis', 'Pet syndicate reunion-compound-auction-compound-auction glacis precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionglacis', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'dividendCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'reunionCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionglacislaw', 'dividendcompoundauctioncompoundauctionglacismark']);

cmd('resonanceglacis', 'Hunter guild hall resonance-compound-auction-compound-auction glacis precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceglacis', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'yieldCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionglacislaw', 'yieldcompoundauctioncompoundauctionglacismark']);

cmd('sunsetglacis', 'Heir-war sunset-compound-auction-compound-auction glacis precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetglacis', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'panelCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionglacislaw', 'panelcompoundauctioncompoundauctionglacismark']);
}
