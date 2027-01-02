// Novel wave-283 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbaileykeep, dissentbaileykeep, lockbaileykeep, forfeitbaileykeep, reprievebaileykeep, royaltybaileykeep, reunionbaileykeep, resonancebaileykeep, sunsetbaileykeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave283(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 283: buyback baileykeeps, dissent baileykeeps, lock
// baileykeeps, forfeit baileykeeps, reprieve baileykeeps, royalty
// baileykeeps, reunion baileykeeps, resonance baileykeeps, sunset
// baileykeeps.
// Compound-auction-compound-auction baileykeep precedents +
// partner compounding: buyback baileykeep precedents + forgery
// compounding, dissent baileykeep precedents + claim compounding,
// lock baileykeep precedents + ultimate compounding, forfeit
// baileykeep precedents + endowment compounding, reprieve
// baileykeep precedents + release compounding, royalty baileykeep
// precedents + graduation compounding, reunion baileykeep
// precedents + dividend compounding, resonance baileykeep
// precedents + yield compounding, sunset baileykeep precedents +
// panel compounding.
// All composed into wave 1–282 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-281 mottekeep skim pool by 15%, partner compounding
// marks that mottekeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-281
// mottekeep skim pools. Baileykeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep-suffixed
// law/mark aliases already route to the older commands. No
// baileykeep-family name existed before; plain
// 'baileykeep'/'baileykeeps'/'sectbaileykeep' stay free.

cmd('buybackbaileykeep', 'Provenance buyback-compound-auction-compound-auction baileykeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbaileykeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbaileykeeplaw', 'forgerycompoundauctioncompoundauctionbaileykeepmark']);

cmd('dissentbaileykeep', 'Precedent dissent-compound-auction-compound-auction baileykeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbaileykeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbaileykeeplaw', 'claimcompoundauctioncompoundauctionbaileykeepmark']);

cmd('lockbaileykeep', 'Raid lock-compound-auction-compound-auction baileykeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbaileykeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbaileykeeplaw', 'ultimatecompoundauctioncompoundauctionbaileykeepmark']);

cmd('forfeitbaileykeep', 'Regent forfeit-compound-auction-compound-auction baileykeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbaileykeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbaileykeeplaw', 'endowmentcompoundauctioncompoundauctionbaileykeepmark']);

cmd('reprievebaileykeep', 'Stable league reprieve-compound-auction-compound-auction baileykeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebaileykeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbaileykeeplaw', 'releasecompoundauctioncompoundauctionbaileykeepmark']);

cmd('royaltybaileykeep', 'Patent royalty-compound-auction-compound-auction baileykeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybaileykeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbaileykeeplaw', 'graduationcompoundauctioncompoundauctionbaileykeepmark']);

cmd('reunionbaileykeep', 'Pet syndicate reunion-compound-auction-compound-auction baileykeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbaileykeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbaileykeeplaw', 'dividendcompoundauctioncompoundauctionbaileykeepmark']);

cmd('resonancebaileykeep', 'Hunter guild hall resonance-compound-auction-compound-auction baileykeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebaileykeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbaileykeeplaw', 'yieldcompoundauctioncompoundauctionbaileykeepmark']);

cmd('sunsetbaileykeep', 'Heir-war sunset-compound-auction-compound-auction baileykeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbaileykeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionBaileykeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBaileykeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEYKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBaileykeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEYKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbaileykeeplaw', 'panelcompoundauctioncompoundauctionbaileykeepmark']);
}
