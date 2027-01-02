// Novel wave-254 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycastrum, claimcastrum, ultimatecastrum, endowmentcastrum, releasecastrum, graduationcastrum, dividendcastrum, yieldcastrum, panelcastrum.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave254(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 254: forgery castrums, claim castrums,
// ultimate castrums, endowment castrums, release
// castrums, graduation castrums, dividend castrums,
// yield castrums, panel castrums.
// compound-auction castrum precedents + buyback compounding,
// claim castrum precedents + dissent compounding, ultimate
// castrum precedents + lock compounding, endowment castrum
// precedents + forfeit compounding, release castrum
// precedents + reprieve compounding, graduation castrum
// precedents + royalty compounding, dividend castrum
// precedents + reunion compounding, yield castrum precedents
// + resonance compounding, panel castrum precedents + sunset
// All composed into wave 1–253 state: the castrum cites the
// on the wave-252 castellum skim pool by 15%; first-in-pair
// compounding marks that wave-252 castellum skim pool (+10%
// precedent pool. Castrum-suffixed law/mark aliases and
// counters complement wave 253's first-in-pair half,
// closing the castrum family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum-suffixed law/mark aliases
// 'castrum'/'castrums'/'sectcastrum' stay free; plain

cmd('forgerycastrum', 'Provenance forgery-compound-auction-compound-auction castrum precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycastrum', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncastrumlaw', 'buybackcompoundauctioncompoundauctioncastrummark']);

cmd('claimcastrum', 'Precedent claim-compound-auction-compound-auction castrum precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcastrum', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'claimCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncastrumlaw', 'dissentcompoundauctioncompoundauctioncastrummark']);

cmd('ultimatecastrum', 'Raid ultimate-compound-auction-compound-auction castrum precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecastrum', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'lockCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncastrumlaw', 'lockcompoundauctioncompoundauctioncastrummark']);

cmd('endowmentcastrum', 'Regent endowment-compound-auction-compound-auction castrum precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcastrum', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncastrumlaw', 'forfeitcompoundauctioncompoundauctioncastrummark']);

cmd('releasecastrum', 'Stable league release-compound-auction-compound-auction castrum precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecastrum', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncastrumlaw', 'reprievecompoundauctioncompoundauctioncastrummark']);

cmd('graduationcastrum', 'Lineage graduation-compound-auction-compound-auction castrum precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcastrum', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncastrumlaw', 'royaltycompoundauctioncompoundauctioncastrummark']);

cmd('dividendcastrum', 'Pet syndicate dividend-compound-auction-compound-auction castrum precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcastrum', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncastrumlaw', 'reunioncompoundauctioncompoundauctioncastrummark']);

cmd('yieldcastrum', 'Hunter guild hall yield-compound-auction-compound-auction castrum precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcastrum', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncastrumlaw', 'resonancecompoundauctioncompoundauctioncastrummark']);

cmd('panelcastrum', 'Heir-war panel-compound-auction-compound-auction castrum precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcastrum', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'panelCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncastrumlaw', 'sunsetcompoundauctioncompoundauctioncastrummark']);
}
