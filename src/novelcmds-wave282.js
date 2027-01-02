// Novel wave-282 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerymottekeep, claimmottekeep, ultimatemottekeep, endowmentmottekeep, releasemottekeep, graduationmottekeep, dividendmottekeep, yieldmottekeep, panelmottekeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave282(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 282: forgery mottekeeps, claim mottekeeps,
// ultimate mottekeeps, endowment mottekeeps, release
// mottekeeps, graduation mottekeeps, dividend mottekeeps,
// yield mottekeeps, panel mottekeeps.
// Compound-auction-compound-auction mottekeep precedents +
// first-in-pair compounding: forgery mottekeep precedents +
// buyback compounding, claim mottekeep precedents + dissent
// compounding, ultimate mottekeep precedents + lock
// compounding, endowment mottekeep precedents + forfeit
// compounding, release mottekeep precedents + reprieve
// compounding, graduation mottekeep precedents + royalty
// compounding, dividend mottekeep precedents + reunion
// compounding, yield mottekeep precedents + resonance
// compounding, panel mottekeep precedents + sunset
// compounding.
// All composed into wave 1–281 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-280 donjonkeep skim pool by
// 15%; first-in-pair compounding marks that donjonkeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-280 donjonkeep skim pools.
// Mottekeep-suffixed law/mark aliases and counters complement
// wave 281's first-in-pair half, closing the mottekeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'mottekeep'/'mottekeeps'/'sectmottekeep' stay free.

cmd('forgerymottekeep', 'Provenance forgery-compound-auction-compound-auction mottekeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerymottekeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionmottekeeplaw', 'buybackcompoundauctioncompoundauctionmottekeepmark']);

cmd('claimmottekeep', 'Precedent claim-compound-auction-compound-auction mottekeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimmottekeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionmottekeeplaw', 'dissentcompoundauctioncompoundauctionmottekeepmark']);

cmd('ultimatemottekeep', 'Raid ultimate-compound-auction-compound-auction mottekeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatemottekeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionmottekeeplaw', 'lockcompoundauctioncompoundauctionmottekeepmark']);

cmd('endowmentmottekeep', 'Regent endowment-compound-auction-compound-auction mottekeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentmottekeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionmottekeeplaw', 'forfeitcompoundauctioncompoundauctionmottekeepmark']);

cmd('releasemottekeep', 'Stable league release-compound-auction-compound-auction mottekeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasemottekeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionmottekeeplaw', 'reprievecompoundauctioncompoundauctionmottekeepmark']);

cmd('graduationmottekeep', 'Lineage graduation-compound-auction-compound-auction mottekeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationmottekeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionmottekeeplaw', 'royaltycompoundauctioncompoundauctionmottekeepmark']);

cmd('dividendmottekeep', 'Pet syndicate dividend-compound-auction-compound-auction mottekeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendmottekeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionmottekeeplaw', 'reunioncompoundauctioncompoundauctionmottekeepmark']);

cmd('yieldmottekeep', 'Hunter guild hall yield-compound-auction-compound-auction mottekeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldmottekeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionmottekeeplaw', 'resonancecompoundauctioncompoundauctionmottekeepmark']);

cmd('panelmottekeep', 'Heir-war panel-compound-auction-compound-auction mottekeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelmottekeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionmottekeeplaw', 'sunsetcompoundauctioncompoundauctionmottekeepmark']);
}
