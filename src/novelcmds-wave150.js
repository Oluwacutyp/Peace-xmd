// Novel wave-150 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerymerlon, claimmerlon, ultimatemerlon, endowmentmerlon, releasemerlon, graduationmerlon, dividendmerlon, yieldmerlon, panelmerlon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave150(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 150: forgery merlons, claim merlons, ultimate
// merlons, endowment merlons, release merlons, graduation
// merlons, dividend merlons, yield merlons, panel merlons.
// compound-auction merlon precedents + buyback compounding,
// claim merlon precedents + dissent compounding, ultimate
// merlon precedents + lock compounding, endowment merlon
// precedents + forfeit compounding, release merlon precedents
// + reprieve compounding, graduation merlon precedents +
// royalty compounding, dividend merlon precedents + reunion
// compounding, yield merlon precedents + resonance
// compounding, panel merlon precedents + sunset compounding.
// All composed into wave 1–149 state: the merlon cites the
// wave-148 embrasure skim pool by 15%), first-in-pair compounding
// marks that embrasure skim pool (+10% growth atop each new
// wave-148 embrasure skim pools. Merlon-suffixed law/mark aliases
// and counters complement wave 149's first-in-pair half: the
// route to the older commands. Merlon-family names complement
// wave 149's first-in-pair half (plain 'tablet' already

cmd('forgerymerlon', 'Provenance forgery-compound-auction-compound-auction merlon precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerymerlon', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'buybackCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionmerlonlaw', 'buybackcompoundauctioncompoundauctionmerlonmark']);

cmd('claimmerlon', 'Precedent claim-compound-auction-compound-auction merlon precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimmerlon', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'dissentCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'claimCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionmerlonlaw', 'dissentcompoundauctioncompoundauctionmerlonmark']);

cmd('ultimatemerlon', 'Raid ultimate-compound-auction-compound-auction merlon precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatemerlon', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'lockCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionmerlonlaw', 'lockcompoundauctioncompoundauctionmerlonmark']);

cmd('endowmentmerlon', 'Regent endowment-compound-auction-compound-auction merlon precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentmerlon', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionmerlonlaw', 'forfeitcompoundauctioncompoundauctionmerlonmark']);

cmd('releasemerlon', 'Stable league release-compound-auction-compound-auction merlon precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasemerlon', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'releaseCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionmerlonlaw', 'reprievecompoundauctioncompoundauctionmerlonmark']);

cmd('graduationmerlon', 'Lineage graduation-compound-auction-compound-auction merlon precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationmerlon', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'graduationCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionmerlonlaw', 'royaltycompoundauctioncompoundauctionmerlonmark']);

cmd('dividendmerlon', 'Pet syndicate dividend-compound-auction-compound-auction merlon precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendmerlon', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'reunionCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'dividendCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionmerlonlaw', 'reunioncompoundauctioncompoundauctionmerlonmark']);

cmd('yieldmerlon', 'Hunter guild hall yield-compound-auction-compound-auction merlon precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldmerlon', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'yieldCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionmerlonlaw', 'resonancecompoundauctioncompoundauctionmerlonmark']);

cmd('panelmerlon', 'Heir-war panel-compound-auction-compound-auction merlon precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelmerlon', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'panelCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionmerlonlaw', 'sunsetcompoundauctioncompoundauctionmerlonmark']);
}
