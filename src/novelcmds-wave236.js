// Novel wave-236 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerytabor, claimtabor, ultimatetabor, endowmenttabor, releasetabor, graduationtabor, dividendtabor, yieldtabor, paneltabor.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave236(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 236: forgery tabors, claim tabors, ultimate
// tabors, endowment tabors, release tabors, graduation
// tabors, dividend tabors, yield tabors, panel tabors.
// compound-auction tabor precedents + buyback compounding,
// claim tabor precedents + dissent compounding, ultimate
// tabor precedents + lock compounding, endowment tabor
// precedents + forfeit compounding, release tabor
// precedents + reprieve compounding, graduation tabor
// precedents + royalty compounding, dividend tabor
// precedents + reunion compounding, yield tabor precedents
// + resonance compounding, panel tabor precedents + sunset
// All composed into wave 1–235 state: the tabor cites the
// on the wave-234 palanka skim pool by 15%; first-in-pair
// compounding marks that wave-234 palanka skim pool (+10%
// precedent pool. Tabor-suffixed law/mark aliases and
// counters complement wave 235's first-in-pair half,
// closing the tabor family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor-suffixed law/mark aliases
// 'tabor'/'tabors'/'secttabor' stay free; plain

cmd('forgerytabor', 'Provenance forgery-compound-auction-compound-auction tabor precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerytabor', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiontaborlaw', 'buybackcompoundauctioncompoundauctiontabormark']);

cmd('claimtabor', 'Precedent claim-compound-auction-compound-auction tabor precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimtabor', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'claimCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiontaborlaw', 'dissentcompoundauctioncompoundauctiontabormark']);

cmd('ultimatetabor', 'Raid ultimate-compound-auction-compound-auction tabor precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatetabor', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'lockCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiontaborlaw', 'lockcompoundauctioncompoundauctiontabormark']);

cmd('endowmenttabor', 'Regent endowment-compound-auction-compound-auction tabor precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenttabor', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiontaborlaw', 'forfeitcompoundauctioncompoundauctiontabormark']);

cmd('releasetabor', 'Stable league release-compound-auction-compound-auction tabor precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasetabor', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiontaborlaw', 'reprievecompoundauctioncompoundauctiontabormark']);

cmd('graduationtabor', 'Lineage graduation-compound-auction-compound-auction tabor precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationtabor', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiontaborlaw', 'royaltycompoundauctioncompoundauctiontabormark']);

cmd('dividendtabor', 'Pet syndicate dividend-compound-auction-compound-auction tabor precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendtabor', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiontaborlaw', 'reunioncompoundauctioncompoundauctiontabormark']);

cmd('yieldtabor', 'Hunter guild hall yield-compound-auction-compound-auction tabor precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldtabor', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiontaborlaw', 'resonancecompoundauctioncompoundauctiontabormark']);

cmd('paneltabor', 'Heir-war panel-compound-auction-compound-auction tabor precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneltabor', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'panelCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiontaborlaw', 'sunsetcompoundauctioncompoundauctiontabormark']);
}
