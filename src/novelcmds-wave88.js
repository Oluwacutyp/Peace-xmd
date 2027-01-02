// Novel wave-88 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerylintel, claimlintel, ultimatelintel, endowmentlintel, releaselintel, graduationlintel, dividendlintel, yieldlintel, panellintel.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave88(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 88: forgery lintels, claim lintels, ultimate
// lintels, endowment lintels, release lintels,
// graduation lintels, dividend lintels, yield lintels,
// panel lintels.
// compound-auction lintel precedents + buyback compounding,
// claim lintel precedents + dissent compounding, ultimate
// lintel precedents + lock compounding, endowment lintel
// precedents + forfeit compounding, release lintel
// precedents + reprieve compounding, graduation lintel
// precedents + royalty compounding, dividend lintel
// precedents + reunion compounding, yield lintel precedents
// + resonance compounding, panel lintel precedents + sunset
// compounding.
// All composed into wave 1–87 state: the lintel cites the
// wave-86 sarsen skim pool by 15%), first-in-pair compounding
// marks that sarsen skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 86
// counters complement wave 87's: the plain compound-auction-
// cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen law/mark aliases already route
// to the older commands. No lintel-family name existed
// in the registry before wave 87 (plain 'tablet' already

cmd('forgerylintel', 'Provenance forgery-compound-auction-compound-auction lintel precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerylintel', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionlintellaw', 'buybackcompoundauctioncompoundauctionlintelmark']);

cmd('claimlintel', 'Precedent claim-compound-auction-compound-auction lintel precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimlintel', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'claimCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionlintellaw', 'dissentcompoundauctioncompoundauctionlintelmark']);

cmd('ultimatelintel', 'Raid ultimate-compound-auction-compound-auction lintel precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatelintel', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'lockCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionlintellaw', 'lockcompoundauctioncompoundauctionlintelmark']);

cmd('endowmentlintel', 'Regent endowment-compound-auction-compound-auction lintel precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentlintel', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionlintellaw', 'forfeitcompoundauctioncompoundauctionlintelmark']);

cmd('releaselintel', 'Stable league release-compound-auction-compound-auction lintel precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaselintel', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionlintellaw', 'reprievecompoundauctioncompoundauctionlintelmark']);

cmd('graduationlintel', 'Lineage graduation-compound-auction-compound-auction lintel precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationlintel', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionlintellaw', 'royaltycompoundauctioncompoundauctionlintelmark']);

cmd('dividendlintel', 'Pet syndicate dividend-compound-auction-compound-auction lintel precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendlintel', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionlintellaw', 'reunioncompoundauctioncompoundauctionlintelmark']);

cmd('yieldlintel', 'Hunter guild hall yield-compound-auction-compound-auction lintel precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldlintel', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionlintellaw', 'resonancecompoundauctioncompoundauctionlintelmark']);

cmd('panellintel', 'Heir-war panel-compound-auction-compound-auction lintel precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panellintel', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionLintelMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionLintelRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LINTEL', precedentCounter: 'panelCompoundAuctionCompoundAuctionLintelPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_LINTEL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionlintellaw', 'sunsetcompoundauctioncompoundauctionlintelmark']);
}
