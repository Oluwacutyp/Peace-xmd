// Novel wave-312 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycliffkeep, claimcliffkeep, ultimatecliffkeep, endowmentcliffkeep, releasecliffkeep, graduationcliffkeep, dividendcliffkeep, yieldcliffkeep, panelcliffkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave312(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 312: forgery cliffkeeps, claim cliffkeeps,
// ultimate cliffkeeps, endowment cliffkeeps, release
// cliffkeeps, graduation cliffkeeps, dividend cliffkeeps,
// yield cliffkeeps, panel cliffkeeps.
// Compound-auction-compound-auction cliffkeep precedents +
// first-in-pair compounding: forgery cliffkeep precedents +
// buyback compounding, claim cliffkeep precedents + dissent
// compounding, ultimate cliffkeep precedents + lock
// compounding, endowment cliffkeep precedents + forfeit
// compounding, release cliffkeep precedents + reprieve
// compounding, graduation cliffkeep precedents + royalty
// compounding, dividend cliffkeep precedents + reunion
// compounding, yield cliffkeep precedents + resonance
// compounding, panel cliffkeep precedents + sunset
// compounding.
// All composed into wave 1–311 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-310 hillkeep skim pool by
// 15%; first-in-pair compounding marks that hillkeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-310 hillkeep skim pools.
// Cliffkeep-suffixed law/mark aliases and counters complement
// wave 311's first-in-pair half, closing the cliffkeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'cliffkeep'/'cliffkeeps'/'sectcliffkeep' stay free.

cmd('forgerycliffkeep', 'Provenance forgery-compound-auction-compound-auction cliffkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycliffkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncliffkeeplaw', 'buybackcompoundauctioncompoundauctioncliffkeepmark']);

cmd('claimcliffkeep', 'Precedent claim-compound-auction-compound-auction cliffkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcliffkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncliffkeeplaw', 'dissentcompoundauctioncompoundauctioncliffkeepmark']);

cmd('ultimatecliffkeep', 'Raid ultimate-compound-auction-compound-auction cliffkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecliffkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncliffkeeplaw', 'lockcompoundauctioncompoundauctioncliffkeepmark']);

cmd('endowmentcliffkeep', 'Regent endowment-compound-auction-compound-auction cliffkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcliffkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncliffkeeplaw', 'forfeitcompoundauctioncompoundauctioncliffkeepmark']);

cmd('releasecliffkeep', 'Stable league release-compound-auction-compound-auction cliffkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecliffkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncliffkeeplaw', 'reprievecompoundauctioncompoundauctioncliffkeepmark']);

cmd('graduationcliffkeep', 'Lineage graduation-compound-auction-compound-auction cliffkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcliffkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncliffkeeplaw', 'royaltycompoundauctioncompoundauctioncliffkeepmark']);

cmd('dividendcliffkeep', 'Pet syndicate dividend-compound-auction-compound-auction cliffkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcliffkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncliffkeeplaw', 'reunioncompoundauctioncompoundauctioncliffkeepmark']);

cmd('yieldcliffkeep', 'Hunter guild hall yield-compound-auction-compound-auction cliffkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcliffkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncliffkeeplaw', 'resonancecompoundauctioncompoundauctioncliffkeepmark']);

cmd('panelcliffkeep', 'Heir-war panel-compound-auction-compound-auction cliffkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcliffkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncliffkeeplaw', 'sunsetcompoundauctioncompoundauctioncliffkeepmark']);
}
