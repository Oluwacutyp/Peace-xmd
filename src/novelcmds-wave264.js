// Novel wave-264 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryfortalice, claimfortalice, ultimatefortalice, endowmentfortalice, releasefortalice, graduationfortalice, dividendfortalice, yieldfortalice, panelfortalice.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave264(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 264: forgery fortalices, claim fortalices,
// ultimate fortalices, endowment fortalices, release
// fortalices, graduation fortalices, dividend fortalices,
// yield fortalices, panel fortalices.
// compound-auction fortalice precedents + buyback compounding,
// claim fortalice precedents + dissent compounding, ultimate
// fortalice precedents + lock compounding, endowment fortalice
// precedents + forfeit compounding, release fortalice
// precedents + reprieve compounding, graduation fortalice
// precedents + royalty compounding, dividend fortalice
// precedents + reunion compounding, yield fortalice precedents
// + resonance compounding, panel fortalice precedents + sunset
// All composed into wave 1–263 state: the fortalice cites the
// on the wave-262 peletower skim pool by 15%; first-in-pair
// compounding marks that wave-262 peletower skim pool (+10%
// precedent pool. Fortalice-suffixed law/mark aliases and
// counters complement wave 263's first-in-pair half,
// closing the fortalice family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice-suffixed law/mark aliases
// 'fortalice'/'fortalices'/'sectfortalice' stay free; plain

cmd('forgeryfortalice', 'Provenance forgery-compound-auction-compound-auction fortalice precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryfortalice', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionfortalicelaw', 'buybackcompoundauctioncompoundauctionfortalicemark']);

cmd('claimfortalice', 'Precedent claim-compound-auction-compound-auction fortalice precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimfortalice', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'claimCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionfortalicelaw', 'dissentcompoundauctioncompoundauctionfortalicemark']);

cmd('ultimatefortalice', 'Raid ultimate-compound-auction-compound-auction fortalice precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatefortalice', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'lockCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionfortalicelaw', 'lockcompoundauctioncompoundauctionfortalicemark']);

cmd('endowmentfortalice', 'Regent endowment-compound-auction-compound-auction fortalice precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentfortalice', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionfortalicelaw', 'forfeitcompoundauctioncompoundauctionfortalicemark']);

cmd('releasefortalice', 'Stable league release-compound-auction-compound-auction fortalice precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasefortalice', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionfortalicelaw', 'reprievecompoundauctioncompoundauctionfortalicemark']);

cmd('graduationfortalice', 'Lineage graduation-compound-auction-compound-auction fortalice precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationfortalice', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionfortalicelaw', 'royaltycompoundauctioncompoundauctionfortalicemark']);

cmd('dividendfortalice', 'Pet syndicate dividend-compound-auction-compound-auction fortalice precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendfortalice', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionfortalicelaw', 'reunioncompoundauctioncompoundauctionfortalicemark']);

cmd('yieldfortalice', 'Hunter guild hall yield-compound-auction-compound-auction fortalice precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldfortalice', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionfortalicelaw', 'resonancecompoundauctioncompoundauctionfortalicemark']);

cmd('panelfortalice', 'Heir-war panel-compound-auction-compound-auction fortalice precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelfortalice', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'panelCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionfortalicelaw', 'sunsetcompoundauctioncompoundauctionfortalicemark']);
}
