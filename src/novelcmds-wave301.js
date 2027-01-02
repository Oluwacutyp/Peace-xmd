// Novel wave-301 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackinnerkeep, dissentinnerkeep, lockinnerkeep, forfeitinnerkeep, reprieveinnerkeep, royaltyinnerkeep, reunioninnerkeep, resonanceinnerkeep, sunsetinnerkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave301(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 301: buyback innerkeeps, dissent innerkeeps, lock
// innerkeeps, forfeit innerkeeps, reprieve innerkeeps, royalty
// innerkeeps, reunion innerkeeps, resonance innerkeeps, sunset
// innerkeeps.
// Compound-auction-compound-auction innerkeep precedents +
// partner compounding: buyback innerkeep precedents + forgery
// compounding, dissent innerkeep precedents + claim compounding,
// lock innerkeep precedents + ultimate compounding, forfeit
// innerkeep precedents + endowment compounding, reprieve
// innerkeep precedents + release compounding, royalty innerkeep
// precedents + graduation compounding, reunion innerkeep
// precedents + dividend compounding, resonance innerkeep
// precedents + yield compounding, sunset innerkeep precedents +
// panel compounding.
// All composed into wave 1–300 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-299 outerkeep skim pool by 15%, partner compounding
// marks that outerkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-299
// outerkeep skim pools. Innerkeep-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep/innerkeep-suffixed
// law/mark aliases already route to the older commands. No
// innerkeep-family name existed before; plain
// 'innerkeep'/'innerkeeps'/'sectinnerkeep' stay free.

cmd('buybackinnerkeep', 'Provenance buyback-compound-auction-compound-auction innerkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackinnerkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioninnerkeeplaw', 'forgerycompoundauctioncompoundauctioninnerkeepmark']);

cmd('dissentinnerkeep', 'Precedent dissent-compound-auction-compound-auction innerkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentinnerkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioninnerkeeplaw', 'claimcompoundauctioncompoundauctioninnerkeepmark']);

cmd('lockinnerkeep', 'Raid lock-compound-auction-compound-auction innerkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockinnerkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioninnerkeeplaw', 'ultimatecompoundauctioncompoundauctioninnerkeepmark']);

cmd('forfeitinnerkeep', 'Regent forfeit-compound-auction-compound-auction innerkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitinnerkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioninnerkeeplaw', 'endowmentcompoundauctioncompoundauctioninnerkeepmark']);

cmd('reprieveinnerkeep', 'Stable league reprieve-compound-auction-compound-auction innerkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveinnerkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioninnerkeeplaw', 'releasecompoundauctioncompoundauctioninnerkeepmark']);

cmd('royaltyinnerkeep', 'Patent royalty-compound-auction-compound-auction innerkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyinnerkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioninnerkeeplaw', 'graduationcompoundauctioncompoundauctioninnerkeepmark']);

cmd('reunioninnerkeep', 'Pet syndicate reunion-compound-auction-compound-auction innerkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioninnerkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioninnerkeeplaw', 'dividendcompoundauctioncompoundauctioninnerkeepmark']);

cmd('resonanceinnerkeep', 'Hunter guild hall resonance-compound-auction-compound-auction innerkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceinnerkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioninnerkeeplaw', 'yieldcompoundauctioncompoundauctioninnerkeepmark']);

cmd('sunsetinnerkeep', 'Heir-war sunset-compound-auction-compound-auction innerkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetinnerkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioninnerkeeplaw', 'panelcompoundauctioncompoundauctioninnerkeepmark']);
}
