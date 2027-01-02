// Novel wave-89 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackquern, dissentquern, lockquern, forfeitquern, reprievequern, royaltyquern, reunionquern, resonancequern, sunsetquern.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave89(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 89: buyback querns, dissent querns, lock
// querns, forfeit querns, reprieve querns, royalty
// querns, reunion querns, resonance querns, sunset
// querns.
// Compound-auction-compound-auction quern precedents /
// compound-auction quern precedents + forgery compounding,
// dissent quern precedents + claim compounding, lock quern
// precedents + ultimate compounding, forfeit quern precedents
// + endowment compounding, reprieve quern precedents +
// release compounding, royalty quern precedents + graduation
// compounding, reunion quern precedents + dividend
// compounding, resonance quern precedents + yield
// compounding, sunset quern precedents + panel compounding.
// All composed into wave 1–88 state: the quern cites the
// wave-87 lintel skim pool by 15%), partner compounding marks
// that lintel skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 87
// lintel skim pools. Quern-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel law/mark aliases already
// route to the older commands. No quern-family name existed
// 'quern'/'querns'/'sectquern' stay free.

cmd('buybackquern', 'Provenance buyback-compound-auction-compound-auction quern precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackquern', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionquernlaw', 'forgerycompoundauctioncompoundauctionquernmark']);

cmd('dissentquern', 'Precedent dissent-compound-auction-compound-auction quern precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentquern', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'claimCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionquernlaw', 'claimcompoundauctioncompoundauctionquernmark']);

cmd('lockquern', 'Raid lock-compound-auction-compound-auction quern precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockquern', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'lockCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionquernlaw', 'ultimatecompoundauctioncompoundauctionquernmark']);

cmd('forfeitquern', 'Regent forfeit-compound-auction-compound-auction quern precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitquern', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionquernlaw', 'endowmentcompoundauctioncompoundauctionquernmark']);

cmd('reprievequern', 'Stable league reprieve-compound-auction-compound-auction quern precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievequern', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionquernlaw', 'releasecompoundauctioncompoundauctionquernmark']);

cmd('royaltyquern', 'Patent royalty-compound-auction-compound-auction quern precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyquern', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionquernlaw', 'graduationcompoundauctioncompoundauctionquernmark']);

cmd('reunionquern', 'Pet syndicate reunion-compound-auction-compound-auction quern precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionquern', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionquernlaw', 'dividendcompoundauctioncompoundauctionquernmark']);

cmd('resonancequern', 'Hunter guild hall resonance-compound-auction-compound-auction quern precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancequern', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionquernlaw', 'yieldcompoundauctioncompoundauctionquernmark']);

cmd('sunsetquern', 'Heir-war sunset-compound-auction-compound-auction quern precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetquern', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', compoundCounter: 'panelCompoundAuctionCompoundAuctionQuernMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionQuernRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-QUERN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionQuernPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_QUERN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionquernlaw', 'panelcompoundauctioncompoundauctionquernmark']);
}
