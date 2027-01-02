// Novel wave-268 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycitadelkeep, claimcitadelkeep, ultimatecitadelkeep, endowmentcitadelkeep, releasecitadelkeep, graduationcitadelkeep, dividendcitadelkeep, yieldcitadelkeep, panelcitadelkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave268(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 268: forgery citadelkeeps, claim citadelkeeps,
// ultimate citadelkeeps, endowment citadelkeeps, release
// citadelkeeps, graduation citadelkeeps, dividend citadelkeeps,
// yield citadelkeeps, panel citadelkeeps.
// compound-auction citadelkeep precedents + buyback compounding,
// claim citadelkeep precedents + dissent compounding, ultimate
// citadelkeep precedents + lock compounding, endowment citadelkeep
// precedents + forfeit compounding, release citadelkeep
// precedents + reprieve compounding, graduation citadelkeep
// precedents + royalty compounding, dividend citadelkeep
// precedents + reunion compounding, yield citadelkeep precedents
// + resonance compounding, panel citadelkeep precedents + sunset
// All composed into wave 1–267 state: the citadelkeep cites the
// on the wave-266 bastionkeep skim pool by 15%; first-in-pair
// compounding marks that wave-266 bastionkeep skim pool (+10%
// precedent pool. Citadelkeep-suffixed law/mark aliases and
// counters complement wave 267's first-in-pair half,
// closing the citadelkeep family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep-suffixed law/mark aliases
// 'citadelkeep'/'citadelkeeps'/'sectcitadelkeep' stay free; plain

cmd('forgerycitadelkeep', 'Provenance forgery-compound-auction-compound-auction citadelkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycitadelkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncitadelkeeplaw', 'buybackcompoundauctioncompoundauctioncitadelkeepmark']);

cmd('claimcitadelkeep', 'Precedent claim-compound-auction-compound-auction citadelkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcitadelkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncitadelkeeplaw', 'dissentcompoundauctioncompoundauctioncitadelkeepmark']);

cmd('ultimatecitadelkeep', 'Raid ultimate-compound-auction-compound-auction citadelkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecitadelkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncitadelkeeplaw', 'lockcompoundauctioncompoundauctioncitadelkeepmark']);

cmd('endowmentcitadelkeep', 'Regent endowment-compound-auction-compound-auction citadelkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcitadelkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncitadelkeeplaw', 'forfeitcompoundauctioncompoundauctioncitadelkeepmark']);

cmd('releasecitadelkeep', 'Stable league release-compound-auction-compound-auction citadelkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecitadelkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncitadelkeeplaw', 'reprievecompoundauctioncompoundauctioncitadelkeepmark']);

cmd('graduationcitadelkeep', 'Lineage graduation-compound-auction-compound-auction citadelkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcitadelkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncitadelkeeplaw', 'royaltycompoundauctioncompoundauctioncitadelkeepmark']);

cmd('dividendcitadelkeep', 'Pet syndicate dividend-compound-auction-compound-auction citadelkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcitadelkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncitadelkeeplaw', 'reunioncompoundauctioncompoundauctioncitadelkeepmark']);

cmd('yieldcitadelkeep', 'Hunter guild hall yield-compound-auction-compound-auction citadelkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcitadelkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncitadelkeeplaw', 'resonancecompoundauctioncompoundauctioncitadelkeepmark']);

cmd('panelcitadelkeep', 'Heir-war panel-compound-auction-compound-auction citadelkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcitadelkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncitadelkeeplaw', 'sunsetcompoundauctioncompoundauctioncitadelkeepmark']);
}
