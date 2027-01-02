// Novel wave-186 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybatter, claimbatter, ultimatebatter, endowmentbatter, releasebatter, graduationbatter, dividendbatter, yieldbatter, panelbatter.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave186(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 186: forgery batters, claim batters, ultimate
// batters, endowment batters, release batters, graduation
// batters, dividend batters, yield batters, panel batters.
// compound-auction batter precedents + buyback compounding,
// claim batter precedents + dissent compounding, ultimate
// batter precedents + lock compounding, endowment batter
// precedents + forfeit compounding, release batter precedents
// + reprieve compounding, graduation batter precedents +
// royalty compounding, dividend batter precedents + reunion
// compounding, yield batter precedents + resonance
// compounding, panel batter precedents + sunset compounding.
// All composed into wave 1–185 state: the batter cites the
// wave-184 talus skim pool by 15%), first-in-pair compounding
// marks that talus skim pool (+10% growth atop each new
// wave-184 talus skim pools. Batter-suffixed law/mark aliases
// and counters complement wave 185's first-in-pair half: the
// route to the older commands. Batter-family names complement
// wave 185's first-in-pair half (plain 'tablet' already

cmd('forgerybatter', 'Provenance forgery-compound-auction-compound-auction batter precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybatter', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbatterlaw', 'buybackcompoundauctioncompoundauctionbattermark']);

cmd('claimbatter', 'Precedent claim-compound-auction-compound-auction batter precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbatter', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'claimCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbatterlaw', 'dissentcompoundauctioncompoundauctionbattermark']);

cmd('ultimatebatter', 'Raid ultimate-compound-auction-compound-auction batter precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebatter', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'lockCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbatterlaw', 'lockcompoundauctioncompoundauctionbattermark']);

cmd('endowmentbatter', 'Regent endowment-compound-auction-compound-auction batter precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbatter', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbatterlaw', 'forfeitcompoundauctioncompoundauctionbattermark']);

cmd('releasebatter', 'Stable league release-compound-auction-compound-auction batter precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebatter', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbatterlaw', 'reprievecompoundauctioncompoundauctionbattermark']);

cmd('graduationbatter', 'Lineage graduation-compound-auction-compound-auction batter precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbatter', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbatterlaw', 'royaltycompoundauctioncompoundauctionbattermark']);

cmd('dividendbatter', 'Pet syndicate dividend-compound-auction-compound-auction batter precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbatter', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbatterlaw', 'reunioncompoundauctioncompoundauctionbattermark']);

cmd('yieldbatter', 'Hunter guild hall yield-compound-auction-compound-auction batter precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbatter', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbatterlaw', 'resonancecompoundauctioncompoundauctionbattermark']);

cmd('panelbatter', 'Heir-war panel-compound-auction-compound-auction batter precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbatter', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'panelCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbatterlaw', 'sunsetcompoundauctioncompoundauctionbattermark']);
}
