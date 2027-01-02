// Novel wave-134 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryhornwork, claimhornwork, ultimatehornwork, endowmenthornwork, releasehornwork, graduationhornwork, dividendhornwork, yieldhornwork, panelhornwork.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave134(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 134: forgery hornworks, claim hornworks, ultimate
// hornworks, endowment hornworks, release hornworks, graduation
// hornworks, dividend hornworks, yield hornworks, panel hornworks.
// compound-auction hornwork precedents + buyback compounding,
// claim hornwork precedents + dissent compounding, ultimate
// hornwork precedents + lock compounding, endowment hornwork
// precedents + forfeit compounding, release hornwork precedents
// + reprieve compounding, graduation hornwork precedents +
// royalty compounding, dividend hornwork precedents + reunion
// compounding, yield hornwork precedents + resonance
// compounding, panel hornwork precedents + sunset compounding.
// All composed into wave 1–133 state: the hornwork cites the
// wave-132 barbette skim pool by 15%), first-in-pair compounding
// marks that hornwork skim pool (+10% growth atop each new
// wave-132 barbette skim pools. Hornwork-suffixed law/mark aliases
// and counters complement wave 133's first-in-pair half: the
// route to the older commands. Hornwork-family names complement
// wave 133's first-in-pair half (plain 'tablet' already

cmd('forgeryhornwork', 'Provenance forgery-compound-auction-compound-auction hornwork precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryhornwork', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'buybackCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionhornworklaw', 'buybackcompoundauctioncompoundauctionhornworkmark']);

cmd('claimhornwork', 'Precedent claim-compound-auction-compound-auction hornwork precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimhornwork', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'dissentCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'claimCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionhornworklaw', 'dissentcompoundauctioncompoundauctionhornworkmark']);

cmd('ultimatehornwork', 'Raid ultimate-compound-auction-compound-auction hornwork precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatehornwork', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'lockCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionhornworklaw', 'lockcompoundauctioncompoundauctionhornworkmark']);

cmd('endowmenthornwork', 'Regent endowment-compound-auction-compound-auction hornwork precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenthornwork', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionhornworklaw', 'forfeitcompoundauctioncompoundauctionhornworkmark']);

cmd('releasehornwork', 'Stable league release-compound-auction-compound-auction hornwork precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasehornwork', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'releaseCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionhornworklaw', 'reprievecompoundauctioncompoundauctionhornworkmark']);

cmd('graduationhornwork', 'Lineage graduation-compound-auction-compound-auction hornwork precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationhornwork', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'graduationCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionhornworklaw', 'royaltycompoundauctioncompoundauctionhornworkmark']);

cmd('dividendhornwork', 'Pet syndicate dividend-compound-auction-compound-auction hornwork precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendhornwork', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'reunionCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'dividendCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionhornworklaw', 'reunioncompoundauctioncompoundauctionhornworkmark']);

cmd('yieldhornwork', 'Hunter guild hall yield-compound-auction-compound-auction hornwork precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldhornwork', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'yieldCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionhornworklaw', 'resonancecompoundauctioncompoundauctionhornworkmark']);

cmd('panelhornwork', 'Heir-war panel-compound-auction-compound-auction hornwork precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelhornwork', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'panelCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionhornworklaw', 'sunsetcompoundauctioncompoundauctionhornworkmark']);
}
