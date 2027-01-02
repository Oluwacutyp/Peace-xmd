// Novel wave-260 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerytowerhouse, claimtowerhouse, ultimatetowerhouse, endowmenttowerhouse, releasetowerhouse, graduationtowerhouse, dividendtowerhouse, yieldtowerhouse, paneltowerhouse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave260(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 260: forgery towerhouses, claim towerhouses,
// ultimate towerhouses, endowment towerhouses, release
// towerhouses, graduation towerhouses, dividend towerhouses,
// yield towerhouses, panel towerhouses.
// compound-auction towerhouse precedents + buyback compounding,
// claim towerhouse precedents + dissent compounding, ultimate
// towerhouse precedents + lock compounding, endowment towerhouse
// precedents + forfeit compounding, release towerhouse
// precedents + reprieve compounding, graduation towerhouse
// precedents + royalty compounding, dividend towerhouse
// precedents + reunion compounding, yield towerhouse precedents
// + resonance compounding, panel towerhouse precedents + sunset
// All composed into wave 1–259 state: the towerhouse cites the
// on the wave-258 shellkeep skim pool by 15%; first-in-pair
// compounding marks that wave-258 shellkeep skim pool (+10%
// precedent pool. Towerhouse-suffixed law/mark aliases and
// counters complement wave 259's first-in-pair half,
// closing the towerhouse family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse-suffixed law/mark aliases
// 'towerhouse'/'towerhouses'/'secttowerhouse' stay free; plain

cmd('forgerytowerhouse', 'Provenance forgery-compound-auction-compound-auction towerhouse precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerytowerhouse', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiontowerhouselaw', 'buybackcompoundauctioncompoundauctiontowerhousemark']);

cmd('claimtowerhouse', 'Precedent claim-compound-auction-compound-auction towerhouse precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimtowerhouse', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'claimCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiontowerhouselaw', 'dissentcompoundauctioncompoundauctiontowerhousemark']);

cmd('ultimatetowerhouse', 'Raid ultimate-compound-auction-compound-auction towerhouse precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatetowerhouse', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'lockCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiontowerhouselaw', 'lockcompoundauctioncompoundauctiontowerhousemark']);

cmd('endowmenttowerhouse', 'Regent endowment-compound-auction-compound-auction towerhouse precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenttowerhouse', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiontowerhouselaw', 'forfeitcompoundauctioncompoundauctiontowerhousemark']);

cmd('releasetowerhouse', 'Stable league release-compound-auction-compound-auction towerhouse precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasetowerhouse', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiontowerhouselaw', 'reprievecompoundauctioncompoundauctiontowerhousemark']);

cmd('graduationtowerhouse', 'Lineage graduation-compound-auction-compound-auction towerhouse precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationtowerhouse', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiontowerhouselaw', 'royaltycompoundauctioncompoundauctiontowerhousemark']);

cmd('dividendtowerhouse', 'Pet syndicate dividend-compound-auction-compound-auction towerhouse precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendtowerhouse', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiontowerhouselaw', 'reunioncompoundauctioncompoundauctiontowerhousemark']);

cmd('yieldtowerhouse', 'Hunter guild hall yield-compound-auction-compound-auction towerhouse precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldtowerhouse', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiontowerhouselaw', 'resonancecompoundauctioncompoundauctiontowerhousemark']);

cmd('paneltowerhouse', 'Heir-war panel-compound-auction-compound-auction towerhouse precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneltowerhouse', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'panelCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiontowerhouselaw', 'sunsetcompoundauctioncompoundauctiontowerhousemark']);
}
