// Novel wave-328 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryouterwall, claimouterwall, ultimateouterwall, endowmentouterwall, releaseouterwall, graduationouterwall, dividendouterwall, yieldouterwall, panelouterwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave328(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 328: forgery outerwalls, claim outerwalls,
// ultimate outerwalls, endowment outerwalls, release
// outerwalls, graduation outerwalls, dividend outerwalls,
// yield outerwalls, panel outerwalls.
// Compound-auction-compound-auction outerwall precedents +
// first-in-pair compounding: forgery outerwall precedents +
// buyback compounding, claim outerwall precedents + dissent
// compounding, ultimate outerwall precedents + lock
// compounding, endowment outerwall precedents + forfeit
// compounding, release outerwall precedents + reprieve
// compounding, graduation outerwall precedents + royalty
// compounding, dividend outerwall precedents + reunion
// compounding, yield outerwall precedents + resonance
// compounding, panel outerwall precedents + sunset
// compounding.
// All composed into wave 1–327 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-326 innerwall skim pool by
// 15%; first-in-pair compounding marks that innerwall skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-326 innerwall skim pools.
// Outerwall-suffixed law/mark aliases and counters complement
// wave 327's first-in-pair half, closing the outerwall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'outerwall'/'outerwalls'/'sectouterwall' stay free.

cmd('forgeryouterwall', 'Provenance forgery-compound-auction-compound-auction outerwall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryouterwall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionouterwalllaw', 'buybackcompoundauctioncompoundauctionouterwallmark']);

cmd('claimouterwall', 'Precedent claim-compound-auction-compound-auction outerwall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimouterwall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionouterwalllaw', 'dissentcompoundauctioncompoundauctionouterwallmark']);

cmd('ultimateouterwall', 'Raid ultimate-compound-auction-compound-auction outerwall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateouterwall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionouterwalllaw', 'lockcompoundauctioncompoundauctionouterwallmark']);

cmd('endowmentouterwall', 'Regent endowment-compound-auction-compound-auction outerwall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentouterwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionouterwalllaw', 'forfeitcompoundauctioncompoundauctionouterwallmark']);

cmd('releaseouterwall', 'Stable league release-compound-auction-compound-auction outerwall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseouterwall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionouterwalllaw', 'reprievecompoundauctioncompoundauctionouterwallmark']);

cmd('graduationouterwall', 'Lineage graduation-compound-auction-compound-auction outerwall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationouterwall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionouterwalllaw', 'royaltycompoundauctioncompoundauctionouterwallmark']);

cmd('dividendouterwall', 'Pet syndicate dividend-compound-auction-compound-auction outerwall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendouterwall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionouterwalllaw', 'reunioncompoundauctioncompoundauctionouterwallmark']);

cmd('yieldouterwall', 'Hunter guild hall yield-compound-auction-compound-auction outerwall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldouterwall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionouterwalllaw', 'resonancecompoundauctioncompoundauctionouterwallmark']);

cmd('panelouterwall', 'Heir-war panel-compound-auction-compound-auction outerwall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelouterwall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionouterwalllaw', 'sunsetcompoundauctioncompoundauctionouterwallmark']);
}
