// Novel wave-63 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackmenhir, dissentmenhir, lockmenhir, forfeitmenhir, reprievemenhir, royaltymenhir, reunionmenhir, resonancemenhir, sunsetmenhir.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave63(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 63: buyback menhirs, dissent menhirs, lock menhirs,
// forfeit menhirs, reprieve menhirs, royalty menhirs, reunion
// menhirs, resonance menhirs, sunset menhirs.
// Compound-auction-compound-auction menhir precedents /
// compound-auction menhir precedents + forgery compounding,
// dissent menhir precedents + claim compounding, lock menhir
// precedents + ultimate compounding, forfeit menhir precedents +
// endowment compounding, reprieve menhir precedents + release
// compounding, royalty menhir precedents + graduation
// compounding, reunion menhir precedents + dividend compounding,
// resonance menhir precedents + yield compounding, sunset menhir
// All composed into wave 1–62 state: the menhir cites the
// wave-61 pylon skim pool by 15%), partner compounding marks
// that pylon skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 61
// pylon skim pools. Menhir-suffixed law/mark aliases and
// obelisk/monolith/pylon law/mark aliases already route to the older
// commands. No menhir-family name existed in the registry before
// never a family name); plain 'menhir'/'menhirs'/'sectmenhir' stay
// free.

cmd('buybackmenhir', 'Provenance buyback-compound-auction-compound-auction menhir precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackmenhir', icon: '👑🏺🗿🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'buybackCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionmenhirlaw', 'forgerycompoundauctioncompoundauctionmenhirmark']);

cmd('dissentmenhir', 'Precedent dissent-compound-auction-compound-auction menhir precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentmenhir', icon: '👑⚖️🗿🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'claimCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'dissentCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionmenhirlaw', 'claimcompoundauctioncompoundauctionmenhirmark']);

cmd('lockmenhir', 'Raid lock-compound-auction-compound-auction menhir precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockmenhir', icon: '🏷️🌕🔒🗿🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'lockCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionmenhirlaw', 'ultimatecompoundauctioncompoundauctionmenhirmark']);

cmd('forfeitmenhir', 'Regent forfeit-compound-auction-compound-auction menhir precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitmenhir', icon: '🏛️👑⚖️🔨🗿💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionmenhirlaw', 'endowmentcompoundauctioncompoundauctionmenhirmark']);

cmd('reprievemenhir', 'Stable league reprieve-compound-auction-compound-auction menhir precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievemenhir', icon: '🐎⬆️🕊️🗿🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'releaseCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionmenhirlaw', 'releasecompoundauctioncompoundauctionmenhirmark']);

cmd('royaltymenhir', 'Patent royalty-compound-auction-compound-auction menhir precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltymenhir', icon: '☠️🗿⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'graduationCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionmenhirlaw', 'graduationcompoundauctioncompoundauctionmenhirmark']);

cmd('reunionmenhir', 'Pet syndicate reunion-compound-auction-compound-auction menhir precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionmenhir', icon: '🐾🤝↩️🗿🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'dividendCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'reunionCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionmenhirlaw', 'dividendcompoundauctioncompoundauctionmenhirmark']);

cmd('resonancemenhir', 'Hunter guild hall resonance-compound-auction-compound-auction menhir precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancemenhir', icon: '🎯🏛️👑🎼🔔🗿', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'yieldCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionmenhirlaw', 'yieldcompoundauctioncompoundauctionmenhirmark']);

cmd('sunsetmenhir', 'Heir-war sunset-compound-auction-compound-auction menhir precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetmenhir', icon: '👑🌑🕊️🌇🗿🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'panelCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionmenhirlaw', 'panelcompoundauctioncompoundauctionmenhirmark']);
}
