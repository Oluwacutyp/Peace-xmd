// Novel wave-292 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerygatekeep, claimgatekeep, ultimategatekeep, endowmentgatekeep, releasegatekeep, graduationgatekeep, dividendgatekeep, yieldgatekeep, panelgatekeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave292(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 292: forgery gatekeeps, claim gatekeeps,
// ultimate gatekeeps, endowment gatekeeps, release
// gatekeeps, graduation gatekeeps, dividend gatekeeps,
// yield gatekeeps, panel gatekeeps.
// Compound-auction-compound-auction gatekeep precedents +
// first-in-pair compounding: forgery gatekeep precedents +
// buyback compounding, claim gatekeep precedents + dissent
// compounding, ultimate gatekeep precedents + lock
// compounding, endowment gatekeep precedents + forfeit
// compounding, release gatekeep precedents + reprieve
// compounding, graduation gatekeep precedents + royalty
// compounding, dividend gatekeep precedents + reunion
// compounding, yield gatekeep precedents + resonance
// compounding, panel gatekeep precedents + sunset
// compounding.
// All composed into wave 1–291 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-290 innerbailey skim pool by
// 15%; first-in-pair compounding marks that innerbailey skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-290 innerbailey skim pools.
// Gatekeep-suffixed law/mark aliases and counters complement
// wave 291's first-in-pair half, closing the gatekeep
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep-suffixed
// law/mark aliases already route to the older commands.
// Plain 'gatekeep'/'gatekeeps'/'sectgatekeep' stay free.

cmd('forgerygatekeep', 'Provenance forgery-compound-auction-compound-auction gatekeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerygatekeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiongatekeeplaw', 'buybackcompoundauctioncompoundauctiongatekeepmark']);

cmd('claimgatekeep', 'Precedent claim-compound-auction-compound-auction gatekeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimgatekeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiongatekeeplaw', 'dissentcompoundauctioncompoundauctiongatekeepmark']);

cmd('ultimategatekeep', 'Raid ultimate-compound-auction-compound-auction gatekeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimategatekeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiongatekeeplaw', 'lockcompoundauctioncompoundauctiongatekeepmark']);

cmd('endowmentgatekeep', 'Regent endowment-compound-auction-compound-auction gatekeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentgatekeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiongatekeeplaw', 'forfeitcompoundauctioncompoundauctiongatekeepmark']);

cmd('releasegatekeep', 'Stable league release-compound-auction-compound-auction gatekeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasegatekeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiongatekeeplaw', 'reprievecompoundauctioncompoundauctiongatekeepmark']);

cmd('graduationgatekeep', 'Lineage graduation-compound-auction-compound-auction gatekeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationgatekeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiongatekeeplaw', 'royaltycompoundauctioncompoundauctiongatekeepmark']);

cmd('dividendgatekeep', 'Pet syndicate dividend-compound-auction-compound-auction gatekeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendgatekeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiongatekeeplaw', 'reunioncompoundauctioncompoundauctiongatekeepmark']);

cmd('yieldgatekeep', 'Hunter guild hall yield-compound-auction-compound-auction gatekeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldgatekeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiongatekeeplaw', 'resonancecompoundauctioncompoundauctiongatekeepmark']);

cmd('panelgatekeep', 'Heir-war panel-compound-auction-compound-auction gatekeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelgatekeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionGatekeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionGatekeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionGatekeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiongatekeeplaw', 'sunsetcompoundauctioncompoundauctiongatekeepmark']);
}
