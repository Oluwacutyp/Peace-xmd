// Novel wave-114 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybattlement, claimbattlement, ultimatebattlement, endowmentbattlement, releasebattlement, graduationbattlement, dividendbattlement, yieldbattlement, panelbattlement.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave114(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 114: forgery battlements, claim battlements, ultimate
// battlements, endowment battlements, release battlements,
// graduation battlements, dividend battlements, yield battlements,
// panel battlements.
// compound-auction battlement precedents + buyback compounding,
// claim battlement precedents + dissent compounding, ultimate
// battlement precedents + lock compounding, endowment battlement
// precedents + forfeit compounding, release battlement precedents
// + reprieve compounding, graduation battlement precedents +
// royalty compounding, dividend battlement precedents + reunion
// compounding, yield battlement precedents + resonance
// compounding, panel battlement precedents + sunset compounding.
// All composed into wave 1–113 state: the battlement cites the
// wave-112 portcullis skim pool by 15%), first-in-pair compounding
// marks that portcullis skim pool (+10% growth atop each new
// wave 112 portcullis skim pools. Battlement-suffixed law/mark aliases
// and counters complement wave 113's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement law/mark aliases already
// route to the older commands. Battlement-family names complement
// wave 113's first-in-pair half (plain 'tablet' already

cmd('forgerybattlement', 'Provenance forgery-compound-auction-compound-auction battlement precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybattlement', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbattlementlaw', 'buybackcompoundauctioncompoundauctionbattlementmark']);

cmd('claimbattlement', 'Precedent claim-compound-auction-compound-auction battlement precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbattlement', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'claimCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbattlementlaw', 'dissentcompoundauctioncompoundauctionbattlementmark']);

cmd('ultimatebattlement', 'Raid ultimate-compound-auction-compound-auction battlement precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebattlement', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'lockCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbattlementlaw', 'lockcompoundauctioncompoundauctionbattlementmark']);

cmd('endowmentbattlement', 'Regent endowment-compound-auction-compound-auction battlement precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbattlement', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbattlementlaw', 'forfeitcompoundauctioncompoundauctionbattlementmark']);

cmd('releasebattlement', 'Stable league release-compound-auction-compound-auction battlement precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebattlement', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbattlementlaw', 'reprievecompoundauctioncompoundauctionbattlementmark']);

cmd('graduationbattlement', 'Lineage graduation-compound-auction-compound-auction battlement precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbattlement', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbattlementlaw', 'royaltycompoundauctioncompoundauctionbattlementmark']);

cmd('dividendbattlement', 'Pet syndicate dividend-compound-auction-compound-auction battlement precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbattlement', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbattlementlaw', 'reunioncompoundauctioncompoundauctionbattlementmark']);

cmd('yieldbattlement', 'Hunter guild hall yield-compound-auction-compound-auction battlement precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbattlement', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbattlementlaw', 'resonancecompoundauctioncompoundauctionbattlementmark']);

cmd('panelbattlement', 'Heir-war panel-compound-auction-compound-auction battlement precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbattlement', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'panelCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbattlementlaw', 'sunsetcompoundauctioncompoundauctionbattlementmark']);
}
