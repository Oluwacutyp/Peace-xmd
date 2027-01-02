// Novel wave-294 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerytowerkeep, claimtowerkeep, ultimatetowerkeep, endowmenttowerkeep, releasetowerkeep, graduationtowerkeep, dividendtowerkeep, yieldtowerkeep, paneltowerkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave294(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 294: forgery towerkeeps, claim towerkeeps,
// ultimate towerkeeps, endowment towerkeeps, release
// towerkeeps, graduation towerkeeps, dividend towerkeeps,
// yield towerkeeps, panel towerkeeps.
// Compound-auction-compound-auction towerkeep precedents +
// first-in-pair compounding: forgery towerkeep precedents +
// buyback compounding, claim towerkeep precedents + dissent
// compounding, ultimate towerkeep precedents + lock
// compounding, endowment towerkeep precedents + forfeit
// compounding, release towerkeep precedents + reprieve
// compounding, graduation towerkeep precedents + royalty
// compounding, dividend towerkeep precedents + reunion
// compounding, yield towerkeep precedents + resonance
// compounding, panel towerkeep precedents + sunset
// compounding.
// All composed into wave 1–293 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-292 gatekeep skim pool by
// 15%; first-in-pair compounding marks that gatekeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-292 gatekeep skim pools.
// Towerkeep-suffixed law/mark aliases and counters complement
// wave 293's first-in-pair half, closing the towerkeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'towerkeep'/'towerkeeps'/'secttowerkeep' stay free.

cmd('forgerytowerkeep', 'Provenance forgery-compound-auction-compound-auction towerkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerytowerkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiontowerkeeplaw', 'buybackcompoundauctioncompoundauctiontowerkeepmark']);

cmd('claimtowerkeep', 'Precedent claim-compound-auction-compound-auction towerkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimtowerkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiontowerkeeplaw', 'dissentcompoundauctioncompoundauctiontowerkeepmark']);

cmd('ultimatetowerkeep', 'Raid ultimate-compound-auction-compound-auction towerkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatetowerkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiontowerkeeplaw', 'lockcompoundauctioncompoundauctiontowerkeepmark']);

cmd('endowmenttowerkeep', 'Regent endowment-compound-auction-compound-auction towerkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenttowerkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiontowerkeeplaw', 'forfeitcompoundauctioncompoundauctiontowerkeepmark']);

cmd('releasetowerkeep', 'Stable league release-compound-auction-compound-auction towerkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasetowerkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiontowerkeeplaw', 'reprievecompoundauctioncompoundauctiontowerkeepmark']);

cmd('graduationtowerkeep', 'Lineage graduation-compound-auction-compound-auction towerkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationtowerkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiontowerkeeplaw', 'royaltycompoundauctioncompoundauctiontowerkeepmark']);

cmd('dividendtowerkeep', 'Pet syndicate dividend-compound-auction-compound-auction towerkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendtowerkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiontowerkeeplaw', 'reunioncompoundauctioncompoundauctiontowerkeepmark']);

cmd('yieldtowerkeep', 'Hunter guild hall yield-compound-auction-compound-auction towerkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldtowerkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiontowerkeeplaw', 'resonancecompoundauctioncompoundauctiontowerkeepmark']);

cmd('paneltowerkeep', 'Heir-war panel-compound-auction-compound-auction towerkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneltowerkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiontowerkeeplaw', 'sunsetcompoundauctioncompoundauctiontowerkeepmark']);
}
