// Novel wave-269 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackfortkeep, dissentfortkeep, lockfortkeep, forfeitfortkeep, reprievefortkeep, royaltyfortkeep, reunionfortkeep, resonancefortkeep, sunsetfortkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave269(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 269: buyback fortkeeps, dissent fortkeeps, lock
// fortkeeps, forfeit fortkeeps, reprieve fortkeeps, royalty
// fortkeeps, reunion fortkeeps, resonance fortkeeps, sunset
// fortkeeps.
// Compound-auction-compound-auction fortkeep precedents +
// partner compounding: buyback fortkeep precedents + forgery
// compounding, dissent fortkeep precedents + claim compounding,
// lock fortkeep precedents + ultimate compounding, forfeit
// fortkeep precedents + endowment compounding, reprieve
// fortkeep precedents + release compounding, royalty fortkeep
// precedents + graduation compounding, reunion fortkeep
// precedents + dividend compounding, resonance fortkeep
// precedents + yield compounding, sunset fortkeep precedents +
// panel compounding.
// All composed into wave 1–268 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-267 citadelkeep skim pool by 15%, partner compounding
// marks that citadelkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-267
// citadelkeep skim pools. Fortkeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep-suffixed
// law/mark aliases already route to the older commands. No
// fortkeep-family name existed before; plain
// 'fortkeep'/'fortkeeps'/'sectfortkeep' stay free.

cmd('buybackfortkeep', 'Provenance buyback-compound-auction-compound-auction fortkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackfortkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionfortkeeplaw', 'forgerycompoundauctioncompoundauctionfortkeepmark']);

cmd('dissentfortkeep', 'Precedent dissent-compound-auction-compound-auction fortkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentfortkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionfortkeeplaw', 'claimcompoundauctioncompoundauctionfortkeepmark']);

cmd('lockfortkeep', 'Raid lock-compound-auction-compound-auction fortkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockfortkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionfortkeeplaw', 'ultimatecompoundauctioncompoundauctionfortkeepmark']);

cmd('forfeitfortkeep', 'Regent forfeit-compound-auction-compound-auction fortkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitfortkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionfortkeeplaw', 'endowmentcompoundauctioncompoundauctionfortkeepmark']);

cmd('reprievefortkeep', 'Stable league reprieve-compound-auction-compound-auction fortkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievefortkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionfortkeeplaw', 'releasecompoundauctioncompoundauctionfortkeepmark']);

cmd('royaltyfortkeep', 'Patent royalty-compound-auction-compound-auction fortkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyfortkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionfortkeeplaw', 'graduationcompoundauctioncompoundauctionfortkeepmark']);

cmd('reunionfortkeep', 'Pet syndicate reunion-compound-auction-compound-auction fortkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionfortkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionfortkeeplaw', 'dividendcompoundauctioncompoundauctionfortkeepmark']);

cmd('resonancefortkeep', 'Hunter guild hall resonance-compound-auction-compound-auction fortkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancefortkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionfortkeeplaw', 'yieldcompoundauctioncompoundauctionfortkeepmark']);

cmd('sunsetfortkeep', 'Heir-war sunset-compound-auction-compound-auction fortkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetfortkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionFortkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionFortkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionFortkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionfortkeeplaw', 'panelcompoundauctioncompoundauctionfortkeepmark']);
}
