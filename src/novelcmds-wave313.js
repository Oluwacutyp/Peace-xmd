// Novel wave-313 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackwatchkeep, dissentwatchkeep, lockwatchkeep, forfeitwatchkeep, reprievewatchkeep, royaltywatchkeep, reunionwatchkeep, resonancewatchkeep, sunsetwatchkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave313(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 313: buyback watchkeeps, dissent watchkeeps, lock
// watchkeeps, forfeit watchkeeps, reprieve watchkeeps, royalty
// watchkeeps, reunion watchkeeps, resonance watchkeeps, sunset
// watchkeeps.
// Compound-auction-compound-auction watchkeep precedents +
// partner compounding: buyback watchkeep precedents + forgery
// compounding, dissent watchkeep precedents + claim compounding,
// lock watchkeep precedents + ultimate compounding, forfeit
// watchkeep precedents + endowment compounding, reprieve
// watchkeep precedents + release compounding, royalty watchkeep
// precedents + graduation compounding, reunion watchkeep
// precedents + dividend compounding, resonance watchkeep
// precedents + yield compounding, sunset watchkeep precedents +
// panel compounding.
// All composed into wave 1–312 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-311 cliffkeep skim pool by 15%, partner compounding
// marks that cliffkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-311
// cliffkeep skim pools. Watchkeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep-suffixed
// law/mark aliases already route to the older commands. No
// watchkeep-family name existed before; plain
// 'watchkeep'/'watchkeeps'/'sectwatchkeep' stay free.

cmd('buybackwatchkeep', 'Provenance buyback-compound-auction-compound-auction watchkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackwatchkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionwatchkeeplaw', 'forgerycompoundauctioncompoundauctionwatchkeepmark']);

cmd('dissentwatchkeep', 'Precedent dissent-compound-auction-compound-auction watchkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentwatchkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionwatchkeeplaw', 'claimcompoundauctioncompoundauctionwatchkeepmark']);

cmd('lockwatchkeep', 'Raid lock-compound-auction-compound-auction watchkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockwatchkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionwatchkeeplaw', 'ultimatecompoundauctioncompoundauctionwatchkeepmark']);

cmd('forfeitwatchkeep', 'Regent forfeit-compound-auction-compound-auction watchkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitwatchkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionwatchkeeplaw', 'endowmentcompoundauctioncompoundauctionwatchkeepmark']);

cmd('reprievewatchkeep', 'Stable league reprieve-compound-auction-compound-auction watchkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievewatchkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionwatchkeeplaw', 'releasecompoundauctioncompoundauctionwatchkeepmark']);

cmd('royaltywatchkeep', 'Patent royalty-compound-auction-compound-auction watchkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltywatchkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionwatchkeeplaw', 'graduationcompoundauctioncompoundauctionwatchkeepmark']);

cmd('reunionwatchkeep', 'Pet syndicate reunion-compound-auction-compound-auction watchkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionwatchkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionwatchkeeplaw', 'dividendcompoundauctioncompoundauctionwatchkeepmark']);

cmd('resonancewatchkeep', 'Hunter guild hall resonance-compound-auction-compound-auction watchkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancewatchkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionwatchkeeplaw', 'yieldcompoundauctioncompoundauctionwatchkeepmark']);

cmd('sunsetwatchkeep', 'Heir-war sunset-compound-auction-compound-auction watchkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetwatchkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionWatchkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionWatchkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionWatchkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionwatchkeeplaw', 'panelcompoundauctioncompoundauctionwatchkeepmark']);
}
