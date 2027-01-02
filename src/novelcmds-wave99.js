// Novel wave-99 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackmotte, dissentmotte, lockmotte, forfeitmotte, reprievemotte, royaltymotte, reunionmotte, resonancemotte, sunsetmotte.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave99(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 99: buyback mottes, dissent mottes, lock
// mottes, forfeit mottes, reprieve mottes, royalty
// mottes, reunion mottes, resonance mottes, sunset
// mottes.
// Compound-auction-compound-auction motte precedents /
// compound-auction motte precedents + forgery compounding,
// dissent motte precedents + claim compounding, lock motte
// precedents + ultimate compounding, forfeit motte precedents
// + endowment compounding, reprieve motte precedents +
// release compounding, royalty motte precedents + graduation
// compounding, reunion motte precedents + dividend
// compounding, resonance motte precedents + yield
// compounding, sunset motte precedents + panel compounding.
// All composed into wave 1–98 state: the motte cites the
// wave-97 crannog skim pool by 15%), partner compounding marks
// that crannog skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 97
// crannog skim pools. Motte-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog law/mark aliases already
// route to the older commands. No motte-family name existed
// 'motte'/'mottes'/'sectmotte' stay free.

cmd('buybackmotte', 'Provenance buyback-compound-auction-compound-auction motte precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackmotte', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionmottelaw', 'forgerycompoundauctioncompoundauctionmottemark']);

cmd('dissentmotte', 'Precedent dissent-compound-auction-compound-auction motte precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentmotte', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'claimCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionmottelaw', 'claimcompoundauctioncompoundauctionmottemark']);

cmd('lockmotte', 'Raid lock-compound-auction-compound-auction motte precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockmotte', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'lockCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionmottelaw', 'ultimatecompoundauctioncompoundauctionmottemark']);

cmd('forfeitmotte', 'Regent forfeit-compound-auction-compound-auction motte precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitmotte', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionmottelaw', 'endowmentcompoundauctioncompoundauctionmottemark']);

cmd('reprievemotte', 'Stable league reprieve-compound-auction-compound-auction motte precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievemotte', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionmottelaw', 'releasecompoundauctioncompoundauctionmottemark']);

cmd('royaltymotte', 'Patent royalty-compound-auction-compound-auction motte precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltymotte', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionmottelaw', 'graduationcompoundauctioncompoundauctionmottemark']);

cmd('reunionmotte', 'Pet syndicate reunion-compound-auction-compound-auction motte precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionmotte', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionmottelaw', 'dividendcompoundauctioncompoundauctionmottemark']);

cmd('resonancemotte', 'Hunter guild hall resonance-compound-auction-compound-auction motte precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancemotte', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionmottelaw', 'yieldcompoundauctioncompoundauctionmottemark']);

cmd('sunsetmotte', 'Heir-war sunset-compound-auction-compound-auction motte precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetmotte', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'panelCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionmottelaw', 'panelcompoundauctioncompoundauctionmottemark']);
}
