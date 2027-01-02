// Novel wave-304 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryhighkeep, claimhighkeep, ultimatehighkeep, endowmenthighkeep, releasehighkeep, graduationhighkeep, dividendhighkeep, yieldhighkeep, panelhighkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave304(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 304: forgery highkeeps, claim highkeeps,
// ultimate highkeeps, endowment highkeeps, release
// highkeeps, graduation highkeeps, dividend highkeeps,
// yield highkeeps, panel highkeeps.
// Compound-auction-compound-auction highkeep precedents +
// first-in-pair compounding: forgery highkeep precedents +
// buyback compounding, claim highkeep precedents + dissent
// compounding, ultimate highkeep precedents + lock
// compounding, endowment highkeep precedents + forfeit
// compounding, release highkeep precedents + reprieve
// compounding, graduation highkeep precedents + royalty
// compounding, dividend highkeep precedents + reunion
// compounding, yield highkeep precedents + resonance
// compounding, panel highkeep precedents + sunset
// compounding.
// All composed into wave 1–303 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-302 innerkeep skim pool by
// 15%; first-in-pair compounding marks that innerkeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-302 innerkeep skim pools.
// Highkeep-suffixed law/mark aliases and counters complement
// wave 303's first-in-pair half, closing the highkeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep/innerkeep/highkeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'highkeep'/'highkeeps'/'secthighkeep' stay free.

cmd('forgeryhighkeep', 'Provenance forgery-compound-auction-compound-auction highkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryhighkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionhighkeeplaw', 'buybackcompoundauctioncompoundauctionhighkeepmark']);

cmd('claimhighkeep', 'Precedent claim-compound-auction-compound-auction highkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimhighkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionhighkeeplaw', 'dissentcompoundauctioncompoundauctionhighkeepmark']);

cmd('ultimatehighkeep', 'Raid ultimate-compound-auction-compound-auction highkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatehighkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionhighkeeplaw', 'lockcompoundauctioncompoundauctionhighkeepmark']);

cmd('endowmenthighkeep', 'Regent endowment-compound-auction-compound-auction highkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenthighkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionhighkeeplaw', 'forfeitcompoundauctioncompoundauctionhighkeepmark']);

cmd('releasehighkeep', 'Stable league release-compound-auction-compound-auction highkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasehighkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionhighkeeplaw', 'reprievecompoundauctioncompoundauctionhighkeepmark']);

cmd('graduationhighkeep', 'Lineage graduation-compound-auction-compound-auction highkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationhighkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionhighkeeplaw', 'royaltycompoundauctioncompoundauctionhighkeepmark']);

cmd('dividendhighkeep', 'Pet syndicate dividend-compound-auction-compound-auction highkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendhighkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionhighkeeplaw', 'reunioncompoundauctioncompoundauctionhighkeepmark']);

cmd('yieldhighkeep', 'Hunter guild hall yield-compound-auction-compound-auction highkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldhighkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionhighkeeplaw', 'resonancecompoundauctioncompoundauctionhighkeepmark']);

cmd('panelhighkeep', 'Heir-war panel-compound-auction-compound-auction highkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelhighkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionhighkeeplaw', 'sunsetcompoundauctioncompoundauctionhighkeepmark']);
}
