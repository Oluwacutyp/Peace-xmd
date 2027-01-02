// Novel wave-53 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackscroll, dissentscroll, lockscroll, forfeitscroll, reprievescroll, royaltyscroll, reunionscroll, resonancescroll, sunsetscroll.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave53(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 53: buyback scrolls, dissent scrolls, lock scrolls,
// forfeit scrolls, reprieve scrolls, royalty scrolls, reunion
// scrolls, resonance scrolls, sunset scrolls.
// Compound-auction-compound-auction scroll precedents /
// compound-auction scroll precedents + forgery compounding,
// dissent scroll precedents + claim compounding, lock scroll
// precedents + ultimate compounding, forfeit scroll precedents
// + endowment compounding, reprieve scroll precedents + release
// compounding, royalty scroll precedents + graduation
// compounding, reunion scroll precedents + dividend
// compounding, resonance scroll precedents + yield compounding,
// sunset scroll precedents + panel compounding. All composed
// into wave 1–52 state: the scroll cites the
// wave-51 tome skim pool by 15%), partner compounding marks
// that tome skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 51
// tome skim pools. Scroll-suffixed mark/law aliases and
// tome-mark/tome-law aliases to wave-51/52 tomes. No
// plain 'scroll'/'scrolls'/'sectscroll' stay free.

cmd('buybackscroll', 'Provenance buyback-compound-auction-compound-auction scroll precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackscroll', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionscrolllaw', 'forgerycompoundauctioncompoundauctionscrollmark']);

cmd('dissentscroll', 'Precedent dissent-compound-auction-compound-auction scroll precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentscroll', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'claimCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionscrolllaw', 'claimcompoundauctioncompoundauctionscrollmark']);

cmd('lockscroll', 'Raid lock-compound-auction-compound-auction scroll precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockscroll', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'lockCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionscrolllaw', 'ultimatecompoundauctioncompoundauctionscrollmark']);

cmd('forfeitscroll', 'Regent forfeit-compound-auction-compound-auction scroll precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitscroll', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionscrolllaw', 'endowmentcompoundauctioncompoundauctionscrollmark']);

cmd('reprievescroll', 'Stable league reprieve-compound-auction-compound-auction scroll precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievescroll', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionscrolllaw', 'releasecompoundauctioncompoundauctionscrollmark']);

cmd('royaltyscroll', 'Patent royalty-compound-auction-compound-auction scroll precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyscroll', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionscrolllaw', 'graduationcompoundauctioncompoundauctionscrollmark']);

cmd('reunionscroll', 'Pet syndicate reunion-compound-auction-compound-auction scroll precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionscroll', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionscrolllaw', 'dividendcompoundauctioncompoundauctionscrollmark']);

cmd('resonancescroll', 'Hunter guild hall resonance-compound-auction-compound-auction scroll precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancescroll', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionscrolllaw', 'yieldcompoundauctioncompoundauctionscrollmark']);

cmd('sunsetscroll', 'Heir-war sunset-compound-auction-compound-auction scroll precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetscroll', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', compoundCounter: 'panelCompoundAuctionCompoundAuctionScrollMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionScrollRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SCROLL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionScrollPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SCROLL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionscrolllaw', 'panelcompoundauctioncompoundauctionscrollmark']);
}
