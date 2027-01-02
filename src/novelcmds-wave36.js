// Novel wave-36 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerywrit, claimwrit, ultimatewrit, endowmentwrit, releasewrit, graduationwrit, dividendwrit, yieldwrit, panelwrit.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave36(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 36: forgery writs, claim writs, ultimate writs,
// endowment writs, release writs, graduation writs, dividend
// writs, yield writs, panel writs.
// swapped per pair: forgery-compound-auction-compound-auction
// writ precedents + buyback compounding, claim writ precedents
// + dissent compounding, ultimate writ precedents + lock
// compounding, endowment writ precedents + forfeit compounding,
// release writ precedents + reprieve compounding, graduation
// writ precedents + royalty compounding, dividend writ
// precedents + reunion compounding, yield writ precedents +
// resonance compounding, panel writ precedents + sunset
// compounding. All composed into wave 1–35 state: the writ
// cites the compound-auction-compound-auction law standing in
// the precedent pool the wave-34 charter auctions whole
// (citation pays the holder 5, deepens the citer's next claim
// on the wave-34 charter skim pool by 15%), first-in-pair
// compounding marks that charter skim pool (+10% growth atop
// each new skim), and the royalty claim collects skim +
// citations and writes fresh law back into the precedent pool.
// VIP dormant, gear combat-only (races/raids/duels grade the
// body), body levels. Reuses the wave 23 compoundPrecedentCmd
// body over wave 34 charter skim pools. Writ-suffixed mark/law
// aliases and counters: the plain
// compound-auction-compound-auction law/mark aliases already
// route to the wave-32 ledger commands and the charter-mark
// aliases to wave-34 charters.

cmd('forgerywrit', 'Provenance forgery-compound-auction-compound-auction writ precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerywrit', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'buybackCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionwritlaw', 'buybackcompoundauctioncompoundauctionwritmark']);

cmd('claimwrit', 'Precedent claim-compound-auction-compound-auction writ precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimwrit', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'dissentCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'claimCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionwritlaw', 'dissentcompoundauctioncompoundauctionwritmark']);

cmd('ultimatewrit', 'Raid ultimate-compound-auction-compound-auction writ precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatewrit', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'lockCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionwritlaw', 'lockcompoundauctioncompoundauctionwritmark']);

cmd('endowmentwrit', 'Regent endowment-compound-auction-compound-auction writ precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentwrit', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionwritlaw', 'forfeitcompoundauctioncompoundauctionwritmark']);

cmd('releasewrit', 'Stable league release-compound-auction-compound-auction writ precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasewrit', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'releaseCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionwritlaw', 'reprievecompoundauctioncompoundauctionwritmark']);

cmd('graduationwrit', 'Lineage graduation-compound-auction-compound-auction writ precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationwrit', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'graduationCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionwritlaw', 'royaltycompoundauctioncompoundauctionwritmark']);

cmd('dividendwrit', 'Pet syndicate dividend-compound-auction-compound-auction writ precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendwrit', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'reunionCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'dividendCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionwritlaw', 'reunioncompoundauctioncompoundauctionwritmark']);

cmd('yieldwrit', 'Hunter guild hall yield-compound-auction-compound-auction writ precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldwrit', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'yieldCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionwritlaw', 'resonancecompoundauctioncompoundauctionwritmark']);

cmd('panelwrit', 'Heir-war panel-compound-auction-compound-auction writ precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelwrit', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionWritMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionWritRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WRIT', precedentCounter: 'panelCompoundAuctionCompoundAuctionWritPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_WRIT_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionwritlaw', 'sunsetcompoundauctioncompoundauctionwritmark']);
}
