// Novel wave-266 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybastionkeep, claimbastionkeep, ultimatebastionkeep, endowmentbastionkeep, releasebastionkeep, graduationbastionkeep, dividendbastionkeep, yieldbastionkeep, panelbastionkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave266(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 266: forgery bastionkeeps, claim bastionkeeps,
// ultimate bastionkeeps, endowment bastionkeeps, release
// bastionkeeps, graduation bastionkeeps, dividend bastionkeeps,
// yield bastionkeeps, panel bastionkeeps.
// compound-auction bastionkeep precedents + buyback compounding,
// claim bastionkeep precedents + dissent compounding, ultimate
// bastionkeep precedents + lock compounding, endowment bastionkeep
// precedents + forfeit compounding, release bastionkeep
// precedents + reprieve compounding, graduation bastionkeep
// precedents + royalty compounding, dividend bastionkeep
// precedents + reunion compounding, yield bastionkeep precedents
// + resonance compounding, panel bastionkeep precedents + sunset
// All composed into wave 1–265 state: the bastionkeep cites the
// on the wave-264 fortalice skim pool by 15%; first-in-pair
// compounding marks that wave-264 fortalice skim pool (+10%
// precedent pool. Bastionkeep-suffixed law/mark aliases and
// counters complement wave 265's first-in-pair half,
// closing the bastionkeep family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep-suffixed law/mark aliases
// 'bastionkeep'/'bastionkeeps'/'sectbastionkeep' stay free; plain

cmd('forgerybastionkeep', 'Provenance forgery-compound-auction-compound-auction bastionkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybastionkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbastionkeeplaw', 'buybackcompoundauctioncompoundauctionbastionkeepmark']);

cmd('claimbastionkeep', 'Precedent claim-compound-auction-compound-auction bastionkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbastionkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbastionkeeplaw', 'dissentcompoundauctioncompoundauctionbastionkeepmark']);

cmd('ultimatebastionkeep', 'Raid ultimate-compound-auction-compound-auction bastionkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebastionkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbastionkeeplaw', 'lockcompoundauctioncompoundauctionbastionkeepmark']);

cmd('endowmentbastionkeep', 'Regent endowment-compound-auction-compound-auction bastionkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbastionkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbastionkeeplaw', 'forfeitcompoundauctioncompoundauctionbastionkeepmark']);

cmd('releasebastionkeep', 'Stable league release-compound-auction-compound-auction bastionkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebastionkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbastionkeeplaw', 'reprievecompoundauctioncompoundauctionbastionkeepmark']);

cmd('graduationbastionkeep', 'Lineage graduation-compound-auction-compound-auction bastionkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbastionkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbastionkeeplaw', 'royaltycompoundauctioncompoundauctionbastionkeepmark']);

cmd('dividendbastionkeep', 'Pet syndicate dividend-compound-auction-compound-auction bastionkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbastionkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbastionkeeplaw', 'reunioncompoundauctioncompoundauctionbastionkeepmark']);

cmd('yieldbastionkeep', 'Hunter guild hall yield-compound-auction-compound-auction bastionkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbastionkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbastionkeeplaw', 'resonancecompoundauctioncompoundauctionbastionkeepmark']);

cmd('panelbastionkeep', 'Heir-war panel-compound-auction-compound-auction bastionkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbastionkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbastionkeeplaw', 'sunsetcompoundauctioncompoundauctionbastionkeepmark']);
}
