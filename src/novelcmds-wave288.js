// Novel wave-288 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryouterbailey, claimouterbailey, ultimateouterbailey, endowmentouterbailey, releaseouterbailey, graduationouterbailey, dividendouterbailey, yieldouterbailey, panelouterbailey.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave288(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 288: forgery outerbaileys, claim outerbaileys,
// ultimate outerbaileys, endowment outerbaileys, release
// outerbaileys, graduation outerbaileys, dividend outerbaileys,
// yield outerbaileys, panel outerbaileys.
// Compound-auction-compound-auction outerbailey precedents +
// first-in-pair compounding: forgery outerbailey precedents +
// buyback compounding, claim outerbailey precedents + dissent
// compounding, ultimate outerbailey precedents + lock
// compounding, endowment outerbailey precedents + forfeit
// compounding, release outerbailey precedents + reprieve
// compounding, graduation outerbailey precedents + royalty
// compounding, dividend outerbailey precedents + reunion
// compounding, yield outerbailey precedents + resonance
// compounding, panel outerbailey precedents + sunset
// compounding.
// All composed into wave 1–287 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-286 curtainwall skim pool by
// 15%; first-in-pair compounding marks that curtainwall skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-286 curtainwall skim pools.
// Outerbailey-suffixed law/mark aliases and counters complement
// wave 287's first-in-pair half, closing the outerbailey
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey-suffixed
// law/mark aliases already route to the older commands.
// Plain 'outerbailey'/'outerbaileys'/'sectouterbailey' stay free.

cmd('forgeryouterbailey', 'Provenance forgery-compound-auction-compound-auction outerbailey precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryouterbailey', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'buybackCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionouterbaileylaw', 'buybackcompoundauctioncompoundauctionouterbaileymark']);

cmd('claimouterbailey', 'Precedent claim-compound-auction-compound-auction outerbailey precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimouterbailey', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'dissentCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'claimCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionouterbaileylaw', 'dissentcompoundauctioncompoundauctionouterbaileymark']);

cmd('ultimateouterbailey', 'Raid ultimate-compound-auction-compound-auction outerbailey precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateouterbailey', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'lockCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionouterbaileylaw', 'lockcompoundauctioncompoundauctionouterbaileymark']);

cmd('endowmentouterbailey', 'Regent endowment-compound-auction-compound-auction outerbailey precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentouterbailey', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionouterbaileylaw', 'forfeitcompoundauctioncompoundauctionouterbaileymark']);

cmd('releaseouterbailey', 'Stable league release-compound-auction-compound-auction outerbailey precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseouterbailey', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'releaseCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionouterbaileylaw', 'reprievecompoundauctioncompoundauctionouterbaileymark']);

cmd('graduationouterbailey', 'Lineage graduation-compound-auction-compound-auction outerbailey precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationouterbailey', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'graduationCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionouterbaileylaw', 'royaltycompoundauctioncompoundauctionouterbaileymark']);

cmd('dividendouterbailey', 'Pet syndicate dividend-compound-auction-compound-auction outerbailey precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendouterbailey', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'reunionCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'dividendCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionouterbaileylaw', 'reunioncompoundauctioncompoundauctionouterbaileymark']);

cmd('yieldouterbailey', 'Hunter guild hall yield-compound-auction-compound-auction outerbailey precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldouterbailey', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'yieldCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionouterbaileylaw', 'resonancecompoundauctioncompoundauctionouterbaileymark']);

cmd('panelouterbailey', 'Heir-war panel-compound-auction-compound-auction outerbailey precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelouterbailey', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'panelCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionouterbaileylaw', 'sunsetcompoundauctioncompoundauctionouterbaileymark']);
}
