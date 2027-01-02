// Novel wave-296 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycastlekeep, claimcastlekeep, ultimatecastlekeep, endowmentcastlekeep, releasecastlekeep, graduationcastlekeep, dividendcastlekeep, yieldcastlekeep, panelcastlekeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave296(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 296: forgery castlekeeps, claim castlekeeps,
// ultimate castlekeeps, endowment castlekeeps, release
// castlekeeps, graduation castlekeeps, dividend castlekeeps,
// yield castlekeeps, panel castlekeeps.
// Compound-auction-compound-auction castlekeep precedents +
// first-in-pair compounding: forgery castlekeep precedents +
// buyback compounding, claim castlekeep precedents + dissent
// compounding, ultimate castlekeep precedents + lock
// compounding, endowment castlekeep precedents + forfeit
// compounding, release castlekeep precedents + reprieve
// compounding, graduation castlekeep precedents + royalty
// compounding, dividend castlekeep precedents + reunion
// compounding, yield castlekeep precedents + resonance
// compounding, panel castlekeep precedents + sunset
// compounding.
// All composed into wave 1–295 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-294 towerkeep skim pool by
// 15%; first-in-pair compounding marks that towerkeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-294 towerkeep skim pools.
// Castlekeep-suffixed law/mark aliases and counters complement
// wave 295's first-in-pair half, closing the castlekeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'castlekeep'/'castlekeeps'/'sectcastlekeep' stay free.

cmd('forgerycastlekeep', 'Provenance forgery-compound-auction-compound-auction castlekeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycastlekeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncastlekeeplaw', 'buybackcompoundauctioncompoundauctioncastlekeepmark']);

cmd('claimcastlekeep', 'Precedent claim-compound-auction-compound-auction castlekeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcastlekeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncastlekeeplaw', 'dissentcompoundauctioncompoundauctioncastlekeepmark']);

cmd('ultimatecastlekeep', 'Raid ultimate-compound-auction-compound-auction castlekeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecastlekeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncastlekeeplaw', 'lockcompoundauctioncompoundauctioncastlekeepmark']);

cmd('endowmentcastlekeep', 'Regent endowment-compound-auction-compound-auction castlekeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcastlekeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncastlekeeplaw', 'forfeitcompoundauctioncompoundauctioncastlekeepmark']);

cmd('releasecastlekeep', 'Stable league release-compound-auction-compound-auction castlekeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecastlekeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncastlekeeplaw', 'reprievecompoundauctioncompoundauctioncastlekeepmark']);

cmd('graduationcastlekeep', 'Lineage graduation-compound-auction-compound-auction castlekeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcastlekeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncastlekeeplaw', 'royaltycompoundauctioncompoundauctioncastlekeepmark']);

cmd('dividendcastlekeep', 'Pet syndicate dividend-compound-auction-compound-auction castlekeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcastlekeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncastlekeeplaw', 'reunioncompoundauctioncompoundauctioncastlekeepmark']);

cmd('yieldcastlekeep', 'Hunter guild hall yield-compound-auction-compound-auction castlekeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcastlekeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncastlekeeplaw', 'resonancecompoundauctioncompoundauctioncastlekeepmark']);

cmd('panelcastlekeep', 'Heir-war panel-compound-auction-compound-auction castlekeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcastlekeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncastlekeeplaw', 'sunsetcompoundauctioncompoundauctioncastlekeepmark']);
}
