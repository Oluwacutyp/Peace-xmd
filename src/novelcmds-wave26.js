// Novel wave-26 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerygavel, claimgavel, ultimategavel, endowmentgavel, releasegavel, graduationgavel, dividendgavel, yieldgavel, panelgavel.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave26(cmd, deps) {
  const { compoundAuctionCmd, world } = deps;
// ── Wave 26: forgery gavels, claim gavels, ultimate gavels,
// endowment gavels, release gavels, graduation gavels, dividend
// gavels, yield gavels, panel gavels.
// Mirror rotation swapped back — compound-auction royalties /
// compounding per pair: forgery-compound-auction royalties +
// buyback compounding, claim-compound-auction royalties +
// dissent compounding, ultimate-compound-auction royalties +
// lock compounding, endowment-compound-auction royalties +
// forfeit compounding, release-compound-auction royalties +
// reprieve compounding, graduation-compound-auction royalties +
// royalty compounding, dividend-compound-auction royalties +
// reunion compounding, yield-compound-auction royalties +
// resonance compounding, panel-compound-auction royalties +
// sunset compounding. All composed into wave 1–25 state: the
// compound-precedent pool auctions whole (winner takes it,
// opener nets 95%, 5% skim pools for the opener), partner
// compounding marks the skim pool (+10% growth atop each new
// skim), and the royalty claim collects the skim whole. VIP
// body levels. Reuses the wave 25 compoundAuctionCmd body.

cmd('forgerygavel', 'Provenance forgery-compound-auction royalties + buyback compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'forgerygavel', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION ROYALTIES / BUYBACK COMPOUNDING',
  precedentList: 'forgeryCompoundPrecedents', auctionLabel: 'FORGERY-COMPOUND-AUCTION',
  auctionCounter: 'forgeryCompoundAuctions',
  skimList: 'forgeryCompoundAuctionRoyaltyPools',
  compoundLabel: 'BUYBACK-COMPOUND', compoundCounter: 'buybackCompoundMarks',
  royaltyCounter: 'forgeryCompoundAuctionRoyalties' }),
  ['forgerycompoundauction', 'buybackcompoundmark']);

cmd('claimgavel', 'Precedent claim-compound-auction royalties + dissent compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'claimgavel', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION ROYALTIES / DISSENT COMPOUNDING',
  precedentList: 'claimCompoundPrecedents', auctionLabel: 'CLAIM-COMPOUND-AUCTION',
  auctionCounter: 'claimCompoundAuctions',
  skimList: 'claimCompoundAuctionRoyaltyPools',
  compoundLabel: 'DISSENT-COMPOUND', compoundCounter: 'dissentCompoundMarks',
  royaltyCounter: 'claimCompoundAuctionRoyalties' }),
  ['claimcompoundauction', 'dissentcompoundmark']);

cmd('ultimategavel', 'Raid ultimate-compound-auction royalties + lock compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'ultimategavel', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION ROYALTIES / LOCK COMPOUNDING',
  precedentList: 'ultimateCompoundPrecedents', auctionLabel: 'ULTIMATE-COMPOUND-AUCTION',
  auctionCounter: 'ultimateCompoundAuctions',
  skimList: 'ultimateCompoundAuctionRoyaltyPools',
  compoundLabel: 'LOCK-COMPOUND', compoundCounter: 'lockCompoundMarks',
  royaltyCounter: 'ultimateCompoundAuctionRoyalties' }),
  ['ultimatecompoundauction', 'lockcompoundmark']);

cmd('endowmentgavel', 'Regent endowment-compound-auction royalties + forfeit compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'endowmentgavel', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION ROYALTIES / FORFEIT COMPOUNDING',
  precedentList: 'endowmentCompoundPrecedents', auctionLabel: 'ENDOWMENT-COMPOUND-AUCTION',
  auctionCounter: 'endowmentCompoundAuctions',
  skimList: 'endowmentCompoundAuctionRoyaltyPools',
  compoundLabel: 'FORFEIT-COMPOUND', compoundCounter: 'forfeitCompoundMarks',
  royaltyCounter: 'endowmentCompoundAuctionRoyalties' }),
  ['endowmentcompoundauction', 'forfeitcompoundmark']);

cmd('releasegavel', 'Stable league release-compound-auction royalties + reprieve compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'releasegavel', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION ROYALTIES / REPRIEVE COMPOUNDING',
  precedentList: 'releaseCompoundPrecedents', auctionLabel: 'RELEASE-COMPOUND-AUCTION',
  auctionCounter: 'releaseCompoundAuctions',
  skimList: 'releaseCompoundAuctionRoyaltyPools',
  compoundLabel: 'REPRIEVE-COMPOUND', compoundCounter: 'reprieveCompoundMarks',
  royaltyCounter: 'releaseCompoundAuctionRoyalties' }),
  ['releasecompoundauction', 'reprievecompoundmark']);

cmd('graduationgavel', 'Lineage graduation-compound-auction royalties + royalty compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'graduationgavel', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION ROYALTIES / ROYALTY COMPOUNDING',
  precedentList: 'graduationCompoundPrecedents', auctionLabel: 'GRADUATION-COMPOUND-AUCTION',
  auctionCounter: 'graduationCompoundAuctions',
  skimList: 'graduationCompoundAuctionRoyaltyPools',
  compoundLabel: 'ROYALTY-COMPOUND', compoundCounter: 'royaltyCompoundMarks',
  royaltyCounter: 'graduationCompoundAuctionRoyalties' }),
  ['graduationcompoundauction', 'royaltycompoundmark']);

cmd('dividendgavel', 'Pet syndicate dividend-compound-auction royalties + reunion compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'dividendgavel', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION ROYALTIES / REUNION COMPOUNDING',
  precedentList: 'dividendCompoundPrecedents', auctionLabel: 'DIVIDEND-COMPOUND-AUCTION',
  auctionCounter: 'dividendCompoundAuctions',
  skimList: 'dividendCompoundAuctionRoyaltyPools',
  compoundLabel: 'REUNION-COMPOUND', compoundCounter: 'reunionCompoundMarks',
  royaltyCounter: 'dividendCompoundAuctionRoyalties' }),
  ['dividendcompoundauction', 'reunioncompoundmark']);

cmd('yieldgavel', 'Hunter guild hall yield-compound-auction royalties + resonance compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'yieldgavel', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION ROYALTIES / RESONANCE COMPOUNDING',
  precedentList: 'yieldCompoundPrecedents', auctionLabel: 'YIELD-COMPOUND-AUCTION',
  auctionCounter: 'yieldCompoundAuctions',
  skimList: 'yieldCompoundAuctionRoyaltyPools',
  compoundLabel: 'RESONANCE-COMPOUND', compoundCounter: 'resonanceCompoundMarks',
  royaltyCounter: 'yieldCompoundAuctionRoyalties' }),
  ['yieldcompoundauction', 'resonancecompoundmark']);

cmd('panelgavel', 'Heir-war panel-compound-auction royalties + sunset compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'panelgavel', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION ROYALTIES / SUNSET COMPOUNDING',
  precedentList: 'panelCompoundPrecedents', auctionLabel: 'PANEL-COMPOUND-AUCTION',
  auctionCounter: 'panelCompoundAuctions',
  skimList: 'panelCompoundAuctionRoyaltyPools',
  compoundLabel: 'SUNSET-COMPOUND', compoundCounter: 'sunsetCompoundMarks',
  royaltyCounter: 'panelCompoundAuctionRoyalties' }),
  ['panelcompoundauction', 'sunsetcompoundmark']);
}
