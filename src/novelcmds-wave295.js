// Novel wave-295 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcastlekeep, dissentcastlekeep, lockcastlekeep, forfeitcastlekeep, reprievecastlekeep, royaltycastlekeep, reunioncastlekeep, resonancecastlekeep, sunsetcastlekeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave295(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 295: buyback castlekeeps, dissent castlekeeps, lock
// castlekeeps, forfeit castlekeeps, reprieve castlekeeps, royalty
// castlekeeps, reunion castlekeeps, resonance castlekeeps, sunset
// castlekeeps.
// Compound-auction-compound-auction castlekeep precedents +
// partner compounding: buyback castlekeep precedents + forgery
// compounding, dissent castlekeep precedents + claim compounding,
// lock castlekeep precedents + ultimate compounding, forfeit
// castlekeep precedents + endowment compounding, reprieve
// castlekeep precedents + release compounding, royalty castlekeep
// precedents + graduation compounding, reunion castlekeep
// precedents + dividend compounding, resonance castlekeep
// precedents + yield compounding, sunset castlekeep precedents +
// panel compounding.
// All composed into wave 1–294 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-293 towerkeep skim pool by 15%, partner compounding
// marks that towerkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-293
// towerkeep skim pools. Castlekeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep-suffixed
// law/mark aliases already route to the older commands. No
// castlekeep-family name existed before; plain
// 'castlekeep'/'castlekeeps'/'sectcastlekeep' stay free.

cmd('buybackcastlekeep', 'Provenance buyback-compound-auction-compound-auction castlekeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcastlekeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncastlekeeplaw', 'forgerycompoundauctioncompoundauctioncastlekeepmark']);

cmd('dissentcastlekeep', 'Precedent dissent-compound-auction-compound-auction castlekeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcastlekeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncastlekeeplaw', 'claimcompoundauctioncompoundauctioncastlekeepmark']);

cmd('lockcastlekeep', 'Raid lock-compound-auction-compound-auction castlekeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcastlekeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncastlekeeplaw', 'ultimatecompoundauctioncompoundauctioncastlekeepmark']);

cmd('forfeitcastlekeep', 'Regent forfeit-compound-auction-compound-auction castlekeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcastlekeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncastlekeeplaw', 'endowmentcompoundauctioncompoundauctioncastlekeepmark']);

cmd('reprievecastlekeep', 'Stable league reprieve-compound-auction-compound-auction castlekeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecastlekeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncastlekeeplaw', 'releasecompoundauctioncompoundauctioncastlekeepmark']);

cmd('royaltycastlekeep', 'Patent royalty-compound-auction-compound-auction castlekeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycastlekeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncastlekeeplaw', 'graduationcompoundauctioncompoundauctioncastlekeepmark']);

cmd('reunioncastlekeep', 'Pet syndicate reunion-compound-auction-compound-auction castlekeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncastlekeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncastlekeeplaw', 'dividendcompoundauctioncompoundauctioncastlekeepmark']);

cmd('resonancecastlekeep', 'Hunter guild hall resonance-compound-auction-compound-auction castlekeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecastlekeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncastlekeeplaw', 'yieldcompoundauctioncompoundauctioncastlekeepmark']);

cmd('sunsetcastlekeep', 'Heir-war sunset-compound-auction-compound-auction castlekeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcastlekeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionCastlekeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCastlekeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCastlekeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncastlekeeplaw', 'panelcompoundauctioncompoundauctioncastlekeepmark']);
}
