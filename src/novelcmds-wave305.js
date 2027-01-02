// Novel wave-305 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackstonekeep, dissentstonekeep, lockstonekeep, forfeitstonekeep, reprievestonekeep, royaltystonekeep, reunionstonekeep, resonancestonekeep, sunsetstonekeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave305(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 305: buyback stonekeeps, dissent stonekeeps, lock
// stonekeeps, forfeit stonekeeps, reprieve stonekeeps, royalty
// stonekeeps, reunion stonekeeps, resonance stonekeeps, sunset
// stonekeeps.
// Compound-auction-compound-auction stonekeep precedents +
// partner compounding: buyback stonekeep precedents + forgery
// compounding, dissent stonekeep precedents + claim compounding,
// lock stonekeep precedents + ultimate compounding, forfeit
// stonekeep precedents + endowment compounding, reprieve
// stonekeep precedents + release compounding, royalty stonekeep
// precedents + graduation compounding, reunion stonekeep
// precedents + dividend compounding, resonance stonekeep
// precedents + yield compounding, sunset stonekeep precedents +
// panel compounding.
// All composed into wave 1–304 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-303 highkeep skim pool by 15%, partner compounding
// marks that highkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-303
// highkeep skim pools. Stonekeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep/innerkeep/highkeep/stonekeep-suffixed
// law/mark aliases already route to the older commands. No
// stonekeep-family name existed before; plain
// 'stonekeep'/'stonekeeps'/'sectstonekeep' stay free.

cmd('buybackstonekeep', 'Provenance buyback-compound-auction-compound-auction stonekeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackstonekeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionstonekeeplaw', 'forgerycompoundauctioncompoundauctionstonekeepmark']);

cmd('dissentstonekeep', 'Precedent dissent-compound-auction-compound-auction stonekeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentstonekeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionstonekeeplaw', 'claimcompoundauctioncompoundauctionstonekeepmark']);

cmd('lockstonekeep', 'Raid lock-compound-auction-compound-auction stonekeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockstonekeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionstonekeeplaw', 'ultimatecompoundauctioncompoundauctionstonekeepmark']);

cmd('forfeitstonekeep', 'Regent forfeit-compound-auction-compound-auction stonekeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitstonekeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionstonekeeplaw', 'endowmentcompoundauctioncompoundauctionstonekeepmark']);

cmd('reprievestonekeep', 'Stable league reprieve-compound-auction-compound-auction stonekeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievestonekeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionstonekeeplaw', 'releasecompoundauctioncompoundauctionstonekeepmark']);

cmd('royaltystonekeep', 'Patent royalty-compound-auction-compound-auction stonekeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltystonekeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionstonekeeplaw', 'graduationcompoundauctioncompoundauctionstonekeepmark']);

cmd('reunionstonekeep', 'Pet syndicate reunion-compound-auction-compound-auction stonekeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionstonekeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionstonekeeplaw', 'dividendcompoundauctioncompoundauctionstonekeepmark']);

cmd('resonancestonekeep', 'Hunter guild hall resonance-compound-auction-compound-auction stonekeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancestonekeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionstonekeeplaw', 'yieldcompoundauctioncompoundauctionstonekeepmark']);

cmd('sunsetstonekeep', 'Heir-war sunset-compound-auction-compound-auction stonekeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetstonekeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionStonekeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionStonekeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionStonekeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionstonekeeplaw', 'panelcompoundauctioncompoundauctionstonekeepmark']);
}
