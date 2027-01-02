// Novel wave-324 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryhighwall, claimhighwall, ultimatehighwall, endowmenthighwall, releasehighwall, graduationhighwall, dividendhighwall, yieldhighwall, panelhighwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave324(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 324: forgery highwalls, claim highwalls,
// ultimate highwalls, endowment highwalls, release
// highwalls, graduation highwalls, dividend highwalls,
// yield highwalls, panel highwalls.
// Compound-auction-compound-auction highwall precedents +
// first-in-pair compounding: forgery highwall precedents +
// buyback compounding, claim highwall precedents + dissent
// compounding, ultimate highwall precedents + lock
// compounding, endowment highwall precedents + forfeit
// compounding, release highwall precedents + reprieve
// compounding, graduation highwall precedents + royalty
// compounding, dividend highwall precedents + reunion
// compounding, yield highwall precedents + resonance
// compounding, panel highwall precedents + sunset
// compounding.
// All composed into wave 1–323 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-322 stonewall skim pool by
// 15%; first-in-pair compounding marks that stonewall skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-322 stonewall skim pools.
// Highwall-suffixed law/mark aliases and counters complement
// wave 323's first-in-pair half, closing the highwall
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall-suffixed
// law/mark aliases already route to the older commands.
// Plain 'highwall'/'highwalls'/'secthighwall' stay free.

cmd('forgeryhighwall', 'Provenance forgery-compound-auction-compound-auction highwall precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryhighwall', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionhighwalllaw', 'buybackcompoundauctioncompoundauctionhighwallmark']);

cmd('claimhighwall', 'Precedent claim-compound-auction-compound-auction highwall precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimhighwall', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'claimCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionhighwalllaw', 'dissentcompoundauctioncompoundauctionhighwallmark']);

cmd('ultimatehighwall', 'Raid ultimate-compound-auction-compound-auction highwall precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatehighwall', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'lockCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionhighwalllaw', 'lockcompoundauctioncompoundauctionhighwallmark']);

cmd('endowmenthighwall', 'Regent endowment-compound-auction-compound-auction highwall precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenthighwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionhighwalllaw', 'forfeitcompoundauctioncompoundauctionhighwallmark']);

cmd('releasehighwall', 'Stable league release-compound-auction-compound-auction highwall precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasehighwall', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionhighwalllaw', 'reprievecompoundauctioncompoundauctionhighwallmark']);

cmd('graduationhighwall', 'Lineage graduation-compound-auction-compound-auction highwall precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationhighwall', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionhighwalllaw', 'royaltycompoundauctioncompoundauctionhighwallmark']);

cmd('dividendhighwall', 'Pet syndicate dividend-compound-auction-compound-auction highwall precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendhighwall', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionhighwalllaw', 'reunioncompoundauctioncompoundauctionhighwallmark']);

cmd('yieldhighwall', 'Hunter guild hall yield-compound-auction-compound-auction highwall precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldhighwall', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionhighwalllaw', 'resonancecompoundauctioncompoundauctionhighwallmark']);

cmd('panelhighwall', 'Heir-war panel-compound-auction-compound-auction highwall precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelhighwall', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'panelCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionhighwalllaw', 'sunsetcompoundauctioncompoundauctionhighwallmark']);
}
