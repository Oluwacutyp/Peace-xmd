// Novel wave-272 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerygatehouse, claimgatehouse, ultimategatehouse, endowmentgatehouse, releasegatehouse, graduationgatehouse, dividendgatehouse, yieldgatehouse, panelgatehouse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave272(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 272: forgery gatehouses, claim gatehouses,
// ultimate gatehouses, endowment gatehouses, release
// gatehouses, graduation gatehouses, dividend gatehouses,
// yield gatehouses, panel gatehouses.
// Compound-auction-compound-auction gatehouse precedents +
// first-in-pair compounding: forgery gatehouse precedents +
// buyback compounding, claim gatehouse precedents + dissent
// compounding, ultimate gatehouse precedents + lock
// compounding, endowment gatehouse precedents + forfeit
// compounding, release gatehouse precedents + reprieve
// compounding, graduation gatehouse precedents + royalty
// compounding, dividend gatehouse precedents + reunion
// compounding, yield gatehouse precedents + resonance
// compounding, panel gatehouse precedents + sunset
// compounding.
// All composed into wave 1–271 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-270 fortkeep skim pool by
// 15%; first-in-pair compounding marks that fortkeep skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-270 fortkeep skim pools.
// Gatehouse-suffixed law/mark aliases and counters complement
// wave 271's first-in-pair half, closing the gatehouse
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse-suffixed
// law/mark aliases already route to the older commands.
// Plain 'gatehouse'/'gatehouses'/'sectgatehouse' stay free.

cmd('forgerygatehouse', 'Provenance forgery-compound-auction-compound-auction gatehouse precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerygatehouse', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiongatehouselaw', 'buybackcompoundauctioncompoundauctiongatehousemark']);

cmd('claimgatehouse', 'Precedent claim-compound-auction-compound-auction gatehouse precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimgatehouse', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'claimCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiongatehouselaw', 'dissentcompoundauctioncompoundauctiongatehousemark']);

cmd('ultimategatehouse', 'Raid ultimate-compound-auction-compound-auction gatehouse precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimategatehouse', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'lockCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiongatehouselaw', 'lockcompoundauctioncompoundauctiongatehousemark']);

cmd('endowmentgatehouse', 'Regent endowment-compound-auction-compound-auction gatehouse precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentgatehouse', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiongatehouselaw', 'forfeitcompoundauctioncompoundauctiongatehousemark']);

cmd('releasegatehouse', 'Stable league release-compound-auction-compound-auction gatehouse precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasegatehouse', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiongatehouselaw', 'reprievecompoundauctioncompoundauctiongatehousemark']);

cmd('graduationgatehouse', 'Lineage graduation-compound-auction-compound-auction gatehouse precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationgatehouse', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiongatehouselaw', 'royaltycompoundauctioncompoundauctiongatehousemark']);

cmd('dividendgatehouse', 'Pet syndicate dividend-compound-auction-compound-auction gatehouse precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendgatehouse', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiongatehouselaw', 'reunioncompoundauctioncompoundauctiongatehousemark']);

cmd('yieldgatehouse', 'Hunter guild hall yield-compound-auction-compound-auction gatehouse precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldgatehouse', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiongatehouselaw', 'resonancecompoundauctioncompoundauctiongatehousemark']);

cmd('panelgatehouse', 'Heir-war panel-compound-auction-compound-auction gatehouse precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelgatehouse', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'panelCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiongatehouselaw', 'sunsetcompoundauctioncompoundauctiongatehousemark']);
}
