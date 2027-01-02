// Novel wave-64 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerymenhir, claimmenhir, ultimatemenhir, endowmentmenhir, releasemenhir, graduationmenhir, dividendmenhir, yieldmenhir, panelmenhir.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave64(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 64: forgery menhirs, claim menhirs, ultimate menhirs,
// endowment menhirs, release menhirs, graduation menhirs, dividend
// menhirs, yield menhirs, panel menhirs.
// compound-auction menhir precedents + buyback compounding,
// claim menhir precedents + dissent compounding, ultimate menhir
// precedents + lock compounding, endowment menhir precedents +
// forfeit compounding, release menhir precedents + reprieve
// compounding, graduation menhir precedents + royalty
// compounding, dividend menhir precedents + reunion compounding,
// yield menhir precedents + resonance compounding, panel menhir
// All composed into wave 1–63 state: the menhir cites the
// wave-62 pylon skim pool by 15%), first-in-pair compounding
// marks that pylon skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 62
// counters complement wave 63's: the plain compound-auction-
// compound-auction law/mark aliases and the ledger/charter/writ/
// decree/edict/mandate/ordinance/statute/canon/codex/tome/scroll/
// stele/obelisk/monolith/pylon law/mark aliases already route to
// the older commands. Plain 'tablet' already routes to .enlighten
// and is never a family name; plain 'menhir'/'menhirs'/'sectmenhir'
// stay free.

cmd('forgerymenhir', 'Provenance forgery-compound-auction-compound-auction menhir precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerymenhir', icon: '👑🏺🗿💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'buybackCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionmenhirlaw', 'buybackcompoundauctioncompoundauctionmenhirmark']);

cmd('claimmenhir', 'Precedent claim-compound-auction-compound-auction menhir precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimmenhir', icon: '👑⚖️⛓️📈💎🗿🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'dissentCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'claimCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionmenhirlaw', 'dissentcompoundauctioncompoundauctionmenhirmark']);

cmd('ultimatemenhir', 'Raid ultimate-compound-auction-compound-auction menhir precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatemenhir', icon: '🏷️🌕🔒💥🔨🗿', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'lockCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionmenhirlaw', 'lockcompoundauctioncompoundauctionmenhirmark']);

cmd('endowmentmenhir', 'Regent endowment-compound-auction-compound-auction menhir precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentmenhir', icon: '🏛️👑⚖️🔨🗿💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionmenhirlaw', 'forfeitcompoundauctioncompoundauctionmenhirmark']);

cmd('releasemenhir', 'Stable league release-compound-auction-compound-auction menhir precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasemenhir', icon: '🐎⬆️🕊️🔨💎🗿', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'releaseCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionmenhirlaw', 'reprievecompoundauctioncompoundauctionmenhirmark']);

cmd('graduationmenhir', 'Lineage graduation-compound-auction-compound-auction menhir precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationmenhir', icon: '💉🎓🗿🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'graduationCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionmenhirlaw', 'royaltycompoundauctioncompoundauctionmenhirmark']);

cmd('dividendmenhir', 'Pet syndicate dividend-compound-auction-compound-auction menhir precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendmenhir', icon: '🐾🤝🪑🔨💎🗿', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'reunionCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'dividendCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionmenhirlaw', 'reunioncompoundauctioncompoundauctionmenhirmark']);

cmd('yieldmenhir', 'Hunter guild hall yield-compound-auction-compound-auction menhir precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldmenhir', icon: '🎯🏛️👑🎼🔔🗿🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'yieldCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionmenhirlaw', 'resonancecompoundauctioncompoundauctionmenhirmark']);

cmd('panelmenhir', 'Heir-war panel-compound-auction-compound-auction menhir precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelmenhir', icon: '🕊️🔏🗿💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionMenhirMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionMenhirRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MENHIR', precedentCounter: 'panelCompoundAuctionCompoundAuctionMenhirPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MENHIR_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionmenhirlaw', 'sunsetcompoundauctioncompoundauctionmenhirmark']);
}
