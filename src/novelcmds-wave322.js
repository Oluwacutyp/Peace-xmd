// Novel wave-322 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerystonewall, claimstonewall, ultimatestonewall, endowmentstonewall, releasestonewall, graduationstonewall, dividendstonewall, yieldstonewall, panelstonewall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave322(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 322: forgery stonewalls, claim stonewalls,
// ultimate stonewalls, endowment stonewalls, release
// stonewalls, graduation stonewalls, dividend stonewalls,
// yield stonewalls, panel stonewalls.
// Compound-auction-compound-auction stonewall precedents +
// first-in-pair compounding: forgery stonewall precedents +
// buyback compounding, claim stonewall precedents + dissent
// compounding, ultimate stonewall precedents + lock
// compounding, endowment stonewall precedents + forfeit
// compounding, release stonewall precedents + reprieve
// compounding, graduation stonewall precedents + royalty
// compounding, dividend stonewall precedents + reunion
// compounding, yield stonewall precedents + resonance
// compounding, panel stonewall precedents + sunset
// compounding.
// All composed into wave 1–321 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-320 shieldwall skim pool by
// 15%; first-in-pair compounding marks that shieldwall skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-320 shieldwall skim pools.
// Stonewall-suffixed law/mark aliases and counters complement
// wave 321's first-in-pair half, closing the stonewall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'stonewall'/'stonewalls'/'sectstonewall' stay free.

cmd('forgerystonewall', 'Provenance forgery-compound-auction-compound-auction stonewall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerystonewall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionstonewalllaw', 'buybackcompoundauctioncompoundauctionstonewallmark']);

cmd('claimstonewall', 'Precedent claim-compound-auction-compound-auction stonewall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimstonewall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionstonewalllaw', 'dissentcompoundauctioncompoundauctionstonewallmark']);

cmd('ultimatestonewall', 'Raid ultimate-compound-auction-compound-auction stonewall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatestonewall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionstonewalllaw', 'lockcompoundauctioncompoundauctionstonewallmark']);

cmd('endowmentstonewall', 'Regent endowment-compound-auction-compound-auction stonewall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentstonewall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionstonewalllaw', 'forfeitcompoundauctioncompoundauctionstonewallmark']);

cmd('releasestonewall', 'Stable league release-compound-auction-compound-auction stonewall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasestonewall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionstonewalllaw', 'reprievecompoundauctioncompoundauctionstonewallmark']);

cmd('graduationstonewall', 'Lineage graduation-compound-auction-compound-auction stonewall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationstonewall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionstonewalllaw', 'royaltycompoundauctioncompoundauctionstonewallmark']);

cmd('dividendstonewall', 'Pet syndicate dividend-compound-auction-compound-auction stonewall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendstonewall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionstonewalllaw', 'reunioncompoundauctioncompoundauctionstonewallmark']);

cmd('yieldstonewall', 'Hunter guild hall yield-compound-auction-compound-auction stonewall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldstonewall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionstonewalllaw', 'resonancecompoundauctioncompoundauctionstonewallmark']);

cmd('panelstonewall', 'Heir-war panel-compound-auction-compound-auction stonewall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelstonewall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionstonewalllaw', 'sunsetcompoundauctioncompoundauctionstonewallmark']);
}
