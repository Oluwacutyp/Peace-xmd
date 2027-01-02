// Novel wave-336 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycastlewall, claimcastlewall, ultimatecastlewall, endowmentcastlewall, releasecastlewall, graduationcastlewall, dividendcastlewall, yieldcastlewall, panelcastlewall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave336(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 336: forgery castlewalls, claim castlewalls,
// ultimate castlewalls, endowment castlewalls, release
// castlewalls, graduation castlewalls, dividend castlewalls,
// yield castlewalls, panel castlewalls.
// Compound-auction-compound-auction castlewall precedents +
// first-in-pair compounding: forgery castlewall precedents +
// buyback compounding, claim castlewall precedents + dissent
// compounding, ultimate castlewall precedents + lock
// compounding, endowment castlewall precedents + forfeit
// compounding, release castlewall precedents + reprieve
// compounding, graduation castlewall precedents + royalty
// compounding, dividend castlewall precedents + reunion
// compounding, yield castlewall precedents + resonance
// compounding, panel castlewall precedents + sunset
// compounding.
// All composed into wave 1–335 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-334 fortwall skim pool by
// 15%; first-in-pair compounding marks that fortwall skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-334 fortwall skim pools.
// Castlewall-suffixed law/mark aliases and counters complement
// wave 335's first-in-pair half, closing the castlewall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall/gatewall/towerwall/fortwall/castlewall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'castlewall'/'castlewalls'/'sectcastlewall' stay free.

cmd('forgerycastlewall', 'Provenance forgery-compound-auction-compound-auction castlewall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycastlewall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncastlewalllaw', 'buybackcompoundauctioncompoundauctioncastlewallmark']);

cmd('claimcastlewall', 'Precedent claim-compound-auction-compound-auction castlewall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcastlewall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncastlewalllaw', 'dissentcompoundauctioncompoundauctioncastlewallmark']);

cmd('ultimatecastlewall', 'Raid ultimate-compound-auction-compound-auction castlewall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecastlewall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncastlewalllaw', 'lockcompoundauctioncompoundauctioncastlewallmark']);

cmd('endowmentcastlewall', 'Regent endowment-compound-auction-compound-auction castlewall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcastlewall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncastlewalllaw', 'forfeitcompoundauctioncompoundauctioncastlewallmark']);

cmd('releasecastlewall', 'Stable league release-compound-auction-compound-auction castlewall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecastlewall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncastlewalllaw', 'reprievecompoundauctioncompoundauctioncastlewallmark']);

cmd('graduationcastlewall', 'Lineage graduation-compound-auction-compound-auction castlewall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcastlewall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncastlewalllaw', 'royaltycompoundauctioncompoundauctioncastlewallmark']);

cmd('dividendcastlewall', 'Pet syndicate dividend-compound-auction-compound-auction castlewall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcastlewall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncastlewalllaw', 'reunioncompoundauctioncompoundauctioncastlewallmark']);

cmd('yieldcastlewall', 'Hunter guild hall yield-compound-auction-compound-auction castlewall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcastlewall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncastlewalllaw', 'resonancecompoundauctioncompoundauctioncastlewallmark']);

cmd('panelcastlewall', 'Heir-war panel-compound-auction-compound-auction castlewall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcastlewall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncastlewalllaw', 'sunsetcompoundauctioncompoundauctioncastlewallmark']);
}
