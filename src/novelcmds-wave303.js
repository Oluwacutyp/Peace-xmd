// Novel wave-303 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackhighkeep, dissenthighkeep, lockhighkeep, forfeithighkeep, reprievehighkeep, royaltyhighkeep, reunionhighkeep, resonancehighkeep, sunsethighkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave303(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 303: buyback highkeeps, dissent highkeeps, lock
// highkeeps, forfeit highkeeps, reprieve highkeeps, royalty
// highkeeps, reunion highkeeps, resonance highkeeps, sunset
// highkeeps.
// Compound-auction-compound-auction highkeep precedents +
// partner compounding: buyback highkeep precedents + forgery
// compounding, dissent highkeep precedents + claim compounding,
// lock highkeep precedents + ultimate compounding, forfeit
// highkeep precedents + endowment compounding, reprieve
// highkeep precedents + release compounding, royalty highkeep
// precedents + graduation compounding, reunion highkeep
// precedents + dividend compounding, resonance highkeep
// precedents + yield compounding, sunset highkeep precedents +
// panel compounding.
// All composed into wave 1–302 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-301 innerkeep skim pool by 15%, partner compounding
// marks that innerkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-301
// innerkeep skim pools. Highkeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep/innerkeep/highkeep-suffixed
// law/mark aliases already route to the older commands. No
// highkeep-family name existed before; plain
// 'highkeep'/'highkeeps'/'secthighkeep' stay free.

cmd('buybackhighkeep', 'Provenance buyback-compound-auction-compound-auction highkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackhighkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionhighkeeplaw', 'forgerycompoundauctioncompoundauctionhighkeepmark']);

cmd('dissenthighkeep', 'Precedent dissent-compound-auction-compound-auction highkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenthighkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionhighkeeplaw', 'claimcompoundauctioncompoundauctionhighkeepmark']);

cmd('lockhighkeep', 'Raid lock-compound-auction-compound-auction highkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockhighkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionhighkeeplaw', 'ultimatecompoundauctioncompoundauctionhighkeepmark']);

cmd('forfeithighkeep', 'Regent forfeit-compound-auction-compound-auction highkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeithighkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionhighkeeplaw', 'endowmentcompoundauctioncompoundauctionhighkeepmark']);

cmd('reprievehighkeep', 'Stable league reprieve-compound-auction-compound-auction highkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievehighkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionhighkeeplaw', 'releasecompoundauctioncompoundauctionhighkeepmark']);

cmd('royaltyhighkeep', 'Patent royalty-compound-auction-compound-auction highkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyhighkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionhighkeeplaw', 'graduationcompoundauctioncompoundauctionhighkeepmark']);

cmd('reunionhighkeep', 'Pet syndicate reunion-compound-auction-compound-auction highkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionhighkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionhighkeeplaw', 'dividendcompoundauctioncompoundauctionhighkeepmark']);

cmd('resonancehighkeep', 'Hunter guild hall resonance-compound-auction-compound-auction highkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancehighkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionhighkeeplaw', 'yieldcompoundauctioncompoundauctionhighkeepmark']);

cmd('sunsethighkeep', 'Heir-war sunset-compound-auction-compound-auction highkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsethighkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionHighkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionHighkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionHighkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionhighkeeplaw', 'panelcompoundauctioncompoundauctionhighkeepmark']);
}
