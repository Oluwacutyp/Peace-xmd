// Novel wave-162 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybanquette, claimbanquette, ultimatebanquette, endowmentbanquette, releasebanquette, graduationbanquette, dividendbanquette, yieldbanquette, panelbanquette.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave162(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 162: forgery banquettes, claim banquettes, ultimate
// banquettes, endowment banquettes, release banquettes, graduation
// banquettes, dividend banquettes, yield banquettes, panel banquettes.
// compound-auction banquette precedents + buyback compounding,
// claim banquette precedents + dissent compounding, ultimate
// banquette precedents + lock compounding, endowment banquette
// precedents + forfeit compounding, release banquette precedents
// + reprieve compounding, graduation banquette precedents +
// royalty compounding, dividend banquette precedents + reunion
// compounding, yield banquette precedents + resonance
// compounding, panel banquette precedents + sunset compounding.
// All composed into wave 1–161 state: the banquette cites the
// wave-160 counterslope skim pool by 15%), first-in-pair compounding
// marks that counterslope skim pool (+10% growth atop each new
// wave-160 counterslope skim pools. Banquette-suffixed law/mark aliases
// and counters complement wave 161's first-in-pair half: the
// route to the older commands. Banquette-family names complement
// wave 161's first-in-pair half (plain 'tablet' already

cmd('forgerybanquette', 'Provenance forgery-compound-auction-compound-auction banquette precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybanquette', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbanquettelaw', 'buybackcompoundauctioncompoundauctionbanquettemark']);

cmd('claimbanquette', 'Precedent claim-compound-auction-compound-auction banquette precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbanquette', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'claimCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbanquettelaw', 'dissentcompoundauctioncompoundauctionbanquettemark']);

cmd('ultimatebanquette', 'Raid ultimate-compound-auction-compound-auction banquette precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebanquette', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'lockCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbanquettelaw', 'lockcompoundauctioncompoundauctionbanquettemark']);

cmd('endowmentbanquette', 'Regent endowment-compound-auction-compound-auction banquette precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbanquette', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbanquettelaw', 'forfeitcompoundauctioncompoundauctionbanquettemark']);

cmd('releasebanquette', 'Stable league release-compound-auction-compound-auction banquette precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebanquette', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbanquettelaw', 'reprievecompoundauctioncompoundauctionbanquettemark']);

cmd('graduationbanquette', 'Lineage graduation-compound-auction-compound-auction banquette precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbanquette', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbanquettelaw', 'royaltycompoundauctioncompoundauctionbanquettemark']);

cmd('dividendbanquette', 'Pet syndicate dividend-compound-auction-compound-auction banquette precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbanquette', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbanquettelaw', 'reunioncompoundauctioncompoundauctionbanquettemark']);

cmd('yieldbanquette', 'Hunter guild hall yield-compound-auction-compound-auction banquette precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbanquette', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbanquettelaw', 'resonancecompoundauctioncompoundauctionbanquettemark']);

cmd('panelbanquette', 'Heir-war panel-compound-auction-compound-auction banquette precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbanquette', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'panelCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbanquettelaw', 'sunsetcompoundauctioncompoundauctionbanquettemark']);
}
