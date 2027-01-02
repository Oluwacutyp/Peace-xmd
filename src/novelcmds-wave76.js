// Novel wave-76 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybarrow, claimbarrow, ultimatebarrow, endowmentbarrow, releasebarrow, graduationbarrow, dividendbarrow, yieldbarrow, panelbarrow.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave76(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 76: forgery barrows, claim barrows, ultimate
// barrows, endowment barrows, release barrows,
// graduation barrows, dividend barrows, yield barrows,
// panel barrows.
// compound-auction barrow precedents + buyback compounding,
// claim barrow precedents + dissent compounding, ultimate
// barrow precedents + lock compounding, endowment barrow
// precedents + forfeit compounding, release barrow
// precedents + reprieve compounding, graduation barrow
// precedents + royalty compounding, dividend barrow
// precedents + reunion compounding, yield barrow precedents
// + resonance compounding, panel barrow precedents + sunset
// compounding.
// All composed into wave 1–75 state: the barrow cites the
// wave-74 henge skim pool by 15%), first-in-pair compounding
// marks that henge skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 74
// counters complement wave 75's: the plain compound-auction-
// cromlech/cairn/trilithon/henge law/mark aliases already route
// to the older commands. No barrow-family name existed
// in the registry before wave 75 (plain 'tablet' already

cmd('forgerybarrow', 'Provenance forgery-compound-auction-compound-auction barrow precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybarrow', icon: '👑🏺🪦💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbarrowlaw', 'buybackcompoundauctioncompoundauctionbarrowmark']);

cmd('claimbarrow', 'Precedent claim-compound-auction-compound-auction barrow precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbarrow', icon: '👑⚖️⛓️📈💎🪦🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'claimCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbarrowlaw', 'dissentcompoundauctioncompoundauctionbarrowmark']);

cmd('ultimatebarrow', 'Raid ultimate-compound-auction-compound-auction barrow precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebarrow', icon: '🏷️🌕🔒💥🔨🪦', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'lockCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbarrowlaw', 'lockcompoundauctioncompoundauctionbarrowmark']);

cmd('endowmentbarrow', 'Regent endowment-compound-auction-compound-auction barrow precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbarrow', icon: '🏛️👑⚖️🔨🪦💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbarrowlaw', 'forfeitcompoundauctioncompoundauctionbarrowmark']);

cmd('releasebarrow', 'Stable league release-compound-auction-compound-auction barrow precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebarrow', icon: '🐎⬆️🕊️🔨💎🪦', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbarrowlaw', 'reprievecompoundauctioncompoundauctionbarrowmark']);

cmd('graduationbarrow', 'Lineage graduation-compound-auction-compound-auction barrow precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbarrow', icon: '💉🎓🪦🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbarrowlaw', 'royaltycompoundauctioncompoundauctionbarrowmark']);

cmd('dividendbarrow', 'Pet syndicate dividend-compound-auction-compound-auction barrow precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbarrow', icon: '🐾🤝🪑🔨💎🪦', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbarrowlaw', 'reunioncompoundauctioncompoundauctionbarrowmark']);

cmd('yieldbarrow', 'Hunter guild hall yield-compound-auction-compound-auction barrow precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbarrow', icon: '🎯🏛️👑🎼🔔🪦🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbarrowlaw', 'resonancecompoundauctioncompoundauctionbarrowmark']);

cmd('panelbarrow', 'Heir-war panel-compound-auction-compound-auction barrow precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbarrow', icon: '🕊️🔏🪦💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBarrowMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBarrowRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARROW', precedentCounter: 'panelCompoundAuctionCompoundAuctionBarrowPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BARROW_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbarrowlaw', 'sunsetcompoundauctioncompoundauctionbarrowmark']);
}
