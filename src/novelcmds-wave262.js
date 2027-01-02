// Novel wave-262 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerypeletower, claimpeletower, ultimatepeletower, endowmentpeletower, releasepeletower, graduationpeletower, dividendpeletower, yieldpeletower, panelpeletower.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave262(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 262: forgery peletowers, claim peletowers,
// ultimate peletowers, endowment peletowers, release
// peletowers, graduation peletowers, dividend peletowers,
// yield peletowers, panel peletowers.
// compound-auction peletower precedents + buyback compounding,
// claim peletower precedents + dissent compounding, ultimate
// peletower precedents + lock compounding, endowment peletower
// precedents + forfeit compounding, release peletower
// precedents + reprieve compounding, graduation peletower
// precedents + royalty compounding, dividend peletower
// precedents + reunion compounding, yield peletower precedents
// + resonance compounding, panel peletower precedents + sunset
// All composed into wave 1–261 state: the peletower cites the
// on the wave-260 towerhouse skim pool by 15%; first-in-pair
// compounding marks that wave-260 towerhouse skim pool (+10%
// precedent pool. Peletower-suffixed law/mark aliases and
// counters complement wave 261's first-in-pair half,
// closing the peletower family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower-suffixed law/mark aliases
// 'peletower'/'peletowers'/'sectpeletower' stay free; plain

cmd('forgerypeletower', 'Provenance forgery-compound-auction-compound-auction peletower precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerypeletower', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'buybackCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionpeletowerlaw', 'buybackcompoundauctioncompoundauctionpeletowermark']);

cmd('claimpeletower', 'Precedent claim-compound-auction-compound-auction peletower precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimpeletower', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'dissentCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'claimCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionpeletowerlaw', 'dissentcompoundauctioncompoundauctionpeletowermark']);

cmd('ultimatepeletower', 'Raid ultimate-compound-auction-compound-auction peletower precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatepeletower', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'lockCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionpeletowerlaw', 'lockcompoundauctioncompoundauctionpeletowermark']);

cmd('endowmentpeletower', 'Regent endowment-compound-auction-compound-auction peletower precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentpeletower', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionpeletowerlaw', 'forfeitcompoundauctioncompoundauctionpeletowermark']);

cmd('releasepeletower', 'Stable league release-compound-auction-compound-auction peletower precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasepeletower', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'releaseCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionpeletowerlaw', 'reprievecompoundauctioncompoundauctionpeletowermark']);

cmd('graduationpeletower', 'Lineage graduation-compound-auction-compound-auction peletower precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationpeletower', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'graduationCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionpeletowerlaw', 'royaltycompoundauctioncompoundauctionpeletowermark']);

cmd('dividendpeletower', 'Pet syndicate dividend-compound-auction-compound-auction peletower precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendpeletower', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'reunionCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'dividendCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionpeletowerlaw', 'reunioncompoundauctioncompoundauctionpeletowermark']);

cmd('yieldpeletower', 'Hunter guild hall yield-compound-auction-compound-auction peletower precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldpeletower', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'yieldCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionpeletowerlaw', 'resonancecompoundauctioncompoundauctionpeletowermark']);

cmd('panelpeletower', 'Heir-war panel-compound-auction-compound-auction peletower precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelpeletower', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'panelCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionpeletowerlaw', 'sunsetcompoundauctioncompoundauctionpeletowermark']);
}
