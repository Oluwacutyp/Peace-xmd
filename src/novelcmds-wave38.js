// Novel wave-38 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerydecree, claimdecree, ultimatedecree, endowmentdecree, releasedecree, graduationdecree, dividenddecree, yielddecree, paneldecree.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave38(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 38: forgery decrees, claim decrees, ultimate decrees,
// endowment decrees, release decrees, graduation decrees,
// dividend decrees, yield decrees, panel decrees.
// compounding swapped per pair: forgery-compound-auction-
// compound-auction decree precedents + buyback compounding,
// claim decree precedents + dissent compounding, ultimate
// decree precedents + lock compounding, endowment decree
// precedents + forfeit compounding, release decree precedents
// + reprieve compounding, graduation decree precedents +
// royalty compounding, dividend decree precedents + reunion
// compounding, yield decree precedents + resonance compounding,
// panel decree precedents + sunset compounding. All composed
// into wave 1–37 state: the decree cites the
// precedent pool the wave-34 charter auctions whole (citation
// wave-36 writ skim pool by 15%), first-in-pair compounding
// marks that writ skim pool (+10% growth atop each new skim),
// and the royalty claim collects skim + citations and writes
// fresh law back into the precedent pool. VIP dormant, gear
// Reuses the wave 23 compoundPrecedentCmd body over wave 36
// aliases already route to the wave-32 ledger commands, the
// charter-mark aliases to wave-34 charters and the writ-mark/
// writ-law aliases to wave-36 writs.

cmd('forgerydecree', 'Provenance forgery-compound-auction-compound-auction decree precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerydecree', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiondecreelaw', 'buybackcompoundauctioncompoundauctiondecreemark']);

cmd('claimdecree', 'Precedent claim-compound-auction-compound-auction decree precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimdecree', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'claimCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiondecreelaw', 'dissentcompoundauctioncompoundauctiondecreemark']);

cmd('ultimatedecree', 'Raid ultimate-compound-auction-compound-auction decree precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatedecree', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'lockCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiondecreelaw', 'lockcompoundauctioncompoundauctiondecreemark']);

cmd('endowmentdecree', 'Regent endowment-compound-auction-compound-auction decree precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentdecree', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiondecreelaw', 'forfeitcompoundauctioncompoundauctiondecreemark']);

cmd('releasedecree', 'Stable league release-compound-auction-compound-auction decree precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasedecree', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiondecreelaw', 'reprievecompoundauctioncompoundauctiondecreemark']);

cmd('graduationdecree', 'Lineage graduation-compound-auction-compound-auction decree precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationdecree', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiondecreelaw', 'royaltycompoundauctioncompoundauctiondecreemark']);

cmd('dividenddecree', 'Pet syndicate dividend-compound-auction-compound-auction decree precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividenddecree', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiondecreelaw', 'reunioncompoundauctioncompoundauctiondecreemark']);

cmd('yielddecree', 'Hunter guild hall yield-compound-auction-compound-auction decree precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yielddecree', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiondecreelaw', 'resonancecompoundauctioncompoundauctiondecreemark']);

cmd('paneldecree', 'Heir-war panel-compound-auction-compound-auction decree precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneldecree', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionDecreeMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionDecreeRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DECREE', precedentCounter: 'panelCompoundAuctionCompoundAuctionDecreePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DECREE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiondecreelaw', 'sunsetcompoundauctioncompoundauctiondecreemark']);
}
