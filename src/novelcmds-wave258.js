// Novel wave-258 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryshellkeep, claimshellkeep, ultimateshellkeep, endowmentshellkeep, releaseshellkeep, graduationshellkeep, dividendshellkeep, yieldshellkeep, panelshellkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave258(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 258: forgery shellkeeps, claim shellkeeps,
// ultimate shellkeeps, endowment shellkeeps, release
// shellkeeps, graduation shellkeeps, dividend shellkeeps,
// yield shellkeeps, panel shellkeeps.
// compound-auction shellkeep precedents + buyback compounding,
// claim shellkeep precedents + dissent compounding, ultimate
// shellkeep precedents + lock compounding, endowment shellkeep
// precedents + forfeit compounding, release shellkeep
// precedents + reprieve compounding, graduation shellkeep
// precedents + royalty compounding, dividend shellkeep
// precedents + reunion compounding, yield shellkeep precedents
// + resonance compounding, panel shellkeep precedents + sunset
// All composed into wave 1–257 state: the shellkeep cites the
// on the wave-256 ringwork skim pool by 15%; first-in-pair
// compounding marks that wave-256 ringwork skim pool (+10%
// precedent pool. Shellkeep-suffixed law/mark aliases and
// counters complement wave 257's first-in-pair half,
// closing the shellkeep family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep-suffixed law/mark aliases
// 'shellkeep'/'shellkeeps'/'sectshellkeep' stay free; plain

cmd('forgeryshellkeep', 'Provenance forgery-compound-auction-compound-auction shellkeep precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryshellkeep', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionshellkeeplaw', 'buybackcompoundauctioncompoundauctionshellkeepmark']);

cmd('claimshellkeep', 'Precedent claim-compound-auction-compound-auction shellkeep precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimshellkeep', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'claimCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionshellkeeplaw', 'dissentcompoundauctioncompoundauctionshellkeepmark']);

cmd('ultimateshellkeep', 'Raid ultimate-compound-auction-compound-auction shellkeep precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateshellkeep', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'lockCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionshellkeeplaw', 'lockcompoundauctioncompoundauctionshellkeepmark']);

cmd('endowmentshellkeep', 'Regent endowment-compound-auction-compound-auction shellkeep precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentshellkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionshellkeeplaw', 'forfeitcompoundauctioncompoundauctionshellkeepmark']);

cmd('releaseshellkeep', 'Stable league release-compound-auction-compound-auction shellkeep precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseshellkeep', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionshellkeeplaw', 'reprievecompoundauctioncompoundauctionshellkeepmark']);

cmd('graduationshellkeep', 'Lineage graduation-compound-auction-compound-auction shellkeep precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationshellkeep', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionshellkeeplaw', 'royaltycompoundauctioncompoundauctionshellkeepmark']);

cmd('dividendshellkeep', 'Pet syndicate dividend-compound-auction-compound-auction shellkeep precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendshellkeep', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionshellkeeplaw', 'reunioncompoundauctioncompoundauctionshellkeepmark']);

cmd('yieldshellkeep', 'Hunter guild hall yield-compound-auction-compound-auction shellkeep precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldshellkeep', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionshellkeeplaw', 'resonancecompoundauctioncompoundauctionshellkeepmark']);

cmd('panelshellkeep', 'Heir-war panel-compound-auction-compound-auction shellkeep precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelshellkeep', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'panelCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionshellkeeplaw', 'sunsetcompoundauctioncompoundauctionshellkeepmark']);
}
