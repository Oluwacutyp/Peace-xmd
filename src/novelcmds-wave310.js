// Novel wave-310 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryhillkeep, claimhillkeep, ultimatehillkeep, endowmenthillkeep, releasehillkeep, graduationhillkeep, dividendhillkeep, yieldhillkeep, panelhillkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave310(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 310: forgery hillkeeps, claim hillkeeps,
// ultimate hillkeeps, endowment hillkeeps, release
// hillkeeps, graduation hillkeeps, dividend hillkeeps,
// yield hillkeeps, panel hillkeeps.
// Compound-auction-compound-auction hillkeep precedents +
// first-in-pair compounding: forgery hillkeep precedents +
// buyback compounding, claim hillkeep precedents + dissent
// compounding, ultimate hillkeep precedents + lock
// compounding, endowment hillkeep precedents + forfeit
// compounding, release hillkeep precedents + reprieve
// compounding, graduation hillkeep precedents + royalty
// compounding, dividend hillkeep precedents + reunion
// compounding, yield hillkeep precedents + resonance
// compounding, panel hillkeep precedents + sunset
// compounding.
// All composed into wave 1–309 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-308 ironkeep skim pool by
// 15%; first-in-pair compounding marks that ironkeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-308 ironkeep skim pools.
// Hillkeep-suffixed law/mark aliases and counters complement
// wave 309's first-in-pair half, closing the hillkeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'hillkeep'/'hillkeeps'/'secthillkeep' stay free.

cmd('forgeryhillkeep', 'Provenance forgery-compound-auction-compound-auction hillkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryhillkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionHillkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionHillkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionHillkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionhillkeeplaw', 'buybackcompoundauctioncompoundauctionhillkeepmark']);

cmd('claimhillkeep', 'Precedent claim-compound-auction-compound-auction hillkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimhillkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionHillkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionHillkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionHillkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionhillkeeplaw', 'dissentcompoundauctioncompoundauctionhillkeepmark']);

cmd('ultimatehillkeep', 'Raid ultimate-compound-auction-compound-auction hillkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatehillkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionHillkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionHillkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionHillkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionhillkeeplaw', 'lockcompoundauctioncompoundauctionhillkeepmark']);

cmd('endowmenthillkeep', 'Regent endowment-compound-auction-compound-auction hillkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenthillkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionHillkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionHillkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionHillkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionhillkeeplaw', 'forfeitcompoundauctioncompoundauctionhillkeepmark']);

cmd('releasehillkeep', 'Stable league release-compound-auction-compound-auction hillkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasehillkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionHillkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionHillkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionHillkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionhillkeeplaw', 'reprievecompoundauctioncompoundauctionhillkeepmark']);

cmd('graduationhillkeep', 'Lineage graduation-compound-auction-compound-auction hillkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationhillkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionHillkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionHillkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionHillkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionhillkeeplaw', 'royaltycompoundauctioncompoundauctionhillkeepmark']);

cmd('dividendhillkeep', 'Pet syndicate dividend-compound-auction-compound-auction hillkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendhillkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionHillkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionHillkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionHillkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionhillkeeplaw', 'reunioncompoundauctioncompoundauctionhillkeepmark']);

cmd('yieldhillkeep', 'Hunter guild hall yield-compound-auction-compound-auction hillkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldhillkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionHillkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionHillkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionHillkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionhillkeeplaw', 'resonancecompoundauctioncompoundauctionhillkeepmark']);

cmd('panelhillkeep', 'Heir-war panel-compound-auction-compound-auction hillkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelhillkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionHillkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionHillkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionHillkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionhillkeeplaw', 'sunsetcompoundauctioncompoundauctionhillkeepmark']);
}
