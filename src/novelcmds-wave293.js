// Novel wave-293 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacktowerkeep, dissenttowerkeep, locktowerkeep, forfeittowerkeep, reprievetowerkeep, royaltytowerkeep, reuniontowerkeep, resonancetowerkeep, sunsettowerkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave293(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 293: buyback towerkeeps, dissent towerkeeps, lock
// towerkeeps, forfeit towerkeeps, reprieve towerkeeps, royalty
// towerkeeps, reunion towerkeeps, resonance towerkeeps, sunset
// towerkeeps.
// Compound-auction-compound-auction towerkeep precedents +
// partner compounding: buyback towerkeep precedents + forgery
// compounding, dissent towerkeep precedents + claim compounding,
// lock towerkeep precedents + ultimate compounding, forfeit
// towerkeep precedents + endowment compounding, reprieve
// towerkeep precedents + release compounding, royalty towerkeep
// precedents + graduation compounding, reunion towerkeep
// precedents + dividend compounding, resonance towerkeep
// precedents + yield compounding, sunset towerkeep precedents +
// panel compounding.
// All composed into wave 1–292 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-291 gatekeep skim pool by 15%, partner compounding
// marks that gatekeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-291
// gatekeep skim pools. Towerkeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep-suffixed
// law/mark aliases already route to the older commands. No
// towerkeep-family name existed before; plain
// 'towerkeep'/'towerkeeps'/'secttowerkeep' stay free.

cmd('buybacktowerkeep', 'Provenance buyback-compound-auction-compound-auction towerkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacktowerkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiontowerkeeplaw', 'forgerycompoundauctioncompoundauctiontowerkeepmark']);

cmd('dissenttowerkeep', 'Precedent dissent-compound-auction-compound-auction towerkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenttowerkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiontowerkeeplaw', 'claimcompoundauctioncompoundauctiontowerkeepmark']);

cmd('locktowerkeep', 'Raid lock-compound-auction-compound-auction towerkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locktowerkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiontowerkeeplaw', 'ultimatecompoundauctioncompoundauctiontowerkeepmark']);

cmd('forfeittowerkeep', 'Regent forfeit-compound-auction-compound-auction towerkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeittowerkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiontowerkeeplaw', 'endowmentcompoundauctioncompoundauctiontowerkeepmark']);

cmd('reprievetowerkeep', 'Stable league reprieve-compound-auction-compound-auction towerkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievetowerkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiontowerkeeplaw', 'releasecompoundauctioncompoundauctiontowerkeepmark']);

cmd('royaltytowerkeep', 'Patent royalty-compound-auction-compound-auction towerkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltytowerkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiontowerkeeplaw', 'graduationcompoundauctioncompoundauctiontowerkeepmark']);

cmd('reuniontowerkeep', 'Pet syndicate reunion-compound-auction-compound-auction towerkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniontowerkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiontowerkeeplaw', 'dividendcompoundauctioncompoundauctiontowerkeepmark']);

cmd('resonancetowerkeep', 'Hunter guild hall resonance-compound-auction-compound-auction towerkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancetowerkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiontowerkeeplaw', 'yieldcompoundauctioncompoundauctiontowerkeepmark']);

cmd('sunsettowerkeep', 'Heir-war sunset-compound-auction-compound-auction towerkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsettowerkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionTowerkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTowerkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTowerkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiontowerkeeplaw', 'panelcompoundauctioncompoundauctiontowerkeepmark']);
}
