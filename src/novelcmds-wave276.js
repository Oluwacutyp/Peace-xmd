// Novel wave-276 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerykeepfast, claimkeepfast, ultimatekeepfast, endowmentkeepfast, releasekeepfast, graduationkeepfast, dividendkeepfast, yieldkeepfast, panelkeepfast.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave276(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 276: forgery keepfasts, claim keepfasts,
// ultimate keepfasts, endowment keepfasts, release
// keepfasts, graduation keepfasts, dividend keepfasts,
// yield keepfasts, panel keepfasts.
// Compound-auction-compound-auction keepfast precedents +
// first-in-pair compounding: forgery keepfast precedents +
// buyback compounding, claim keepfast precedents + dissent
// compounding, ultimate keepfast precedents + lock
// compounding, endowment keepfast precedents + forfeit
// compounding, release keepfast precedents + reprieve
// compounding, graduation keepfast precedents + royalty
// compounding, dividend keepfast precedents + reunion
// compounding, yield keepfast precedents + resonance
// compounding, panel keepfast precedents + sunset
// compounding.
// All composed into wave 1–275 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-274 watchtower skim pool by
// 15%; first-in-pair compounding marks that watchtower skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-274 watchtower skim pools.
// Keepfast-suffixed law/mark aliases and counters complement
// wave 275's first-in-pair half, closing the keepfast
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast-suffixed
// law/mark aliases already route to the older commands.
// Plain 'keepfast'/'keepfasts'/'sectkeepfast' stay free.

cmd('forgerykeepfast', 'Provenance forgery-compound-auction-compound-auction keepfast precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerykeepfast', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'buybackCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionkeepfastlaw', 'buybackcompoundauctioncompoundauctionkeepfastmark']);

cmd('claimkeepfast', 'Precedent claim-compound-auction-compound-auction keepfast precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimkeepfast', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'dissentCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'claimCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionkeepfastlaw', 'dissentcompoundauctioncompoundauctionkeepfastmark']);

cmd('ultimatekeepfast', 'Raid ultimate-compound-auction-compound-auction keepfast precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatekeepfast', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'lockCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionkeepfastlaw', 'lockcompoundauctioncompoundauctionkeepfastmark']);

cmd('endowmentkeepfast', 'Regent endowment-compound-auction-compound-auction keepfast precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentkeepfast', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionkeepfastlaw', 'forfeitcompoundauctioncompoundauctionkeepfastmark']);

cmd('releasekeepfast', 'Stable league release-compound-auction-compound-auction keepfast precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasekeepfast', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'releaseCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionkeepfastlaw', 'reprievecompoundauctioncompoundauctionkeepfastmark']);

cmd('graduationkeepfast', 'Lineage graduation-compound-auction-compound-auction keepfast precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationkeepfast', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'graduationCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionkeepfastlaw', 'royaltycompoundauctioncompoundauctionkeepfastmark']);

cmd('dividendkeepfast', 'Pet syndicate dividend-compound-auction-compound-auction keepfast precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendkeepfast', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'reunionCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'dividendCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionkeepfastlaw', 'reunioncompoundauctioncompoundauctionkeepfastmark']);

cmd('yieldkeepfast', 'Hunter guild hall yield-compound-auction-compound-auction keepfast precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldkeepfast', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'yieldCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionkeepfastlaw', 'resonancecompoundauctioncompoundauctionkeepfastmark']);

cmd('panelkeepfast', 'Heir-war panel-compound-auction-compound-auction keepfast precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelkeepfast', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'panelCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionkeepfastlaw', 'sunsetcompoundauctioncompoundauctionkeepfastmark']);
}
