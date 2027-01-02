// Novel wave-299 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackouterkeep, dissentouterkeep, lockouterkeep, forfeitouterkeep, reprieveouterkeep, royaltyouterkeep, reunionouterkeep, resonanceouterkeep, sunsetouterkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave299(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 299: buyback outerkeeps, dissent outerkeeps, lock
// outerkeeps, forfeit outerkeeps, reprieve outerkeeps, royalty
// outerkeeps, reunion outerkeeps, resonance outerkeeps, sunset
// outerkeeps.
// Compound-auction-compound-auction outerkeep precedents +
// partner compounding: buyback outerkeep precedents + forgery
// compounding, dissent outerkeep precedents + claim compounding,
// lock outerkeep precedents + ultimate compounding, forfeit
// outerkeep precedents + endowment compounding, reprieve
// outerkeep precedents + release compounding, royalty outerkeep
// precedents + graduation compounding, reunion outerkeep
// precedents + dividend compounding, resonance outerkeep
// precedents + yield compounding, sunset outerkeep precedents +
// panel compounding.
// All composed into wave 1–298 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-297 forthouse skim pool by 15%, partner compounding
// marks that forthouse skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-297
// forthouse skim pools. Outerkeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep-suffixed
// law/mark aliases already route to the older commands. No
// outerkeep-family name existed before; plain
// 'outerkeep'/'outerkeeps'/'sectouterkeep' stay free.

cmd('buybackouterkeep', 'Provenance buyback-compound-auction-compound-auction outerkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackouterkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionouterkeeplaw', 'forgerycompoundauctioncompoundauctionouterkeepmark']);

cmd('dissentouterkeep', 'Precedent dissent-compound-auction-compound-auction outerkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentouterkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionouterkeeplaw', 'claimcompoundauctioncompoundauctionouterkeepmark']);

cmd('lockouterkeep', 'Raid lock-compound-auction-compound-auction outerkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockouterkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionouterkeeplaw', 'ultimatecompoundauctioncompoundauctionouterkeepmark']);

cmd('forfeitouterkeep', 'Regent forfeit-compound-auction-compound-auction outerkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitouterkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionouterkeeplaw', 'endowmentcompoundauctioncompoundauctionouterkeepmark']);

cmd('reprieveouterkeep', 'Stable league reprieve-compound-auction-compound-auction outerkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveouterkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionouterkeeplaw', 'releasecompoundauctioncompoundauctionouterkeepmark']);

cmd('royaltyouterkeep', 'Patent royalty-compound-auction-compound-auction outerkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyouterkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionouterkeeplaw', 'graduationcompoundauctioncompoundauctionouterkeepmark']);

cmd('reunionouterkeep', 'Pet syndicate reunion-compound-auction-compound-auction outerkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionouterkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionouterkeeplaw', 'dividendcompoundauctioncompoundauctionouterkeepmark']);

cmd('resonanceouterkeep', 'Hunter guild hall resonance-compound-auction-compound-auction outerkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceouterkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionouterkeeplaw', 'yieldcompoundauctioncompoundauctionouterkeepmark']);

cmd('sunsetouterkeep', 'Heir-war sunset-compound-auction-compound-auction outerkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetouterkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionOuterkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionOuterkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionOuterkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionouterkeeplaw', 'panelcompoundauctioncompoundauctionouterkeepmark']);
}
