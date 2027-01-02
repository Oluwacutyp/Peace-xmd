// Novel wave-44 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryordinance, claimordinance, ultimateordinance, endowmentordinance, releaseordinance, graduationordinance, dividendordinance, yieldordinance, panelordinance.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave44(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 44: forgery ordinances, claim ordinances, ultimate
// ordinances, endowment ordinances, release ordinances,
// graduation ordinances, dividend ordinances, yield ordinances,
// panel ordinances.
// compound-auction ordinance precedents + buyback compounding,
// claim ordinance precedents + dissent compounding, ultimate
// ordinance precedents + lock compounding, endowment ordinance
// precedents + forfeit compounding, release ordinance precedents
// + reprieve compounding, graduation ordinance precedents +
// royalty compounding, dividend ordinance precedents + reunion
// compounding, yield ordinance precedents + resonance
// compounding, panel ordinance precedents + sunset compounding.
// All composed into wave 1–43 state: the ordinance cites the
// wave-42 mandate skim pool by 15%), first-in-pair compounding
// marks that mandate skim pool (+10% growth atop each new
// wave 42 mandate skim pools. Ordinance-suffixed mark/law
// aliases and counters: the plain compound-auction-compound-
// auction law/mark aliases already route to the wave-32 ledger
// writ-mark/writ-law aliases to wave-36 writs, the decree-mark/
// decree-law aliases to wave-38 decrees, the edict-mark/
// edict-law aliases to wave-40 edicts, the mandate-mark/
// mandate-law aliases to wave-42 mandates and the ordinance-
// mark/ordinance-law aliases to wave-43 ordinances. Plain

cmd('forgeryordinance', 'Provenance forgery-compound-auction-compound-auction ordinance precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryordinance', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionordinancelaw', 'buybackcompoundauctioncompoundauctionordinancemark']);

cmd('claimordinance', 'Precedent claim-compound-auction-compound-auction ordinance precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimordinance', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'claimCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionordinancelaw', 'dissentcompoundauctioncompoundauctionordinancemark']);

cmd('ultimateordinance', 'Raid ultimate-compound-auction-compound-auction ordinance precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateordinance', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'lockCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionordinancelaw', 'lockcompoundauctioncompoundauctionordinancemark']);

cmd('endowmentordinance', 'Regent endowment-compound-auction-compound-auction ordinance precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentordinance', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionordinancelaw', 'forfeitcompoundauctioncompoundauctionordinancemark']);

cmd('releaseordinance', 'Stable league release-compound-auction-compound-auction ordinance precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseordinance', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionordinancelaw', 'reprievecompoundauctioncompoundauctionordinancemark']);

cmd('graduationordinance', 'Lineage graduation-compound-auction-compound-auction ordinance precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationordinance', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionordinancelaw', 'royaltycompoundauctioncompoundauctionordinancemark']);

cmd('dividendordinance', 'Pet syndicate dividend-compound-auction-compound-auction ordinance precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendordinance', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionordinancelaw', 'reunioncompoundauctioncompoundauctionordinancemark']);

cmd('yieldordinance', 'Hunter guild hall yield-compound-auction-compound-auction ordinance precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldordinance', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionordinancelaw', 'resonancecompoundauctioncompoundauctionordinancemark']);

cmd('panelordinance', 'Heir-war panel-compound-auction-compound-auction ordinance precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelordinance', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'panelCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionordinancelaw', 'sunsetcompoundauctioncompoundauctionordinancemark']);
}
