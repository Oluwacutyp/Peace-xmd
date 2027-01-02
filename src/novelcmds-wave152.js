// Novel wave-152 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryfleche, claimfleche, ultimatefleche, endowmentfleche, releasefleche, graduationfleche, dividendfleche, yieldfleche, panelfleche.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave152(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 152: forgery fleches, claim fleches, ultimate
// fleches, endowment fleches, release fleches, graduation
// fleches, dividend fleches, yield fleches, panel fleches.
// compound-auction fleche precedents + buyback compounding,
// claim fleche precedents + dissent compounding, ultimate
// fleche precedents + lock compounding, endowment fleche
// precedents + forfeit compounding, release fleche precedents
// + reprieve compounding, graduation fleche precedents +
// royalty compounding, dividend fleche precedents + reunion
// compounding, yield fleche precedents + resonance
// compounding, panel fleche precedents + sunset compounding.
// All composed into wave 1–151 state: the fleche cites the
// wave-150 merlon skim pool by 15%), first-in-pair compounding
// marks that merlon skim pool (+10% growth atop each new
// wave-150 merlon skim pools. Fleche-suffixed law/mark aliases
// and counters complement wave 151's first-in-pair half: the
// route to the older commands. Fleche-family names complement
// wave 151's first-in-pair half (plain 'tablet' already

cmd('forgeryfleche', 'Provenance forgery-compound-auction-compound-auction fleche precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryfleche', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionflechelaw', 'buybackcompoundauctioncompoundauctionflechemark']);

cmd('claimfleche', 'Precedent claim-compound-auction-compound-auction fleche precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimfleche', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'claimCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionflechelaw', 'dissentcompoundauctioncompoundauctionflechemark']);

cmd('ultimatefleche', 'Raid ultimate-compound-auction-compound-auction fleche precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatefleche', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'lockCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionflechelaw', 'lockcompoundauctioncompoundauctionflechemark']);

cmd('endowmentfleche', 'Regent endowment-compound-auction-compound-auction fleche precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentfleche', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionflechelaw', 'forfeitcompoundauctioncompoundauctionflechemark']);

cmd('releasefleche', 'Stable league release-compound-auction-compound-auction fleche precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasefleche', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionflechelaw', 'reprievecompoundauctioncompoundauctionflechemark']);

cmd('graduationfleche', 'Lineage graduation-compound-auction-compound-auction fleche precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationfleche', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionflechelaw', 'royaltycompoundauctioncompoundauctionflechemark']);

cmd('dividendfleche', 'Pet syndicate dividend-compound-auction-compound-auction fleche precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendfleche', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionflechelaw', 'reunioncompoundauctioncompoundauctionflechemark']);

cmd('yieldfleche', 'Hunter guild hall yield-compound-auction-compound-auction fleche precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldfleche', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionflechelaw', 'resonancecompoundauctioncompoundauctionflechemark']);

cmd('panelfleche', 'Heir-war panel-compound-auction-compound-auction fleche precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelfleche', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'panelCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionflechelaw', 'sunsetcompoundauctioncompoundauctionflechemark']);
}
