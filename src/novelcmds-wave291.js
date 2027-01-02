// Novel wave-291 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackgatekeep, dissentgatekeep, lockgatekeep, forfeitgatekeep, reprievegatekeep, royaltygatekeep, reuniongatekeep, resonancegatekeep, sunsetgatekeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave291(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 291: buyback gatekeeps, dissent gatekeeps, lock
// gatekeeps, forfeit gatekeeps, reprieve gatekeeps, royalty
// gatekeeps, reunion gatekeeps, resonance gatekeeps, sunset
// gatekeeps.
// Compound-auction-compound-auction gatekeep precedents +
// partner compounding: buyback gatekeep precedents + forgery
// compounding, dissent gatekeep precedents + claim compounding,
// lock gatekeep precedents + ultimate compounding, forfeit
// gatekeep precedents + endowment compounding, reprieve
// gatekeep precedents + release compounding, royalty gatekeep
// precedents + graduation compounding, reunion gatekeep
// precedents + dividend compounding, resonance gatekeep
// precedents + yield compounding, sunset gatekeep precedents +
// panel compounding.
// All composed into wave 1–290 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-289 innerbailey skim pool by 15%, partner compounding
// marks that innerbailey skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-289
// innerbailey skim pools. Gatekeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep-suffixed
// law/mark aliases already route to the older commands. No
// gatekeep-family name existed before; plain
// 'gatekeep'/'gatekeeps'/'sectgatekeep' stay free.

cmd('buybackgatekeep', 'Provenance buyback-compound-auction-compound-auction gatekeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackgatekeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiongatekeeplaw', 'forgerycompoundauctioncompoundauctiongatekeepmark']);

cmd('dissentgatekeep', 'Precedent dissent-compound-auction-compound-auction gatekeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentgatekeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiongatekeeplaw', 'claimcompoundauctioncompoundauctiongatekeepmark']);

cmd('lockgatekeep', 'Raid lock-compound-auction-compound-auction gatekeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockgatekeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiongatekeeplaw', 'ultimatecompoundauctioncompoundauctiongatekeepmark']);

cmd('forfeitgatekeep', 'Regent forfeit-compound-auction-compound-auction gatekeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitgatekeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiongatekeeplaw', 'endowmentcompoundauctioncompoundauctiongatekeepmark']);

cmd('reprievegatekeep', 'Stable league reprieve-compound-auction-compound-auction gatekeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievegatekeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiongatekeeplaw', 'releasecompoundauctioncompoundauctiongatekeepmark']);

cmd('royaltygatekeep', 'Patent royalty-compound-auction-compound-auction gatekeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltygatekeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiongatekeeplaw', 'graduationcompoundauctioncompoundauctiongatekeepmark']);

cmd('reuniongatekeep', 'Pet syndicate reunion-compound-auction-compound-auction gatekeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniongatekeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiongatekeeplaw', 'dividendcompoundauctioncompoundauctiongatekeepmark']);

cmd('resonancegatekeep', 'Hunter guild hall resonance-compound-auction-compound-auction gatekeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancegatekeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiongatekeeplaw', 'yieldcompoundauctioncompoundauctiongatekeepmark']);

cmd('sunsetgatekeep', 'Heir-war sunset-compound-auction-compound-auction gatekeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetgatekeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiongatekeeplaw', 'panelcompoundauctioncompoundauctiongatekeepmark']);
}
