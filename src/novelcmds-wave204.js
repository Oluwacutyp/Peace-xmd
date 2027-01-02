// Novel wave-204 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerysallyport, claimsallyport, ultimatesallyport, endowmentsallyport, releasesallyport, graduationsallyport, dividendsallyport, yieldsallyport, panelsallyport.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave204(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 204: forgery sallyportes, claim sallyportes, ultimate
// sallyportes, endowment sallyportes, release sallyportes, graduation
// sallyportes, dividend sallyportes, yield sallyportes, panel sallyportes.
// compound-auction sallyport precedents + buyback compounding,
// claim sallyport precedents + dissent compounding, ultimate
// sallyport precedents + lock compounding, endowment sallyport
// precedents + forfeit compounding, release sallyport precedents
// + reprieve compounding, graduation sallyport precedents +
// royalty compounding, dividend sallyport precedents + reunion
// compounding, yield sallyport precedents + resonance
// compounding, panel sallyport precedents + sunset compounding.
// All composed into wave 1–203 state: the sallyport cites the
// wave-202 parados skim pool by 15%), first-in-pair compounding
// marks that parados skim pool (+10% growth atop each new
// wave-202 parados skim pools. Sallyport-suffixed law/mark aliases
// and counters complement wave 203's first-in-pair half: the
// route to the older commands. Sallyport-family names complement
// wave 203's first-in-pair half (plain 'tablet' already

cmd('forgerysallyport', 'Provenance forgery-compound-auction-compound-auction sallyport precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerysallyport', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'buybackCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionsallyportlaw', 'buybackcompoundauctioncompoundauctionsallyportmark']);

cmd('claimsallyport', 'Precedent claim-compound-auction-compound-auction sallyport precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimsallyport', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'dissentCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'claimCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionsallyportlaw', 'dissentcompoundauctioncompoundauctionsallyportmark']);

cmd('ultimatesallyport', 'Raid ultimate-compound-auction-compound-auction sallyport precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatesallyport', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'lockCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionsallyportlaw', 'lockcompoundauctioncompoundauctionsallyportmark']);

cmd('endowmentsallyport', 'Regent endowment-compound-auction-compound-auction sallyport precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentsallyport', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionsallyportlaw', 'forfeitcompoundauctioncompoundauctionsallyportmark']);

cmd('releasesallyport', 'Stable league release-compound-auction-compound-auction sallyport precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasesallyport', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'releaseCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionsallyportlaw', 'reprievecompoundauctioncompoundauctionsallyportmark']);

cmd('graduationsallyport', 'Lineage graduation-compound-auction-compound-auction sallyport precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationsallyport', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'graduationCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionsallyportlaw', 'royaltycompoundauctioncompoundauctionsallyportmark']);

cmd('dividendsallyport', 'Pet syndicate dividend-compound-auction-compound-auction sallyport precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendsallyport', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'reunionCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'dividendCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionsallyportlaw', 'reunioncompoundauctioncompoundauctionsallyportmark']);

cmd('yieldsallyport', 'Hunter guild hall yield-compound-auction-compound-auction sallyport precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldsallyport', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'yieldCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionsallyportlaw', 'resonancecompoundauctioncompoundauctionsallyportmark']);

cmd('panelsallyport', 'Heir-war panel-compound-auction-compound-auction sallyport precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelsallyport', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'panelCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionsallyportlaw', 'sunsetcompoundauctioncompoundauctionsallyportmark']);
}
