// Novel wave-29 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackvault, dissentvault, lockvault, forfeitvault, reprievevault, royaltyvault, reunionvault, resonancevault, sunsetvault.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave29(cmd, deps) {
  const { compoundAuctionCmd, world } = deps;
// ── Wave 29: buyback vaults, dissent vaults, lock vaults, forfeit
// vaults, reprieve vaults, royalty vaults, reunion vaults,
// resonance vaults, sunset vaults.
// pair: buyback-compound-auction-compound royalties + forgery
// compounding, dissent-compound-auction-compound royalties +
// claim compounding, lock-compound-auction-compound royalties +
// ultimate compounding, forfeit-compound-auction-compound
// royalties + endowment compounding, reprieve-compound-auction-
// compound royalties + release compounding, royalty-compound-
// auction-compound royalties + graduation compounding, reunion-
// compound-auction-compound royalties + dividend compounding,
// resonance-compound-auction-compound royalties + yield
// compounding, sunset-compound-auction-compound royalties +
// panel compounding. All composed into wave 1–28 state: the
// wave-27 seal compound-auction-compound precedent pool auctions
// whole (winner takes it, opener nets 95%, 5% skim pools for the
// opener), partner compounding marks the skim pool (+10% growth
// atop each new skim), and the royalty claim collects the skim
// whole. VIP dormant, gear combat-only (races/raids/duels grade
// the body), body levels. Reuses the wave 25 compoundAuctionCmd
// body over wave 27 seal precedent pools.

cmd('buybackvault', 'Provenance buyback-compound-auction-compound royalties + forgery compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'buybackvault', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND ROYALTIES / FORGERY-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'buybackCompoundAuctionCompoundPrecedents', auctionLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'buybackCompoundAuctionCompoundAuctions',
  skimList: 'buybackCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'forgeryCompoundAuctionCompoundMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['buybackcompoundauctioncompound', 'forgerycompoundauctioncompoundmark']);

cmd('dissentvault', 'Precedent dissent-compound-auction-compound royalties + claim compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'dissentvault', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND ROYALTIES / CLAIM-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'dissentCompoundAuctionCompoundPrecedents', auctionLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'dissentCompoundAuctionCompoundAuctions',
  skimList: 'dissentCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'claimCompoundAuctionCompoundMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['dissentcompoundauctioncompound', 'claimcompoundauctioncompoundmark']);

cmd('lockvault', 'Raid lock-compound-auction-compound royalties + ultimate compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'lockvault', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND ROYALTIES / ULTIMATE-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'lockCompoundAuctionCompoundPrecedents', auctionLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'lockCompoundAuctionCompoundAuctions',
  skimList: 'lockCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'ultimateCompoundAuctionCompoundMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['lockcompoundauctioncompound', 'ultimatecompoundauctioncompoundmark']);

cmd('forfeitvault', 'Regent forfeit-compound-auction-compound royalties + endowment compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'forfeitvault', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND ROYALTIES / ENDOWMENT-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'forfeitCompoundAuctionCompoundPrecedents', auctionLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'forfeitCompoundAuctionCompoundAuctions',
  skimList: 'forfeitCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'endowmentCompoundAuctionCompoundMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['forfeitcompoundauctioncompound', 'endowmentcompoundauctioncompoundmark']);

cmd('reprievevault', 'Stable league reprieve-compound-auction-compound royalties + release compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'reprievevault', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND ROYALTIES / RELEASE-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'reprieveCompoundAuctionCompoundPrecedents', auctionLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'reprieveCompoundAuctionCompoundAuctions',
  skimList: 'reprieveCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'releaseCompoundAuctionCompoundMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['reprievecompoundauctioncompound', 'releasecompoundauctioncompoundmark']);

cmd('royaltyvault', 'Patent royalty-compound-auction-compound royalties + graduation compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'royaltyvault', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND ROYALTIES / GRADUATION-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'royaltyCompoundAuctionCompoundPrecedents', auctionLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'royaltyCompoundAuctionCompoundAuctions',
  skimList: 'royaltyCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'graduationCompoundAuctionCompoundMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['royaltycompoundauctioncompound', 'graduationcompoundauctioncompoundmark']);

cmd('reunionvault', 'Pet syndicate reunion-compound-auction-compound royalties + dividend compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'reunionvault', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND ROYALTIES / DIVIDEND-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'reunionCompoundAuctionCompoundPrecedents', auctionLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'reunionCompoundAuctionCompoundAuctions',
  skimList: 'reunionCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'dividendCompoundAuctionCompoundMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['reunioncompoundauctioncompound', 'dividendcompoundauctioncompoundmark']);

cmd('resonancevault', 'Hunter guild hall resonance-compound-auction-compound royalties + yield compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'resonancevault', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND ROYALTIES / YIELD-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'resonanceCompoundAuctionCompoundPrecedents', auctionLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'resonanceCompoundAuctionCompoundAuctions',
  skimList: 'resonanceCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'yieldCompoundAuctionCompoundMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['resonancecompoundauctioncompound', 'yieldcompoundauctioncompoundmark']);

cmd('sunsetvault', 'Heir-war sunset-compound-auction-compound royalties + panel compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'sunsetvault', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND ROYALTIES / PANEL-COMPOUND-AUCTION-COMPOUND COMPOUNDING',
  precedentList: 'sunsetCompoundAuctionCompoundPrecedents', auctionLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND',
  auctionCounter: 'sunsetCompoundAuctionCompoundAuctions',
  skimList: 'sunsetCompoundAuctionCompoundRoyaltyPools',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND', compoundCounter: 'panelCompoundAuctionCompoundMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundRoyalties',
  ownerLabel: 'compound-auction-compound precedent holder',
  recordLabel: 'compound-auction-compound precedents',
  poolPhrase: 'compound-auction-compound precedent pool',
  royaltySource: 'Compound-auction-compound auctions' }),
  ['sunsetcompoundauctioncompound', 'panelcompoundauctioncompoundmark']);
}
