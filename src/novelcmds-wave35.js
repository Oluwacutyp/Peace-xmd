// Novel wave-35 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackwrit, dissentwrit, lockwrit, forfeitwrit, reprievewrit, royaltywrit, reunionwrit, resonancewrit, sunsetwrit.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave35(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 35: buyback writs, dissent writs, lock writs, forfeit
// writs, reprieve writs, royalty writs, reunion writs, resonance
// writs, sunset writs.
// Compound-auction-compound-auction writ precedents / compounding
// swapped back per pair: buyback-compound-auction-compound-auction
// writ precedents + forgery compounding, dissent writ precedents
// + claim compounding, lock writ precedents + ultimate
// compounding, forfeit writ precedents + endowment compounding,
// reprieve writ precedents + release compounding, royalty writ
// precedents + graduation compounding, reunion writ precedents +
// dividend compounding, resonance writ precedents + yield
// compounding, sunset writ precedents + panel compounding. All
// composed into wave 1–34 state: the writ cites the
// precedent pool the wave-33 charter auctions whole (citation
// pays the holder 5, deepens the citer's next claim on the
// wave-33 charter skim pool by 15%), partner compounding marks
// that charter skim pool (+10% growth atop each new skim), and
// the royalty claim collects skim + citations and writes fresh
// law back into the precedent pool. VIP dormant, gear
// Reuses the wave 23 compoundPrecedentCmd body over wave 33
// charter skim pools. Writ-suffixed mark/law aliases and
// counters: the plain compound-auction-compound-auction law/mark
// aliases already route to the wave-31 ledger commands and the
// charter-mark aliases to wave-33 charters.

cmd('buybackwrit', 'Provenance buyback-compound-auction-compound-auction writ precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackwrit', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'buybackCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionwritlaw', 'forgerycompoundauctioncompoundauctionwritmark']);

cmd('dissentwrit', 'Precedent dissent-compound-auction-compound-auction writ precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentwrit', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'claimCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'dissentCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionwritlaw', 'claimcompoundauctioncompoundauctionwritmark']);

cmd('lockwrit', 'Raid lock-compound-auction-compound-auction writ precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockwrit', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'lockCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionwritlaw', 'ultimatecompoundauctioncompoundauctionwritmark']);

cmd('forfeitwrit', 'Regent forfeit-compound-auction-compound-auction writ precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitwrit', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionwritlaw', 'endowmentcompoundauctioncompoundauctionwritmark']);

cmd('reprievewrit', 'Stable league reprieve-compound-auction-compound-auction writ precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievewrit', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'releaseCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionwritlaw', 'releasecompoundauctioncompoundauctionwritmark']);

cmd('royaltywrit', 'Patent royalty-compound-auction-compound-auction writ precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltywrit', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'graduationCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionwritlaw', 'graduationcompoundauctioncompoundauctionwritmark']);

cmd('reunionwrit', 'Pet syndicate reunion-compound-auction-compound-auction writ precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionwrit', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'dividendCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'reunionCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionwritlaw', 'dividendcompoundauctioncompoundauctionwritmark']);

cmd('resonancewrit', 'Hunter guild hall resonance-compound-auction-compound-auction writ precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancewrit', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'yieldCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionwritlaw', 'yieldcompoundauctioncompoundauctionwritmark']);

cmd('sunsetwrit', 'Heir-war sunset-compound-auction-compound-auction writ precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetwrit', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'panelCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionwritlaw', 'panelcompoundauctioncompoundauctionwritmark']);
}
