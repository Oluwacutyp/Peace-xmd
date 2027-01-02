// Novel wave-226 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryflank, claimflank, ultimateflank, endowmentflank, releaseflank, graduationflank, dividendflank, yieldflank, panelflank.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave226(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 226: forgery flanks, claim flanks, ultimate
// flanks, endowment flanks, release flanks, graduation
// flanks, dividend flanks, yield flanks, panel flanks.
// compound-auction flank precedents + buyback compounding,
// claim flank precedents + dissent compounding, ultimate
// flank precedents + lock compounding, endowment flank
// precedents + forfeit compounding, release flank
// precedents + reprieve compounding, graduation flank
// precedents + royalty compounding, dividend flank
// precedents + reunion compounding, yield flank precedents
// + resonance compounding, panel flank precedents + sunset
// All composed into wave 1–225 state: the flank cites the
// on the wave-224 citadel skim pool by 15%; first-in-pair
// compounding marks that wave-224 citadel skim pool (+10%
// precedent pool. Flank-suffixed law/mark aliases and
// counters complement wave 225's first-in-pair half,
// closing the flank family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank-suffixed law/mark aliases
// 'flank'/'flanks'/'sectflank' stay free; plain

cmd('forgeryflank', 'Provenance forgery-compound-auction-compound-auction flank precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryflank', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'buybackCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionflanklaw', 'buybackcompoundauctioncompoundauctionflankmark']);

cmd('claimflank', 'Precedent claim-compound-auction-compound-auction flank precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimflank', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'dissentCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'claimCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionflanklaw', 'dissentcompoundauctioncompoundauctionflankmark']);

cmd('ultimateflank', 'Raid ultimate-compound-auction-compound-auction flank precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateflank', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'lockCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionflanklaw', 'lockcompoundauctioncompoundauctionflankmark']);

cmd('endowmentflank', 'Regent endowment-compound-auction-compound-auction flank precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentflank', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionflanklaw', 'forfeitcompoundauctioncompoundauctionflankmark']);

cmd('releaseflank', 'Stable league release-compound-auction-compound-auction flank precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseflank', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'releaseCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionflanklaw', 'reprievecompoundauctioncompoundauctionflankmark']);

cmd('graduationflank', 'Lineage graduation-compound-auction-compound-auction flank precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationflank', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'graduationCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionflanklaw', 'royaltycompoundauctioncompoundauctionflankmark']);

cmd('dividendflank', 'Pet syndicate dividend-compound-auction-compound-auction flank precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendflank', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'reunionCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'dividendCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionflanklaw', 'reunioncompoundauctioncompoundauctionflankmark']);

cmd('yieldflank', 'Hunter guild hall yield-compound-auction-compound-auction flank precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldflank', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'yieldCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionflanklaw', 'resonancecompoundauctioncompoundauctionflankmark']);

cmd('panelflank', 'Heir-war panel-compound-auction-compound-auction flank precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelflank', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'panelCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionflanklaw', 'sunsetcompoundauctioncompoundauctionflankmark']);
}
