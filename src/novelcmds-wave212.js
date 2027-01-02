// Novel wave-212 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerystockade, claimstockade, ultimatestockade, endowmentstockade, releasestockade, graduationstockade, dividendstockade, yieldstockade, panelstockade.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave212(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 212: forgery stockades, claim stockades, ultimate
// stockades, endowment stockades, release stockades, graduation
// stockades, dividend stockades, yield stockades, panel stockades.
// compound-auction stockade precedents + buyback compounding,
// claim stockade precedents + dissent compounding, ultimate
// stockade precedents + lock compounding, endowment stockade
// precedents + forfeit compounding, release stockade precedents
// + reprieve compounding, graduation stockade precedents +
// royalty compounding, dividend stockade precedents + reunion
// compounding, yield stockade precedents + resonance
// compounding, panel stockade precedents + sunset compounding.
// All composed into wave 1–211 state: the stockade cites the
// wave-210 bulwark skim pool by 15%), first-in-pair compounding
// marks that bulwark skim pool (+10% growth atop each new
// wave-210 bulwark skim pools. Stockade-suffixed law/mark aliases
// and counters complement wave 211's first-in-pair half: the
// route to the older commands. Stockade-family names complement
// wave 211's first-in-pair half, closing the stockade family
// (plain 'tablet' already

cmd('forgerystockade', 'Provenance forgery-compound-auction-compound-auction stockade precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerystockade', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionstockadelaw', 'buybackcompoundauctioncompoundauctionstockademark']);

cmd('claimstockade', 'Precedent claim-compound-auction-compound-auction stockade precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimstockade', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'claimCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionstockadelaw', 'dissentcompoundauctioncompoundauctionstockademark']);

cmd('ultimatestockade', 'Raid ultimate-compound-auction-compound-auction stockade precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatestockade', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'lockCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionstockadelaw', 'lockcompoundauctioncompoundauctionstockademark']);

cmd('endowmentstockade', 'Regent endowment-compound-auction-compound-auction stockade precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentstockade', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionstockadelaw', 'forfeitcompoundauctioncompoundauctionstockademark']);

cmd('releasestockade', 'Stable league release-compound-auction-compound-auction stockade precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasestockade', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionstockadelaw', 'reprievecompoundauctioncompoundauctionstockademark']);

cmd('graduationstockade', 'Lineage graduation-compound-auction-compound-auction stockade precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationstockade', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionstockadelaw', 'royaltycompoundauctioncompoundauctionstockademark']);

cmd('dividendstockade', 'Pet syndicate dividend-compound-auction-compound-auction stockade precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendstockade', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionstockadelaw', 'reunioncompoundauctioncompoundauctionstockademark']);

cmd('yieldstockade', 'Hunter guild hall yield-compound-auction-compound-auction stockade precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldstockade', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionstockadelaw', 'resonancecompoundauctioncompoundauctionstockademark']);

cmd('panelstockade', 'Heir-war panel-compound-auction-compound-auction stockade precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelstockade', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'panelCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionstockadelaw', 'sunsetcompoundauctioncompoundauctionstockademark']);
}
