// Novel wave-281 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackmottekeep, dissentmottekeep, lockmottekeep, forfeitmottekeep, reprievemottekeep, royaltymottekeep, reunionmottekeep, resonancemottekeep, sunsetmottekeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave281(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 281: buyback mottekeeps, dissent mottekeeps, lock
// mottekeeps, forfeit mottekeeps, reprieve mottekeeps, royalty
// mottekeeps, reunion mottekeeps, resonance mottekeeps, sunset
// mottekeeps.
// Compound-auction-compound-auction mottekeep precedents +
// partner compounding: buyback mottekeep precedents + forgery
// compounding, dissent mottekeep precedents + claim compounding,
// lock mottekeep precedents + ultimate compounding, forfeit
// mottekeep precedents + endowment compounding, reprieve
// mottekeep precedents + release compounding, royalty mottekeep
// precedents + graduation compounding, reunion mottekeep
// precedents + dividend compounding, resonance mottekeep
// precedents + yield compounding, sunset mottekeep precedents +
// panel compounding.
// All composed into wave 1–280 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-279 donjonkeep skim pool by 15%, partner compounding
// marks that donjonkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-279
// donjonkeep skim pools. Mottekeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep-suffixed
// law/mark aliases already route to the older commands. No
// mottekeep-family name existed before; plain
// 'mottekeep'/'mottekeeps'/'sectmottekeep' stay free.

cmd('buybackmottekeep', 'Provenance buyback-compound-auction-compound-auction mottekeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackmottekeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionmottekeeplaw', 'forgerycompoundauctioncompoundauctionmottekeepmark']);

cmd('dissentmottekeep', 'Precedent dissent-compound-auction-compound-auction mottekeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentmottekeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionmottekeeplaw', 'claimcompoundauctioncompoundauctionmottekeepmark']);

cmd('lockmottekeep', 'Raid lock-compound-auction-compound-auction mottekeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockmottekeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionmottekeeplaw', 'ultimatecompoundauctioncompoundauctionmottekeepmark']);

cmd('forfeitmottekeep', 'Regent forfeit-compound-auction-compound-auction mottekeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitmottekeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionmottekeeplaw', 'endowmentcompoundauctioncompoundauctionmottekeepmark']);

cmd('reprievemottekeep', 'Stable league reprieve-compound-auction-compound-auction mottekeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievemottekeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionmottekeeplaw', 'releasecompoundauctioncompoundauctionmottekeepmark']);

cmd('royaltymottekeep', 'Patent royalty-compound-auction-compound-auction mottekeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltymottekeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionmottekeeplaw', 'graduationcompoundauctioncompoundauctionmottekeepmark']);

cmd('reunionmottekeep', 'Pet syndicate reunion-compound-auction-compound-auction mottekeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionmottekeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionmottekeeplaw', 'dividendcompoundauctioncompoundauctionmottekeepmark']);

cmd('resonancemottekeep', 'Hunter guild hall resonance-compound-auction-compound-auction mottekeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancemottekeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionmottekeeplaw', 'yieldcompoundauctioncompoundauctionmottekeepmark']);

cmd('sunsetmottekeep', 'Heir-war sunset-compound-auction-compound-auction mottekeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetmottekeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionMottekeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionMottekeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTEKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionMottekeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTEKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionmottekeeplaw', 'panelcompoundauctioncompoundauctionmottekeepmark']);
}
