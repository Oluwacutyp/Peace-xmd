// Novel wave-240 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerylaager, claimlaager, ultimatelager, endowmentlaager, releaselaager, graduationlaager, dividendlaager, yieldlaager, panellaager.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave240(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 240: forgery laagers, claim laagers,
// ultimate laagers, endowment laagers, release
// laagers, graduation laagers, dividend laagers,
// yield laagers, panel laagers.
// compound-auction laager precedents + buyback compounding,
// claim laager precedents + dissent compounding, ultimate
// laager precedents + lock compounding, endowment laager
// precedents + forfeit compounding, release laager
// precedents + reprieve compounding, graduation laager
// precedents + royalty compounding, dividend laager
// precedents + reunion compounding, yield laager precedents
// + resonance compounding, panel laager precedents + sunset
// All composed into wave 1–239 state: the laager cites the
// on the wave-238 wagenburg skim pool by 15%; first-in-pair
// compounding marks that wave-238 wagenburg skim pool (+10%
// precedent pool. Laager-suffixed law/mark aliases and
// counters complement wave 239's first-in-pair half,
// closing the laager family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager-suffixed law/mark aliases
// 'laager'/'laagers'/'sectlaager' stay free; plain

cmd('forgerylaager', 'Provenance forgery-compound-auction-compound-auction laager precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerylaager', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'buybackCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionlaagerlaw', 'buybackcompoundauctioncompoundauctionlaagermark']);

cmd('claimlaager', 'Precedent claim-compound-auction-compound-auction laager precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimlaager', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'dissentCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'claimCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionlaagerlaw', 'dissentcompoundauctioncompoundauctionlaagermark']);

cmd('ultimatelager', 'Raid ultimate-compound-auction-compound-auction laager precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatelager', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'lockCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionlaagerlaw', 'lockcompoundauctioncompoundauctionlaagermark']);

cmd('endowmentlaager', 'Regent endowment-compound-auction-compound-auction laager precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentlaager', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionlaagerlaw', 'forfeitcompoundauctioncompoundauctionlaagermark']);

cmd('releaselaager', 'Stable league release-compound-auction-compound-auction laager precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaselaager', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'releaseCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionlaagerlaw', 'reprievecompoundauctioncompoundauctionlaagermark']);

cmd('graduationlaager', 'Lineage graduation-compound-auction-compound-auction laager precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationlaager', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'graduationCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionlaagerlaw', 'royaltycompoundauctioncompoundauctionlaagermark']);

cmd('dividendlaager', 'Pet syndicate dividend-compound-auction-compound-auction laager precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendlaager', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'reunionCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'dividendCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionlaagerlaw', 'reunioncompoundauctioncompoundauctionlaagermark']);

cmd('yieldlaager', 'Hunter guild hall yield-compound-auction-compound-auction laager precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldlaager', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'yieldCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionlaagerlaw', 'resonancecompoundauctioncompoundauctionlaagermark']);

cmd('panellaager', 'Heir-war panel-compound-auction-compound-auction laager precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panellaager', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'panelCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionlaagerlaw', 'sunsetcompoundauctioncompoundauctionlaagermark']);
}
