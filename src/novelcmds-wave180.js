// Novel wave-180 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryplaceofarms, claimplaceofarms, ultimateplaceofarms, endowmentplaceofarms, releaseplaceofarms, graduationplaceofarms, dividendplaceofarms, yieldplaceofarms, panelplaceofarms.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave180(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 180: forgery placeofarmses, claim placeofarmses, ultimate
// placeofarmses, endowment placeofarmses, release placeofarmses, graduation
// placeofarmses, dividend placeofarmses, yield placeofarmses, panel placeofarmses.
// compound-auction placeofarms precedents + buyback compounding,
// claim placeofarms precedents + dissent compounding, ultimate
// placeofarms precedents + lock compounding, endowment placeofarms
// precedents + forfeit compounding, release placeofarms precedents
// + reprieve compounding, graduation placeofarms precedents +
// royalty compounding, dividend placeofarms precedents + reunion
// compounding, yield placeofarms precedents + resonance
// compounding, panel placeofarms precedents + sunset compounding.
// All composed into wave 1–179 state: the placeofarms cites the
// wave-178 orillon skim pool by 15%), first-in-pair compounding
// marks that orillon skim pool (+10% growth atop each new
// wave-178 orillon skim pools. Placeofarms-suffixed law/mark aliases
// and counters complement wave 179's first-in-pair half: the
// route to the older commands. Placeofarms-family names complement
// wave 179's first-in-pair half (plain 'tablet' already

cmd('forgeryplaceofarms', 'Provenance forgery-compound-auction-compound-auction placeofarms precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryplaceofarms', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'buybackCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionplaceofarmslaw', 'buybackcompoundauctioncompoundauctionplaceofarmsmark']);

cmd('claimplaceofarms', 'Precedent claim-compound-auction-compound-auction placeofarms precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimplaceofarms', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'dissentCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'claimCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionplaceofarmslaw', 'dissentcompoundauctioncompoundauctionplaceofarmsmark']);

cmd('ultimateplaceofarms', 'Raid ultimate-compound-auction-compound-auction placeofarms precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateplaceofarms', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'lockCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionplaceofarmslaw', 'lockcompoundauctioncompoundauctionplaceofarmsmark']);

cmd('endowmentplaceofarms', 'Regent endowment-compound-auction-compound-auction placeofarms precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentplaceofarms', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionplaceofarmslaw', 'forfeitcompoundauctioncompoundauctionplaceofarmsmark']);

cmd('releaseplaceofarms', 'Stable league release-compound-auction-compound-auction placeofarms precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseplaceofarms', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'releaseCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionplaceofarmslaw', 'reprievecompoundauctioncompoundauctionplaceofarmsmark']);

cmd('graduationplaceofarms', 'Lineage graduation-compound-auction-compound-auction placeofarms precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationplaceofarms', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'graduationCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionplaceofarmslaw', 'royaltycompoundauctioncompoundauctionplaceofarmsmark']);

cmd('dividendplaceofarms', 'Pet syndicate dividend-compound-auction-compound-auction placeofarms precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendplaceofarms', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'reunionCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'dividendCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionplaceofarmslaw', 'reunioncompoundauctioncompoundauctionplaceofarmsmark']);

cmd('yieldplaceofarms', 'Hunter guild hall yield-compound-auction-compound-auction placeofarms precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldplaceofarms', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'yieldCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionplaceofarmslaw', 'resonancecompoundauctioncompoundauctionplaceofarmsmark']);

cmd('panelplaceofarms', 'Heir-war panel-compound-auction-compound-auction placeofarms precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelplaceofarms', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'panelCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionplaceofarmslaw', 'sunsetcompoundauctioncompoundauctionplaceofarmsmark']);
}
