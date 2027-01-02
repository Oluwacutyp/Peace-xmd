// Novel wave-144 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycoveredway, claimcoveredway, ultimatecoveredway, endowmentcoveredway, releasecoveredway, graduationcoveredway, dividendcoveredway, yieldcoveredway, panelcoveredway.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave144(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 144: forgery coveredways, claim coveredways, ultimate
// coveredways, endowment coveredways, release coveredways, graduation
// coveredways, dividend coveredways, yield coveredways, panel coveredways.
// compound-auction coveredway precedents + buyback compounding,
// claim coveredway precedents + dissent compounding, ultimate
// coveredway precedents + lock compounding, endowment coveredway
// precedents + forfeit compounding, release coveredway precedents
// + reprieve compounding, graduation coveredway precedents +
// royalty compounding, dividend coveredway precedents + reunion
// compounding, yield coveredway precedents + resonance
// compounding, panel coveredway precedents + sunset compounding.
// All composed into wave 1–143 state: the coveredway cites the
// wave-142 counterscarp skim pool by 15%), first-in-pair compounding
// marks that counterscarp skim pool (+10% growth atop each new
// wave-142 counterscarp skim pools. Coveredway-suffixed law/mark aliases
// and counters complement wave 143's first-in-pair half: the
// route to the older commands. Coveredway-family names complement
// wave 143's first-in-pair half (plain 'tablet' already

cmd('forgerycoveredway', 'Provenance forgery-compound-auction-compound-auction coveredway precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycoveredway', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncoveredwaylaw', 'buybackcompoundauctioncompoundauctioncoveredwaymark']);

cmd('claimcoveredway', 'Precedent claim-compound-auction-compound-auction coveredway precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcoveredway', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'claimCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncoveredwaylaw', 'dissentcompoundauctioncompoundauctioncoveredwaymark']);

cmd('ultimatecoveredway', 'Raid ultimate-compound-auction-compound-auction coveredway precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecoveredway', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'lockCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncoveredwaylaw', 'lockcompoundauctioncompoundauctioncoveredwaymark']);

cmd('endowmentcoveredway', 'Regent endowment-compound-auction-compound-auction coveredway precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcoveredway', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncoveredwaylaw', 'forfeitcompoundauctioncompoundauctioncoveredwaymark']);

cmd('releasecoveredway', 'Stable league release-compound-auction-compound-auction coveredway precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecoveredway', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncoveredwaylaw', 'reprievecompoundauctioncompoundauctioncoveredwaymark']);

cmd('graduationcoveredway', 'Lineage graduation-compound-auction-compound-auction coveredway precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcoveredway', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncoveredwaylaw', 'royaltycompoundauctioncompoundauctioncoveredwaymark']);

cmd('dividendcoveredway', 'Pet syndicate dividend-compound-auction-compound-auction coveredway precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcoveredway', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncoveredwaylaw', 'reunioncompoundauctioncompoundauctioncoveredwaymark']);

cmd('yieldcoveredway', 'Hunter guild hall yield-compound-auction-compound-auction coveredway precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcoveredway', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncoveredwaylaw', 'resonancecompoundauctioncompoundauctioncoveredwaymark']);

cmd('panelcoveredway', 'Heir-war panel-compound-auction-compound-auction coveredway precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcoveredway', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'panelCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncoveredwaylaw', 'sunsetcompoundauctioncompoundauctioncoveredwaymark']);
}
