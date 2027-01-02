// Novel wave-78 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerytumulus, claimtumulus, ultimatetumulus, endowmenttumulus, releasetumulus, graduationtumulus, dividendtumulus, yieldtumulus, paneltumulus.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave78(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 78: forgery tumuluss, claim tumuluss, ultimate
// tumuluss, endowment tumuluss, release tumuluss,
// graduation tumuluss, dividend tumuluss, yield tumuluss,
// panel tumuluss.
// compound-auction tumulus precedents + buyback compounding,
// claim tumulus precedents + dissent compounding, ultimate
// tumulus precedents + lock compounding, endowment tumulus
// precedents + forfeit compounding, release tumulus
// precedents + reprieve compounding, graduation tumulus
// precedents + royalty compounding, dividend tumulus
// precedents + reunion compounding, yield tumulus precedents
// + resonance compounding, panel tumulus precedents + sunset
// compounding.
// All composed into wave 1–77 state: the tumulus cites the
// wave-76 barrow skim pool by 15%), first-in-pair compounding
// marks that barrow skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 76
// counters complement wave 77's: the plain compound-auction-
// cromlech/cairn/trilithon/henge/barrow law/mark aliases already route
// to the older commands. No tumulus-family name existed
// in the registry before wave 77 (plain 'tablet' already

cmd('forgerytumulus', 'Provenance forgery-compound-auction-compound-auction tumulus precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerytumulus', icon: '👑🏺⛰️💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiontumuluslaw', 'buybackcompoundauctioncompoundauctiontumulusmark']);

cmd('claimtumulus', 'Precedent claim-compound-auction-compound-auction tumulus precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimtumulus', icon: '👑⚖️⛓️📈💎⛰️🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'claimCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiontumuluslaw', 'dissentcompoundauctioncompoundauctiontumulusmark']);

cmd('ultimatetumulus', 'Raid ultimate-compound-auction-compound-auction tumulus precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatetumulus', icon: '🏷️🌕🔒💥🔨⛰️', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'lockCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiontumuluslaw', 'lockcompoundauctioncompoundauctiontumulusmark']);

cmd('endowmenttumulus', 'Regent endowment-compound-auction-compound-auction tumulus precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenttumulus', icon: '🏛️👑⚖️🔨⛰️💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiontumuluslaw', 'forfeitcompoundauctioncompoundauctiontumulusmark']);

cmd('releasetumulus', 'Stable league release-compound-auction-compound-auction tumulus precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasetumulus', icon: '🐎⬆️🕊️🔨💎⛰️', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiontumuluslaw', 'reprievecompoundauctioncompoundauctiontumulusmark']);

cmd('graduationtumulus', 'Lineage graduation-compound-auction-compound-auction tumulus precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationtumulus', icon: '💉🎓⛰️🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiontumuluslaw', 'royaltycompoundauctioncompoundauctiontumulusmark']);

cmd('dividendtumulus', 'Pet syndicate dividend-compound-auction-compound-auction tumulus precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendtumulus', icon: '🐾🤝🪑🔨💎⛰️', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiontumuluslaw', 'reunioncompoundauctioncompoundauctiontumulusmark']);

cmd('yieldtumulus', 'Hunter guild hall yield-compound-auction-compound-auction tumulus precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldtumulus', icon: '🎯🏛️👑🎼🔔⛰️🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiontumuluslaw', 'resonancecompoundauctioncompoundauctiontumulusmark']);

cmd('paneltumulus', 'Heir-war panel-compound-auction-compound-auction tumulus precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneltumulus', icon: '🕊️🔏⛰️💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTumulusMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTumulusRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TUMULUS', precedentCounter: 'panelCompoundAuctionCompoundAuctionTumulusPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TUMULUS_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiontumuluslaw', 'sunsetcompoundauctioncompoundauctiontumulusmark']);
}
