// Novel wave-86 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerysarsen, claimsarsen, ultimatesarsen, endowmentsarsen, releasesarsen, graduationsarsen, dividendsarsen, yieldsarsen, panelsarsen.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave86(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 86: forgery sarsens, claim sarsens, ultimate
// sarsens, endowment sarsens, release sarsens,
// graduation sarsens, dividend sarsens, yield sarsens,
// panel sarsens.
// compound-auction sarsen precedents + buyback compounding,
// claim sarsen precedents + dissent compounding, ultimate
// sarsen precedents + lock compounding, endowment sarsen
// precedents + forfeit compounding, release sarsen
// precedents + reprieve compounding, graduation sarsen
// precedents + royalty compounding, dividend sarsen
// precedents + reunion compounding, yield sarsen precedents
// + resonance compounding, panel sarsen precedents + sunset
// compounding.
// All composed into wave 1–85 state: the sarsen cites the
// wave-84 capstone skim pool by 15%), first-in-pair compounding
// marks that capstone skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 84
// counters complement wave 85's: the plain compound-auction-
// cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone law/mark aliases already route
// to the older commands. No sarsen-family name existed
// in the registry before wave 85 (plain 'tablet' already

cmd('forgerysarsen', 'Provenance forgery-compound-auction-compound-auction sarsen precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerysarsen', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionsarsenlaw', 'buybackcompoundauctioncompoundauctionsarsenmark']);

cmd('claimsarsen', 'Precedent claim-compound-auction-compound-auction sarsen precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimsarsen', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'claimCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionsarsenlaw', 'dissentcompoundauctioncompoundauctionsarsenmark']);

cmd('ultimatesarsen', 'Raid ultimate-compound-auction-compound-auction sarsen precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatesarsen', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'lockCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionsarsenlaw', 'lockcompoundauctioncompoundauctionsarsenmark']);

cmd('endowmentsarsen', 'Regent endowment-compound-auction-compound-auction sarsen precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentsarsen', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionsarsenlaw', 'forfeitcompoundauctioncompoundauctionsarsenmark']);

cmd('releasesarsen', 'Stable league release-compound-auction-compound-auction sarsen precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasesarsen', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionsarsenlaw', 'reprievecompoundauctioncompoundauctionsarsenmark']);

cmd('graduationsarsen', 'Lineage graduation-compound-auction-compound-auction sarsen precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationsarsen', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionsarsenlaw', 'royaltycompoundauctioncompoundauctionsarsenmark']);

cmd('dividendsarsen', 'Pet syndicate dividend-compound-auction-compound-auction sarsen precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendsarsen', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionsarsenlaw', 'reunioncompoundauctioncompoundauctionsarsenmark']);

cmd('yieldsarsen', 'Hunter guild hall yield-compound-auction-compound-auction sarsen precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldsarsen', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionsarsenlaw', 'resonancecompoundauctioncompoundauctionsarsenmark']);

cmd('panelsarsen', 'Heir-war panel-compound-auction-compound-auction sarsen precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelsarsen', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'panelCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionsarsenlaw', 'sunsetcompoundauctioncompoundauctionsarsenmark']);
}
