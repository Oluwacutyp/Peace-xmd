// Novel wave-302 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryinnerkeep, claiminnerkeep, ultimateinnerkeep, endowmentinnerkeep, releaseinnerkeep, graduationinnerkeep, dividendinnerkeep, yieldinnerkeep, panelinnerkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave302(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 302: forgery innerkeeps, claim innerkeeps,
// ultimate innerkeeps, endowment innerkeeps, release
// innerkeeps, graduation innerkeeps, dividend innerkeeps,
// yield innerkeeps, panel innerkeeps.
// Compound-auction-compound-auction innerkeep precedents +
// first-in-pair compounding: forgery innerkeep precedents +
// buyback compounding, claim innerkeep precedents + dissent
// compounding, ultimate innerkeep precedents + lock
// compounding, endowment innerkeep precedents + forfeit
// compounding, release innerkeep precedents + reprieve
// compounding, graduation innerkeep precedents + royalty
// compounding, dividend innerkeep precedents + reunion
// compounding, yield innerkeep precedents + resonance
// compounding, panel innerkeep precedents + sunset
// compounding.
// All composed into wave 1–301 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-300 outerkeep skim pool by
// 15%; first-in-pair compounding marks that outerkeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-300 outerkeep skim pools.
// Innerkeep-suffixed law/mark aliases and counters complement
// wave 301's first-in-pair half, closing the innerkeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/forthouse/outerkeep/innerkeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'innerkeep'/'innerkeeps'/'sectinnerkeep' stay free.

cmd('forgeryinnerkeep', 'Provenance forgery-compound-auction-compound-auction innerkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryinnerkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioninnerkeeplaw', 'buybackcompoundauctioncompoundauctioninnerkeepmark']);

cmd('claiminnerkeep', 'Precedent claim-compound-auction-compound-auction innerkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claiminnerkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioninnerkeeplaw', 'dissentcompoundauctioncompoundauctioninnerkeepmark']);

cmd('ultimateinnerkeep', 'Raid ultimate-compound-auction-compound-auction innerkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateinnerkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioninnerkeeplaw', 'lockcompoundauctioncompoundauctioninnerkeepmark']);

cmd('endowmentinnerkeep', 'Regent endowment-compound-auction-compound-auction innerkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentinnerkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioninnerkeeplaw', 'forfeitcompoundauctioncompoundauctioninnerkeepmark']);

cmd('releaseinnerkeep', 'Stable league release-compound-auction-compound-auction innerkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseinnerkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioninnerkeeplaw', 'reprievecompoundauctioncompoundauctioninnerkeepmark']);

cmd('graduationinnerkeep', 'Lineage graduation-compound-auction-compound-auction innerkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationinnerkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioninnerkeeplaw', 'royaltycompoundauctioncompoundauctioninnerkeepmark']);

cmd('dividendinnerkeep', 'Pet syndicate dividend-compound-auction-compound-auction innerkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendinnerkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioninnerkeeplaw', 'reunioncompoundauctioncompoundauctioninnerkeepmark']);

cmd('yieldinnerkeep', 'Hunter guild hall yield-compound-auction-compound-auction innerkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldinnerkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioninnerkeeplaw', 'resonancecompoundauctioncompoundauctioninnerkeepmark']);

cmd('panelinnerkeep', 'Heir-war panel-compound-auction-compound-auction innerkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelinnerkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionInnerkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionInnerkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionInnerkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioninnerkeeplaw', 'sunsetcompoundauctioncompoundauctioninnerkeepmark']);
}
