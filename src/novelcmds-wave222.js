// Novel wave-222 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryblockhouse, claimblockhouse, ultimateblockhouse, endowmentblockhouse, releaseblockhouse, graduationblockhouse, dividendblockhouse, yieldblockhouse, panelblockhouse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave222(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 222: forgery blockhouses, claim blockhouses, ultimate
// blockhouses, endowment blockhouses, release blockhouses, graduation
// blockhouses, dividend blockhouses, yield blockhouses, panel blockhouses.
// compound-auction blockhouse precedents + buyback compounding,
// claim blockhouse precedents + dissent compounding, ultimate
// blockhouse precedents + lock compounding, endowment blockhouse
// precedents + forfeit compounding, release blockhouse
// precedents + reprieve compounding, graduation blockhouse
// precedents + royalty compounding, dividend blockhouse
// precedents + reunion compounding, yield blockhouse precedents
// + resonance compounding, panel blockhouse precedents + sunset
// All composed into wave 1–221 state: the blockhouse cites the
// on the wave-220 fascine skim pool by 15%; first-in-pair
// compounding marks that wave-220 fascine skim pool (+10%
// precedent pool. Blockhouse-suffixed law/mark aliases and
// counters complement wave 221's first-in-pair half,
// closing the blockhouse family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse-suffixed law/mark aliases
// 'blockhouse'/'blockhouses'/'sectblockhouse' stay free; plain

cmd('forgeryblockhouse', 'Provenance forgery-compound-auction-compound-auction blockhouse precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryblockhouse', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionblockhouselaw', 'buybackcompoundauctioncompoundauctionblockhousemark']);

cmd('claimblockhouse', 'Precedent claim-compound-auction-compound-auction blockhouse precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimblockhouse', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'claimCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionblockhouselaw', 'dissentcompoundauctioncompoundauctionblockhousemark']);

cmd('ultimateblockhouse', 'Raid ultimate-compound-auction-compound-auction blockhouse precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateblockhouse', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'lockCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionblockhouselaw', 'lockcompoundauctioncompoundauctionblockhousemark']);

cmd('endowmentblockhouse', 'Regent endowment-compound-auction-compound-auction blockhouse precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentblockhouse', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionblockhouselaw', 'forfeitcompoundauctioncompoundauctionblockhousemark']);

cmd('releaseblockhouse', 'Stable league release-compound-auction-compound-auction blockhouse precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseblockhouse', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionblockhouselaw', 'reprievecompoundauctioncompoundauctionblockhousemark']);

cmd('graduationblockhouse', 'Lineage graduation-compound-auction-compound-auction blockhouse precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationblockhouse', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionblockhouselaw', 'royaltycompoundauctioncompoundauctionblockhousemark']);

cmd('dividendblockhouse', 'Pet syndicate dividend-compound-auction-compound-auction blockhouse precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendblockhouse', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionblockhouselaw', 'reunioncompoundauctioncompoundauctionblockhousemark']);

cmd('yieldblockhouse', 'Hunter guild hall yield-compound-auction-compound-auction blockhouse precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldblockhouse', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionblockhouselaw', 'resonancecompoundauctioncompoundauctionblockhousemark']);

cmd('panelblockhouse', 'Heir-war panel-compound-auction-compound-auction blockhouse precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelblockhouse', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'panelCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionblockhouselaw', 'sunsetcompoundauctioncompoundauctionblockhousemark']);
}
