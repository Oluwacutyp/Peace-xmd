// Novel wave-190 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryenceinte, claimenceinte, ultimateenceinte, endowmentenceinte, releaseenceinte, graduationenceinte, dividendenceinte, yieldenceinte, panelenceinte.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave190(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 190: forgery enceintes, claim enceintes, ultimate
// enceintes, endowment enceintes, release enceintes, graduation
// enceintes, dividend enceintes, yield enceintes, panel enceintes.
// compound-auction enceinte precedents + buyback compounding,
// claim enceinte precedents + dissent compounding, ultimate
// enceinte precedents + lock compounding, endowment enceinte
// precedents + forfeit compounding, release enceinte precedents
// + reprieve compounding, graduation enceinte precedents +
// royalty compounding, dividend enceinte precedents + reunion
// compounding, yield enceinte precedents + resonance
// compounding, panel enceinte precedents + sunset compounding.
// All composed into wave 1–189 state: the enceinte cites the
// wave-188 revetment skim pool by 15%), first-in-pair compounding
// marks that revetment skim pool (+10% growth atop each new
// wave-188 revetment skim pools. Enceinte-suffixed law/mark aliases
// and counters complement wave 189's first-in-pair half: the
// route to the older commands. Enceinte-family names complement
// wave 189's first-in-pair half (plain 'tablet' already

cmd('forgeryenceinte', 'Provenance forgery-compound-auction-compound-auction enceinte precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryenceinte', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionenceintelaw', 'buybackcompoundauctioncompoundauctionenceintemark']);

cmd('claimenceinte', 'Precedent claim-compound-auction-compound-auction enceinte precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimenceinte', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'claimCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionenceintelaw', 'dissentcompoundauctioncompoundauctionenceintemark']);

cmd('ultimateenceinte', 'Raid ultimate-compound-auction-compound-auction enceinte precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateenceinte', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'lockCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionenceintelaw', 'lockcompoundauctioncompoundauctionenceintemark']);

cmd('endowmentenceinte', 'Regent endowment-compound-auction-compound-auction enceinte precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentenceinte', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionenceintelaw', 'forfeitcompoundauctioncompoundauctionenceintemark']);

cmd('releaseenceinte', 'Stable league release-compound-auction-compound-auction enceinte precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseenceinte', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionenceintelaw', 'reprievecompoundauctioncompoundauctionenceintemark']);

cmd('graduationenceinte', 'Lineage graduation-compound-auction-compound-auction enceinte precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationenceinte', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionenceintelaw', 'royaltycompoundauctioncompoundauctionenceintemark']);

cmd('dividendenceinte', 'Pet syndicate dividend-compound-auction-compound-auction enceinte precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendenceinte', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionenceintelaw', 'reunioncompoundauctioncompoundauctionenceintemark']);

cmd('yieldenceinte', 'Hunter guild hall yield-compound-auction-compound-auction enceinte precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldenceinte', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionenceintelaw', 'resonancecompoundauctioncompoundauctionenceintemark']);

cmd('panelenceinte', 'Heir-war panel-compound-auction-compound-auction enceinte precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelenceinte', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'panelCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionenceintelaw', 'sunsetcompoundauctioncompoundauctionenceintemark']);
}
