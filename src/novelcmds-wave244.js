// Novel wave-244 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryboma, claimboma, ultimateboma, endowmentboma, releaseboma, graduationboma, dividendboma, yieldboma, panelboma.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave244(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 244: forgery bomas, claim bomas,
// ultimate bomas, endowment bomas, release
// bomas, graduation bomas, dividend bomas,
// yield bomas, panel bomas.
// compound-auction boma precedents + buyback compounding,
// claim boma precedents + dissent compounding, ultimate
// boma precedents + lock compounding, endowment boma
// precedents + forfeit compounding, release boma
// precedents + reprieve compounding, graduation boma
// precedents + royalty compounding, dividend boma
// precedents + reunion compounding, yield boma precedents
// + resonance compounding, panel boma precedents + sunset
// All composed into wave 1–243 state: the boma cites the
// on the wave-242 zareba skim pool by 15%; first-in-pair
// compounding marks that wave-242 zareba skim pool (+10%
// precedent pool. Boma-suffixed law/mark aliases and
// counters complement wave 243's first-in-pair half,
// closing the boma family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma-suffixed law/mark aliases
// 'boma'/'bomas'/'sectboma' stay free; plain

cmd('forgeryboma', 'Provenance forgery-compound-auction-compound-auction boma precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryboma', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbomalaw', 'buybackcompoundauctioncompoundauctionbomamark']);

cmd('claimboma', 'Precedent claim-compound-auction-compound-auction boma precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimboma', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'claimCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbomalaw', 'dissentcompoundauctioncompoundauctionbomamark']);

cmd('ultimateboma', 'Raid ultimate-compound-auction-compound-auction boma precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateboma', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'lockCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbomalaw', 'lockcompoundauctioncompoundauctionbomamark']);

cmd('endowmentboma', 'Regent endowment-compound-auction-compound-auction boma precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentboma', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbomalaw', 'forfeitcompoundauctioncompoundauctionbomamark']);

cmd('releaseboma', 'Stable league release-compound-auction-compound-auction boma precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseboma', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbomalaw', 'reprievecompoundauctioncompoundauctionbomamark']);

cmd('graduationboma', 'Lineage graduation-compound-auction-compound-auction boma precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationboma', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbomalaw', 'royaltycompoundauctioncompoundauctionbomamark']);

cmd('dividendboma', 'Pet syndicate dividend-compound-auction-compound-auction boma precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendboma', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbomalaw', 'reunioncompoundauctioncompoundauctionbomamark']);

cmd('yieldboma', 'Hunter guild hall yield-compound-auction-compound-auction boma precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldboma', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbomalaw', 'resonancecompoundauctioncompoundauctionbomamark']);

cmd('panelboma', 'Heir-war panel-compound-auction-compound-auction boma precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelboma', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'panelCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbomalaw', 'sunsetcompoundauctioncompoundauctionbomamark']);
}
