// Novel wave-250 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryoppidum, claimoppidum, ultimateoppidum, endowmentoppidum, releaseoppidum, graduationoppidum, dividendoppidum, yieldoppidum, paneloppidum.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave250(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 250: forgery oppidums, claim oppidums,
// ultimate oppidums, endowment oppidums, release
// oppidums, graduation oppidums, dividend oppidums,
// yield oppidums, panel oppidums.
// compound-auction oppidum precedents + buyback compounding,
// claim oppidum precedents + dissent compounding, ultimate
// oppidum precedents + lock compounding, endowment oppidum
// precedents + forfeit compounding, release oppidum
// precedents + reprieve compounding, graduation oppidum
// precedents + royalty compounding, dividend oppidum
// precedents + reunion compounding, yield oppidum precedents
// + resonance compounding, panel oppidum precedents + sunset
// All composed into wave 1–249 state: the oppidum cites the
// on the wave-248 hillfort skim pool by 15%; first-in-pair
// compounding marks that wave-248 hillfort skim pool (+10%
// precedent pool. Oppidum-suffixed law/mark aliases and
// counters complement wave 249's first-in-pair half,
// closing the oppidum family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum-suffixed law/mark aliases
// 'oppidum'/'oppidums'/'sectoppidum' stay free; plain

cmd('forgeryoppidum', 'Provenance forgery-compound-auction-compound-auction oppidum precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryoppidum', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'buybackCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionoppidumlaw', 'buybackcompoundauctioncompoundauctionoppidummark']);

cmd('claimoppidum', 'Precedent claim-compound-auction-compound-auction oppidum precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimoppidum', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'dissentCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'claimCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionoppidumlaw', 'dissentcompoundauctioncompoundauctionoppidummark']);

cmd('ultimateoppidum', 'Raid ultimate-compound-auction-compound-auction oppidum precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateoppidum', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'lockCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionoppidumlaw', 'lockcompoundauctioncompoundauctionoppidummark']);

cmd('endowmentoppidum', 'Regent endowment-compound-auction-compound-auction oppidum precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentoppidum', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionoppidumlaw', 'forfeitcompoundauctioncompoundauctionoppidummark']);

cmd('releaseoppidum', 'Stable league release-compound-auction-compound-auction oppidum precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseoppidum', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'releaseCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionoppidumlaw', 'reprievecompoundauctioncompoundauctionoppidummark']);

cmd('graduationoppidum', 'Lineage graduation-compound-auction-compound-auction oppidum precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationoppidum', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'graduationCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionoppidumlaw', 'royaltycompoundauctioncompoundauctionoppidummark']);

cmd('dividendoppidum', 'Pet syndicate dividend-compound-auction-compound-auction oppidum precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendoppidum', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'reunionCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'dividendCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionoppidumlaw', 'reunioncompoundauctioncompoundauctionoppidummark']);

cmd('yieldoppidum', 'Hunter guild hall yield-compound-auction-compound-auction oppidum precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldoppidum', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'yieldCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionoppidumlaw', 'resonancecompoundauctioncompoundauctionoppidummark']);

cmd('paneloppidum', 'Heir-war panel-compound-auction-compound-auction oppidum precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneloppidum', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'panelCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionoppidumlaw', 'sunsetcompoundauctioncompoundauctionoppidummark']);
}
