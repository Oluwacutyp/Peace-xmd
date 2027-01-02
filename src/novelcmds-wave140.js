// Novel wave-140 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycaponier, claimcaponier, ultimatecaponier, endowmentcaponier, releasecaponier, graduationcaponier, dividendcaponier, yieldcaponier, panelcaponier.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave140(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 140: forgery caponiers, claim caponiers, ultimate
// caponiers, endowment caponiers, release caponiers, graduation
// caponiers, dividend caponiers, yield caponiers, panel caponiers.
// compound-auction caponier precedents + buyback compounding,
// claim caponier precedents + dissent compounding, ultimate
// caponier precedents + lock compounding, endowment caponier
// precedents + forfeit compounding, release caponier precedents
// + reprieve compounding, graduation caponier precedents +
// royalty compounding, dividend caponier precedents + reunion
// compounding, yield caponier precedents + resonance
// compounding, panel caponier precedents + sunset compounding.
// All composed into wave 1–139 state: the caponier cites the
// wave-138 tenaille skim pool by 15%), first-in-pair compounding
// marks that tenaille skim pool (+10% growth atop each new
// wave-138 tenaille skim pools. Caponier-suffixed law/mark aliases
// and counters complement wave 139's first-in-pair half: the
// route to the older commands. Caponier-family names complement
// wave 139's first-in-pair half (plain 'tablet' already

cmd('forgerycaponier', 'Provenance forgery-compound-auction-compound-auction caponier precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycaponier', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncaponierlaw', 'buybackcompoundauctioncompoundauctioncaponiermark']);

cmd('claimcaponier', 'Precedent claim-compound-auction-compound-auction caponier precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcaponier', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'claimCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncaponierlaw', 'dissentcompoundauctioncompoundauctioncaponiermark']);

cmd('ultimatecaponier', 'Raid ultimate-compound-auction-compound-auction caponier precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecaponier', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'lockCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncaponierlaw', 'lockcompoundauctioncompoundauctioncaponiermark']);

cmd('endowmentcaponier', 'Regent endowment-compound-auction-compound-auction caponier precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcaponier', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncaponierlaw', 'forfeitcompoundauctioncompoundauctioncaponiermark']);

cmd('releasecaponier', 'Stable league release-compound-auction-compound-auction caponier precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecaponier', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncaponierlaw', 'reprievecompoundauctioncompoundauctioncaponiermark']);

cmd('graduationcaponier', 'Lineage graduation-compound-auction-compound-auction caponier precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcaponier', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncaponierlaw', 'royaltycompoundauctioncompoundauctioncaponiermark']);

cmd('dividendcaponier', 'Pet syndicate dividend-compound-auction-compound-auction caponier precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcaponier', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncaponierlaw', 'reunioncompoundauctioncompoundauctioncaponiermark']);

cmd('yieldcaponier', 'Hunter guild hall yield-compound-auction-compound-auction caponier precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcaponier', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncaponierlaw', 'resonancecompoundauctioncompoundauctioncaponiermark']);

cmd('panelcaponier', 'Heir-war panel-compound-auction-compound-auction caponier precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcaponier', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'panelCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncaponierlaw', 'sunsetcompoundauctioncompoundauctioncaponiermark']);
}
