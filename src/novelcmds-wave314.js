// Novel wave-314 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerywatchkeep, claimwatchkeep, ultimatewatchkeep, endowmentwatchkeep, releasewatchkeep, graduationwatchkeep, dividendwatchkeep, yieldwatchkeep, panelwatchkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave314(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 314: forgery watchkeeps, claim watchkeeps,
// ultimate watchkeeps, endowment watchkeeps, release
// watchkeeps, graduation watchkeeps, dividend watchkeeps,
// yield watchkeeps, panel watchkeeps.
// Compound-auction-compound-auction watchkeep precedents +
// first-in-pair compounding: forgery watchkeep precedents +
// buyback compounding, claim watchkeep precedents + dissent
// compounding, ultimate watchkeep precedents + lock
// compounding, endowment watchkeep precedents + forfeit
// compounding, release watchkeep precedents + reprieve
// compounding, graduation watchkeep precedents + royalty
// compounding, dividend watchkeep precedents + reunion
// compounding, yield watchkeep precedents + resonance
// compounding, panel watchkeep precedents + sunset
// compounding.
// All composed into wave 1–313 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-312 cliffkeep skim pool by
// 15%; first-in-pair compounding marks that cliffkeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-312 cliffkeep skim pools.
// Watchkeep-suffixed law/mark aliases and counters complement
// wave 313's first-in-pair half, closing the watchkeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'watchkeep'/'watchkeeps'/'sectwatchkeep' stay free.

cmd('forgerywatchkeep', 'Provenance forgery-compound-auction-compound-auction watchkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerywatchkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionwatchkeeplaw', 'buybackcompoundauctioncompoundauctionwatchkeepmark']);

cmd('claimwatchkeep', 'Precedent claim-compound-auction-compound-auction watchkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimwatchkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionwatchkeeplaw', 'dissentcompoundauctioncompoundauctionwatchkeepmark']);

cmd('ultimatewatchkeep', 'Raid ultimate-compound-auction-compound-auction watchkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatewatchkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionwatchkeeplaw', 'lockcompoundauctioncompoundauctionwatchkeepmark']);

cmd('endowmentwatchkeep', 'Regent endowment-compound-auction-compound-auction watchkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentwatchkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionwatchkeeplaw', 'forfeitcompoundauctioncompoundauctionwatchkeepmark']);

cmd('releasewatchkeep', 'Stable league release-compound-auction-compound-auction watchkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasewatchkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionwatchkeeplaw', 'reprievecompoundauctioncompoundauctionwatchkeepmark']);

cmd('graduationwatchkeep', 'Lineage graduation-compound-auction-compound-auction watchkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationwatchkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionwatchkeeplaw', 'royaltycompoundauctioncompoundauctionwatchkeepmark']);

cmd('dividendwatchkeep', 'Pet syndicate dividend-compound-auction-compound-auction watchkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendwatchkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionwatchkeeplaw', 'reunioncompoundauctioncompoundauctionwatchkeepmark']);

cmd('yieldwatchkeep', 'Hunter guild hall yield-compound-auction-compound-auction watchkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldwatchkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionwatchkeeplaw', 'resonancecompoundauctioncompoundauctionwatchkeepmark']);

cmd('panelwatchkeep', 'Heir-war panel-compound-auction-compound-auction watchkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelwatchkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionwatchkeeplaw', 'sunsetcompoundauctioncompoundauctionwatchkeepmark']);
}
