// Novel wave-170 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryberm, claimberm, ultimateberm, endowmentberm, releaseberm, graduationberm, dividendberm, yieldberm, panelberm.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave170(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 170: forgery berms, claim berms, ultimate
// berms, endowment berms, release berms, graduation
// berms, dividend berms, yield berms, panel berms.
// compound-auction berm precedents + buyback compounding,
// claim berm precedents + dissent compounding, ultimate
// berm precedents + lock compounding, endowment berm
// precedents + forfeit compounding, release berm precedents
// + reprieve compounding, graduation berm precedents +
// royalty compounding, dividend berm precedents + reunion
// compounding, yield berm precedents + resonance
// compounding, panel berm precedents + sunset compounding.
// All composed into wave 1–169 state: the berm cites the
// wave-168 ditch skim pool by 15%), first-in-pair compounding
// marks that ditch skim pool (+10% growth atop each new
// wave-168 ditch skim pools. Berm-suffixed law/mark aliases
// and counters complement wave 169's first-in-pair half: the
// route to the older commands. Berm-family names complement
// wave 169's first-in-pair half (plain 'tablet' already

cmd('forgeryberm', 'Provenance forgery-compound-auction-compound-auction berm precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryberm', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbermlaw', 'buybackcompoundauctioncompoundauctionbermmark']);

cmd('claimberm', 'Precedent claim-compound-auction-compound-auction berm precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimberm', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'claimCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbermlaw', 'dissentcompoundauctioncompoundauctionbermmark']);

cmd('ultimateberm', 'Raid ultimate-compound-auction-compound-auction berm precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateberm', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'lockCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbermlaw', 'lockcompoundauctioncompoundauctionbermmark']);

cmd('endowmentberm', 'Regent endowment-compound-auction-compound-auction berm precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentberm', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbermlaw', 'forfeitcompoundauctioncompoundauctionbermmark']);

cmd('releaseberm', 'Stable league release-compound-auction-compound-auction berm precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseberm', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbermlaw', 'reprievecompoundauctioncompoundauctionbermmark']);

cmd('graduationberm', 'Lineage graduation-compound-auction-compound-auction berm precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationberm', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbermlaw', 'royaltycompoundauctioncompoundauctionbermmark']);

cmd('dividendberm', 'Pet syndicate dividend-compound-auction-compound-auction berm precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendberm', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbermlaw', 'reunioncompoundauctioncompoundauctionbermmark']);

cmd('yieldberm', 'Hunter guild hall yield-compound-auction-compound-auction berm precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldberm', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbermlaw', 'resonancecompoundauctioncompoundauctionbermmark']);

cmd('panelberm', 'Heir-war panel-compound-auction-compound-auction berm precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelberm', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'panelCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbermlaw', 'sunsetcompoundauctioncompoundauctionbermmark']);
}
