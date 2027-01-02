// Novel wave-334 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryfortwall, claimfortwall, ultimatefortwall, endowmentfortwall, releasefortwall, graduationfortwall, dividendfortwall, yieldfortwall, panelfortwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave334(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 334: forgery fortwalls, claim fortwalls,
// ultimate fortwalls, endowment fortwalls, release
// fortwalls, graduation fortwalls, dividend fortwalls,
// yield fortwalls, panel fortwalls.
// Compound-auction-compound-auction fortwall precedents +
// first-in-pair compounding: forgery fortwall precedents +
// buyback compounding, claim fortwall precedents + dissent
// compounding, ultimate fortwall precedents + lock
// compounding, endowment fortwall precedents + forfeit
// compounding, release fortwall precedents + reprieve
// compounding, graduation fortwall precedents + royalty
// compounding, dividend fortwall precedents + reunion
// compounding, yield fortwall precedents + resonance
// compounding, panel fortwall precedents + sunset
// compounding.
// All composed into wave 1–333 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-332 towerwall skim pool by
// 15%; first-in-pair compounding marks that towerwall skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-332 towerwall skim pools.
// Fortwall-suffixed law/mark aliases and counters complement
// wave 333's first-in-pair half, closing the fortwall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall/gatewall/towerwall/fortwall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'fortwall'/'fortwalls'/'sectfortwall' stay free.

cmd('forgeryfortwall', 'Provenance forgery-compound-auction-compound-auction fortwall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryfortwall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionfortwalllaw', 'buybackcompoundauctioncompoundauctionfortwallmark']);

cmd('claimfortwall', 'Precedent claim-compound-auction-compound-auction fortwall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimfortwall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionfortwalllaw', 'dissentcompoundauctioncompoundauctionfortwallmark']);

cmd('ultimatefortwall', 'Raid ultimate-compound-auction-compound-auction fortwall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatefortwall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionfortwalllaw', 'lockcompoundauctioncompoundauctionfortwallmark']);

cmd('endowmentfortwall', 'Regent endowment-compound-auction-compound-auction fortwall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentfortwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionfortwalllaw', 'forfeitcompoundauctioncompoundauctionfortwallmark']);

cmd('releasefortwall', 'Stable league release-compound-auction-compound-auction fortwall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasefortwall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionfortwalllaw', 'reprievecompoundauctioncompoundauctionfortwallmark']);

cmd('graduationfortwall', 'Lineage graduation-compound-auction-compound-auction fortwall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationfortwall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionfortwalllaw', 'royaltycompoundauctioncompoundauctionfortwallmark']);

cmd('dividendfortwall', 'Pet syndicate dividend-compound-auction-compound-auction fortwall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendfortwall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionfortwalllaw', 'reunioncompoundauctioncompoundauctionfortwallmark']);

cmd('yieldfortwall', 'Hunter guild hall yield-compound-auction-compound-auction fortwall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldfortwall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionfortwalllaw', 'resonancecompoundauctioncompoundauctionfortwallmark']);

cmd('panelfortwall', 'Heir-war panel-compound-auction-compound-auction fortwall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelfortwall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionfortwalllaw', 'sunsetcompoundauctioncompoundauctionfortwallmark']);
}
