// Novel wave-142 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycounterscarp, claimcounterscarp, ultimatecounterscarp, endowmentcounterscarp, releasecounterscarp, graduationcounterscarp, dividendcounterscarp, yieldcounterscarp, panelcounterscarp.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave142(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 142: forgery counterscarps, claim counterscarps, ultimate
// counterscarps, endowment counterscarps, release counterscarps, graduation
// counterscarps, dividend counterscarps, yield counterscarps, panel counterscarps.
// compound-auction counterscarp precedents + buyback compounding,
// claim counterscarp precedents + dissent compounding, ultimate
// counterscarp precedents + lock compounding, endowment counterscarp
// precedents + forfeit compounding, release counterscarp precedents
// + reprieve compounding, graduation counterscarp precedents +
// royalty compounding, dividend counterscarp precedents + reunion
// compounding, yield counterscarp precedents + resonance
// compounding, panel counterscarp precedents + sunset compounding.
// All composed into wave 1–141 state: the counterscarp cites the
// wave-140 caponier skim pool by 15%), first-in-pair compounding
// marks that caponier skim pool (+10% growth atop each new
// wave-140 caponier skim pools. Counterscarp-suffixed law/mark aliases
// and counters complement wave 141's first-in-pair half: the
// route to the older commands. Counterscarp-family names complement
// wave 141's first-in-pair half (plain 'tablet' already

cmd('forgerycounterscarp', 'Provenance forgery-compound-auction-compound-auction counterscarp precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycounterscarp', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncounterscarplaw', 'buybackcompoundauctioncompoundauctioncounterscarpmark']);

cmd('claimcounterscarp', 'Precedent claim-compound-auction-compound-auction counterscarp precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcounterscarp', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'claimCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncounterscarplaw', 'dissentcompoundauctioncompoundauctioncounterscarpmark']);

cmd('ultimatecounterscarp', 'Raid ultimate-compound-auction-compound-auction counterscarp precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecounterscarp', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'lockCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncounterscarplaw', 'lockcompoundauctioncompoundauctioncounterscarpmark']);

cmd('endowmentcounterscarp', 'Regent endowment-compound-auction-compound-auction counterscarp precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcounterscarp', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncounterscarplaw', 'forfeitcompoundauctioncompoundauctioncounterscarpmark']);

cmd('releasecounterscarp', 'Stable league release-compound-auction-compound-auction counterscarp precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecounterscarp', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncounterscarplaw', 'reprievecompoundauctioncompoundauctioncounterscarpmark']);

cmd('graduationcounterscarp', 'Lineage graduation-compound-auction-compound-auction counterscarp precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcounterscarp', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncounterscarplaw', 'royaltycompoundauctioncompoundauctioncounterscarpmark']);

cmd('dividendcounterscarp', 'Pet syndicate dividend-compound-auction-compound-auction counterscarp precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcounterscarp', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncounterscarplaw', 'reunioncompoundauctioncompoundauctioncounterscarpmark']);

cmd('yieldcounterscarp', 'Hunter guild hall yield-compound-auction-compound-auction counterscarp precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcounterscarp', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncounterscarplaw', 'resonancecompoundauctioncompoundauctioncounterscarpmark']);

cmd('panelcounterscarp', 'Heir-war panel-compound-auction-compound-auction counterscarp precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcounterscarp', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'panelCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncounterscarplaw', 'sunsetcompoundauctioncompoundauctioncounterscarpmark']);
}
