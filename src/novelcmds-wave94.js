// Novel wave-94 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerydun, claimdun, ultimatedun, endowmentdun, releasedun, graduationdun, dividenddun, yielddun, paneldun.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave94(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 94: forgery duns, claim duns, ultimate
// duns, endowment duns, release duns, graduation
// duns, dividend duns, yield duns, panel duns.
// compound-auction dun precedents + buyback compounding,
// claim dun precedents + dissent compounding, ultimate
// dun precedents + lock compounding, endowment dun
// precedents + forfeit compounding, release dun precedents
// + reprieve compounding, graduation dun precedents +
// royalty compounding, dividend dun precedents + reunion
// compounding, yield dun precedents + resonance
// compounding, panel dun precedents + sunset compounding.
// All composed into wave 1–93 state: the dun cites the
// wave-92 broch skim pool by 15%), first-in-pair compounding
// marks that broch skim pool (+10% growth atop each new
// wave 92 broch skim pools. Dun-suffixed law/mark aliases
// and counters complement wave 93's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch law/mark aliases already
// in the registry before wave 93 (plain 'tablet' already

cmd('forgerydun', 'Provenance forgery-compound-auction-compound-auction dun precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerydun', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiondunlaw', 'buybackcompoundauctioncompoundauctiondunmark']);

cmd('claimdun', 'Precedent claim-compound-auction-compound-auction dun precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimdun', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'claimCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiondunlaw', 'dissentcompoundauctioncompoundauctiondunmark']);

cmd('ultimatedun', 'Raid ultimate-compound-auction-compound-auction dun precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatedun', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'lockCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiondunlaw', 'lockcompoundauctioncompoundauctiondunmark']);

cmd('endowmentdun', 'Regent endowment-compound-auction-compound-auction dun precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentdun', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiondunlaw', 'forfeitcompoundauctioncompoundauctiondunmark']);

cmd('releasedun', 'Stable league release-compound-auction-compound-auction dun precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasedun', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiondunlaw', 'reprievecompoundauctioncompoundauctiondunmark']);

cmd('graduationdun', 'Lineage graduation-compound-auction-compound-auction dun precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationdun', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiondunlaw', 'royaltycompoundauctioncompoundauctiondunmark']);

cmd('dividenddun', 'Pet syndicate dividend-compound-auction-compound-auction dun precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividenddun', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiondunlaw', 'reunioncompoundauctioncompoundauctiondunmark']);

cmd('yielddun', 'Hunter guild hall yield-compound-auction-compound-auction dun precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yielddun', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiondunlaw', 'resonancecompoundauctioncompoundauctiondunmark']);

cmd('paneldun', 'Heir-war panel-compound-auction-compound-auction dun precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneldun', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'panelCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiondunlaw', 'sunsetcompoundauctioncompoundauctiondunmark']);
}
