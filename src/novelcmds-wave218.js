// Novel wave-218 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerygabion, claimgabion, ultimategabion, endowmentgabion, releasegabion, graduationgabion, dividendgabion, yieldgabion, panelgabion.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave218(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 218: forgery gabions, claim gabions, ultimate
// gabions, endowment gabions, release gabions, graduation
// gabions, dividend gabions, yield gabions, panel gabions.
// compound-auction gabion precedents + buyback compounding,
// claim gabion precedents + dissent compounding, ultimate
// gabion precedents + lock compounding, endowment gabion
// precedents + forfeit compounding, release gabion precedents
// + reprieve compounding, graduation gabion precedents +
// royalty compounding, dividend gabion precedents + reunion
// compounding, yield gabion precedents + resonance
// compounding, panel gabion precedents + sunset compounding.
// All composed into wave 1–217 state: the gabion cites the
// wave-216 abatis skim pool by 15%), first-in-pair compounding
// marks that abatis skim pool (+10% growth atop each new
// wave-216 abatis skim pools. Gabion-suffixed law/mark aliases
// and counters complement wave 217's first-in-pair half: the
// route to the older commands. Gabion-family names complement
// wave 217's first-in-pair half, closing the gabion family
// (plain 'tablet' already

cmd('forgerygabion', 'Provenance forgery-compound-auction-compound-auction gabion precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerygabion', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'buybackCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiongabionlaw', 'buybackcompoundauctioncompoundauctiongabionmark']);

cmd('claimgabion', 'Precedent claim-compound-auction-compound-auction gabion precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimgabion', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'dissentCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'claimCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiongabionlaw', 'dissentcompoundauctioncompoundauctiongabionmark']);

cmd('ultimategabion', 'Raid ultimate-compound-auction-compound-auction gabion precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimategabion', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'lockCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiongabionlaw', 'lockcompoundauctioncompoundauctiongabionmark']);

cmd('endowmentgabion', 'Regent endowment-compound-auction-compound-auction gabion precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentgabion', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiongabionlaw', 'forfeitcompoundauctioncompoundauctiongabionmark']);

cmd('releasegabion', 'Stable league release-compound-auction-compound-auction gabion precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasegabion', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'releaseCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiongabionlaw', 'reprievecompoundauctioncompoundauctiongabionmark']);

cmd('graduationgabion', 'Lineage graduation-compound-auction-compound-auction gabion precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationgabion', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'graduationCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiongabionlaw', 'royaltycompoundauctioncompoundauctiongabionmark']);

cmd('dividendgabion', 'Pet syndicate dividend-compound-auction-compound-auction gabion precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendgabion', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'reunionCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'dividendCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiongabionlaw', 'reunioncompoundauctioncompoundauctiongabionmark']);

cmd('yieldgabion', 'Hunter guild hall yield-compound-auction-compound-auction gabion precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldgabion', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'yieldCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiongabionlaw', 'resonancecompoundauctioncompoundauctiongabionmark']);

cmd('panelgabion', 'Heir-war panel-compound-auction-compound-auction gabion precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelgabion', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'panelCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiongabionlaw', 'sunsetcompoundauctioncompoundauctiongabionmark']);
}
