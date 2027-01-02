// Novel wave-267 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcitadelkeep, dissentcitadelkeep, lockcitadelkeep, forfeitcitadelkeep, reprievecitadelkeep, royaltycitadelkeep, reunioncitadelkeep, resonancecitadelkeep, sunsetcitadelkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave267(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 267: buyback citadelkeeps, dissent citadelkeeps, lock
// citadelkeeps, forfeit citadelkeeps, reprieve citadelkeeps, royalty
// citadelkeeps, reunion citadelkeeps, resonance citadelkeeps, sunset
// citadelkeeps.
// Compound-auction-compound-auction citadelkeep precedents +
// partner compounding: buyback citadelkeep precedents + forgery
// compounding, dissent citadelkeep precedents + claim compounding,
// lock citadelkeep precedents + ultimate compounding, forfeit
// citadelkeep precedents + endowment compounding, reprieve
// citadelkeep precedents + release compounding, royalty citadelkeep
// precedents + graduation compounding, reunion citadelkeep
// precedents + dividend compounding, resonance citadelkeep
// precedents + yield compounding, sunset citadelkeep precedents +
// panel compounding.
// All composed into wave 1–266 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-265 bastionkeep skim pool by 15%, partner compounding
// marks that bastionkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-265
// bastionkeep skim pools. Citadelkeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep-suffixed
// law/mark aliases already route to the older commands. No
// citadelkeep-family name existed before; plain
// 'citadelkeep'/'citadelkeeps'/'sectcitadelkeep' stay free.

cmd('buybackcitadelkeep', 'Provenance buyback-compound-auction-compound-auction citadelkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcitadelkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncitadelkeeplaw', 'forgerycompoundauctioncompoundauctioncitadelkeepmark']);

cmd('dissentcitadelkeep', 'Precedent dissent-compound-auction-compound-auction citadelkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcitadelkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncitadelkeeplaw', 'claimcompoundauctioncompoundauctioncitadelkeepmark']);

cmd('lockcitadelkeep', 'Raid lock-compound-auction-compound-auction citadelkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcitadelkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncitadelkeeplaw', 'ultimatecompoundauctioncompoundauctioncitadelkeepmark']);

cmd('forfeitcitadelkeep', 'Regent forfeit-compound-auction-compound-auction citadelkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcitadelkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncitadelkeeplaw', 'endowmentcompoundauctioncompoundauctioncitadelkeepmark']);

cmd('reprievecitadelkeep', 'Stable league reprieve-compound-auction-compound-auction citadelkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecitadelkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncitadelkeeplaw', 'releasecompoundauctioncompoundauctioncitadelkeepmark']);

cmd('royaltycitadelkeep', 'Patent royalty-compound-auction-compound-auction citadelkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycitadelkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncitadelkeeplaw', 'graduationcompoundauctioncompoundauctioncitadelkeepmark']);

cmd('reunioncitadelkeep', 'Pet syndicate reunion-compound-auction-compound-auction citadelkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncitadelkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncitadelkeeplaw', 'dividendcompoundauctioncompoundauctioncitadelkeepmark']);

cmd('resonancecitadelkeep', 'Hunter guild hall resonance-compound-auction-compound-auction citadelkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecitadelkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncitadelkeeplaw', 'yieldcompoundauctioncompoundauctioncitadelkeepmark']);

cmd('sunsetcitadelkeep', 'Heir-war sunset-compound-auction-compound-auction citadelkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcitadelkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionCitadelkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCitadelkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADELKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCitadelkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADELKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncitadelkeeplaw', 'panelcompoundauctioncompoundauctioncitadelkeepmark']);
}
