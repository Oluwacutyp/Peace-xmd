// Novel wave-279 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackdonjonkeep, dissentdonjonkeep, lockdonjonkeep, forfeitdonjonkeep, reprievedonjonkeep, royaltydonjonkeep, reuniondonjonkeep, resonancedonjonkeep, sunsetdonjonkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave279(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 279: buyback donjonkeeps, dissent donjonkeeps, lock
// donjonkeeps, forfeit donjonkeeps, reprieve donjonkeeps, royalty
// donjonkeeps, reunion donjonkeeps, resonance donjonkeeps, sunset
// donjonkeeps.
// Compound-auction-compound-auction donjonkeep precedents +
// partner compounding: buyback donjonkeep precedents + forgery
// compounding, dissent donjonkeep precedents + claim compounding,
// lock donjonkeep precedents + ultimate compounding, forfeit
// donjonkeep precedents + endowment compounding, reprieve
// donjonkeep precedents + release compounding, royalty donjonkeep
// precedents + graduation compounding, reunion donjonkeep
// precedents + dividend compounding, resonance donjonkeep
// precedents + yield compounding, sunset donjonkeep precedents +
// panel compounding.
// All composed into wave 1–278 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-277 stronghold skim pool by 15%, partner compounding
// marks that stronghold skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-277
// stronghold skim pools. Donjonkeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep-suffixed
// law/mark aliases already route to the older commands. No
// donjonkeep-family name existed before; plain
// 'donjonkeep'/'donjonkeeps'/'sectdonjonkeep' stay free.

cmd('buybackdonjonkeep', 'Provenance buyback-compound-auction-compound-auction donjonkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackdonjonkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiondonjonkeeplaw', 'forgerycompoundauctioncompoundauctiondonjonkeepmark']);

cmd('dissentdonjonkeep', 'Precedent dissent-compound-auction-compound-auction donjonkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentdonjonkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiondonjonkeeplaw', 'claimcompoundauctioncompoundauctiondonjonkeepmark']);

cmd('lockdonjonkeep', 'Raid lock-compound-auction-compound-auction donjonkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockdonjonkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiondonjonkeeplaw', 'ultimatecompoundauctioncompoundauctiondonjonkeepmark']);

cmd('forfeitdonjonkeep', 'Regent forfeit-compound-auction-compound-auction donjonkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitdonjonkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiondonjonkeeplaw', 'endowmentcompoundauctioncompoundauctiondonjonkeepmark']);

cmd('reprievedonjonkeep', 'Stable league reprieve-compound-auction-compound-auction donjonkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievedonjonkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiondonjonkeeplaw', 'releasecompoundauctioncompoundauctiondonjonkeepmark']);

cmd('royaltydonjonkeep', 'Patent royalty-compound-auction-compound-auction donjonkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltydonjonkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiondonjonkeeplaw', 'graduationcompoundauctioncompoundauctiondonjonkeepmark']);

cmd('reuniondonjonkeep', 'Pet syndicate reunion-compound-auction-compound-auction donjonkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniondonjonkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiondonjonkeeplaw', 'dividendcompoundauctioncompoundauctiondonjonkeepmark']);

cmd('resonancedonjonkeep', 'Hunter guild hall resonance-compound-auction-compound-auction donjonkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancedonjonkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiondonjonkeeplaw', 'yieldcompoundauctioncompoundauctiondonjonkeepmark']);

cmd('sunsetdonjonkeep', 'Heir-war sunset-compound-auction-compound-auction donjonkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetdonjonkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionDonjonkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionDonjonkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJONKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionDonjonkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJONKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiondonjonkeeplaw', 'panelcompoundauctioncompoundauctiondonjonkeepmark']);
}
