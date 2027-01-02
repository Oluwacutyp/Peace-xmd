// Novel wave-30 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryvault, claimvault, ultimatevault, endowmentvault, releasevault, graduationvault, dividendvault, yieldvault, panelvault.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave30(cmd, deps) {
  const { compoundAuctionCmd, world } = deps;
// ── Wave 30: forgery vaults, claim vaults, ultimate vaults,
// endowment vaults, release vaults, graduation vaults, dividend
// vaults, yield vaults, panel vaults.
// per pair: forgery-compound-auction-compound royalties + buyback
// compounding, claim-compound-auction-compound royalties +
// dissent compounding, ultimate-compound-auction-compound
// royalties + lock compounding, endowment-compound-auction-
// compound royalties + forfeit compounding, release-compound-
// auction-compound royalties + reprieve compounding, graduation-
// compound-auction-compound royalties + royalty compounding,
// dividend-compound-auction-compound royalties + reunion
// compounding, yield-compound-auction-compound royalties +
// resonance compounding, panel-compound-auction-compound
// royalties + sunset compounding. All composed into wave 1–29
// state: the wave-28 seal compound-auction-compound precedent
// pool auctions whole (winner takes it, opener nets 95%, 5% skim
// pools for the opener), first-in-pair compounding marks the skim
// pool (+10% growth atop each new skim), and the royalty claim
// collects the skim whole. VIP dormant, gear combat-only
// wave 25 compoundAuctionCmd body over wave 28 seal precedent
// pools.

cmd('forgeryvault', 'Provenance forgery-compound-auction-compound royalties + buyback compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'forgeryvault', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND ROYALTIES / BUYBACK-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'forgeryCompoundAuctionCompoundPrecedents', auctionLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'forgeryCompoundAuctionCompoundAuctions',
  skimList: 'forgeryCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'buybackCompoundAuctionCompoundMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['forgerycompoundauctioncompound', 'buybackcompoundauctioncompoundmark']);

cmd('claimvault', 'Precedent claim-compound-auction-compound royalties + dissent compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'claimvault', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND ROYALTIES / DISSENT-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'claimCompoundAuctionCompoundPrecedents', auctionLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'claimCompoundAuctionCompoundAuctions',
  skimList: 'claimCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'dissentCompoundAuctionCompoundMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['claimcompoundauctioncompound', 'dissentcompoundauctioncompoundmark']);

cmd('ultimatevault', 'Raid ultimate-compound-auction-compound royalties + lock compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'ultimatevault', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND ROYALTIES / LOCK-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'ultimateCompoundAuctionCompoundPrecedents', auctionLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'ultimateCompoundAuctionCompoundAuctions',
  skimList: 'ultimateCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'lockCompoundAuctionCompoundMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['ultimatecompoundauctioncompound', 'lockcompoundauctioncompoundmark']);

cmd('endowmentvault', 'Regent endowment-compound-auction-compound royalties + forfeit compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'endowmentvault', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND ROYALTIES / FORFEIT-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'endowmentCompoundAuctionCompoundPrecedents', auctionLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'endowmentCompoundAuctionCompoundAuctions',
  skimList: 'endowmentCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'forfeitCompoundAuctionCompoundMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['endowmentcompoundauctioncompound', 'forfeitcompoundauctioncompoundmark']);

cmd('releasevault', 'Stable league release-compound-auction-compound royalties + reprieve compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'releasevault', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND ROYALTIES / REPRIEVE-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'releaseCompoundAuctionCompoundPrecedents', auctionLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'releaseCompoundAuctionCompoundAuctions',
  skimList: 'releaseCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'reprieveCompoundAuctionCompoundMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['releasecompoundauctioncompound', 'reprievecompoundauctioncompoundmark']);

cmd('graduationvault', 'Lineage graduation-compound-auction-compound royalties + royalty compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'graduationvault', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND ROYALTIES / ROYALTY-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'graduationCompoundAuctionCompoundPrecedents', auctionLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'graduationCompoundAuctionCompoundAuctions',
  skimList: 'graduationCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'royaltyCompoundAuctionCompoundMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['graduationcompoundauctioncompound', 'royaltycompoundauctioncompoundmark']);

cmd('dividendvault', 'Pet syndicate dividend-compound-auction-compound royalties + reunion compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'dividendvault', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND ROYALTIES / REUNION-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'dividendCompoundAuctionCompoundPrecedents', auctionLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'dividendCompoundAuctionCompoundAuctions',
  skimList: 'dividendCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'reunionCompoundAuctionCompoundMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['dividendcompoundauctioncompound', 'reunioncompoundauctioncompoundmark']);

cmd('yieldvault', 'Hunter guild hall yield-compound-auction-compound royalties + resonance compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'yieldvault', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND ROYALTIES / RESONANCE-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'yieldCompoundAuctionCompoundPrecedents', auctionLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'yieldCompoundAuctionCompoundAuctions',
  skimList: 'yieldCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'resonanceCompoundAuctionCompoundMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['yieldcompoundauctioncompound', 'resonancecompoundauctioncompoundmark']);

cmd('panelvault', 'Heir-war panel-compound-auction-compound royalties + sunset compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'panelvault', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND ROYALTIES / SUNSET-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'panelCompoundAuctionCompoundPrecedents', auctionLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'panelCompoundAuctionCompoundAuctions',
  skimList: 'panelCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'sunsetCompoundAuctionCompoundMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['panelcompoundauctioncompound', 'sunsetcompoundauctioncompoundmark']);
}
