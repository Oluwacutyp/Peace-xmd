// Novel wave-220 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryfascine, claimfascine, ultimatefascine, endowmentfascine, releasefascine, graduationfascine, dividendfascine, yieldfascine, panelfascine.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave220(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 220: forgery fascines, claim fascines, ultimate
// fascines, endowment fascines, release fascines, graduation
// fascines, dividend fascines, yield fascines, panel fascines.
// Compound-auction-compound-auction fascine precedents /
// compound-auction fascine precedents + buyback compounding,
// claim fascine precedents + dissent compounding, ultimate
// fascine precedents + lock compounding, endowment fascine
// precedents + forfeit compounding, release fascine
// precedents + reprieve compounding, graduation fascine
// precedents + royalty compounding, dividend fascine
// precedents + reunion compounding, yield fascine precedents
// + resonance compounding, panel fascine precedents + sunset
// compounding.
// All composed into wave 1–219 state: the fascine cites the
// compound-auction-compound-auction law standing in the
// precedent pool the wave-34 charter auctions whole, paying
// the holder 5 and deepening the citer's next royalty claim
// on the wave-218 gabion skim pool by 15%; first-in-pair
// compounding marks that wave-218 gabion skim pool (+10%
// growth atop each new skim), and the royalty claim collects
// skim + citations and writes fresh law back into the
// precedent pool. Fascine-suffixed law/mark aliases and
// counters complement wave 219's first-in-pair half,
// closing the fascine family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine-suffixed law/mark aliases
// already route to the older commands. (Plain
// 'fascine'/'fascines'/'sectfascine' stay free; plain
// 'tablet' is already taken as an alias of .enlighten.)

cmd('forgeryfascine', 'Provenance forgery-compound-auction-compound-auction fascine precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryfascine', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionfascinelaw', 'buybackcompoundauctioncompoundauctionfascinemark']);

cmd('claimfascine', 'Precedent claim-compound-auction-compound-auction fascine precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimfascine', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'claimCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionfascinelaw', 'dissentcompoundauctioncompoundauctionfascinemark']);

cmd('ultimatefascine', 'Raid ultimate-compound-auction-compound-auction fascine precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatefascine', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'lockCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionfascinelaw', 'lockcompoundauctioncompoundauctionfascinemark']);

cmd('endowmentfascine', 'Regent endowment-compound-auction-compound-auction fascine precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentfascine', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionfascinelaw', 'forfeitcompoundauctioncompoundauctionfascinemark']);

cmd('releasefascine', 'Stable league release-compound-auction-compound-auction fascine precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasefascine', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionfascinelaw', 'reprievecompoundauctioncompoundauctionfascinemark']);

cmd('graduationfascine', 'Lineage graduation-compound-auction-compound-auction fascine precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationfascine', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionfascinelaw', 'royaltycompoundauctioncompoundauctionfascinemark']);

cmd('dividendfascine', 'Pet syndicate dividend-compound-auction-compound-auction fascine precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendfascine', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionfascinelaw', 'reunioncompoundauctioncompoundauctionfascinemark']);

cmd('yieldfascine', 'Hunter guild hall yield-compound-auction-compound-auction fascine precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldfascine', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionfascinelaw', 'resonancecompoundauctioncompoundauctionfascinemark']);

cmd('panelfascine', 'Heir-war panel-compound-auction-compound-auction fascine precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelfascine', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'panelCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionfascinelaw', 'sunsetcompoundauctioncompoundauctionfascinemark']);
}
