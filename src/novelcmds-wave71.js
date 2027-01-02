// Novel wave-71 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacktrilithon, dissenttrilithon, locktrilithon, forfeittrilithon, reprievetrilithon, royaltytrilithon, reuniontrilithon, resonancetrilithon, sunsettrilithon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave71(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 71: buyback trilithons, dissent trilithons, lock
// trilithons, forfeit trilithons, reprieve trilithons, royalty
// trilithons, reunion trilithons, resonance trilithons, sunset
// trilithons.
// Compound-auction-compound-auction trilithon precedents /
// compound-auction trilithon precedents + forgery compounding,
// dissent trilithon precedents + claim compounding, lock trilithon
// precedents + ultimate compounding, forfeit trilithon precedents
// + endowment compounding, reprieve trilithon precedents +
// release compounding, royalty trilithon precedents + graduation
// compounding, reunion trilithon precedents + dividend
// compounding, resonance trilithon precedents + yield
// compounding, sunset trilithon precedents + panel compounding.
// All composed into wave 1–70 state: the trilithon cites the
// wave-69 cairn skim pool by 15%), partner compounding marks
// that cairn skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 69
// cairn skim pools. Trilithon-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn law/mark aliases already
// route to the older commands. No trilithon-family name existed
// 'trilithon'/'trilithons'/'secttrilithon' stay free.

cmd('buybacktrilithon', 'Provenance buyback-compound-auction-compound-auction trilithon precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacktrilithon', icon: '👑🏺🗿🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiontrilithonlaw', 'forgerycompoundauctioncompoundauctiontrilithonmark']);

cmd('dissenttrilithon', 'Precedent dissent-compound-auction-compound-auction trilithon precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenttrilithon', icon: '👑⚖️🗿🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'claimCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiontrilithonlaw', 'claimcompoundauctioncompoundauctiontrilithonmark']);

cmd('locktrilithon', 'Raid lock-compound-auction-compound-auction trilithon precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locktrilithon', icon: '🏷️🌕🔒🗿🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'lockCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiontrilithonlaw', 'ultimatecompoundauctioncompoundauctiontrilithonmark']);

cmd('forfeittrilithon', 'Regent forfeit-compound-auction-compound-auction trilithon precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeittrilithon', icon: '🏛️👑⚖️🔨🗿💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiontrilithonlaw', 'endowmentcompoundauctioncompoundauctiontrilithonmark']);

cmd('reprievetrilithon', 'Stable league reprieve-compound-auction-compound-auction trilithon precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievetrilithon', icon: '🐎⬆️🕊️🗿🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiontrilithonlaw', 'releasecompoundauctioncompoundauctiontrilithonmark']);

cmd('royaltytrilithon', 'Patent royalty-compound-auction-compound-auction trilithon precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltytrilithon', icon: '☠️🗿⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiontrilithonlaw', 'graduationcompoundauctioncompoundauctiontrilithonmark']);

cmd('reuniontrilithon', 'Pet syndicate reunion-compound-auction-compound-auction trilithon precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniontrilithon', icon: '🐾🤝↩️🗿🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiontrilithonlaw', 'dividendcompoundauctioncompoundauctiontrilithonmark']);

cmd('resonancetrilithon', 'Hunter guild hall resonance-compound-auction-compound-auction trilithon precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancetrilithon', icon: '🎯🏛️👑🎼🔔🗿', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiontrilithonlaw', 'yieldcompoundauctioncompoundauctiontrilithonmark']);

cmd('sunsettrilithon', 'Heir-war sunset-compound-auction-compound-auction trilithon precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsettrilithon', icon: '👑🌑🕊️🌇🗿🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'panelCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiontrilithonlaw', 'panelcompoundauctioncompoundauctiontrilithonmark']);
}
