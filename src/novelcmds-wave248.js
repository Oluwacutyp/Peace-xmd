// Novel wave-248 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryhillfort, claimhillfort, ultimatehillfort, endowmenthillfort, releasehillfort, graduationhillfort, dividendhillfort, yieldhillfort, panelhillfort.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave248(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 248: forgery hillforts, claim hillforts,
// ultimate hillforts, endowment hillforts, release
// hillforts, graduation hillforts, dividend hillforts,
// yield hillforts, panel hillforts.
// compound-auction hillfort precedents + buyback compounding,
// claim hillfort precedents + dissent compounding, ultimate
// hillfort precedents + lock compounding, endowment hillfort
// precedents + forfeit compounding, release hillfort
// precedents + reprieve compounding, graduation hillfort
// precedents + royalty compounding, dividend hillfort
// precedents + reunion compounding, yield hillfort precedents
// + resonance compounding, panel hillfort precedents + sunset
// All composed into wave 1–247 state: the hillfort cites the
// on the wave-246 kraal skim pool by 15%; first-in-pair
// compounding marks that wave-246 kraal skim pool (+10%
// precedent pool. Hillfort-suffixed law/mark aliases and
// counters complement wave 247's first-in-pair half,
// closing the hillfort family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort-suffixed law/mark aliases
// 'hillfort'/'hillforts'/'secthillfort' stay free; plain

cmd('forgeryhillfort', 'Provenance forgery-compound-auction-compound-auction hillfort precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryhillfort', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'buybackCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionhillfortlaw', 'buybackcompoundauctioncompoundauctionhillfortmark']);

cmd('claimhillfort', 'Precedent claim-compound-auction-compound-auction hillfort precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimhillfort', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'dissentCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'claimCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionhillfortlaw', 'dissentcompoundauctioncompoundauctionhillfortmark']);

cmd('ultimatehillfort', 'Raid ultimate-compound-auction-compound-auction hillfort precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatehillfort', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'lockCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionhillfortlaw', 'lockcompoundauctioncompoundauctionhillfortmark']);

cmd('endowmenthillfort', 'Regent endowment-compound-auction-compound-auction hillfort precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenthillfort', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionhillfortlaw', 'forfeitcompoundauctioncompoundauctionhillfortmark']);

cmd('releasehillfort', 'Stable league release-compound-auction-compound-auction hillfort precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasehillfort', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'releaseCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionhillfortlaw', 'reprievecompoundauctioncompoundauctionhillfortmark']);

cmd('graduationhillfort', 'Lineage graduation-compound-auction-compound-auction hillfort precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationhillfort', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'graduationCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionhillfortlaw', 'royaltycompoundauctioncompoundauctionhillfortmark']);

cmd('dividendhillfort', 'Pet syndicate dividend-compound-auction-compound-auction hillfort precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendhillfort', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'reunionCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'dividendCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionhillfortlaw', 'reunioncompoundauctioncompoundauctionhillfortmark']);

cmd('yieldhillfort', 'Hunter guild hall yield-compound-auction-compound-auction hillfort precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldhillfort', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'yieldCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionhillfortlaw', 'resonancecompoundauctioncompoundauctionhillfortmark']);

cmd('panelhillfort', 'Heir-war panel-compound-auction-compound-auction hillfort precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelhillfort', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'panelCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionhillfortlaw', 'sunsetcompoundauctioncompoundauctionhillfortmark']);
}
