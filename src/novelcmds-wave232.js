// Novel wave-232 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryfraise, claimfraise, ultimatefraise, endowmentfraise, releasefraise, graduationfraise, dividendfraise, yieldfraise, panelfraise.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave232(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 232: forgery fraises, claim fraises, ultimate
// fraises, endowment fraises, release fraises, graduation
// fraises, dividend fraises, yield fraises, panel fraises.
// compound-auction fraise precedents + buyback compounding,
// claim fraise precedents + dissent compounding, ultimate
// fraise precedents + lock compounding, endowment fraise
// precedents + forfeit compounding, release fraise
// precedents + reprieve compounding, graduation fraise
// precedents + royalty compounding, dividend fraise
// precedents + reunion compounding, yield fraise precedents
// + resonance compounding, panel fraise precedents + sunset
// All composed into wave 1–231 state: the fraise cites the
// on the wave-230 chevauxdefrise skim pool by 15%; first-in-pair
// compounding marks that wave-230 chevauxdefrise skim pool (+10%
// precedent pool. Fraise-suffixed law/mark aliases and
// counters complement wave 231's first-in-pair half,
// closing the fraise family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise-suffixed law/mark aliases
// 'fraise'/'fraises'/'sectfraise' stay free; plain

cmd('forgeryfraise', 'Provenance forgery-compound-auction-compound-auction fraise precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryfraise', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionfraiselaw', 'buybackcompoundauctioncompoundauctionfraisemark']);

cmd('claimfraise', 'Precedent claim-compound-auction-compound-auction fraise precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimfraise', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'claimCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionfraiselaw', 'dissentcompoundauctioncompoundauctionfraisemark']);

cmd('ultimatefraise', 'Raid ultimate-compound-auction-compound-auction fraise precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatefraise', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'lockCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionfraiselaw', 'lockcompoundauctioncompoundauctionfraisemark']);

cmd('endowmentfraise', 'Regent endowment-compound-auction-compound-auction fraise precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentfraise', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionfraiselaw', 'forfeitcompoundauctioncompoundauctionfraisemark']);

cmd('releasefraise', 'Stable league release-compound-auction-compound-auction fraise precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasefraise', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionfraiselaw', 'reprievecompoundauctioncompoundauctionfraisemark']);

cmd('graduationfraise', 'Lineage graduation-compound-auction-compound-auction fraise precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationfraise', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionfraiselaw', 'royaltycompoundauctioncompoundauctionfraisemark']);

cmd('dividendfraise', 'Pet syndicate dividend-compound-auction-compound-auction fraise precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendfraise', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionfraiselaw', 'reunioncompoundauctioncompoundauctionfraisemark']);

cmd('yieldfraise', 'Hunter guild hall yield-compound-auction-compound-auction fraise precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldfraise', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionfraiselaw', 'resonancecompoundauctioncompoundauctionfraisemark']);

cmd('panelfraise', 'Heir-war panel-compound-auction-compound-auction fraise precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelfraise', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'panelCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionfraiselaw', 'sunsetcompoundauctioncompoundauctionfraisemark']);
}
