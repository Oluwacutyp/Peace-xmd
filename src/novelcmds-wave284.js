// Novel wave-284 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybaileykeep, claimbaileykeep, ultimatebaileykeep, endowmentbaileykeep, releasebaileykeep, graduationbaileykeep, dividendbaileykeep, yieldbaileykeep, panelbaileykeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave284(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 284: forgery baileykeeps, claim baileykeeps,
// ultimate baileykeeps, endowment baileykeeps, release
// baileykeeps, graduation baileykeeps, dividend baileykeeps,
// yield baileykeeps, panel baileykeeps.
// Compound-auction-compound-auction baileykeep precedents +
// first-in-pair compounding: forgery baileykeep precedents +
// buyback compounding, claim baileykeep precedents + dissent
// compounding, ultimate baileykeep precedents + lock
// compounding, endowment baileykeep precedents + forfeit
// compounding, release baileykeep precedents + reprieve
// compounding, graduation baileykeep precedents + royalty
// compounding, dividend baileykeep precedents + reunion
// compounding, yield baileykeep precedents + resonance
// compounding, panel baileykeep precedents + sunset
// compounding.
// All composed into wave 1–283 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-282 mottekeep skim pool by
// 15%; first-in-pair compounding marks that mottekeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-282 mottekeep skim pools.
// Baileykeep-suffixed law/mark aliases and counters complement
// wave 283's first-in-pair half, closing the baileykeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'baileykeep'/'baileykeeps'/'sectbaileykeep' stay free.

cmd('forgerybaileykeep', 'Provenance forgery-compound-auction-compound-auction baileykeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybaileykeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbaileykeeplaw', 'buybackcompoundauctioncompoundauctionbaileykeepmark']);

cmd('claimbaileykeep', 'Precedent claim-compound-auction-compound-auction baileykeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbaileykeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbaileykeeplaw', 'dissentcompoundauctioncompoundauctionbaileykeepmark']);

cmd('ultimatebaileykeep', 'Raid ultimate-compound-auction-compound-auction baileykeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebaileykeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbaileykeeplaw', 'lockcompoundauctioncompoundauctionbaileykeepmark']);

cmd('endowmentbaileykeep', 'Regent endowment-compound-auction-compound-auction baileykeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbaileykeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbaileykeeplaw', 'forfeitcompoundauctioncompoundauctionbaileykeepmark']);

cmd('releasebaileykeep', 'Stable league release-compound-auction-compound-auction baileykeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebaileykeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbaileykeeplaw', 'reprievecompoundauctioncompoundauctionbaileykeepmark']);

cmd('graduationbaileykeep', 'Lineage graduation-compound-auction-compound-auction baileykeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbaileykeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbaileykeeplaw', 'royaltycompoundauctioncompoundauctionbaileykeepmark']);

cmd('dividendbaileykeep', 'Pet syndicate dividend-compound-auction-compound-auction baileykeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbaileykeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbaileykeeplaw', 'reunioncompoundauctioncompoundauctionbaileykeepmark']);

cmd('yieldbaileykeep', 'Hunter guild hall yield-compound-auction-compound-auction baileykeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbaileykeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbaileykeeplaw', 'resonancecompoundauctioncompoundauctionbaileykeepmark']);

cmd('panelbaileykeep', 'Heir-war panel-compound-auction-compound-auction baileykeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbaileykeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbaileykeeplaw', 'sunsetcompoundauctioncompoundauctionbaileykeepmark']);
}
