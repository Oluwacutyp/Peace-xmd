// Novel wave-308 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryironkeep, claimironkeep, ultimateironkeep, endowmentironkeep, releaseironkeep, graduationironkeep, dividendironkeep, yieldironkeep, panelironkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave308(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 308: forgery ironkeeps, claim ironkeeps,
// ultimate ironkeeps, endowment ironkeeps, release
// ironkeeps, graduation ironkeeps, dividend ironkeeps,
// yield ironkeeps, panel ironkeeps.
// Compound-auction-compound-auction ironkeep precedents +
// first-in-pair compounding: forgery ironkeep precedents +
// buyback compounding, claim ironkeep precedents + dissent
// compounding, ultimate ironkeep precedents + lock
// compounding, endowment ironkeep precedents + forfeit
// compounding, release ironkeep precedents + reprieve
// compounding, graduation ironkeep precedents + royalty
// compounding, dividend ironkeep precedents + reunion
// compounding, yield ironkeep precedents + resonance
// compounding, panel ironkeep precedents + sunset
// compounding.
// All composed into wave 1–307 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-306 stonekeep skim pool by
// 15%; first-in-pair compounding marks that stonekeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-306 stonekeep skim pools.
// Ironkeep-suffixed law/mark aliases and counters complement
// wave 307's first-in-pair half, closing the ironkeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep/innerkeep/highkeep/stonekeep/ironkeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'ironkeep'/'ironkeeps'/'sectironkeep' stay free.

cmd('forgeryironkeep', 'Provenance forgery-compound-auction-compound-auction ironkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryironkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionironkeeplaw', 'buybackcompoundauctioncompoundauctionironkeepmark']);

cmd('claimironkeep', 'Precedent claim-compound-auction-compound-auction ironkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimironkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionironkeeplaw', 'dissentcompoundauctioncompoundauctionironkeepmark']);

cmd('ultimateironkeep', 'Raid ultimate-compound-auction-compound-auction ironkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateironkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionironkeeplaw', 'lockcompoundauctioncompoundauctionironkeepmark']);

cmd('endowmentironkeep', 'Regent endowment-compound-auction-compound-auction ironkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentironkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionironkeeplaw', 'forfeitcompoundauctioncompoundauctionironkeepmark']);

cmd('releaseironkeep', 'Stable league release-compound-auction-compound-auction ironkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseironkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionironkeeplaw', 'reprievecompoundauctioncompoundauctionironkeepmark']);

cmd('graduationironkeep', 'Lineage graduation-compound-auction-compound-auction ironkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationironkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionironkeeplaw', 'royaltycompoundauctioncompoundauctionironkeepmark']);

cmd('dividendironkeep', 'Pet syndicate dividend-compound-auction-compound-auction ironkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendironkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionironkeeplaw', 'reunioncompoundauctioncompoundauctionironkeepmark']);

cmd('yieldironkeep', 'Hunter guild hall yield-compound-auction-compound-auction ironkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldironkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionironkeeplaw', 'resonancecompoundauctioncompoundauctionironkeepmark']);

cmd('panelironkeep', 'Heir-war panel-compound-auction-compound-auction ironkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelironkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionIronkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionIronkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-IRONKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionIronkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_IRONKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionironkeeplaw', 'sunsetcompoundauctioncompoundauctionironkeepmark']);
}
