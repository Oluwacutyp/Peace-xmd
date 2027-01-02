// Novel wave-280 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerydonjonkeep, claimdonjonkeep, ultimatedonjonkeep, endowmentdonjonkeep, releasedonjonkeep, graduationdonjonkeep, dividenddonjonkeep, yielddonjonkeep, paneldonjonkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave280(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 280: forgery donjonkeeps, claim donjonkeeps,
// ultimate donjonkeeps, endowment donjonkeeps, release
// donjonkeeps, graduation donjonkeeps, dividend donjonkeeps,
// yield donjonkeeps, panel donjonkeeps.
// Compound-auction-compound-auction donjonkeep precedents +
// first-in-pair compounding: forgery donjonkeep precedents +
// buyback compounding, claim donjonkeep precedents + dissent
// compounding, ultimate donjonkeep precedents + lock
// compounding, endowment donjonkeep precedents + forfeit
// compounding, release donjonkeep precedents + reprieve
// compounding, graduation donjonkeep precedents + royalty
// compounding, dividend donjonkeep precedents + reunion
// compounding, yield donjonkeep precedents + resonance
// compounding, panel donjonkeep precedents + sunset
// compounding.
// All composed into wave 1–279 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-278 stronghold skim pool by
// 15%; first-in-pair compounding marks that stronghold skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-278 stronghold skim pools.
// Donjonkeep-suffixed law/mark aliases and counters complement
// wave 279's first-in-pair half, closing the donjonkeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'donjonkeep'/'donjonkeeps'/'sectdonjonkeep' stay free.

cmd('forgerydonjonkeep', 'Provenance forgery-compound-auction-compound-auction donjonkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerydonjonkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiondonjonkeeplaw', 'buybackcompoundauctioncompoundauctiondonjonkeepmark']);

cmd('claimdonjonkeep', 'Precedent claim-compound-auction-compound-auction donjonkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimdonjonkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiondonjonkeeplaw', 'dissentcompoundauctioncompoundauctiondonjonkeepmark']);

cmd('ultimatedonjonkeep', 'Raid ultimate-compound-auction-compound-auction donjonkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatedonjonkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiondonjonkeeplaw', 'lockcompoundauctioncompoundauctiondonjonkeepmark']);

cmd('endowmentdonjonkeep', 'Regent endowment-compound-auction-compound-auction donjonkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentdonjonkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiondonjonkeeplaw', 'forfeitcompoundauctioncompoundauctiondonjonkeepmark']);

cmd('releasedonjonkeep', 'Stable league release-compound-auction-compound-auction donjonkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasedonjonkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiondonjonkeeplaw', 'reprievecompoundauctioncompoundauctiondonjonkeepmark']);

cmd('graduationdonjonkeep', 'Lineage graduation-compound-auction-compound-auction donjonkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationdonjonkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiondonjonkeeplaw', 'royaltycompoundauctioncompoundauctiondonjonkeepmark']);

cmd('dividenddonjonkeep', 'Pet syndicate dividend-compound-auction-compound-auction donjonkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividenddonjonkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiondonjonkeeplaw', 'reunioncompoundauctioncompoundauctiondonjonkeepmark']);

cmd('yielddonjonkeep', 'Hunter guild hall yield-compound-auction-compound-auction donjonkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yielddonjonkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiondonjonkeeplaw', 'resonancecompoundauctioncompoundauctiondonjonkeepmark']);

cmd('paneldonjonkeep', 'Heir-war panel-compound-auction-compound-auction donjonkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneldonjonkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiondonjonkeeplaw', 'sunsetcompoundauctioncompoundauctiondonjonkeepmark']);
}
