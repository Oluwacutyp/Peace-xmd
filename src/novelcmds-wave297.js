// Novel wave-297 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackforthouse, dissentforthouse, lockforthouse, forfeitforthouse, reprieveforthouse, royaltyforthouse, reunionforthouse, resonanceforthouse, sunsetforthouse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave297(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 297: buyback forthouses, dissent forthouses, lock
// forthouses, forfeit forthouses, reprieve forthouses, royalty
// forthouses, reunion forthouses, resonance forthouses, sunset
// forthouses.
// Compound-auction-compound-auction forthouse precedents +
// partner compounding: buyback forthouse precedents + forgery
// compounding, dissent forthouse precedents + claim compounding,
// lock forthouse precedents + ultimate compounding, forfeit
// forthouse precedents + endowment compounding, reprieve
// forthouse precedents + release compounding, royalty forthouse
// precedents + graduation compounding, reunion forthouse
// precedents + dividend compounding, resonance forthouse
// precedents + yield compounding, sunset forthouse precedents +
// panel compounding.
// All composed into wave 1–296 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-295 castlekeep skim pool by 15%, partner compounding
// marks that castlekeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-295
// castlekeep skim pools. Forthouse-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse-suffixed
// law/mark aliases already route to the older commands. No
// forthouse-family name existed before; plain
// 'forthouse'/'forthouses'/'sectforthouse' stay free.

cmd('buybackforthouse', 'Provenance buyback-compound-auction-compound-auction forthouse precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackforthouse', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionforthouselaw', 'forgerycompoundauctioncompoundauctionforthousemark']);

cmd('dissentforthouse', 'Precedent dissent-compound-auction-compound-auction forthouse precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentforthouse', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'claimCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionforthouselaw', 'claimcompoundauctioncompoundauctionforthousemark']);

cmd('lockforthouse', 'Raid lock-compound-auction-compound-auction forthouse precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockforthouse', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'lockCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionforthouselaw', 'ultimatecompoundauctioncompoundauctionforthousemark']);

cmd('forfeitforthouse', 'Regent forfeit-compound-auction-compound-auction forthouse precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitforthouse', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionforthouselaw', 'endowmentcompoundauctioncompoundauctionforthousemark']);

cmd('reprieveforthouse', 'Stable league reprieve-compound-auction-compound-auction forthouse precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveforthouse', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionforthouselaw', 'releasecompoundauctioncompoundauctionforthousemark']);

cmd('royaltyforthouse', 'Patent royalty-compound-auction-compound-auction forthouse precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyforthouse', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionforthouselaw', 'graduationcompoundauctioncompoundauctionforthousemark']);

cmd('reunionforthouse', 'Pet syndicate reunion-compound-auction-compound-auction forthouse precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionforthouse', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionforthouselaw', 'dividendcompoundauctioncompoundauctionforthousemark']);

cmd('resonanceforthouse', 'Hunter guild hall resonance-compound-auction-compound-auction forthouse precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceforthouse', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionforthouselaw', 'yieldcompoundauctioncompoundauctionforthousemark']);

cmd('sunsetforthouse', 'Heir-war sunset-compound-auction-compound-auction forthouse precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetforthouse', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'panelCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionforthouselaw', 'panelcompoundauctioncompoundauctionforthousemark']);
}
