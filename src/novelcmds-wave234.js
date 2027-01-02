// Novel wave-234 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerypalanka, claimpalanka, ultimatepalanka, endowmentpalanka, releasepalanka, graduationpalanka, dividendpalanka, yieldpalanka, panelpalanka.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave234(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 234: forgery palankas, claim palankas, ultimate
// palankas, endowment palankas, release palankas, graduation
// palankas, dividend palankas, yield palankas, panel palankas.
// compound-auction palanka precedents + buyback compounding,
// claim palanka precedents + dissent compounding, ultimate
// palanka precedents + lock compounding, endowment palanka
// precedents + forfeit compounding, release palanka
// precedents + reprieve compounding, graduation palanka
// precedents + royalty compounding, dividend palanka
// precedents + reunion compounding, yield palanka precedents
// + resonance compounding, panel palanka precedents + sunset
// All composed into wave 1–233 state: the palanka cites the
// on the wave-232 fraise skim pool by 15%; first-in-pair
// compounding marks that wave-232 fraise skim pool (+10%
// precedent pool. Palanka-suffixed law/mark aliases and
// counters complement wave 233's first-in-pair half,
// closing the palanka family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka-suffixed law/mark aliases
// 'palanka'/'palankas'/'sectpalanka' stay free; plain

cmd('forgerypalanka', 'Provenance forgery-compound-auction-compound-auction palanka precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerypalanka', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'buybackCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionpalankalaw', 'buybackcompoundauctioncompoundauctionpalankamark']);

cmd('claimpalanka', 'Precedent claim-compound-auction-compound-auction palanka precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimpalanka', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'dissentCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'claimCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionpalankalaw', 'dissentcompoundauctioncompoundauctionpalankamark']);

cmd('ultimatepalanka', 'Raid ultimate-compound-auction-compound-auction palanka precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatepalanka', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'lockCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionpalankalaw', 'lockcompoundauctioncompoundauctionpalankamark']);

cmd('endowmentpalanka', 'Regent endowment-compound-auction-compound-auction palanka precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentpalanka', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionpalankalaw', 'forfeitcompoundauctioncompoundauctionpalankamark']);

cmd('releasepalanka', 'Stable league release-compound-auction-compound-auction palanka precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasepalanka', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'releaseCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionpalankalaw', 'reprievecompoundauctioncompoundauctionpalankamark']);

cmd('graduationpalanka', 'Lineage graduation-compound-auction-compound-auction palanka precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationpalanka', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'graduationCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionpalankalaw', 'royaltycompoundauctioncompoundauctionpalankamark']);

cmd('dividendpalanka', 'Pet syndicate dividend-compound-auction-compound-auction palanka precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendpalanka', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'reunionCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'dividendCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionpalankalaw', 'reunioncompoundauctioncompoundauctionpalankamark']);

cmd('yieldpalanka', 'Hunter guild hall yield-compound-auction-compound-auction palanka precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldpalanka', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'yieldCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionpalankalaw', 'resonancecompoundauctioncompoundauctionpalankamark']);

cmd('panelpalanka', 'Heir-war panel-compound-auction-compound-auction palanka precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelpalanka', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'panelCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionpalankalaw', 'sunsetcompoundauctioncompoundauctionpalankamark']);
}
