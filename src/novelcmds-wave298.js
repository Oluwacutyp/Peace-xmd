// Novel wave-298 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryforthouse, claimforthouse, ultimateforthouse, endowmentforthouse, releaseforthouse, graduationforthouse, dividendforthouse, yieldforthouse, panelforthouse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave298(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 298: forgery forthouses, claim forthouses,
// ultimate forthouses, endowment forthouses, release
// forthouses, graduation forthouses, dividend forthouses,
// yield forthouses, panel forthouses.
// Compound-auction-compound-auction forthouse precedents +
// first-in-pair compounding: forgery forthouse precedents +
// buyback compounding, claim forthouse precedents + dissent
// compounding, ultimate forthouse precedents + lock
// compounding, endowment forthouse precedents + forfeit
// compounding, release forthouse precedents + reprieve
// compounding, graduation forthouse precedents + royalty
// compounding, dividend forthouse precedents + reunion
// compounding, yield forthouse precedents + resonance
// compounding, panel forthouse precedents + sunset
// compounding.
// All composed into wave 1–297 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-296 castlekeep skim pool by
// 15%; first-in-pair compounding marks that castlekeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-296 castlekeep skim pools.
// Forthouse-suffixed law/mark aliases and counters complement
// wave 297's first-in-pair half, closing the forthouse
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse-suffixed
// law/mark aliases already route to the older commands.
// Plain 'forthouse'/'forthouses'/'sectforthouse' stay free.

cmd('forgeryforthouse', 'Provenance forgery-compound-auction-compound-auction forthouse precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryforthouse', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionforthouselaw', 'buybackcompoundauctioncompoundauctionforthousemark']);

cmd('claimforthouse', 'Precedent claim-compound-auction-compound-auction forthouse precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimforthouse', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'claimCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionforthouselaw', 'dissentcompoundauctioncompoundauctionforthousemark']);

cmd('ultimateforthouse', 'Raid ultimate-compound-auction-compound-auction forthouse precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateforthouse', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'lockCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionforthouselaw', 'lockcompoundauctioncompoundauctionforthousemark']);

cmd('endowmentforthouse', 'Regent endowment-compound-auction-compound-auction forthouse precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentforthouse', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionforthouselaw', 'forfeitcompoundauctioncompoundauctionforthousemark']);

cmd('releaseforthouse', 'Stable league release-compound-auction-compound-auction forthouse precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseforthouse', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionforthouselaw', 'reprievecompoundauctioncompoundauctionforthousemark']);

cmd('graduationforthouse', 'Lineage graduation-compound-auction-compound-auction forthouse precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationforthouse', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionforthouselaw', 'royaltycompoundauctioncompoundauctionforthousemark']);

cmd('dividendforthouse', 'Pet syndicate dividend-compound-auction-compound-auction forthouse precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendforthouse', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionforthouselaw', 'reunioncompoundauctioncompoundauctionforthousemark']);

cmd('yieldforthouse', 'Hunter guild hall yield-compound-auction-compound-auction forthouse precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldforthouse', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionforthouselaw', 'resonancecompoundauctioncompoundauctionforthousemark']);

cmd('panelforthouse', 'Heir-war panel-compound-auction-compound-auction forthouse precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelforthouse', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionForthouseMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionForthouseRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTHOUSE', precedentCounter: 'panelCompoundAuctionCompoundAuctionForthousePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTHOUSE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionforthouselaw', 'sunsetcompoundauctioncompoundauctionforthousemark']);
}
