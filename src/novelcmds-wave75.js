// Novel wave-75 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbarrow, dissentbarrow, lockbarrow, forfeitbarrow, reprievebarrow, royaltybarrow, reunionbarrow, resonancebarrow, sunsetbarrow.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave75(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 75: buyback barrows, dissent barrows, lock
// barrows, forfeit barrows, reprieve barrows, royalty
// barrows, reunion barrows, resonance barrows, sunset
// barrows.
// Compound-auction-compound-auction barrow precedents /
// compound-auction barrow precedents + forgery compounding,
// dissent barrow precedents + claim compounding, lock barrow
// precedents + ultimate compounding, forfeit barrow precedents
// + endowment compounding, reprieve barrow precedents +
// release compounding, royalty barrow precedents + graduation
// compounding, reunion barrow precedents + dividend
// compounding, resonance barrow precedents + yield
// compounding, sunset barrow precedents + panel compounding.
// All composed into wave 1–74 state: the barrow cites the
// wave-73 henge skim pool by 15%), partner compounding marks
// that henge skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 73
// henge skim pools. Barrow-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge law/mark aliases already
// route to the older commands. No barrow-family name existed
// 'barrow'/'barrows'/'sectbarrow' stay free.

cmd('buybackbarrow', 'Provenance buyback-compound-auction-compound-auction barrow precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbarrow', icon: '👑🏺🪦🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbarrowlaw', 'forgerycompoundauctioncompoundauctionbarrowmark']);

cmd('dissentbarrow', 'Precedent dissent-compound-auction-compound-auction barrow precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbarrow', icon: '👑⚖️🪦🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'claimCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbarrowlaw', 'claimcompoundauctioncompoundauctionbarrowmark']);

cmd('lockbarrow', 'Raid lock-compound-auction-compound-auction barrow precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbarrow', icon: '🏷️🌕🔒🪦🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'lockCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbarrowlaw', 'ultimatecompoundauctioncompoundauctionbarrowmark']);

cmd('forfeitbarrow', 'Regent forfeit-compound-auction-compound-auction barrow precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbarrow', icon: '🏛️👑⚖️🔨🪦💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbarrowlaw', 'endowmentcompoundauctioncompoundauctionbarrowmark']);

cmd('reprievebarrow', 'Stable league reprieve-compound-auction-compound-auction barrow precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebarrow', icon: '🐎⬆️🕊️🪦🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbarrowlaw', 'releasecompoundauctioncompoundauctionbarrowmark']);

cmd('royaltybarrow', 'Patent royalty-compound-auction-compound-auction barrow precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybarrow', icon: '☠️🪦⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbarrowlaw', 'graduationcompoundauctioncompoundauctionbarrowmark']);

cmd('reunionbarrow', 'Pet syndicate reunion-compound-auction-compound-auction barrow precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbarrow', icon: '🐾🤝↩️🪦🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbarrowlaw', 'dividendcompoundauctioncompoundauctionbarrowmark']);

cmd('resonancebarrow', 'Hunter guild hall resonance-compound-auction-compound-auction barrow precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebarrow', icon: '🎯🏛️👑🎼🔔🪦', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbarrowlaw', 'yieldcompoundauctioncompoundauctionbarrowmark']);

cmd('sunsetbarrow', 'Heir-war sunset-compound-auction-compound-auction barrow precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbarrow', icon: '👑🌑🕊️🌇🪦🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'panelCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbarrowlaw', 'panelcompoundauctioncompoundauctionbarrowmark']);
}
