// Novel wave-87 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacklintel, dissentlintel, locklintel, forfeitlintel, reprievelintel, royaltylintel, reunionlintel, resonancelintel, sunsetlintel.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave87(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 87: buyback lintels, dissent lintels, lock
// lintels, forfeit lintels, reprieve lintels, royalty
// lintels, reunion lintels, resonance lintels, sunset
// lintels.
// Compound-auction-compound-auction lintel precedents /
// compound-auction lintel precedents + forgery compounding,
// dissent lintel precedents + claim compounding, lock lintel
// precedents + ultimate compounding, forfeit lintel precedents
// + endowment compounding, reprieve lintel precedents +
// release compounding, royalty lintel precedents + graduation
// compounding, reunion lintel precedents + dividend
// compounding, resonance lintel precedents + yield
// compounding, sunset lintel precedents + panel compounding.
// All composed into wave 1–86 state: the lintel cites the
// wave-85 sarsen skim pool by 15%), partner compounding marks
// that sarsen skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 85
// sarsen skim pools. Lintel-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen law/mark aliases already
// route to the older commands. No lintel-family name existed
// 'lintel'/'lintels'/'sectlintel' stay free.

cmd('buybacklintel', 'Provenance buyback-compound-auction-compound-auction lintel precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacklintel', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionlintellaw', 'forgerycompoundauctioncompoundauctionlintelmark']);

cmd('dissentlintel', 'Precedent dissent-compound-auction-compound-auction lintel precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentlintel', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'claimCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionlintellaw', 'claimcompoundauctioncompoundauctionlintelmark']);

cmd('locklintel', 'Raid lock-compound-auction-compound-auction lintel precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locklintel', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'lockCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionlintellaw', 'ultimatecompoundauctioncompoundauctionlintelmark']);

cmd('forfeitlintel', 'Regent forfeit-compound-auction-compound-auction lintel precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitlintel', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionlintellaw', 'endowmentcompoundauctioncompoundauctionlintelmark']);

cmd('reprievelintel', 'Stable league reprieve-compound-auction-compound-auction lintel precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievelintel', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionlintellaw', 'releasecompoundauctioncompoundauctionlintelmark']);

cmd('royaltylintel', 'Patent royalty-compound-auction-compound-auction lintel precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltylintel', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionlintellaw', 'graduationcompoundauctioncompoundauctionlintelmark']);

cmd('reunionlintel', 'Pet syndicate reunion-compound-auction-compound-auction lintel precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionlintel', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionlintellaw', 'dividendcompoundauctioncompoundauctionlintelmark']);

cmd('resonancelintel', 'Hunter guild hall resonance-compound-auction-compound-auction lintel precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancelintel', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionlintellaw', 'yieldcompoundauctioncompoundauctionlintelmark']);

cmd('sunsetlintel', 'Heir-war sunset-compound-auction-compound-auction lintel precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetlintel', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'panelCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionlintellaw', 'panelcompoundauctioncompoundauctionlintelmark']);
}
