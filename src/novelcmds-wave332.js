// Novel wave-332 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerytowerwall, claimtowerwall, ultimatetowerwall, endowmenttowerwall, releasetowerwall, graduationtowerwall, dividendtowerwall, yieldtowerwall, paneltowerwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave332(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 332: forgery towerwalls, claim towerwalls,
// ultimate towerwalls, endowment towerwalls, release
// towerwalls, graduation towerwalls, dividend towerwalls,
// yield towerwalls, panel towerwalls.
// Compound-auction-compound-auction towerwall precedents +
// first-in-pair compounding: forgery towerwall precedents +
// buyback compounding, claim towerwall precedents + dissent
// compounding, ultimate towerwall precedents + lock
// compounding, endowment towerwall precedents + forfeit
// compounding, release towerwall precedents + reprieve
// compounding, graduation towerwall precedents + royalty
// compounding, dividend towerwall precedents + reunion
// compounding, yield towerwall precedents + resonance
// compounding, panel towerwall precedents + sunset
// compounding.
// All composed into wave 1–331 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-330 gatewall skim pool by
// 15%; first-in-pair compounding marks that gatewall skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-330 gatewall skim pools.
// Towerwall-suffixed law/mark aliases and counters complement
// wave 331's first-in-pair half, closing the towerwall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall/gatewall/towerwall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'towerwall'/'towerwalls'/'secttowerwall' stay free.

cmd('forgerytowerwall', 'Provenance forgery-compound-auction-compound-auction towerwall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerytowerwall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiontowerwalllaw', 'buybackcompoundauctioncompoundauctiontowerwallmark']);

cmd('claimtowerwall', 'Precedent claim-compound-auction-compound-auction towerwall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimtowerwall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiontowerwalllaw', 'dissentcompoundauctioncompoundauctiontowerwallmark']);

cmd('ultimatetowerwall', 'Raid ultimate-compound-auction-compound-auction towerwall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatetowerwall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiontowerwalllaw', 'lockcompoundauctioncompoundauctiontowerwallmark']);

cmd('endowmenttowerwall', 'Regent endowment-compound-auction-compound-auction towerwall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenttowerwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiontowerwalllaw', 'forfeitcompoundauctioncompoundauctiontowerwallmark']);

cmd('releasetowerwall', 'Stable league release-compound-auction-compound-auction towerwall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasetowerwall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiontowerwalllaw', 'reprievecompoundauctioncompoundauctiontowerwallmark']);

cmd('graduationtowerwall', 'Lineage graduation-compound-auction-compound-auction towerwall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationtowerwall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiontowerwalllaw', 'royaltycompoundauctioncompoundauctiontowerwallmark']);

cmd('dividendtowerwall', 'Pet syndicate dividend-compound-auction-compound-auction towerwall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendtowerwall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiontowerwalllaw', 'reunioncompoundauctioncompoundauctiontowerwallmark']);

cmd('yieldtowerwall', 'Hunter guild hall yield-compound-auction-compound-auction towerwall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldtowerwall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiontowerwalllaw', 'resonancecompoundauctioncompoundauctiontowerwallmark']);

cmd('paneltowerwall', 'Heir-war panel-compound-auction-compound-auction towerwall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneltowerwall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiontowerwalllaw', 'sunsetcompoundauctioncompoundauctiontowerwallmark']);
}
