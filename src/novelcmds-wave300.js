// Novel wave-300 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryouterkeep, claimouterkeep, ultimateouterkeep, endowmentouterkeep, releaseouterkeep, graduationouterkeep, dividendouterkeep, yieldouterkeep, panelouterkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave300(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 300: forgery outerkeeps, claim outerkeeps,
// ultimate outerkeeps, endowment outerkeeps, release
// outerkeeps, graduation outerkeeps, dividend outerkeeps,
// yield outerkeeps, panel outerkeeps.
// Compound-auction-compound-auction outerkeep precedents +
// first-in-pair compounding: forgery outerkeep precedents +
// buyback compounding, claim outerkeep precedents + dissent
// compounding, ultimate outerkeep precedents + lock
// compounding, endowment outerkeep precedents + forfeit
// compounding, release outerkeep precedents + reprieve
// compounding, graduation outerkeep precedents + royalty
// compounding, dividend outerkeep precedents + reunion
// compounding, yield outerkeep precedents + resonance
// compounding, panel outerkeep precedents + sunset
// compounding.
// All composed into wave 1–299 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-298 forthouse skim pool by
// 15%; first-in-pair compounding marks that forthouse skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-298 forthouse skim pools.
// Outerkeep-suffixed law/mark aliases and counters complement
// wave 299's first-in-pair half, closing the outerkeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'outerkeep'/'outerkeeps'/'sectouterkeep' stay free.

cmd('forgeryouterkeep', 'Provenance forgery-compound-auction-compound-auction outerkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryouterkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionouterkeeplaw', 'buybackcompoundauctioncompoundauctionouterkeepmark']);

cmd('claimouterkeep', 'Precedent claim-compound-auction-compound-auction outerkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimouterkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionouterkeeplaw', 'dissentcompoundauctioncompoundauctionouterkeepmark']);

cmd('ultimateouterkeep', 'Raid ultimate-compound-auction-compound-auction outerkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateouterkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionouterkeeplaw', 'lockcompoundauctioncompoundauctionouterkeepmark']);

cmd('endowmentouterkeep', 'Regent endowment-compound-auction-compound-auction outerkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentouterkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionouterkeeplaw', 'forfeitcompoundauctioncompoundauctionouterkeepmark']);

cmd('releaseouterkeep', 'Stable league release-compound-auction-compound-auction outerkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseouterkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionouterkeeplaw', 'reprievecompoundauctioncompoundauctionouterkeepmark']);

cmd('graduationouterkeep', 'Lineage graduation-compound-auction-compound-auction outerkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationouterkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionouterkeeplaw', 'royaltycompoundauctioncompoundauctionouterkeepmark']);

cmd('dividendouterkeep', 'Pet syndicate dividend-compound-auction-compound-auction outerkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendouterkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionouterkeeplaw', 'reunioncompoundauctioncompoundauctionouterkeepmark']);

cmd('yieldouterkeep', 'Hunter guild hall yield-compound-auction-compound-auction outerkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldouterkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionouterkeeplaw', 'resonancecompoundauctioncompoundauctionouterkeepmark']);

cmd('panelouterkeep', 'Heir-war panel-compound-auction-compound-auction outerkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelouterkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionouterkeeplaw', 'sunsetcompoundauctioncompoundauctionouterkeepmark']);
}
