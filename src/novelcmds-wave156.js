// Novel wave-156 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerylunette, claimlunette, ultimatelunette, endowmentlunette, releaselunette, graduationlunette, dividendlunette, yieldlunette, panellunette.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave156(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 156: forgery lunettes, claim lunettes, ultimate
// lunettes, endowment lunettes, release lunettes, graduation
// lunettes, dividend lunettes, yield lunettes, panel lunettes.
// compound-auction lunette precedents + buyback compounding,
// claim lunette precedents + dissent compounding, ultimate
// lunette precedents + lock compounding, endowment lunette
// precedents + forfeit compounding, release lunette precedents
// + reprieve compounding, graduation lunette precedents +
// royalty compounding, dividend lunette precedents + reunion
// compounding, yield lunette precedents + resonance
// compounding, panel lunette precedents + sunset compounding.
// All composed into wave 1–155 state: the lunette cites the
// wave-154 redan skim pool by 15%), first-in-pair compounding
// marks that redan skim pool (+10% growth atop each new
// wave-154 redan skim pools. Lunette-suffixed law/mark aliases
// and counters complement wave 155's first-in-pair half: the
// route to the older commands. Lunette-family names complement
// wave 155's first-in-pair half (plain 'tablet' already

cmd('forgerylunette', 'Provenance forgery-compound-auction-compound-auction lunette precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerylunette', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionlunettelaw', 'buybackcompoundauctioncompoundauctionlunettemark']);

cmd('claimlunette', 'Precedent claim-compound-auction-compound-auction lunette precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimlunette', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'claimCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionlunettelaw', 'dissentcompoundauctioncompoundauctionlunettemark']);

cmd('ultimatelunette', 'Raid ultimate-compound-auction-compound-auction lunette precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatelunette', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'lockCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionlunettelaw', 'lockcompoundauctioncompoundauctionlunettemark']);

cmd('endowmentlunette', 'Regent endowment-compound-auction-compound-auction lunette precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentlunette', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionlunettelaw', 'forfeitcompoundauctioncompoundauctionlunettemark']);

cmd('releaselunette', 'Stable league release-compound-auction-compound-auction lunette precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaselunette', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionlunettelaw', 'reprievecompoundauctioncompoundauctionlunettemark']);

cmd('graduationlunette', 'Lineage graduation-compound-auction-compound-auction lunette precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationlunette', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionlunettelaw', 'royaltycompoundauctioncompoundauctionlunettemark']);

cmd('dividendlunette', 'Pet syndicate dividend-compound-auction-compound-auction lunette precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendlunette', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionlunettelaw', 'reunioncompoundauctioncompoundauctionlunettemark']);

cmd('yieldlunette', 'Hunter guild hall yield-compound-auction-compound-auction lunette precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldlunette', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionlunettelaw', 'resonancecompoundauctioncompoundauctionlunettemark']);

cmd('panellunette', 'Heir-war panel-compound-auction-compound-auction lunette precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panellunette', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'panelCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionlunettelaw', 'sunsetcompoundauctioncompoundauctionlunettemark']);
}
