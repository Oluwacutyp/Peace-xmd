// Novel wave-37 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackdecree, dissentdecree, lockdecree, forfeitdecree, reprievedecree, royaltydecree, reuniondecree, resonancedecree, sunsetdecree.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave37(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 37: buyback decrees, dissent decrees, lock decrees,
// forfeit decrees, reprieve decrees, royalty decrees, reunion
// decrees, resonance decrees, sunset decrees.
// Compound-auction-compound-auction decree precedents /
// compounding swapped back per pair: buyback-compound-auction-
// compound-auction decree precedents + forgery compounding,
// dissent decree precedents + claim compounding, lock decree
// precedents + ultimate compounding, forfeit decree precedents
// + endowment compounding, reprieve decree precedents + release
// compounding, royalty decree precedents + graduation
// compounding, reunion decree precedents + dividend
// compounding, resonance decree precedents + yield compounding,
// sunset decree precedents + panel compounding. All composed
// into wave 1–36 state: the decree cites the
// wave-35 writ skim pool by 15%), partner compounding marks
// that writ skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 35
// writ skim pools. Decree-suffixed mark/law aliases and
// aliases already route to the wave-31 ledger commands, the
// charter-mark aliases to wave-33 charters and the writ-mark/
// writ-law aliases to wave-35 writs.

cmd('buybackdecree', 'Provenance buyback-compound-auction-compound-auction decree precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackdecree', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiondecreelaw', 'forgerycompoundauctioncompoundauctiondecreemark']);

cmd('dissentdecree', 'Precedent dissent-compound-auction-compound-auction decree precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentdecree', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'claimCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiondecreelaw', 'claimcompoundauctioncompoundauctiondecreemark']);

cmd('lockdecree', 'Raid lock-compound-auction-compound-auction decree precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockdecree', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'lockCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiondecreelaw', 'ultimatecompoundauctioncompoundauctiondecreemark']);

cmd('forfeitdecree', 'Regent forfeit-compound-auction-compound-auction decree precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitdecree', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiondecreelaw', 'endowmentcompoundauctioncompoundauctiondecreemark']);

cmd('reprievedecree', 'Stable league reprieve-compound-auction-compound-auction decree precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievedecree', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiondecreelaw', 'releasecompoundauctioncompoundauctiondecreemark']);

cmd('royaltydecree', 'Patent royalty-compound-auction-compound-auction decree precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltydecree', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiondecreelaw', 'graduationcompoundauctioncompoundauctiondecreemark']);

cmd('reuniondecree', 'Pet syndicate reunion-compound-auction-compound-auction decree precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniondecree', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiondecreelaw', 'dividendcompoundauctioncompoundauctiondecreemark']);

cmd('resonancedecree', 'Hunter guild hall resonance-compound-auction-compound-auction decree precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancedecree', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiondecreelaw', 'yieldcompoundauctioncompoundauctiondecreemark']);

cmd('sunsetdecree', 'Heir-war sunset-compound-auction-compound-auction decree precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetdecree', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'panelCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiondecreelaw', 'panelcompoundauctioncompoundauctiondecreemark']);
}
