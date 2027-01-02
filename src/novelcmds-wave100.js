// Novel wave-100 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerymotte, claimmotte, ultimatemotte, endowmentmotte, releasemotte, graduationmotte, dividendmotte, yieldmotte, panelmotte.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave100(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 100: forgery mottes, claim mottes, ultimate
// mottes, endowment mottes, release mottes, graduation
// mottes, dividend mottes, yield mottes, panel mottes.
// compound-auction motte precedents + buyback compounding,
// claim motte precedents + dissent compounding, ultimate
// motte precedents + lock compounding, endowment motte
// precedents + forfeit compounding, release motte precedents
// + reprieve compounding, graduation motte precedents +
// royalty compounding, dividend motte precedents + reunion
// compounding, yield motte precedents + resonance
// compounding, panel motte precedents + sunset compounding.
// All composed into wave 1–99 state: the motte cites the
// wave-98 crannog skim pool by 15%), first-in-pair compounding
// marks that crannog skim pool (+10% growth atop each new
// wave 98 crannog skim pools. Motte-suffixed law/mark aliases
// and counters complement wave 99's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog law/mark aliases already
// in the registry before wave 99 (plain 'tablet' already

cmd('forgerymotte', 'Provenance forgery-compound-auction-compound-auction motte precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerymotte', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionmottelaw', 'buybackcompoundauctioncompoundauctionmottemark']);

cmd('claimmotte', 'Precedent claim-compound-auction-compound-auction motte precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimmotte', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'claimCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionmottelaw', 'dissentcompoundauctioncompoundauctionmottemark']);

cmd('ultimatemotte', 'Raid ultimate-compound-auction-compound-auction motte precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatemotte', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'lockCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionmottelaw', 'lockcompoundauctioncompoundauctionmottemark']);

cmd('endowmentmotte', 'Regent endowment-compound-auction-compound-auction motte precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentmotte', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionmottelaw', 'forfeitcompoundauctioncompoundauctionmottemark']);

cmd('releasemotte', 'Stable league release-compound-auction-compound-auction motte precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasemotte', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionmottelaw', 'reprievecompoundauctioncompoundauctionmottemark']);

cmd('graduationmotte', 'Lineage graduation-compound-auction-compound-auction motte precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationmotte', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionmottelaw', 'royaltycompoundauctioncompoundauctionmottemark']);

cmd('dividendmotte', 'Pet syndicate dividend-compound-auction-compound-auction motte precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendmotte', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionmottelaw', 'reunioncompoundauctioncompoundauctionmottemark']);

cmd('yieldmotte', 'Hunter guild hall yield-compound-auction-compound-auction motte precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldmotte', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionmottelaw', 'resonancecompoundauctioncompoundauctionmottemark']);

cmd('panelmotte', 'Heir-war panel-compound-auction-compound-auction motte precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelmotte', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionMotteMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionMotteRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOTTE', precedentCounter: 'panelCompoundAuctionCompoundAuctionMottePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MOTTE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionmottelaw', 'sunsetcompoundauctioncompoundauctionmottemark']);
}
