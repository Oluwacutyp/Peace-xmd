// Novel wave-246 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerykraal, claimkraal, ultimatekraal, endowmentkraal, releasekraal, graduationkraal, dividendkraal, yieldkraal, panelkraal.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave246(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 246: forgery kraals, claim kraals,
// ultimate kraals, endowment kraals, release
// kraals, graduation kraals, dividend kraals,
// yield kraals, panel kraals.
// compound-auction kraal precedents + buyback compounding,
// claim kraal precedents + dissent compounding, ultimate
// kraal precedents + lock compounding, endowment kraal
// precedents + forfeit compounding, release kraal
// precedents + reprieve compounding, graduation kraal
// precedents + royalty compounding, dividend kraal
// precedents + reunion compounding, yield kraal precedents
// + resonance compounding, panel kraal precedents + sunset
// All composed into wave 1–245 state: the kraal cites the
// on the wave-244 boma skim pool by 15%; first-in-pair
// compounding marks that wave-244 boma skim pool (+10%
// precedent pool. Kraal-suffixed law/mark aliases and
// counters complement wave 245's first-in-pair half,
// closing the kraal family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal-suffixed law/mark aliases
// 'kraal'/'kraals'/'sectkraal' stay free; plain

cmd('forgerykraal', 'Provenance forgery-compound-auction-compound-auction kraal precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerykraal', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionkraallaw', 'buybackcompoundauctioncompoundauctionkraalmark']);

cmd('claimkraal', 'Precedent claim-compound-auction-compound-auction kraal precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimkraal', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'claimCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionkraallaw', 'dissentcompoundauctioncompoundauctionkraalmark']);

cmd('ultimatekraal', 'Raid ultimate-compound-auction-compound-auction kraal precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatekraal', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'lockCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionkraallaw', 'lockcompoundauctioncompoundauctionkraalmark']);

cmd('endowmentkraal', 'Regent endowment-compound-auction-compound-auction kraal precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentkraal', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionkraallaw', 'forfeitcompoundauctioncompoundauctionkraalmark']);

cmd('releasekraal', 'Stable league release-compound-auction-compound-auction kraal precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasekraal', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionkraallaw', 'reprievecompoundauctioncompoundauctionkraalmark']);

cmd('graduationkraal', 'Lineage graduation-compound-auction-compound-auction kraal precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationkraal', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionkraallaw', 'royaltycompoundauctioncompoundauctionkraalmark']);

cmd('dividendkraal', 'Pet syndicate dividend-compound-auction-compound-auction kraal precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendkraal', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionkraallaw', 'reunioncompoundauctioncompoundauctionkraalmark']);

cmd('yieldkraal', 'Hunter guild hall yield-compound-auction-compound-auction kraal precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldkraal', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionkraallaw', 'resonancecompoundauctioncompoundauctionkraalmark']);

cmd('panelkraal', 'Heir-war panel-compound-auction-compound-auction kraal precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelkraal', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'panelCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionkraallaw', 'sunsetcompoundauctioncompoundauctionkraalmark']);
}
