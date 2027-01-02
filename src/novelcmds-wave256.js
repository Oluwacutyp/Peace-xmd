// Novel wave-256 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryringwork, claimringwork, ultimateringwork, endowmentringwork, releaseringwork, graduationringwork, dividendringwork, yieldringwork, panelringwork.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave256(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 256: forgery ringworks, claim ringworks,
// ultimate ringworks, endowment ringworks, release
// ringworks, graduation ringworks, dividend ringworks,
// yield ringworks, panel ringworks.
// compound-auction ringwork precedents + buyback compounding,
// claim ringwork precedents + dissent compounding, ultimate
// ringwork precedents + lock compounding, endowment ringwork
// precedents + forfeit compounding, release ringwork
// precedents + reprieve compounding, graduation ringwork
// precedents + royalty compounding, dividend ringwork
// precedents + reunion compounding, yield ringwork precedents
// + resonance compounding, panel ringwork precedents + sunset
// All composed into wave 1–255 state: the ringwork cites the
// on the wave-254 castrum skim pool by 15%; first-in-pair
// compounding marks that wave-254 castrum skim pool (+10%
// precedent pool. Ringwork-suffixed law/mark aliases and
// counters complement wave 255's first-in-pair half,
// closing the ringwork family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork-suffixed law/mark aliases
// 'ringwork'/'ringworks'/'sectringwork' stay free; plain

cmd('forgeryringwork', 'Provenance forgery-compound-auction-compound-auction ringwork precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryringwork', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'buybackCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionringworklaw', 'buybackcompoundauctioncompoundauctionringworkmark']);

cmd('claimringwork', 'Precedent claim-compound-auction-compound-auction ringwork precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimringwork', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'dissentCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'claimCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionringworklaw', 'dissentcompoundauctioncompoundauctionringworkmark']);

cmd('ultimateringwork', 'Raid ultimate-compound-auction-compound-auction ringwork precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateringwork', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'lockCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionringworklaw', 'lockcompoundauctioncompoundauctionringworkmark']);

cmd('endowmentringwork', 'Regent endowment-compound-auction-compound-auction ringwork precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentringwork', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionringworklaw', 'forfeitcompoundauctioncompoundauctionringworkmark']);

cmd('releaseringwork', 'Stable league release-compound-auction-compound-auction ringwork precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseringwork', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'releaseCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionringworklaw', 'reprievecompoundauctioncompoundauctionringworkmark']);

cmd('graduationringwork', 'Lineage graduation-compound-auction-compound-auction ringwork precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationringwork', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'graduationCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionringworklaw', 'royaltycompoundauctioncompoundauctionringworkmark']);

cmd('dividendringwork', 'Pet syndicate dividend-compound-auction-compound-auction ringwork precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendringwork', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'reunionCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'dividendCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionringworklaw', 'reunioncompoundauctioncompoundauctionringworkmark']);

cmd('yieldringwork', 'Hunter guild hall yield-compound-auction-compound-auction ringwork precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldringwork', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'yieldCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionringworklaw', 'resonancecompoundauctioncompoundauctionringworkmark']);

cmd('panelringwork', 'Heir-war panel-compound-auction-compound-auction ringwork precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelringwork', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'panelCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionringworklaw', 'sunsetcompoundauctioncompoundauctionringworkmark']);
}
