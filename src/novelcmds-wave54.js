// Novel wave-54 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryscroll, claimscroll, ultimatescroll, endowmentscroll, releasescroll, graduationscroll, dividendscroll, yieldscroll, panelscroll.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave54(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 54: forgery scrolls, claim scrolls, ultimate scrolls,
// endowment scrolls, release scrolls, graduation scrolls,
// dividend scrolls, yield scrolls, panel scrolls.
// compound-auction scroll precedents + buyback compounding,
// claim scroll precedents + dissent compounding, ultimate
// scroll precedents + lock compounding, endowment scroll
// precedents + forfeit compounding, release scroll precedents
// + reprieve compounding, graduation scroll precedents +
// royalty compounding, dividend scroll precedents + reunion
// compounding, yield scroll precedents + resonance
// compounding, panel scroll precedents + sunset compounding.
// All composed into wave 1–53 state: the scroll cites the
// wave-52 tome skim pool by 15%), first-in-pair compounding
// marks that tome skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 52
// law/mark aliases already route to the wave-31/32 ledger
// commands, the charter-mark aliases to wave-33/34 charters,
// the writ-mark/writ-law aliases to wave-35/36 writs, the
// decree-mark/decree-law aliases to wave-37/38 decrees, the
// edict-mark/edict-law aliases to wave-39/40 edicts, the
// mandate-mark/mandate-law aliases to wave-41/42 mandates, the
// ordinance-mark/ordinance-law aliases to wave-43/44
// ordinances, the statute-mark/statute-law aliases to
// wave-45/46 statutes, the canon-mark/canon-law aliases to
// wave-47/48 canons, the codex-mark/codex-law aliases to
// wave-49/50 codexes, the tome-mark/tome-law aliases to
// wave-51/52 tomes and the first-in-pair scroll-law / partner
// scroll-mark aliases to wave-53 scrolls. Plain
// 'scroll'/'scrolls'/'sectscroll' stay free.

cmd('forgeryscroll', 'Provenance forgery-compound-auction-compound-auction scroll precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryscroll', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'buybackCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionscrolllaw', 'buybackcompoundauctioncompoundauctionscrollmark']);

cmd('claimscroll', 'Precedent claim-compound-auction-compound-auction scroll precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimscroll', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'dissentCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'claimCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionscrolllaw', 'dissentcompoundauctioncompoundauctionscrollmark']);

cmd('ultimatescroll', 'Raid ultimate-compound-auction-compound-auction scroll precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatescroll', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'lockCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionscrolllaw', 'lockcompoundauctioncompoundauctionscrollmark']);

cmd('endowmentscroll', 'Regent endowment-compound-auction-compound-auction scroll precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentscroll', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionscrolllaw', 'forfeitcompoundauctioncompoundauctionscrollmark']);

cmd('releasescroll', 'Stable league release-compound-auction-compound-auction scroll precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasescroll', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'releaseCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionscrolllaw', 'reprievecompoundauctioncompoundauctionscrollmark']);

cmd('graduationscroll', 'Lineage graduation-compound-auction-compound-auction scroll precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationscroll', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'graduationCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionscrolllaw', 'royaltycompoundauctioncompoundauctionscrollmark']);

cmd('dividendscroll', 'Pet syndicate dividend-compound-auction-compound-auction scroll precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendscroll', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'reunionCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'dividendCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionscrolllaw', 'reunioncompoundauctioncompoundauctionscrollmark']);

cmd('yieldscroll', 'Hunter guild hall yield-compound-auction-compound-auction scroll precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldscroll', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'yieldCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionscrolllaw', 'resonancecompoundauctioncompoundauctionscrollmark']);

cmd('panelscroll', 'Heir-war panel-compound-auction-compound-auction scroll precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelscroll', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'panelCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionscrolllaw', 'sunsetcompoundauctioncompoundauctionscrollmark']);
}
