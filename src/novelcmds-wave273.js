// Novel wave-273 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackwatchtower, dissentwatchtower, lockwatchtower, forfeitwatchtower, reprievewatchtower, royaltywatchtower, reunionwatchtower, resonancewatchtower, sunsetwatchtower.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave273(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 273: buyback watchtowers, dissent watchtowers, lock
// watchtowers, forfeit watchtowers, reprieve watchtowers, royalty
// watchtowers, reunion watchtowers, resonance watchtowers, sunset
// watchtowers.
// Compound-auction-compound-auction watchtower precedents +
// partner compounding: buyback watchtower precedents + forgery
// compounding, dissent watchtower precedents + claim compounding,
// lock watchtower precedents + ultimate compounding, forfeit
// watchtower precedents + endowment compounding, reprieve
// watchtower precedents + release compounding, royalty watchtower
// precedents + graduation compounding, reunion watchtower
// precedents + dividend compounding, resonance watchtower
// precedents + yield compounding, sunset watchtower precedents +
// panel compounding.
// All composed into wave 1–272 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-271 gatehouse skim pool by 15%, partner compounding
// marks that gatehouse skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-271
// gatehouse skim pools. Watchtower-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower-suffixed
// law/mark aliases already route to the older commands. No
// watchtower-family name existed before; plain
// 'watchtower'/'watchtowers'/'sectwatchtower' stay free.

cmd('buybackwatchtower', 'Provenance buyback-compound-auction-compound-auction watchtower precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackwatchtower', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionWatchtowerMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionWatchtowerRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', precedentCounter: 'buybackCompoundAuctionCompoundAuctionWatchtowerPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionwatchtowerlaw', 'forgerycompoundauctioncompoundauctionwatchtowermark']);

cmd('dissentwatchtower', 'Precedent dissent-compound-auction-compound-auction watchtower precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentwatchtower', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', compoundCounter: 'claimCompoundAuctionCompoundAuctionWatchtowerMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionWatchtowerRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', precedentCounter: 'dissentCompoundAuctionCompoundAuctionWatchtowerPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionwatchtowerlaw', 'claimcompoundauctioncompoundauctionwatchtowermark']);

cmd('lockwatchtower', 'Raid lock-compound-auction-compound-auction watchtower precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockwatchtower', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionWatchtowerMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionWatchtowerRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', precedentCounter: 'lockCompoundAuctionCompoundAuctionWatchtowerPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionwatchtowerlaw', 'ultimatecompoundauctioncompoundauctionwatchtowermark']);

cmd('forfeitwatchtower', 'Regent forfeit-compound-auction-compound-auction watchtower precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitwatchtower', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionWatchtowerMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionWatchtowerRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionWatchtowerPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionwatchtowerlaw', 'endowmentcompoundauctioncompoundauctionwatchtowermark']);

cmd('reprievewatchtower', 'Stable league reprieve-compound-auction-compound-auction watchtower precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievewatchtower', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', compoundCounter: 'releaseCompoundAuctionCompoundAuctionWatchtowerMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionWatchtowerRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionWatchtowerPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionwatchtowerlaw', 'releasecompoundauctioncompoundauctionwatchtowermark']);

cmd('royaltywatchtower', 'Patent royalty-compound-auction-compound-auction watchtower precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltywatchtower', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', compoundCounter: 'graduationCompoundAuctionCompoundAuctionWatchtowerMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionWatchtowerRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionWatchtowerPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionwatchtowerlaw', 'graduationcompoundauctioncompoundauctionwatchtowermark']);

cmd('reunionwatchtower', 'Pet syndicate reunion-compound-auction-compound-auction watchtower precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionwatchtower', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', compoundCounter: 'dividendCompoundAuctionCompoundAuctionWatchtowerMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionWatchtowerRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', precedentCounter: 'reunionCompoundAuctionCompoundAuctionWatchtowerPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionwatchtowerlaw', 'dividendcompoundauctioncompoundauctionwatchtowermark']);

cmd('resonancewatchtower', 'Hunter guild hall resonance-compound-auction-compound-auction watchtower precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancewatchtower', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', compoundCounter: 'yieldCompoundAuctionCompoundAuctionWatchtowerMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionWatchtowerRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionWatchtowerPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionwatchtowerlaw', 'yieldcompoundauctioncompoundauctionwatchtowermark']);

cmd('sunsetwatchtower', 'Heir-war sunset-compound-auction-compound-auction watchtower precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetwatchtower', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', compoundCounter: 'panelCompoundAuctionCompoundAuctionWatchtowerMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionWatchtowerRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WATCHTOWER', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionWatchtowerPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_WATCHTOWER_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionwatchtowerlaw', 'panelcompoundauctioncompoundauctionwatchtowermark']);
}
