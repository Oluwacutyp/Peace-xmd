// Novel wave-270 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryfortkeep, claimfortkeep, ultimatefortkeep, endowmentfortkeep, releasefortkeep, graduationfortkeep, dividendfortkeep, yieldfortkeep, panelfortkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave270(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 270: forgery fortkeeps, claim fortkeeps,
// ultimate fortkeeps, endowment fortkeeps, release
// fortkeeps, graduation fortkeeps, dividend fortkeeps,
// yield fortkeeps, panel fortkeeps.
// compound-auction fortkeep precedents + buyback compounding,
// claim fortkeep precedents + dissent compounding, ultimate
// fortkeep precedents + lock compounding, endowment fortkeep
// precedents + forfeit compounding, release fortkeep
// precedents + reprieve compounding, graduation fortkeep
// precedents + royalty compounding, dividend fortkeep
// precedents + reunion compounding, yield fortkeep precedents
// + resonance compounding, panel fortkeep precedents + sunset
// All composed into wave 1–269 state: the fortkeep cites the
// on the wave-268 citadelkeep skim pool by 15%; first-in-pair
// compounding marks that wave-268 citadelkeep skim pool (+10%
// precedent pool. Fortkeep-suffixed law/mark aliases and
// counters complement wave 269's first-in-pair half,
// closing the fortkeep family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep-suffixed law/mark aliases
// 'fortkeep'/'fortkeeps'/'sectfortkeep' stay free; plain

cmd('forgeryfortkeep', 'Provenance forgery-compound-auction-compound-auction fortkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryfortkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionfortkeeplaw', 'buybackcompoundauctioncompoundauctionfortkeepmark']);

cmd('claimfortkeep', 'Precedent claim-compound-auction-compound-auction fortkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimfortkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionfortkeeplaw', 'dissentcompoundauctioncompoundauctionfortkeepmark']);

cmd('ultimatefortkeep', 'Raid ultimate-compound-auction-compound-auction fortkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatefortkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionfortkeeplaw', 'lockcompoundauctioncompoundauctionfortkeepmark']);

cmd('endowmentfortkeep', 'Regent endowment-compound-auction-compound-auction fortkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentfortkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionfortkeeplaw', 'forfeitcompoundauctioncompoundauctionfortkeepmark']);

cmd('releasefortkeep', 'Stable league release-compound-auction-compound-auction fortkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasefortkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionfortkeeplaw', 'reprievecompoundauctioncompoundauctionfortkeepmark']);

cmd('graduationfortkeep', 'Lineage graduation-compound-auction-compound-auction fortkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationfortkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionfortkeeplaw', 'royaltycompoundauctioncompoundauctionfortkeepmark']);

cmd('dividendfortkeep', 'Pet syndicate dividend-compound-auction-compound-auction fortkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendfortkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionfortkeeplaw', 'reunioncompoundauctioncompoundauctionfortkeepmark']);

cmd('yieldfortkeep', 'Hunter guild hall yield-compound-auction-compound-auction fortkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldfortkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionfortkeeplaw', 'resonancecompoundauctioncompoundauctionfortkeepmark']);

cmd('panelfortkeep', 'Heir-war panel-compound-auction-compound-auction fortkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelfortkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionfortkeeplaw', 'sunsetcompoundauctioncompoundauctionfortkeepmark']);
}
