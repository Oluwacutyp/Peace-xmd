// Novel wave-252 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycastellum, claimcastellum, ultimatecastellum, endowmentcastellum, releasecastellum, graduationcastellum, dividendcastellum, yieldcastellum, panelcastellum.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave252(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 252: forgery castellums, claim castellums,
// ultimate castellums, endowment castellums, release
// castellums, graduation castellums, dividend castellums,
// yield castellums, panel castellums.
// compound-auction castellum precedents + buyback compounding,
// claim castellum precedents + dissent compounding, ultimate
// castellum precedents + lock compounding, endowment castellum
// precedents + forfeit compounding, release castellum
// precedents + reprieve compounding, graduation castellum
// precedents + royalty compounding, dividend castellum
// precedents + reunion compounding, yield castellum precedents
// + resonance compounding, panel castellum precedents + sunset
// All composed into wave 1–251 state: the castellum cites the
// on the wave-250 oppidum skim pool by 15%; first-in-pair
// compounding marks that wave-250 oppidum skim pool (+10%
// precedent pool. Castellum-suffixed law/mark aliases and
// counters complement wave 251's first-in-pair half,
// closing the castellum family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum-suffixed law/mark aliases
// 'castellum'/'castellums'/'sectcastellum' stay free; plain

cmd('forgerycastellum', 'Provenance forgery-compound-auction-compound-auction castellum precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycastellum', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncastellumlaw', 'buybackcompoundauctioncompoundauctioncastellummark']);

cmd('claimcastellum', 'Precedent claim-compound-auction-compound-auction castellum precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcastellum', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'claimCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncastellumlaw', 'dissentcompoundauctioncompoundauctioncastellummark']);

cmd('ultimatecastellum', 'Raid ultimate-compound-auction-compound-auction castellum precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecastellum', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'lockCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncastellumlaw', 'lockcompoundauctioncompoundauctioncastellummark']);

cmd('endowmentcastellum', 'Regent endowment-compound-auction-compound-auction castellum precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcastellum', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncastellumlaw', 'forfeitcompoundauctioncompoundauctioncastellummark']);

cmd('releasecastellum', 'Stable league release-compound-auction-compound-auction castellum precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecastellum', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncastellumlaw', 'reprievecompoundauctioncompoundauctioncastellummark']);

cmd('graduationcastellum', 'Lineage graduation-compound-auction-compound-auction castellum precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcastellum', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncastellumlaw', 'royaltycompoundauctioncompoundauctioncastellummark']);

cmd('dividendcastellum', 'Pet syndicate dividend-compound-auction-compound-auction castellum precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcastellum', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncastellumlaw', 'reunioncompoundauctioncompoundauctioncastellummark']);

cmd('yieldcastellum', 'Hunter guild hall yield-compound-auction-compound-auction castellum precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcastellum', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncastellumlaw', 'resonancecompoundauctioncompoundauctioncastellummark']);

cmd('panelcastellum', 'Heir-war panel-compound-auction-compound-auction castellum precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcastellum', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'panelCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncastellumlaw', 'sunsetcompoundauctioncompoundauctioncastellummark']);
}
