// Novel wave-286 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycurtainwall, claimcurtainwall, ultimatecurtainwall, endowmentcurtainwall, releasecurtainwall, graduationcurtainwall, dividendcurtainwall, yieldcurtainwall, panelcurtainwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave286(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 286: forgery curtainwalls, claim curtainwalls,
// ultimate curtainwalls, endowment curtainwalls, release
// curtainwalls, graduation curtainwalls, dividend curtainwalls,
// yield curtainwalls, panel curtainwalls.
// Compound-auction-compound-auction curtainwall precedents +
// first-in-pair compounding: forgery curtainwall precedents +
// buyback compounding, claim curtainwall precedents + dissent
// compounding, ultimate curtainwall precedents + lock
// compounding, endowment curtainwall precedents + forfeit
// compounding, release curtainwall precedents + reprieve
// compounding, graduation curtainwall precedents + royalty
// compounding, dividend curtainwall precedents + reunion
// compounding, yield curtainwall precedents + resonance
// compounding, panel curtainwall precedents + sunset
// compounding.
// All composed into wave 1–285 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-284 baileykeep skim pool by
// 15%; first-in-pair compounding marks that baileykeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-284 baileykeep skim pools.
// Curtainwall-suffixed law/mark aliases and counters complement
// wave 285's first-in-pair half, closing the curtainwall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'curtainwall'/'curtainwalls'/'sectcurtainwall' stay free.

cmd('forgerycurtainwall', 'Provenance forgery-compound-auction-compound-auction curtainwall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycurtainwall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncurtainwalllaw', 'buybackcompoundauctioncompoundauctioncurtainwallmark']);

cmd('claimcurtainwall', 'Precedent claim-compound-auction-compound-auction curtainwall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcurtainwall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncurtainwalllaw', 'dissentcompoundauctioncompoundauctioncurtainwallmark']);

cmd('ultimatecurtainwall', 'Raid ultimate-compound-auction-compound-auction curtainwall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecurtainwall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncurtainwalllaw', 'lockcompoundauctioncompoundauctioncurtainwallmark']);

cmd('endowmentcurtainwall', 'Regent endowment-compound-auction-compound-auction curtainwall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcurtainwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncurtainwalllaw', 'forfeitcompoundauctioncompoundauctioncurtainwallmark']);

cmd('releasecurtainwall', 'Stable league release-compound-auction-compound-auction curtainwall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecurtainwall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncurtainwalllaw', 'reprievecompoundauctioncompoundauctioncurtainwallmark']);

cmd('graduationcurtainwall', 'Lineage graduation-compound-auction-compound-auction curtainwall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcurtainwall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncurtainwalllaw', 'royaltycompoundauctioncompoundauctioncurtainwallmark']);

cmd('dividendcurtainwall', 'Pet syndicate dividend-compound-auction-compound-auction curtainwall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcurtainwall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncurtainwalllaw', 'reunioncompoundauctioncompoundauctioncurtainwallmark']);

cmd('yieldcurtainwall', 'Hunter guild hall yield-compound-auction-compound-auction curtainwall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcurtainwall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncurtainwalllaw', 'resonancecompoundauctioncompoundauctioncurtainwallmark']);

cmd('panelcurtainwall', 'Heir-war panel-compound-auction-compound-auction curtainwall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcurtainwall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncurtainwalllaw', 'sunsetcompoundauctioncompoundauctioncurtainwallmark']);
}
