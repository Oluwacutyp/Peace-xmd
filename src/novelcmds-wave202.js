// Novel wave-202 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryparados, claimparados, ultimateparados, endowmentparados, releaseparados, graduationparados, dividendparados, yieldparados, panelparados.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave202(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 202: forgery paradoses, claim paradoses, ultimate
// paradoses, endowment paradoses, release paradoses, graduation
// paradoses, dividend paradoses, yield paradoses, panel paradoses.
// compound-auction parados precedents + buyback compounding,
// claim parados precedents + dissent compounding, ultimate
// parados precedents + lock compounding, endowment parados
// precedents + forfeit compounding, release parados precedents
// + reprieve compounding, graduation parados precedents +
// royalty compounding, dividend parados precedents + reunion
// compounding, yield parados precedents + resonance
// compounding, panel parados precedents + sunset compounding.
// All composed into wave 1–201 state: the parados cites the
// wave-200 traverse skim pool by 15%), first-in-pair compounding
// marks that traverse skim pool (+10% growth atop each new
// wave-200 traverse skim pools. Parados-suffixed law/mark aliases
// and counters complement wave 201's first-in-pair half: the
// route to the older commands. Parados-family names complement
// wave 201's first-in-pair half (plain 'tablet' already

cmd('forgeryparados', 'Provenance forgery-compound-auction-compound-auction parados precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryparados', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'buybackCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionparadoslaw', 'buybackcompoundauctioncompoundauctionparadosmark']);

cmd('claimparados', 'Precedent claim-compound-auction-compound-auction parados precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimparados', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'dissentCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'claimCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionparadoslaw', 'dissentcompoundauctioncompoundauctionparadosmark']);

cmd('ultimateparados', 'Raid ultimate-compound-auction-compound-auction parados precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateparados', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'lockCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionparadoslaw', 'lockcompoundauctioncompoundauctionparadosmark']);

cmd('endowmentparados', 'Regent endowment-compound-auction-compound-auction parados precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentparados', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionparadoslaw', 'forfeitcompoundauctioncompoundauctionparadosmark']);

cmd('releaseparados', 'Stable league release-compound-auction-compound-auction parados precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseparados', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'releaseCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionparadoslaw', 'reprievecompoundauctioncompoundauctionparadosmark']);

cmd('graduationparados', 'Lineage graduation-compound-auction-compound-auction parados precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationparados', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'graduationCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionparadoslaw', 'royaltycompoundauctioncompoundauctionparadosmark']);

cmd('dividendparados', 'Pet syndicate dividend-compound-auction-compound-auction parados precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendparados', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'reunionCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'dividendCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionparadoslaw', 'reunioncompoundauctioncompoundauctionparadosmark']);

cmd('yieldparados', 'Hunter guild hall yield-compound-auction-compound-auction parados precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldparados', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'yieldCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionparadoslaw', 'resonancecompoundauctioncompoundauctionparadosmark']);

cmd('panelparados', 'Heir-war panel-compound-auction-compound-auction parados precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelparados', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'panelCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionparadoslaw', 'sunsetcompoundauctioncompoundauctionparadosmark']);
}
