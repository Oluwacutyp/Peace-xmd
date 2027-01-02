// Novel wave-277 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackstronghold, dissentstronghold, lockstronghold, forfeitstronghold, reprievestronghold, royaltystronghold, reunionstronghold, resonancestronghold, sunsetstronghold.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave277(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 277: buyback strongholds, dissent strongholds, lock
// strongholds, forfeit strongholds, reprieve strongholds, royalty
// strongholds, reunion strongholds, resonance strongholds, sunset
// strongholds.
// Compound-auction-compound-auction stronghold precedents +
// partner compounding: buyback stronghold precedents + forgery
// compounding, dissent stronghold precedents + claim compounding,
// lock stronghold precedents + ultimate compounding, forfeit
// stronghold precedents + endowment compounding, reprieve
// stronghold precedents + release compounding, royalty stronghold
// precedents + graduation compounding, reunion stronghold
// precedents + dividend compounding, resonance stronghold
// precedents + yield compounding, sunset stronghold precedents +
// panel compounding.
// All composed into wave 1–276 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-275 keepfast skim pool by 15%, partner compounding
// marks that keepfast skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-275
// keepfast skim pools. Stronghold-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold-suffixed
// law/mark aliases already route to the older commands. No
// stronghold-family name existed before; plain
// 'stronghold'/'strongholds'/'sectstronghold' stay free.

cmd('buybackstronghold', 'Provenance buyback-compound-auction-compound-auction stronghold precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackstronghold', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'buybackCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionstrongholdlaw', 'forgerycompoundauctioncompoundauctionstrongholdmark']);

cmd('dissentstronghold', 'Precedent dissent-compound-auction-compound-auction stronghold precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentstronghold', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'claimCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'dissentCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionstrongholdlaw', 'claimcompoundauctioncompoundauctionstrongholdmark']);

cmd('lockstronghold', 'Raid lock-compound-auction-compound-auction stronghold precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockstronghold', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'lockCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionstrongholdlaw', 'ultimatecompoundauctioncompoundauctionstrongholdmark']);

cmd('forfeitstronghold', 'Regent forfeit-compound-auction-compound-auction stronghold precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitstronghold', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionstrongholdlaw', 'endowmentcompoundauctioncompoundauctionstrongholdmark']);

cmd('reprievestronghold', 'Stable league reprieve-compound-auction-compound-auction stronghold precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievestronghold', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'releaseCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionstrongholdlaw', 'releasecompoundauctioncompoundauctionstrongholdmark']);

cmd('royaltystronghold', 'Patent royalty-compound-auction-compound-auction stronghold precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltystronghold', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'graduationCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionstrongholdlaw', 'graduationcompoundauctioncompoundauctionstrongholdmark']);

cmd('reunionstronghold', 'Pet syndicate reunion-compound-auction-compound-auction stronghold precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionstronghold', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'dividendCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'reunionCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionstrongholdlaw', 'dividendcompoundauctioncompoundauctionstrongholdmark']);

cmd('resonancestronghold', 'Hunter guild hall resonance-compound-auction-compound-auction stronghold precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancestronghold', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'yieldCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionstrongholdlaw', 'yieldcompoundauctioncompoundauctionstrongholdmark']);

cmd('sunsetstronghold', 'Heir-war sunset-compound-auction-compound-auction stronghold precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetstronghold', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'panelCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionstrongholdlaw', 'panelcompoundauctioncompoundauctionstrongholdmark']);
}
