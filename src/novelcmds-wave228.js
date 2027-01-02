// Novel wave-228 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerygorge, claimgorge, ultimategorge, endowmentgorge, releasegorge, graduationgorge, dividendgorge, yieldgorge, panelgorge.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave228(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 228: forgery gorges, claim gorges, ultimate
// gorges, endowment gorges, release gorges, graduation
// gorges, dividend gorges, yield gorges, panel gorges.
// compound-auction gorge precedents + buyback compounding,
// claim gorge precedents + dissent compounding, ultimate
// gorge precedents + lock compounding, endowment gorge
// precedents + forfeit compounding, release gorge
// precedents + reprieve compounding, graduation gorge
// precedents + royalty compounding, dividend gorge
// precedents + reunion compounding, yield gorge precedents
// + resonance compounding, panel gorge precedents + sunset
// All composed into wave 1–227 state: the gorge cites the
// on the wave-226 flank skim pool by 15%; first-in-pair
// compounding marks that wave-226 flank skim pool (+10%
// precedent pool. Gorge-suffixed law/mark aliases and
// counters complement wave 227's first-in-pair half,
// closing the gorge family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge-suffixed law/mark aliases
// 'gorge'/'gorges'/'sectgorge' stay free; plain

cmd('forgerygorge', 'Provenance forgery-compound-auction-compound-auction gorge precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerygorge', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiongorgelaw', 'buybackcompoundauctioncompoundauctiongorgemark']);

cmd('claimgorge', 'Precedent claim-compound-auction-compound-auction gorge precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimgorge', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'claimCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiongorgelaw', 'dissentcompoundauctioncompoundauctiongorgemark']);

cmd('ultimategorge', 'Raid ultimate-compound-auction-compound-auction gorge precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimategorge', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'lockCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiongorgelaw', 'lockcompoundauctioncompoundauctiongorgemark']);

cmd('endowmentgorge', 'Regent endowment-compound-auction-compound-auction gorge precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentgorge', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiongorgelaw', 'forfeitcompoundauctioncompoundauctiongorgemark']);

cmd('releasegorge', 'Stable league release-compound-auction-compound-auction gorge precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasegorge', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiongorgelaw', 'reprievecompoundauctioncompoundauctiongorgemark']);

cmd('graduationgorge', 'Lineage graduation-compound-auction-compound-auction gorge precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationgorge', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiongorgelaw', 'royaltycompoundauctioncompoundauctiongorgemark']);

cmd('dividendgorge', 'Pet syndicate dividend-compound-auction-compound-auction gorge precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendgorge', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiongorgelaw', 'reunioncompoundauctioncompoundauctiongorgemark']);

cmd('yieldgorge', 'Hunter guild hall yield-compound-auction-compound-auction gorge precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldgorge', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiongorgelaw', 'resonancecompoundauctioncompoundauctiongorgemark']);

cmd('panelgorge', 'Heir-war panel-compound-auction-compound-auction gorge precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelgorge', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'panelCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiongorgelaw', 'sunsetcompoundauctioncompoundauctiongorgemark']);
}
