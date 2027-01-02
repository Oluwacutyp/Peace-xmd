// Novel wave-166 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryscarp, claimscarp, ultimatescarp, endowmentscarp, releasescarp, graduationscarp, dividendscarp, yieldscarp, panelscarp.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave166(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 166: forgery scarps, claim scarps, ultimate
// scarps, endowment scarps, release scarps, graduation
// scarps, dividend scarps, yield scarps, panel scarps.
// compound-auction scarp precedents + buyback compounding,
// claim scarp precedents + dissent compounding, ultimate
// scarp precedents + lock compounding, endowment scarp
// precedents + forfeit compounding, release scarp precedents
// + reprieve compounding, graduation scarp precedents +
// royalty compounding, dividend scarp precedents + reunion
// compounding, yield scarp precedents + resonance
// compounding, panel scarp precedents + sunset compounding.
// All composed into wave 1–165 state: the scarp cites the
// wave-164 terreplein skim pool by 15%), first-in-pair compounding
// marks that terreplein skim pool (+10% growth atop each new
// wave-164 terreplein skim pools. Scarp-suffixed law/mark aliases
// and counters complement wave 165's first-in-pair half: the
// route to the older commands. Scarp-family names complement
// wave 165's first-in-pair half (plain 'tablet' already

cmd('forgeryscarp', 'Provenance forgery-compound-auction-compound-auction scarp precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryscarp', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionscarplaw', 'buybackcompoundauctioncompoundauctionscarpmark']);

cmd('claimscarp', 'Precedent claim-compound-auction-compound-auction scarp precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimscarp', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'claimCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionscarplaw', 'dissentcompoundauctioncompoundauctionscarpmark']);

cmd('ultimatescarp', 'Raid ultimate-compound-auction-compound-auction scarp precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatescarp', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'lockCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionscarplaw', 'lockcompoundauctioncompoundauctionscarpmark']);

cmd('endowmentscarp', 'Regent endowment-compound-auction-compound-auction scarp precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentscarp', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionscarplaw', 'forfeitcompoundauctioncompoundauctionscarpmark']);

cmd('releasescarp', 'Stable league release-compound-auction-compound-auction scarp precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasescarp', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionscarplaw', 'reprievecompoundauctioncompoundauctionscarpmark']);

cmd('graduationscarp', 'Lineage graduation-compound-auction-compound-auction scarp precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationscarp', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionscarplaw', 'royaltycompoundauctioncompoundauctionscarpmark']);

cmd('dividendscarp', 'Pet syndicate dividend-compound-auction-compound-auction scarp precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendscarp', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionscarplaw', 'reunioncompoundauctioncompoundauctionscarpmark']);

cmd('yieldscarp', 'Hunter guild hall yield-compound-auction-compound-auction scarp precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldscarp', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionscarplaw', 'resonancecompoundauctioncompoundauctionscarpmark']);

cmd('panelscarp', 'Heir-war panel-compound-auction-compound-auction scarp precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelscarp', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'panelCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionscarplaw', 'sunsetcompoundauctioncompoundauctionscarpmark']);
}
