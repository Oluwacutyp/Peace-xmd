// Novel wave-198 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerysalient, claimsalient, ultimatesalient, endowmentsalient, releasesalient, graduationsalient, dividendsalient, yieldsalient, panelsalient.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave198(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 198: forgery salients, claim salients, ultimate
// salients, endowment salients, release salients, graduation
// salients, dividend salients, yield salients, panel salients.
// compound-auction salient precedents + buyback compounding,
// claim salient precedents + dissent compounding, ultimate
// salient precedents + lock compounding, endowment salient
// precedents + forfeit compounding, release salient precedents
// + reprieve compounding, graduation salient precedents +
// royalty compounding, dividend salient precedents + reunion
// compounding, yield salient precedents + resonance
// compounding, panel salient precedents + sunset compounding.
// All composed into wave 1–197 state: the salient cites the
// wave-196 escarp skim pool by 15%), first-in-pair compounding
// marks that escarp skim pool (+10% growth atop each new
// wave-196 escarp skim pools. Salient-suffixed law/mark aliases
// and counters complement wave 197's first-in-pair half: the
// route to the older commands. Salient-family names complement
// wave 197's first-in-pair half (plain 'tablet' already

cmd('forgerysalient', 'Provenance forgery-compound-auction-compound-auction salient precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerysalient', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'buybackCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionsalientlaw', 'buybackcompoundauctioncompoundauctionsalientmark']);

cmd('claimsalient', 'Precedent claim-compound-auction-compound-auction salient precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimsalient', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'dissentCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'claimCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionsalientlaw', 'dissentcompoundauctioncompoundauctionsalientmark']);

cmd('ultimatesalient', 'Raid ultimate-compound-auction-compound-auction salient precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatesalient', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'lockCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionsalientlaw', 'lockcompoundauctioncompoundauctionsalientmark']);

cmd('endowmentsalient', 'Regent endowment-compound-auction-compound-auction salient precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentsalient', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionsalientlaw', 'forfeitcompoundauctioncompoundauctionsalientmark']);

cmd('releasesalient', 'Stable league release-compound-auction-compound-auction salient precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasesalient', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'releaseCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionsalientlaw', 'reprievecompoundauctioncompoundauctionsalientmark']);

cmd('graduationsalient', 'Lineage graduation-compound-auction-compound-auction salient precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationsalient', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'graduationCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionsalientlaw', 'royaltycompoundauctioncompoundauctionsalientmark']);

cmd('dividendsalient', 'Pet syndicate dividend-compound-auction-compound-auction salient precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendsalient', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'reunionCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'dividendCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionsalientlaw', 'reunioncompoundauctioncompoundauctionsalientmark']);

cmd('yieldsalient', 'Hunter guild hall yield-compound-auction-compound-auction salient precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldsalient', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'yieldCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionsalientlaw', 'resonancecompoundauctioncompoundauctionsalientmark']);

cmd('panelsalient', 'Heir-war panel-compound-auction-compound-auction salient precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelsalient', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'panelCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionsalientlaw', 'sunsetcompoundauctioncompoundauctionsalientmark']);
}
