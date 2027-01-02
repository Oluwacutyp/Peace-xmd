// Novel wave-178 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryorillon, claimorillon, ultimateorillon, endowmentorillon, releaseorillon, graduationorillon, dividendorillon, yieldorillon, panelorillon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave178(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 178: forgery orillons, claim orillons, ultimate
// orillons, endowment orillons, release orillons, graduation
// orillons, dividend orillons, yield orillons, panel orillons.
// compound-auction orillon precedents + buyback compounding,
// claim orillon precedents + dissent compounding, ultimate
// orillon precedents + lock compounding, endowment orillon
// precedents + forfeit compounding, release orillon precedents
// + reprieve compounding, graduation orillon precedents +
// royalty compounding, dividend orillon precedents + reunion
// compounding, yield orillon precedents + resonance
// compounding, panel orillon precedents + sunset compounding.
// All composed into wave 1–177 state: the orillon cites the
// wave-176 cavalier skim pool by 15%), first-in-pair compounding
// marks that cavalier skim pool (+10% growth atop each new
// wave-176 cavalier skim pools. Orillon-suffixed law/mark aliases
// and counters complement wave 177's first-in-pair half: the
// route to the older commands. Orillon-family names complement
// wave 177's first-in-pair half (plain 'tablet' already

cmd('forgeryorillon', 'Provenance forgery-compound-auction-compound-auction orillon precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryorillon', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'buybackCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionorillonlaw', 'buybackcompoundauctioncompoundauctionorillonmark']);

cmd('claimorillon', 'Precedent claim-compound-auction-compound-auction orillon precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimorillon', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'dissentCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'claimCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionorillonlaw', 'dissentcompoundauctioncompoundauctionorillonmark']);

cmd('ultimateorillon', 'Raid ultimate-compound-auction-compound-auction orillon precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateorillon', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'lockCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionorillonlaw', 'lockcompoundauctioncompoundauctionorillonmark']);

cmd('endowmentorillon', 'Regent endowment-compound-auction-compound-auction orillon precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentorillon', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionorillonlaw', 'forfeitcompoundauctioncompoundauctionorillonmark']);

cmd('releaseorillon', 'Stable league release-compound-auction-compound-auction orillon precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseorillon', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'releaseCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionorillonlaw', 'reprievecompoundauctioncompoundauctionorillonmark']);

cmd('graduationorillon', 'Lineage graduation-compound-auction-compound-auction orillon precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationorillon', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'graduationCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionorillonlaw', 'royaltycompoundauctioncompoundauctionorillonmark']);

cmd('dividendorillon', 'Pet syndicate dividend-compound-auction-compound-auction orillon precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendorillon', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'reunionCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'dividendCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionorillonlaw', 'reunioncompoundauctioncompoundauctionorillonmark']);

cmd('yieldorillon', 'Hunter guild hall yield-compound-auction-compound-auction orillon precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldorillon', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'yieldCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionorillonlaw', 'resonancecompoundauctioncompoundauctionorillonmark']);

cmd('panelorillon', 'Heir-war panel-compound-auction-compound-auction orillon precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelorillon', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'panelCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionorillonlaw', 'sunsetcompoundauctioncompoundauctionorillonmark']);
}
