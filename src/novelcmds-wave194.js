// Novel wave-194 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryfosse, claimfosse, ultimatefosse, endowmentfosse, releasefosse, graduationfosse, dividendfosse, yieldfosse, panelfosse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave194(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 194: forgery fosses, claim fosses, ultimate
// fosses, endowment fosses, release fosses, graduation
// fosses, dividend fosses, yield fosses, panel fosses.
// compound-auction fosse precedents + buyback compounding,
// claim fosse precedents + dissent compounding, ultimate
// fosse precedents + lock compounding, endowment fosse
// precedents + forfeit compounding, release fosse precedents
// + reprieve compounding, graduation fosse precedents +
// royalty compounding, dividend fosse precedents + reunion
// compounding, yield fosse precedents + resonance
// compounding, panel fosse precedents + sunset compounding.
// All composed into wave 1–193 state: the fosse cites the
// wave-192 moat skim pool by 15%), first-in-pair compounding
// marks that moat skim pool (+10% growth atop each new
// wave-192 moat skim pools. Fosse-suffixed law/mark aliases
// and counters complement wave 193's first-in-pair half: the
// route to the older commands. Fosse-family names complement
// wave 193's first-in-pair half (plain 'tablet' already

cmd('forgeryfosse', 'Provenance forgery-compound-auction-compound-auction fosse precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryfosse', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionfosselaw', 'buybackcompoundauctioncompoundauctionfossemark']);

cmd('claimfosse', 'Precedent claim-compound-auction-compound-auction fosse precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimfosse', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'claimCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionfosselaw', 'dissentcompoundauctioncompoundauctionfossemark']);

cmd('ultimatefosse', 'Raid ultimate-compound-auction-compound-auction fosse precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatefosse', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'lockCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionfosselaw', 'lockcompoundauctioncompoundauctionfossemark']);

cmd('endowmentfosse', 'Regent endowment-compound-auction-compound-auction fosse precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentfosse', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionfosselaw', 'forfeitcompoundauctioncompoundauctionfossemark']);

cmd('releasefosse', 'Stable league release-compound-auction-compound-auction fosse precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasefosse', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionfosselaw', 'reprievecompoundauctioncompoundauctionfossemark']);

cmd('graduationfosse', 'Lineage graduation-compound-auction-compound-auction fosse precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationfosse', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionfosselaw', 'royaltycompoundauctioncompoundauctionfossemark']);

cmd('dividendfosse', 'Pet syndicate dividend-compound-auction-compound-auction fosse precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendfosse', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionfosselaw', 'reunioncompoundauctioncompoundauctionfossemark']);

cmd('yieldfosse', 'Hunter guild hall yield-compound-auction-compound-auction fosse precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldfosse', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionfosselaw', 'resonancecompoundauctioncompoundauctionfossemark']);

cmd('panelfosse', 'Heir-war panel-compound-auction-compound-auction fosse precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelfosse', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'panelCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionfosselaw', 'sunsetcompoundauctioncompoundauctionfossemark']);
}
