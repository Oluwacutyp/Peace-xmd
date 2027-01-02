// Novel wave-330 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerygatewall, claimgatewall, ultimategatewall, endowmentgatewall, releasegatewall, graduationgatewall, dividendgatewall, yieldgatewall, panelgatewall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave330(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 330: forgery gatewalls, claim gatewalls,
// ultimate gatewalls, endowment gatewalls, release
// gatewalls, graduation gatewalls, dividend gatewalls,
// yield gatewalls, panel gatewalls.
// Compound-auction-compound-auction gatewall precedents +
// first-in-pair compounding: forgery gatewall precedents +
// buyback compounding, claim gatewall precedents + dissent
// compounding, ultimate gatewall precedents + lock
// compounding, endowment gatewall precedents + forfeit
// compounding, release gatewall precedents + reprieve
// compounding, graduation gatewall precedents + royalty
// compounding, dividend gatewall precedents + reunion
// compounding, yield gatewall precedents + resonance
// compounding, panel gatewall precedents + sunset
// compounding.
// All composed into wave 1–329 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-328 outerwall skim pool by
// 15%; first-in-pair compounding marks that outerwall skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-328 outerwall skim pools.
// Gatewall-suffixed law/mark aliases and counters complement
// wave 329's first-in-pair half, closing the gatewall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall/gatewall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'gatewall'/'gatewalls'/'sectgatewall' stay free.

cmd('forgerygatewall', 'Provenance forgery-compound-auction-compound-auction gatewall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerygatewall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiongatewalllaw', 'buybackcompoundauctioncompoundauctiongatewallmark']);

cmd('claimgatewall', 'Precedent claim-compound-auction-compound-auction gatewall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimgatewall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiongatewalllaw', 'dissentcompoundauctioncompoundauctiongatewallmark']);

cmd('ultimategatewall', 'Raid ultimate-compound-auction-compound-auction gatewall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimategatewall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiongatewalllaw', 'lockcompoundauctioncompoundauctiongatewallmark']);

cmd('endowmentgatewall', 'Regent endowment-compound-auction-compound-auction gatewall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentgatewall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiongatewalllaw', 'forfeitcompoundauctioncompoundauctiongatewallmark']);

cmd('releasegatewall', 'Stable league release-compound-auction-compound-auction gatewall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasegatewall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiongatewalllaw', 'reprievecompoundauctioncompoundauctiongatewallmark']);

cmd('graduationgatewall', 'Lineage graduation-compound-auction-compound-auction gatewall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationgatewall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiongatewalllaw', 'royaltycompoundauctioncompoundauctiongatewallmark']);

cmd('dividendgatewall', 'Pet syndicate dividend-compound-auction-compound-auction gatewall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendgatewall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiongatewalllaw', 'reunioncompoundauctioncompoundauctiongatewallmark']);

cmd('yieldgatewall', 'Hunter guild hall yield-compound-auction-compound-auction gatewall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldgatewall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiongatewalllaw', 'resonancecompoundauctioncompoundauctiongatewallmark']);

cmd('panelgatewall', 'Heir-war panel-compound-auction-compound-auction gatewall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelgatewall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiongatewalllaw', 'sunsetcompoundauctioncompoundauctiongatewallmark']);
}
