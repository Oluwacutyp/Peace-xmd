// Novel wave-230 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerychevauxdefrise, claimchevauxdefrise, ultimatechevauxdefrise, endowmentchevauxdefrise, releasechevauxdefrise, graduationchevauxdefrise, dividendchevauxdefrise, yieldchevauxdefrise, panelchevauxdefrise.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave230(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 230: forgery chevauxdefrises, claim chevauxdefrises, ultimate
// chevauxdefrises, endowment chevauxdefrises, release chevauxdefrises, graduation
// chevauxdefrises, dividend chevauxdefrises, yield chevauxdefrises, panel chevauxdefrises.
// compound-auction chevauxdefrise precedents + buyback compounding,
// claim chevauxdefrise precedents + dissent compounding, ultimate
// chevauxdefrise precedents + lock compounding, endowment chevauxdefrise
// precedents + forfeit compounding, release chevauxdefrise
// precedents + reprieve compounding, graduation chevauxdefrise
// precedents + royalty compounding, dividend chevauxdefrise
// precedents + reunion compounding, yield chevauxdefrise precedents
// + resonance compounding, panel chevauxdefrise precedents + sunset
// All composed into wave 1–229 state: the chevauxdefrise cites the
// on the wave-228 gorge skim pool by 15%; first-in-pair
// compounding marks that wave-228 gorge skim pool (+10%
// precedent pool. Chevauxdefrise-suffixed law/mark aliases and
// counters complement wave 229's first-in-pair half,
// closing the chevauxdefrise family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise-suffixed law/mark aliases
// 'chevauxdefrise'/'chevauxdefrises'/'sectchevauxdefrise' stay free; plain

cmd('forgerychevauxdefrise', 'Provenance forgery-compound-auction-compound-auction chevauxdefrise precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerychevauxdefrise', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionchevauxdefriselaw', 'buybackcompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('claimchevauxdefrise', 'Precedent claim-compound-auction-compound-auction chevauxdefrise precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimchevauxdefrise', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'claimCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionchevauxdefriselaw', 'dissentcompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('ultimatechevauxdefrise', 'Raid ultimate-compound-auction-compound-auction chevauxdefrise precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatechevauxdefrise', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'lockCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionchevauxdefriselaw', 'lockcompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('endowmentchevauxdefrise', 'Regent endowment-compound-auction-compound-auction chevauxdefrise precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentchevauxdefrise', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionchevauxdefriselaw', 'forfeitcompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('releasechevauxdefrise', 'Stable league release-compound-auction-compound-auction chevauxdefrise precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasechevauxdefrise', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionchevauxdefriselaw', 'reprievecompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('graduationchevauxdefrise', 'Lineage graduation-compound-auction-compound-auction chevauxdefrise precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationchevauxdefrise', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionchevauxdefriselaw', 'royaltycompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('dividendchevauxdefrise', 'Pet syndicate dividend-compound-auction-compound-auction chevauxdefrise precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendchevauxdefrise', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionchevauxdefriselaw', 'reunioncompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('yieldchevauxdefrise', 'Hunter guild hall yield-compound-auction-compound-auction chevauxdefrise precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldchevauxdefrise', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionchevauxdefriselaw', 'resonancecompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('panelchevauxdefrise', 'Heir-war panel-compound-auction-compound-auction chevauxdefrise precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelchevauxdefrise', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'panelCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionchevauxdefriselaw', 'sunsetcompoundauctioncompoundauctionchevauxdefrisemark']);
}
