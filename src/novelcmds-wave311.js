// Novel wave-311 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcliffkeep, dissentcliffkeep, lockcliffkeep, forfeitcliffkeep, reprievecliffkeep, royaltycliffkeep, reunioncliffkeep, resonancecliffkeep, sunsetcliffkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave311(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 311: buyback cliffkeeps, dissent cliffkeeps, lock
// cliffkeeps, forfeit cliffkeeps, reprieve cliffkeeps, royalty
// cliffkeeps, reunion cliffkeeps, resonance cliffkeeps, sunset
// cliffkeeps.
// Compound-auction-compound-auction cliffkeep precedents +
// partner compounding: buyback cliffkeep precedents + forgery
// compounding, dissent cliffkeep precedents + claim compounding,
// lock cliffkeep precedents + ultimate compounding, forfeit
// cliffkeep precedents + endowment compounding, reprieve
// cliffkeep precedents + release compounding, royalty cliffkeep
// precedents + graduation compounding, reunion cliffkeep
// precedents + dividend compounding, resonance cliffkeep
// precedents + yield compounding, sunset cliffkeep precedents +
// panel compounding.
// All composed into wave 1–310 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-309 hillkeep skim pool by 15%, partner compounding
// marks that hillkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-309
// hillkeep skim pools. Cliffkeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep-suffixed
// law/mark aliases already route to the older commands. No
// cliffkeep-family name existed before; plain
// 'cliffkeep'/'cliffkeeps'/'sectcliffkeep' stay free.

cmd('buybackcliffkeep', 'Provenance buyback-compound-auction-compound-auction cliffkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcliffkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncliffkeeplaw', 'forgerycompoundauctioncompoundauctioncliffkeepmark']);

cmd('dissentcliffkeep', 'Precedent dissent-compound-auction-compound-auction cliffkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcliffkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncliffkeeplaw', 'claimcompoundauctioncompoundauctioncliffkeepmark']);

cmd('lockcliffkeep', 'Raid lock-compound-auction-compound-auction cliffkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcliffkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncliffkeeplaw', 'ultimatecompoundauctioncompoundauctioncliffkeepmark']);

cmd('forfeitcliffkeep', 'Regent forfeit-compound-auction-compound-auction cliffkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcliffkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncliffkeeplaw', 'endowmentcompoundauctioncompoundauctioncliffkeepmark']);

cmd('reprievecliffkeep', 'Stable league reprieve-compound-auction-compound-auction cliffkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecliffkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncliffkeeplaw', 'releasecompoundauctioncompoundauctioncliffkeepmark']);

cmd('royaltycliffkeep', 'Patent royalty-compound-auction-compound-auction cliffkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycliffkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncliffkeeplaw', 'graduationcompoundauctioncompoundauctioncliffkeepmark']);

cmd('reunioncliffkeep', 'Pet syndicate reunion-compound-auction-compound-auction cliffkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncliffkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncliffkeeplaw', 'dividendcompoundauctioncompoundauctioncliffkeepmark']);

cmd('resonancecliffkeep', 'Hunter guild hall resonance-compound-auction-compound-auction cliffkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecliffkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncliffkeeplaw', 'yieldcompoundauctioncompoundauctioncliffkeepmark']);

cmd('sunsetcliffkeep', 'Heir-war sunset-compound-auction-compound-auction cliffkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcliffkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionCliffkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCliffkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CLIFFKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCliffkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CLIFFKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncliffkeeplaw', 'panelcompoundauctioncompoundauctioncliffkeepmark']);
}
