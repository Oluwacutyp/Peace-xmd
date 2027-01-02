// Novel wave-200 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerytraverse, claimtraverse, ultimatetraverse, endowmenttraverse, releasetraverse, graduationtraverse, dividendtraverse, yieldtraverse, paneltraverse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave200(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 200: forgery traverses, claim traverses, ultimate
// traverses, endowment traverses, release traverses, graduation
// traverses, dividend traverses, yield traverses, panel traverses.
// compound-auction traverse precedents + buyback compounding,
// claim traverse precedents + dissent compounding, ultimate
// traverse precedents + lock compounding, endowment traverse
// precedents + forfeit compounding, release traverse precedents
// + reprieve compounding, graduation traverse precedents +
// royalty compounding, dividend traverse precedents + reunion
// compounding, yield traverse precedents + resonance
// compounding, panel traverse precedents + sunset compounding.
// All composed into wave 1–199 state: the traverse cites the
// wave-198 salient skim pool by 15%), first-in-pair compounding
// marks that salient skim pool (+10% growth atop each new
// wave-198 salient skim pools. Traverse-suffixed law/mark aliases
// and counters complement wave 199's first-in-pair half: the
// route to the older commands. Traverse-family names complement
// wave 199's first-in-pair half (plain 'tablet' already

cmd('forgerytraverse', 'Provenance forgery-compound-auction-compound-auction traverse precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerytraverse', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiontraverselaw', 'buybackcompoundauctioncompoundauctiontraversemark']);

cmd('claimtraverse', 'Precedent claim-compound-auction-compound-auction traverse precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimtraverse', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'claimCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiontraverselaw', 'dissentcompoundauctioncompoundauctiontraversemark']);

cmd('ultimatetraverse', 'Raid ultimate-compound-auction-compound-auction traverse precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatetraverse', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'lockCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiontraverselaw', 'lockcompoundauctioncompoundauctiontraversemark']);

cmd('endowmenttraverse', 'Regent endowment-compound-auction-compound-auction traverse precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenttraverse', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiontraverselaw', 'forfeitcompoundauctioncompoundauctiontraversemark']);

cmd('releasetraverse', 'Stable league release-compound-auction-compound-auction traverse precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasetraverse', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiontraverselaw', 'reprievecompoundauctioncompoundauctiontraversemark']);

cmd('graduationtraverse', 'Lineage graduation-compound-auction-compound-auction traverse precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationtraverse', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiontraverselaw', 'royaltycompoundauctioncompoundauctiontraversemark']);

cmd('dividendtraverse', 'Pet syndicate dividend-compound-auction-compound-auction traverse precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendtraverse', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiontraverselaw', 'reunioncompoundauctioncompoundauctiontraversemark']);

cmd('yieldtraverse', 'Hunter guild hall yield-compound-auction-compound-auction traverse precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldtraverse', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiontraverselaw', 'resonancecompoundauctioncompoundauctiontraversemark']);

cmd('paneltraverse', 'Heir-war panel-compound-auction-compound-auction traverse precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneltraverse', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'panelCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiontraverselaw', 'sunsetcompoundauctioncompoundauctiontraversemark']);
}
