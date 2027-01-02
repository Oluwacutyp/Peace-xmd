// Novel wave-216 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryabatis, claimabatis, ultimateabatis, endowmentabatis, releaseabatis, graduationabatis, dividendabatis, yieldabatis, panelabatis.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave216(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 216: forgery abatises, claim abatises, ultimate
// abatises, endowment abatises, release abatises, graduation
// abatises, dividend abatises, yield abatises, panel abatises.
// compound-auction abatis precedents + buyback compounding,
// claim abatis precedents + dissent compounding, ultimate
// abatis precedents + lock compounding, endowment abatis
// precedents + forfeit compounding, release abatis precedents
// + reprieve compounding, graduation abatis precedents +
// royalty compounding, dividend abatis precedents + reunion
// compounding, yield abatis precedents + resonance
// compounding, panel abatis precedents + sunset compounding.
// All composed into wave 1–215 state: the abatis cites the
// wave-214 palisade skim pool by 15%), first-in-pair compounding
// marks that palisade skim pool (+10% growth atop each new
// wave-214 palisade skim pools. Abatis-suffixed law/mark aliases
// and counters complement wave 215's first-in-pair half: the
// route to the older commands. Abatis-family names complement
// wave 215's first-in-pair half, closing the abatis family
// (plain 'tablet' already

cmd('forgeryabatis', 'Provenance forgery-compound-auction-compound-auction abatis precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryabatis', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'buybackCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionabatislaw', 'buybackcompoundauctioncompoundauctionabatismark']);

cmd('claimabatis', 'Precedent claim-compound-auction-compound-auction abatis precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimabatis', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'dissentCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'claimCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionabatislaw', 'dissentcompoundauctioncompoundauctionabatismark']);

cmd('ultimateabatis', 'Raid ultimate-compound-auction-compound-auction abatis precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateabatis', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'lockCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionabatislaw', 'lockcompoundauctioncompoundauctionabatismark']);

cmd('endowmentabatis', 'Regent endowment-compound-auction-compound-auction abatis precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentabatis', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionabatislaw', 'forfeitcompoundauctioncompoundauctionabatismark']);

cmd('releaseabatis', 'Stable league release-compound-auction-compound-auction abatis precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseabatis', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'releaseCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionabatislaw', 'reprievecompoundauctioncompoundauctionabatismark']);

cmd('graduationabatis', 'Lineage graduation-compound-auction-compound-auction abatis precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationabatis', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'graduationCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionabatislaw', 'royaltycompoundauctioncompoundauctionabatismark']);

cmd('dividendabatis', 'Pet syndicate dividend-compound-auction-compound-auction abatis precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendabatis', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'reunionCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'dividendCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionabatislaw', 'reunioncompoundauctioncompoundauctionabatismark']);

cmd('yieldabatis', 'Hunter guild hall yield-compound-auction-compound-auction abatis precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldabatis', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'yieldCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionabatislaw', 'resonancecompoundauctioncompoundauctionabatismark']);

cmd('panelabatis', 'Heir-war panel-compound-auction-compound-auction abatis precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelabatis', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'panelCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionabatislaw', 'sunsetcompoundauctioncompoundauctionabatismark']);
}
