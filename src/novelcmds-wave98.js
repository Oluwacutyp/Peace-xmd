// Novel wave-98 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycrannog, claimcrannog, ultimatecrannog, endowmentcrannog, releasecrannog, graduationcrannog, dividendcrannog, yieldcrannog, panelcrannog.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave98(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 98: forgery crannogs, claim crannogs, ultimate
// crannogs, endowment crannogs, release crannogs, graduation
// crannogs, dividend crannogs, yield crannogs, panel crannogs.
// compound-auction crannog precedents + buyback compounding,
// claim crannog precedents + dissent compounding, ultimate
// crannog precedents + lock compounding, endowment crannog
// precedents + forfeit compounding, release crannog precedents
// + reprieve compounding, graduation crannog precedents +
// royalty compounding, dividend crannog precedents + reunion
// compounding, yield crannog precedents + resonance
// compounding, panel crannog precedents + sunset compounding.
// All composed into wave 1–97 state: the crannog cites the
// wave-96 rath skim pool by 15%), first-in-pair compounding
// marks that rath skim pool (+10% growth atop each new
// wave 96 rath skim pools. Crannog-suffixed law/mark aliases
// and counters complement wave 97's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath law/mark aliases already
// in the registry before wave 97 (plain 'tablet' already

cmd('forgerycrannog', 'Provenance forgery-compound-auction-compound-auction crannog precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycrannog', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncrannoglaw', 'buybackcompoundauctioncompoundauctioncrannogmark']);

cmd('claimcrannog', 'Precedent claim-compound-auction-compound-auction crannog precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcrannog', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'claimCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncrannoglaw', 'dissentcompoundauctioncompoundauctioncrannogmark']);

cmd('ultimatecrannog', 'Raid ultimate-compound-auction-compound-auction crannog precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecrannog', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'lockCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncrannoglaw', 'lockcompoundauctioncompoundauctioncrannogmark']);

cmd('endowmentcrannog', 'Regent endowment-compound-auction-compound-auction crannog precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcrannog', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncrannoglaw', 'forfeitcompoundauctioncompoundauctioncrannogmark']);

cmd('releasecrannog', 'Stable league release-compound-auction-compound-auction crannog precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecrannog', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncrannoglaw', 'reprievecompoundauctioncompoundauctioncrannogmark']);

cmd('graduationcrannog', 'Lineage graduation-compound-auction-compound-auction crannog precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcrannog', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncrannoglaw', 'royaltycompoundauctioncompoundauctioncrannogmark']);

cmd('dividendcrannog', 'Pet syndicate dividend-compound-auction-compound-auction crannog precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcrannog', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncrannoglaw', 'reunioncompoundauctioncompoundauctioncrannogmark']);

cmd('yieldcrannog', 'Hunter guild hall yield-compound-auction-compound-auction crannog precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcrannog', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncrannoglaw', 'resonancecompoundauctioncompoundauctioncrannogmark']);

cmd('panelcrannog', 'Heir-war panel-compound-auction-compound-auction crannog precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcrannog', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'panelCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncrannoglaw', 'sunsetcompoundauctioncompoundauctioncrannogmark']);
}
