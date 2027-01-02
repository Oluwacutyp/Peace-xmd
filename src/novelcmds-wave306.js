// Novel wave-306 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerystonekeep, claimstonekeep, ultimatestonekeep, endowmentstonekeep, releasestonekeep, graduationstonekeep, dividendstonekeep, yieldstonekeep, panelstonekeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave306(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 306: forgery stonekeeps, claim stonekeeps,
// ultimate stonekeeps, endowment stonekeeps, release
// stonekeeps, graduation stonekeeps, dividend stonekeeps,
// yield stonekeeps, panel stonekeeps.
// Compound-auction-compound-auction stonekeep precedents +
// first-in-pair compounding: forgery stonekeep precedents +
// buyback compounding, claim stonekeep precedents + dissent
// compounding, ultimate stonekeep precedents + lock
// compounding, endowment stonekeep precedents + forfeit
// compounding, release stonekeep precedents + reprieve
// compounding, graduation stonekeep precedents + royalty
// compounding, dividend stonekeep precedents + reunion
// compounding, yield stonekeep precedents + resonance
// compounding, panel stonekeep precedents + sunset
// compounding.
// All composed into wave 1–305 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-304 highkeep skim pool by
// 15%; first-in-pair compounding marks that highkeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-304 highkeep skim pools.
// Stonekeep-suffixed law/mark aliases and counters complement
// wave 305's first-in-pair half, closing the stonekeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep/innerkeep/highkeep/stonekeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'stonekeep'/'stonekeeps'/'sectstonekeep' stay free.

cmd('forgerystonekeep', 'Provenance forgery-compound-auction-compound-auction stonekeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerystonekeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionstonekeeplaw', 'buybackcompoundauctioncompoundauctionstonekeepmark']);

cmd('claimstonekeep', 'Precedent claim-compound-auction-compound-auction stonekeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimstonekeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionstonekeeplaw', 'dissentcompoundauctioncompoundauctionstonekeepmark']);

cmd('ultimatestonekeep', 'Raid ultimate-compound-auction-compound-auction stonekeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatestonekeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionstonekeeplaw', 'lockcompoundauctioncompoundauctionstonekeepmark']);

cmd('endowmentstonekeep', 'Regent endowment-compound-auction-compound-auction stonekeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentstonekeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionstonekeeplaw', 'forfeitcompoundauctioncompoundauctionstonekeepmark']);

cmd('releasestonekeep', 'Stable league release-compound-auction-compound-auction stonekeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasestonekeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionstonekeeplaw', 'reprievecompoundauctioncompoundauctionstonekeepmark']);

cmd('graduationstonekeep', 'Lineage graduation-compound-auction-compound-auction stonekeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationstonekeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionstonekeeplaw', 'royaltycompoundauctioncompoundauctionstonekeepmark']);

cmd('dividendstonekeep', 'Pet syndicate dividend-compound-auction-compound-auction stonekeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendstonekeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionstonekeeplaw', 'reunioncompoundauctioncompoundauctionstonekeepmark']);

cmd('yieldstonekeep', 'Hunter guild hall yield-compound-auction-compound-auction stonekeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldstonekeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionstonekeeplaw', 'resonancecompoundauctioncompoundauctionstonekeepmark']);

cmd('panelstonekeep', 'Heir-war panel-compound-auction-compound-auction stonekeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelstonekeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionstonekeeplaw', 'sunsetcompoundauctioncompoundauctionstonekeepmark']);
}
