// Novel wave-34 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycharter, claimcharter, ultimatecharter, endowmentcharter, releasecharter, graduationcharter, dividendcharter, yieldcharter, panelcharter.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave34(cmd, deps) {
  const { compoundAuctionCmd, world } = deps;
// ── Wave 34: forgery charters, claim charters, ultimate charters,
// endowment charters, release charters, graduation charters,
// dividend charters, yield charters, panel charters.
// swapped back per pair: forgery-compound-auction-compound-auction royalties +
// buyback compounding, claim-compound-auction-compound-auction royalties +
// dissent compounding, ultimate-compound-auction-compound-auction royalties +
// lock compounding, endowment-compound-auction-compound-auction royalties
// + forfeit compounding, release-compound-auction-compound-auction
// royalties + reprieve compounding, graduation-compound-auction-compound-auction
// royalties + royalty compounding, dividend-compound-auction-compound-auction
// royalties + reunion compounding, yield-compound-auction-compound-auction
// royalties + resonance compounding, panel-compound-auction-compound-auction
// royalties + sunset compounding. All composed into wave 1–33
// state: the wave-32 ledger compound-auction-compound-auction precedent
// pools for the opener), first-in-pair compounding marks the skim pool
// compoundAuctionCmd body over wave 32 ledger precedent pools.
// Charter-suffixed first-in-pair mark aliases/counters: the plain
// first-in-pair compound-auction-compound-auction mark aliases already route to
// the wave-32 ledger commands.

cmd('forgerycharter', 'Provenance forgery-compound-auction-compound-auction royalties + buyback compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'forgerycharter', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'forgeryCompoundAuctionCompoundAuctionAuctions',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['forgerycompoundauctioncompoundauction', 'buybackcompoundauctioncompoundauctionchartermark']);

cmd('claimcharter', 'Precedent claim-compound-auction-compound-auction royalties + dissent compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'claimcharter', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'claimCompoundAuctionCompoundAuctionAuctions',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['claimcompoundauctioncompoundauction', 'dissentcompoundauctioncompoundauctionchartermark']);

cmd('ultimatecharter', 'Raid ultimate-compound-auction-compound-auction royalties + lock compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'ultimatecharter', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'ultimateCompoundAuctionCompoundAuctionAuctions',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'lockCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['ultimatecompoundauctioncompoundauction', 'lockcompoundauctioncompoundauctionchartermark']);

cmd('endowmentcharter', 'Regent endowment-compound-auction-compound-auction royalties + forfeit compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'endowmentcharter', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'endowmentCompoundAuctionCompoundAuctionAuctions',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['endowmentcompoundauctioncompoundauction', 'forfeitcompoundauctioncompoundauctionchartermark']);

cmd('releasecharter', 'Stable league release-compound-auction-compound-auction royalties + reprieve compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'releasecharter', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'releaseCompoundAuctionCompoundAuctionAuctions',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['releasecompoundauctioncompoundauction', 'reprievecompoundauctioncompoundauctionchartermark']);

cmd('graduationcharter', 'Lineage graduation-compound-auction-compound-auction royalties + royalty compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'graduationcharter', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'graduationCompoundAuctionCompoundAuctionAuctions',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['graduationcompoundauctioncompoundauction', 'royaltycompoundauctioncompoundauctionchartermark']);

cmd('dividendcharter', 'Pet syndicate dividend-compound-auction-compound-auction royalties + reunion compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'dividendcharter', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'dividendCompoundAuctionCompoundAuctionAuctions',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['dividendcompoundauctioncompoundauction', 'reunioncompoundauctioncompoundauctionchartermark']);

cmd('yieldcharter', 'Hunter guild hall yield-compound-auction-compound-auction royalties + resonance compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'yieldcharter', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'yieldCompoundAuctionCompoundAuctionAuctions',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['yieldcompoundauctioncompoundauction', 'resonancecompoundauctioncompoundauctionchartermark']);

cmd('panelcharter', 'Heir-war panel-compound-auction-compound-auction royalties + sunset compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'panelcharter', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'panelCompoundAuctionCompoundAuctionAuctions',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['panelcompoundauctioncompoundauction', 'sunsetcompoundauctioncompoundauctionchartermark']);
}
