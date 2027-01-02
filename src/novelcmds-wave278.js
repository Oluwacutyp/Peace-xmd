// Novel wave-278 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerystronghold, claimstronghold, ultimatestronghold, endowmentstronghold, releasestronghold, graduationstronghold, dividendstronghold, yieldstronghold, panelstronghold.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave278(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 278: forgery strongholds, claim strongholds,
// ultimate strongholds, endowment strongholds, release
// strongholds, graduation strongholds, dividend strongholds,
// yield strongholds, panel strongholds.
// Compound-auction-compound-auction stronghold precedents +
// first-in-pair compounding: forgery stronghold precedents +
// buyback compounding, claim stronghold precedents + dissent
// compounding, ultimate stronghold precedents + lock
// compounding, endowment stronghold precedents + forfeit
// compounding, release stronghold precedents + reprieve
// compounding, graduation stronghold precedents + royalty
// compounding, dividend stronghold precedents + reunion
// compounding, yield stronghold precedents + resonance
// compounding, panel stronghold precedents + sunset
// compounding.
// All composed into wave 1–277 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-276 keepfast skim pool by
// 15%; first-in-pair compounding marks that keepfast skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-276 keepfast skim pools.
// Stronghold-suffixed law/mark aliases and counters complement
// wave 277's first-in-pair half, closing the stronghold
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold-suffixed
// law/mark aliases already route to the older commands.
// Plain 'stronghold'/'strongholds'/'sectstronghold' stay free.

cmd('forgerystronghold', 'Provenance forgery-compound-auction-compound-auction stronghold precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerystronghold', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'buybackCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionstrongholdlaw', 'buybackcompoundauctioncompoundauctionstrongholdmark']);

cmd('claimstronghold', 'Precedent claim-compound-auction-compound-auction stronghold precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimstronghold', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'dissentCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'claimCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionstrongholdlaw', 'dissentcompoundauctioncompoundauctionstrongholdmark']);

cmd('ultimatestronghold', 'Raid ultimate-compound-auction-compound-auction stronghold precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatestronghold', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'lockCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionstrongholdlaw', 'lockcompoundauctioncompoundauctionstrongholdmark']);

cmd('endowmentstronghold', 'Regent endowment-compound-auction-compound-auction stronghold precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentstronghold', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionstrongholdlaw', 'forfeitcompoundauctioncompoundauctionstrongholdmark']);

cmd('releasestronghold', 'Stable league release-compound-auction-compound-auction stronghold precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasestronghold', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'releaseCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionstrongholdlaw', 'reprievecompoundauctioncompoundauctionstrongholdmark']);

cmd('graduationstronghold', 'Lineage graduation-compound-auction-compound-auction stronghold precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationstronghold', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'graduationCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionstrongholdlaw', 'royaltycompoundauctioncompoundauctionstrongholdmark']);

cmd('dividendstronghold', 'Pet syndicate dividend-compound-auction-compound-auction stronghold precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendstronghold', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'reunionCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'dividendCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionstrongholdlaw', 'reunioncompoundauctioncompoundauctionstrongholdmark']);

cmd('yieldstronghold', 'Hunter guild hall yield-compound-auction-compound-auction stronghold precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldstronghold', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'yieldCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionstrongholdlaw', 'resonancecompoundauctioncompoundauctionstrongholdmark']);

cmd('panelstronghold', 'Heir-war panel-compound-auction-compound-auction stronghold precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelstronghold', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionStrongholdMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionStrongholdRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD', precedentCounter: 'panelCompoundAuctionCompoundAuctionStrongholdPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionstrongholdlaw', 'sunsetcompoundauctioncompoundauctionstrongholdmark']);
}
