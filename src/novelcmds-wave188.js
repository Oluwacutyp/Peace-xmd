// Novel wave-188 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryrevetment, claimrevetment, ultimaterevetment, endowmentrevetment, releaserevetment, graduationrevetment, dividendrevetment, yieldrevetment, panelrevetment.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave188(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 188: forgery revetments, claim revetments, ultimate
// revetments, endowment revetments, release revetments, graduation
// revetments, dividend revetments, yield revetments, panel revetments.
// compound-auction revetment precedents + buyback compounding,
// claim revetment precedents + dissent compounding, ultimate
// revetment precedents + lock compounding, endowment revetment
// precedents + forfeit compounding, release revetment precedents
// + reprieve compounding, graduation revetment precedents +
// royalty compounding, dividend revetment precedents + reunion
// compounding, yield revetment precedents + resonance
// compounding, panel revetment precedents + sunset compounding.
// All composed into wave 1–187 state: the revetment cites the
// wave-186 batter skim pool by 15%), first-in-pair compounding
// marks that batter skim pool (+10% growth atop each new
// wave-186 batter skim pools. Revetment-suffixed law/mark aliases
// and counters complement wave 187's first-in-pair half: the
// route to the older commands. Revetment-family names complement
// wave 187's first-in-pair half (plain 'tablet' already

cmd('forgeryrevetment', 'Provenance forgery-compound-auction-compound-auction revetment precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryrevetment', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'buybackCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionrevetmentlaw', 'buybackcompoundauctioncompoundauctionrevetmentmark']);

cmd('claimrevetment', 'Precedent claim-compound-auction-compound-auction revetment precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimrevetment', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'dissentCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'claimCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionrevetmentlaw', 'dissentcompoundauctioncompoundauctionrevetmentmark']);

cmd('ultimaterevetment', 'Raid ultimate-compound-auction-compound-auction revetment precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimaterevetment', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'lockCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionrevetmentlaw', 'lockcompoundauctioncompoundauctionrevetmentmark']);

cmd('endowmentrevetment', 'Regent endowment-compound-auction-compound-auction revetment precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentrevetment', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionrevetmentlaw', 'forfeitcompoundauctioncompoundauctionrevetmentmark']);

cmd('releaserevetment', 'Stable league release-compound-auction-compound-auction revetment precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaserevetment', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'releaseCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionrevetmentlaw', 'reprievecompoundauctioncompoundauctionrevetmentmark']);

cmd('graduationrevetment', 'Lineage graduation-compound-auction-compound-auction revetment precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationrevetment', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'graduationCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionrevetmentlaw', 'royaltycompoundauctioncompoundauctionrevetmentmark']);

cmd('dividendrevetment', 'Pet syndicate dividend-compound-auction-compound-auction revetment precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendrevetment', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'reunionCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'dividendCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionrevetmentlaw', 'reunioncompoundauctioncompoundauctionrevetmentmark']);

cmd('yieldrevetment', 'Hunter guild hall yield-compound-auction-compound-auction revetment precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldrevetment', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'yieldCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionrevetmentlaw', 'resonancecompoundauctioncompoundauctionrevetmentmark']);

cmd('panelrevetment', 'Heir-war panel-compound-auction-compound-auction revetment precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelrevetment', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'panelCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionrevetmentlaw', 'sunsetcompoundauctioncompoundauctionrevetmentmark']);
}
