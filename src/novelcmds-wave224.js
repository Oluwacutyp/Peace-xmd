// Novel wave-224 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycitadel, claimcitadel, ultimatecitadel, endowmentcitadel, releasecitadel, graduationcitadel, dividendcitadel, yieldcitadel, panelcitadel.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave224(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 224: forgery citadels, claim citadels, ultimate
// citadels, endowment citadels, release citadels, graduation
// citadels, dividend citadels, yield citadels, panel citadels.
// compound-auction citadel precedents + buyback compounding,
// claim citadel precedents + dissent compounding, ultimate
// citadel precedents + lock compounding, endowment citadel
// precedents + forfeit compounding, release citadel
// precedents + reprieve compounding, graduation citadel
// precedents + royalty compounding, dividend citadel
// precedents + reunion compounding, yield citadel precedents
// + resonance compounding, panel citadel precedents + sunset
// All composed into wave 1–223 state: the citadel cites the
// on the wave-222 blockhouse skim pool by 15%; first-in-pair
// compounding marks that wave-222 blockhouse skim pool (+10%
// precedent pool. Citadel-suffixed law/mark aliases and
// counters complement wave 223's first-in-pair half,
// closing the citadel family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel-suffixed law/mark aliases
// 'citadel'/'citadels'/'sectcitadel' stay free; plain

cmd('forgerycitadel', 'Provenance forgery-compound-auction-compound-auction citadel precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycitadel', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncitadellaw', 'buybackcompoundauctioncompoundauctioncitadelmark']);

cmd('claimcitadel', 'Precedent claim-compound-auction-compound-auction citadel precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcitadel', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'claimCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncitadellaw', 'dissentcompoundauctioncompoundauctioncitadelmark']);

cmd('ultimatecitadel', 'Raid ultimate-compound-auction-compound-auction citadel precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecitadel', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'lockCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncitadellaw', 'lockcompoundauctioncompoundauctioncitadelmark']);

cmd('endowmentcitadel', 'Regent endowment-compound-auction-compound-auction citadel precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcitadel', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncitadellaw', 'forfeitcompoundauctioncompoundauctioncitadelmark']);

cmd('releasecitadel', 'Stable league release-compound-auction-compound-auction citadel precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecitadel', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncitadellaw', 'reprievecompoundauctioncompoundauctioncitadelmark']);

cmd('graduationcitadel', 'Lineage graduation-compound-auction-compound-auction citadel precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcitadel', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncitadellaw', 'royaltycompoundauctioncompoundauctioncitadelmark']);

cmd('dividendcitadel', 'Pet syndicate dividend-compound-auction-compound-auction citadel precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcitadel', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncitadellaw', 'reunioncompoundauctioncompoundauctioncitadelmark']);

cmd('yieldcitadel', 'Hunter guild hall yield-compound-auction-compound-auction citadel precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcitadel', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncitadellaw', 'resonancecompoundauctioncompoundauctioncitadelmark']);

cmd('panelcitadel', 'Heir-war panel-compound-auction-compound-auction citadel precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcitadel', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'panelCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncitadellaw', 'sunsetcompoundauctioncompoundauctioncitadelmark']);
}
