// Novel wave-176 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycavalier, claimcavalier, ultimatecavalier, endowmentcavalier, releasecavalier, graduationcavalier, dividendcavalier, yieldcavalier, panelcavalier.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave176(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 176: forgery cavaliers, claim cavaliers, ultimate
// cavaliers, endowment cavaliers, release cavaliers, graduation
// cavaliers, dividend cavaliers, yield cavaliers, panel cavaliers.
// compound-auction cavalier precedents + buyback compounding,
// claim cavalier precedents + dissent compounding, ultimate
// cavalier precedents + lock compounding, endowment cavalier
// precedents + forfeit compounding, release cavalier precedents
// + reprieve compounding, graduation cavalier precedents +
// royalty compounding, dividend cavalier precedents + reunion
// compounding, yield cavalier precedents + resonance
// compounding, panel cavalier precedents + sunset compounding.
// All composed into wave 1–175 state: the cavalier cites the
// wave-174 demilune skim pool by 15%), first-in-pair compounding
// marks that demilune skim pool (+10% growth atop each new
// wave-174 demilune skim pools. Cavalier-suffixed law/mark aliases
// and counters complement wave 175's first-in-pair half: the
// route to the older commands. Cavalier-family names complement
// wave 175's first-in-pair half (plain 'tablet' already

cmd('forgerycavalier', 'Provenance forgery-compound-auction-compound-auction cavalier precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycavalier', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncavalierlaw', 'buybackcompoundauctioncompoundauctioncavaliermark']);

cmd('claimcavalier', 'Precedent claim-compound-auction-compound-auction cavalier precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcavalier', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'claimCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncavalierlaw', 'dissentcompoundauctioncompoundauctioncavaliermark']);

cmd('ultimatecavalier', 'Raid ultimate-compound-auction-compound-auction cavalier precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecavalier', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'lockCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncavalierlaw', 'lockcompoundauctioncompoundauctioncavaliermark']);

cmd('endowmentcavalier', 'Regent endowment-compound-auction-compound-auction cavalier precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcavalier', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncavalierlaw', 'forfeitcompoundauctioncompoundauctioncavaliermark']);

cmd('releasecavalier', 'Stable league release-compound-auction-compound-auction cavalier precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecavalier', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncavalierlaw', 'reprievecompoundauctioncompoundauctioncavaliermark']);

cmd('graduationcavalier', 'Lineage graduation-compound-auction-compound-auction cavalier precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcavalier', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncavalierlaw', 'royaltycompoundauctioncompoundauctioncavaliermark']);

cmd('dividendcavalier', 'Pet syndicate dividend-compound-auction-compound-auction cavalier precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcavalier', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncavalierlaw', 'reunioncompoundauctioncompoundauctioncavaliermark']);

cmd('yieldcavalier', 'Hunter guild hall yield-compound-auction-compound-auction cavalier precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcavalier', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncavalierlaw', 'resonancecompoundauctioncompoundauctioncavaliermark']);

cmd('panelcavalier', 'Heir-war panel-compound-auction-compound-auction cavalier precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcavalier', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'panelCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncavalierlaw', 'sunsetcompoundauctioncompoundauctioncavaliermark']);
}
