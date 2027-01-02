// Novel wave-316 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryseawall, claimseawall, ultimateseawall, endowmentseawall, releaseseawall, graduationseawall, dividendseawall, yieldseawall, panelseawall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave316(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 316: forgery seawalls, claim seawalls,
// ultimate seawalls, endowment seawalls, release
// seawalls, graduation seawalls, dividend seawalls,
// yield seawalls, panel seawalls.
// Compound-auction-compound-auction seawall precedents +
// first-in-pair compounding: forgery seawall precedents +
// buyback compounding, claim seawall precedents + dissent
// compounding, ultimate seawall precedents + lock
// compounding, endowment seawall precedents + forfeit
// compounding, release seawall precedents + reprieve
// compounding, graduation seawall precedents + royalty
// compounding, dividend seawall precedents + reunion
// compounding, yield seawall precedents + resonance
// compounding, panel seawall precedents + sunset
// compounding.
// All composed into wave 1–315 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-314 watchkeep skim pool by
// 15%; first-in-pair compounding marks that watchkeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-314 watchkeep skim pools.
// Seawall-suffixed law/mark aliases and counters complement
// wave 315's first-in-pair half, closing the seawall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'seawall'/'seawalls'/'sectseawall' stay free.

cmd('forgeryseawall', 'Provenance forgery-compound-auction-compound-auction seawall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryseawall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionseawalllaw', 'buybackcompoundauctioncompoundauctionseawallmark']);

cmd('claimseawall', 'Precedent claim-compound-auction-compound-auction seawall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimseawall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionseawalllaw', 'dissentcompoundauctioncompoundauctionseawallmark']);

cmd('ultimateseawall', 'Raid ultimate-compound-auction-compound-auction seawall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateseawall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionseawalllaw', 'lockcompoundauctioncompoundauctionseawallmark']);

cmd('endowmentseawall', 'Regent endowment-compound-auction-compound-auction seawall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentseawall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionseawalllaw', 'forfeitcompoundauctioncompoundauctionseawallmark']);

cmd('releaseseawall', 'Stable league release-compound-auction-compound-auction seawall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseseawall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionseawalllaw', 'reprievecompoundauctioncompoundauctionseawallmark']);

cmd('graduationseawall', 'Lineage graduation-compound-auction-compound-auction seawall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationseawall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionseawalllaw', 'royaltycompoundauctioncompoundauctionseawallmark']);

cmd('dividendseawall', 'Pet syndicate dividend-compound-auction-compound-auction seawall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendseawall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionseawalllaw', 'reunioncompoundauctioncompoundauctionseawallmark']);

cmd('yieldseawall', 'Hunter guild hall yield-compound-auction-compound-auction seawall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldseawall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionseawalllaw', 'resonancecompoundauctioncompoundauctionseawallmark']);

cmd('panelseawall', 'Heir-war panel-compound-auction-compound-auction seawall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelseawall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionseawalllaw', 'sunsetcompoundauctioncompoundauctionseawallmark']);
}
