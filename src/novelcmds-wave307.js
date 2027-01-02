// Novel wave-307 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackironkeep, dissentironkeep, lockironkeep, forfeitironkeep, reprieveironkeep, royaltyironkeep, reunionironkeep, resonanceironkeep, sunsetironkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave307(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 307: buyback ironkeeps, dissent ironkeeps, lock
// ironkeeps, forfeit ironkeeps, reprieve ironkeeps, royalty
// ironkeeps, reunion ironkeeps, resonance ironkeeps, sunset
// ironkeeps.
// Compound-auction-compound-auction ironkeep precedents +
// partner compounding: buyback ironkeep precedents + forgery
// compounding, dissent ironkeep precedents + claim compounding,
// lock ironkeep precedents + ultimate compounding, forfeit
// ironkeep precedents + endowment compounding, reprieve
// ironkeep precedents + release compounding, royalty ironkeep
// precedents + graduation compounding, reunion ironkeep
// precedents + dividend compounding, resonance ironkeep
// precedents + yield compounding, sunset ironkeep precedents +
// panel compounding.
// All composed into wave 1–306 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-305 stonekeep skim pool by 15%, partner compounding
// marks that stonekeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-305
// stonekeep skim pools. Ironkeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep/innerkeep/highkeep/stonekeep/ironkeep-suffixed
// law/mark aliases already route to the older commands. No
// ironkeep-family name existed before; plain
// 'ironkeep'/'ironkeeps'/'sectironkeep' stay free.

cmd('buybackironkeep', 'Provenance buyback-compound-auction-compound-auction ironkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackironkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionironkeeplaw', 'forgerycompoundauctioncompoundauctionironkeepmark']);

cmd('dissentironkeep', 'Precedent dissent-compound-auction-compound-auction ironkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentironkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionironkeeplaw', 'claimcompoundauctioncompoundauctionironkeepmark']);

cmd('lockironkeep', 'Raid lock-compound-auction-compound-auction ironkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockironkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionironkeeplaw', 'ultimatecompoundauctioncompoundauctionironkeepmark']);

cmd('forfeitironkeep', 'Regent forfeit-compound-auction-compound-auction ironkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitironkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionironkeeplaw', 'endowmentcompoundauctioncompoundauctionironkeepmark']);

cmd('reprieveironkeep', 'Stable league reprieve-compound-auction-compound-auction ironkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveironkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionironkeeplaw', 'releasecompoundauctioncompoundauctionironkeepmark']);

cmd('royaltyironkeep', 'Patent royalty-compound-auction-compound-auction ironkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyironkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionironkeeplaw', 'graduationcompoundauctioncompoundauctionironkeepmark']);

cmd('reunionironkeep', 'Pet syndicate reunion-compound-auction-compound-auction ironkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionironkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionironkeeplaw', 'dividendcompoundauctioncompoundauctionironkeepmark']);

cmd('resonanceironkeep', 'Hunter guild hall resonance-compound-auction-compound-auction ironkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceironkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionironkeeplaw', 'yieldcompoundauctioncompoundauctionironkeepmark']);

cmd('sunsetironkeep', 'Heir-war sunset-compound-auction-compound-auction ironkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetironkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionironkeeplaw', 'panelcompoundauctioncompoundauctionironkeepmark']);
}
