// Novel wave-160 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycounterslope, claimcounterslope, ultimatecounterslope, endowmentcounterslope, releasecounterslope, graduationcounterslope, dividendcounterslope, yieldcounterslope, panelcounterslope.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave160(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 160: forgery counterslopes, claim counterslopes, ultimate
// counterslopes, endowment counterslopes, release counterslopes, graduation
// counterslopes, dividend counterslopes, yield counterslopes, panel counterslopes.
// compound-auction counterslope precedents + buyback compounding,
// claim counterslope precedents + dissent compounding, ultimate
// counterslope precedents + lock compounding, endowment counterslope
// precedents + forfeit compounding, release counterslope precedents
// + reprieve compounding, graduation counterslope precedents +
// royalty compounding, dividend counterslope precedents + reunion
// compounding, yield counterslope precedents + resonance
// compounding, panel counterslope precedents + sunset compounding.
// All composed into wave 1–159 state: the counterslope cites the
// wave-158 bonnet skim pool by 15%), first-in-pair compounding
// marks that bonnet skim pool (+10% growth atop each new
// wave-158 bonnet skim pools. Counterslope-suffixed law/mark aliases
// and counters complement wave 159's first-in-pair half: the
// route to the older commands. Counterslope-family names complement
// wave 159's first-in-pair half (plain 'tablet' already

cmd('forgerycounterslope', 'Provenance forgery-compound-auction-compound-auction counterslope precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycounterslope', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncounterslopelaw', 'buybackcompoundauctioncompoundauctioncounterslopemark']);

cmd('claimcounterslope', 'Precedent claim-compound-auction-compound-auction counterslope precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcounterslope', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'claimCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncounterslopelaw', 'dissentcompoundauctioncompoundauctioncounterslopemark']);

cmd('ultimatecounterslope', 'Raid ultimate-compound-auction-compound-auction counterslope precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecounterslope', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'lockCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncounterslopelaw', 'lockcompoundauctioncompoundauctioncounterslopemark']);

cmd('endowmentcounterslope', 'Regent endowment-compound-auction-compound-auction counterslope precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcounterslope', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncounterslopelaw', 'forfeitcompoundauctioncompoundauctioncounterslopemark']);

cmd('releasecounterslope', 'Stable league release-compound-auction-compound-auction counterslope precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecounterslope', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncounterslopelaw', 'reprievecompoundauctioncompoundauctioncounterslopemark']);

cmd('graduationcounterslope', 'Lineage graduation-compound-auction-compound-auction counterslope precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcounterslope', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncounterslopelaw', 'royaltycompoundauctioncompoundauctioncounterslopemark']);

cmd('dividendcounterslope', 'Pet syndicate dividend-compound-auction-compound-auction counterslope precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcounterslope', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncounterslopelaw', 'reunioncompoundauctioncompoundauctioncounterslopemark']);

cmd('yieldcounterslope', 'Hunter guild hall yield-compound-auction-compound-auction counterslope precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcounterslope', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncounterslopelaw', 'resonancecompoundauctioncompoundauctioncounterslopemark']);

cmd('panelcounterslope', 'Heir-war panel-compound-auction-compound-auction counterslope precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcounterslope', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'panelCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncounterslopelaw', 'sunsetcompoundauctioncompoundauctioncounterslopemark']);
}
