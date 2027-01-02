// Novel wave-320 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryshieldwall, claimshieldwall, ultimateshieldwall, endowmentshieldwall, releaseshieldwall, graduationshieldwall, dividendshieldwall, yieldshieldwall, panelshieldwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave320(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 320: forgery shieldwalls, claim shieldwalls,
// ultimate shieldwalls, endowment shieldwalls, release
// shieldwalls, graduation shieldwalls, dividend shieldwalls,
// yield shieldwalls, panel shieldwalls.
// Compound-auction-compound-auction shieldwall precedents +
// first-in-pair compounding: forgery shieldwall precedents +
// buyback compounding, claim shieldwall precedents + dissent
// compounding, ultimate shieldwall precedents + lock
// compounding, endowment shieldwall precedents + forfeit
// compounding, release shieldwall precedents + reprieve
// compounding, graduation shieldwall precedents + royalty
// compounding, dividend shieldwall precedents + reunion
// compounding, yield shieldwall precedents + resonance
// compounding, panel shieldwall precedents + sunset
// compounding.
// All composed into wave 1–319 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-318 ringwall skim pool by
// 15%; first-in-pair compounding marks that ringwall skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-318 ringwall skim pools.
// Shieldwall-suffixed law/mark aliases and counters complement
// wave 319's first-in-pair half, closing the shieldwall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'shieldwall'/'shieldwalls'/'sectshieldwall' stay free.

cmd('forgeryshieldwall', 'Provenance forgery-compound-auction-compound-auction shieldwall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryshieldwall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionshieldwalllaw', 'buybackcompoundauctioncompoundauctionshieldwallmark']);

cmd('claimshieldwall', 'Precedent claim-compound-auction-compound-auction shieldwall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimshieldwall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionshieldwalllaw', 'dissentcompoundauctioncompoundauctionshieldwallmark']);

cmd('ultimateshieldwall', 'Raid ultimate-compound-auction-compound-auction shieldwall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateshieldwall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionshieldwalllaw', 'lockcompoundauctioncompoundauctionshieldwallmark']);

cmd('endowmentshieldwall', 'Regent endowment-compound-auction-compound-auction shieldwall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentshieldwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionshieldwalllaw', 'forfeitcompoundauctioncompoundauctionshieldwallmark']);

cmd('releaseshieldwall', 'Stable league release-compound-auction-compound-auction shieldwall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseshieldwall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionshieldwalllaw', 'reprievecompoundauctioncompoundauctionshieldwallmark']);

cmd('graduationshieldwall', 'Lineage graduation-compound-auction-compound-auction shieldwall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationshieldwall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionshieldwalllaw', 'royaltycompoundauctioncompoundauctionshieldwallmark']);

cmd('dividendshieldwall', 'Pet syndicate dividend-compound-auction-compound-auction shieldwall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendshieldwall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionshieldwalllaw', 'reunioncompoundauctioncompoundauctionshieldwallmark']);

cmd('yieldshieldwall', 'Hunter guild hall yield-compound-auction-compound-auction shieldwall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldshieldwall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionshieldwalllaw', 'resonancecompoundauctioncompoundauctionshieldwallmark']);

cmd('panelshieldwall', 'Heir-war panel-compound-auction-compound-auction shieldwall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelshieldwall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionshieldwalllaw', 'sunsetcompoundauctioncompoundauctionshieldwallmark']);
}
