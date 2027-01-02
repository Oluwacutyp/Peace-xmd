// Novel wave-48 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycanon, claimcanon, ultimatecanon, endowmentcanon, releasecanon, graduationcanon, dividendcanon, yieldcanon, panelcanon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave48(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 48: forgery canons, claim canons, ultimate canons,
// endowment canons, release canons, graduation canons, dividend
// canons, yield canons, panel canons.
// compound-auction canon precedents + buyback compounding,
// claim canon precedents + dissent compounding, ultimate canon
// precedents + lock compounding, endowment canon precedents
// + forfeit compounding, release canon precedents + reprieve
// compounding, graduation canon precedents + royalty
// compounding, dividend canon precedents + reunion
// compounding, yield canon precedents + resonance compounding,
// panel canon precedents + sunset compounding. All composed
// into wave 1–47 state: the canon cites the
// wave-46 statute skim pool by 15%), first-in-pair compounding
// marks that statute skim pool (+10% growth atop each new
// wave 46 statute skim pools. Canon-suffixed mark/law aliases
// law/mark aliases already route to the wave-31 ledger
// writ-mark/writ-law aliases to wave-36 writs, the decree-
// mark/decree-law aliases to wave-38 decrees, the edict-mark/
// mark/ordinance-law aliases to wave-43/44 ordinances, the
// statute-mark/statute-law aliases to wave-45/46 statutes and
// the canon-mark/canon-law aliases to wave-47 canons. Plain
// 'canon'/'canons'/'sectcanon' stay free.

cmd('forgerycanon', 'Provenance forgery-compound-auction-compound-auction canon precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycanon', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncanonlaw', 'buybackcompoundauctioncompoundauctioncanonmark']);

cmd('claimcanon', 'Precedent claim-compound-auction-compound-auction canon precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcanon', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'claimCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncanonlaw', 'dissentcompoundauctioncompoundauctioncanonmark']);

cmd('ultimatecanon', 'Raid ultimate-compound-auction-compound-auction canon precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecanon', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'lockCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncanonlaw', 'lockcompoundauctioncompoundauctioncanonmark']);

cmd('endowmentcanon', 'Regent endowment-compound-auction-compound-auction canon precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcanon', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncanonlaw', 'forfeitcompoundauctioncompoundauctioncanonmark']);

cmd('releasecanon', 'Stable league release-compound-auction-compound-auction canon precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecanon', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncanonlaw', 'reprievecompoundauctioncompoundauctioncanonmark']);

cmd('graduationcanon', 'Lineage graduation-compound-auction-compound-auction canon precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcanon', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncanonlaw', 'royaltycompoundauctioncompoundauctioncanonmark']);

cmd('dividendcanon', 'Pet syndicate dividend-compound-auction-compound-auction canon precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcanon', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncanonlaw', 'reunioncompoundauctioncompoundauctioncanonmark']);

cmd('yieldcanon', 'Hunter guild hall yield-compound-auction-compound-auction canon precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcanon', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncanonlaw', 'resonancecompoundauctioncompoundauctioncanonmark']);

cmd('panelcanon', 'Heir-war panel-compound-auction-compound-auction canon precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcanon', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'panelCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncanonlaw', 'sunsetcompoundauctioncompoundauctioncanonmark']);
}
