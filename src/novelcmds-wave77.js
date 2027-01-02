// Novel wave-77 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacktumulus, dissenttumulus, locktumulus, forfeittumulus, reprievetumulus, royaltytumulus, reuniontumulus, resonancetumulus, sunsettumulus.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave77(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 77: buyback tumuluss, dissent tumuluss, lock
// tumuluss, forfeit tumuluss, reprieve tumuluss, royalty
// tumuluss, reunion tumuluss, resonance tumuluss, sunset
// tumuluss.
// Compound-auction-compound-auction tumulus precedents /
// compound-auction tumulus precedents + forgery compounding,
// dissent tumulus precedents + claim compounding, lock tumulus
// precedents + ultimate compounding, forfeit tumulus precedents
// + endowment compounding, reprieve tumulus precedents +
// release compounding, royalty tumulus precedents + graduation
// compounding, reunion tumulus precedents + dividend
// compounding, resonance tumulus precedents + yield
// compounding, sunset tumulus precedents + panel compounding.
// All composed into wave 1–76 state: the tumulus cites the
// wave-75 barrow skim pool by 15%), partner compounding marks
// that barrow skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 75
// barrow skim pools. Tumulus-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow law/mark aliases already
// route to the older commands. No tumulus-family name existed
// 'tumulus'/'tumuluss'/'secttumulus' stay free.

cmd('buybacktumulus', 'Provenance buyback-compound-auction-compound-auction tumulus precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacktumulus', icon: '👑🏺⛰️🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiontumuluslaw', 'forgerycompoundauctioncompoundauctiontumulusmark']);

cmd('dissenttumulus', 'Precedent dissent-compound-auction-compound-auction tumulus precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenttumulus', icon: '👑⚖️⛰️🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'claimCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiontumuluslaw', 'claimcompoundauctioncompoundauctiontumulusmark']);

cmd('locktumulus', 'Raid lock-compound-auction-compound-auction tumulus precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locktumulus', icon: '🏷️🌕🔒⛰️🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'lockCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiontumuluslaw', 'ultimatecompoundauctioncompoundauctiontumulusmark']);

cmd('forfeittumulus', 'Regent forfeit-compound-auction-compound-auction tumulus precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeittumulus', icon: '🏛️👑⚖️🔨⛰️💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiontumuluslaw', 'endowmentcompoundauctioncompoundauctiontumulusmark']);

cmd('reprievetumulus', 'Stable league reprieve-compound-auction-compound-auction tumulus precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievetumulus', icon: '🐎⬆️🕊️⛰️🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiontumuluslaw', 'releasecompoundauctioncompoundauctiontumulusmark']);

cmd('royaltytumulus', 'Patent royalty-compound-auction-compound-auction tumulus precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltytumulus', icon: '☠️⛰️⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiontumuluslaw', 'graduationcompoundauctioncompoundauctiontumulusmark']);

cmd('reuniontumulus', 'Pet syndicate reunion-compound-auction-compound-auction tumulus precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniontumulus', icon: '🐾🤝↩️⛰️🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiontumuluslaw', 'dividendcompoundauctioncompoundauctiontumulusmark']);

cmd('resonancetumulus', 'Hunter guild hall resonance-compound-auction-compound-auction tumulus precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancetumulus', icon: '🎯🏛️👑🎼🔔⛰️', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiontumuluslaw', 'yieldcompoundauctioncompoundauctiontumulusmark']);

cmd('sunsettumulus', 'Heir-war sunset-compound-auction-compound-auction tumulus precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsettumulus', icon: '👑🌑🕊️🌇⛰️🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'panelCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiontumuluslaw', 'panelcompoundauctioncompoundauctiontumulusmark']);
}
