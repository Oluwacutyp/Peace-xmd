// Novel wave-326 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryinnerwall, claiminnerwall, ultimateinnerwall, endowmentinnerwall, releaseinnerwall, graduationinnerwall, dividendinnerwall, yieldinnerwall, panelinnerwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave326(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 326: forgery innerwalls, claim innerwalls,
// ultimate innerwalls, endowment innerwalls, release
// innerwalls, graduation innerwalls, dividend innerwalls,
// yield innerwalls, panel innerwalls.
// Compound-auction-compound-auction innerwall precedents +
// first-in-pair compounding: forgery innerwall precedents +
// buyback compounding, claim innerwall precedents + dissent
// compounding, ultimate innerwall precedents + lock
// compounding, endowment innerwall precedents + forfeit
// compounding, release innerwall precedents + reprieve
// compounding, graduation innerwall precedents + royalty
// compounding, dividend innerwall precedents + reunion
// compounding, yield innerwall precedents + resonance
// compounding, panel innerwall precedents + sunset
// compounding.
// All composed into wave 1–325 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-324 highwall skim pool by
// 15%; first-in-pair compounding marks that highwall skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-324 highwall skim pools.
// Innerwall-suffixed law/mark aliases and counters complement
// wave 325's first-in-pair half, closing the innerwall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'innerwall'/'innerwalls'/'sectinnerwall' stay free.

cmd('forgeryinnerwall', 'Provenance forgery-compound-auction-compound-auction innerwall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryinnerwall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioninnerwalllaw', 'buybackcompoundauctioncompoundauctioninnerwallmark']);

cmd('claiminnerwall', 'Precedent claim-compound-auction-compound-auction innerwall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claiminnerwall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioninnerwalllaw', 'dissentcompoundauctioncompoundauctioninnerwallmark']);

cmd('ultimateinnerwall', 'Raid ultimate-compound-auction-compound-auction innerwall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateinnerwall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioninnerwalllaw', 'lockcompoundauctioncompoundauctioninnerwallmark']);

cmd('endowmentinnerwall', 'Regent endowment-compound-auction-compound-auction innerwall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentinnerwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioninnerwalllaw', 'forfeitcompoundauctioncompoundauctioninnerwallmark']);

cmd('releaseinnerwall', 'Stable league release-compound-auction-compound-auction innerwall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseinnerwall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioninnerwalllaw', 'reprievecompoundauctioncompoundauctioninnerwallmark']);

cmd('graduationinnerwall', 'Lineage graduation-compound-auction-compound-auction innerwall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationinnerwall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioninnerwalllaw', 'royaltycompoundauctioncompoundauctioninnerwallmark']);

cmd('dividendinnerwall', 'Pet syndicate dividend-compound-auction-compound-auction innerwall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendinnerwall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioninnerwalllaw', 'reunioncompoundauctioncompoundauctioninnerwallmark']);

cmd('yieldinnerwall', 'Hunter guild hall yield-compound-auction-compound-auction innerwall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldinnerwall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioninnerwalllaw', 'resonancecompoundauctioncompoundauctioninnerwallmark']);

cmd('panelinnerwall', 'Heir-war panel-compound-auction-compound-auction innerwall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelinnerwall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioninnerwalllaw', 'sunsetcompoundauctioncompoundauctioninnerwallmark']);
}
