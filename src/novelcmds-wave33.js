// Novel wave-33 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcharter, dissentcharter, lockcharter, forfeitcharter, reprievecharter, royaltycharter, reunioncharter, resonancecharter, sunsetcharter.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave33(cmd, deps) {
  const { compoundAuctionCmd, world } = deps;
// ── Wave 33: buyback charters, dissent charters, lock charters,
// forfeit charters, reprieve charters, royalty charters, reunion
// charters, resonance charters, sunset charters.
// swapped per pair: buyback-compound-auction-compound-auction royalties +
// forgery compounding, dissent-compound-auction-compound-auction royalties +
// claim compounding, lock-compound-auction-compound-auction royalties +
// ultimate compounding, forfeit-compound-auction-compound-auction royalties
// + endowment compounding, reprieve-compound-auction-compound-auction
// royalties + release compounding, royalty-compound-auction-compound-auction
// royalties + graduation compounding, reunion-compound-auction-compound-auction
// royalties + dividend compounding, resonance-compound-auction-compound-auction
// royalties + yield compounding, sunset-compound-auction-compound-auction
// royalties + panel compounding. All composed into wave 1–32
// state: the wave-31 ledger compound-auction-compound-auction precedent
// pools for the opener), partner compounding marks the skim pool
// (+10% growth atop each new skim), and the royalty claim
// collects the skim whole. VIP dormant, gear combat-only (races/
// raids/duels grade the body), body levels. Reuses the wave 25
// compoundAuctionCmd body over wave 31 ledger precedent pools.
// Charter-suffixed partner mark aliases/counters: the plain
// partner compound-auction-compound-auction mark aliases already route to
// the wave-31 ledger commands.

cmd('buybackcharter', 'Provenance buyback-compound-auction-compound-auction royalties + forgery compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'buybackcharter', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'buybackCompoundAuctionCompoundAuctionAuctions',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['buybackcompoundauctioncompoundauction', 'forgerycompoundauctioncompoundauctionchartermark']);

cmd('dissentcharter', 'Precedent dissent-compound-auction-compound-auction royalties + claim compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'dissentcharter', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'dissentCompoundAuctionCompoundAuctionAuctions',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'claimCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['dissentcompoundauctioncompoundauction', 'claimcompoundauctioncompoundauctionchartermark']);

cmd('lockcharter', 'Raid lock-compound-auction-compound-auction royalties + ultimate compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'lockcharter', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'lockCompoundAuctionCompoundAuctionAuctions',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['lockcompoundauctioncompoundauction', 'ultimatecompoundauctioncompoundauctionchartermark']);

cmd('forfeitcharter', 'Regent forfeit-compound-auction-compound-auction royalties + endowment compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'forfeitcharter', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'forfeitCompoundAuctionCompoundAuctionAuctions',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['forfeitcompoundauctioncompoundauction', 'endowmentcompoundauctioncompoundauctionchartermark']);

cmd('reprievecharter', 'Stable league reprieve-compound-auction-compound-auction royalties + release compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'reprievecharter', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'reprieveCompoundAuctionCompoundAuctionAuctions',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['reprievecompoundauctioncompoundauction', 'releasecompoundauctioncompoundauctionchartermark']);

cmd('royaltycharter', 'Patent royalty-compound-auction-compound-auction royalties + graduation compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'royaltycharter', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'royaltyCompoundAuctionCompoundAuctionAuctions',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['royaltycompoundauctioncompoundauction', 'graduationcompoundauctioncompoundauctionchartermark']);

cmd('reunioncharter', 'Pet syndicate reunion-compound-auction-compound-auction royalties + dividend compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'reunioncharter', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'reunionCompoundAuctionCompoundAuctionAuctions',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['reunioncompoundauctioncompoundauction', 'dividendcompoundauctioncompoundauctionchartermark']);

cmd('resonancecharter', 'Hunter guild hall resonance-compound-auction-compound-auction royalties + yield compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'resonancecharter', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'resonanceCompoundAuctionCompoundAuctionAuctions',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['resonancecompoundauctioncompoundauction', 'yieldcompoundauctioncompoundauctionchartermark']);

cmd('sunsetcharter', 'Heir-war sunset-compound-auction-compound-auction royalties + panel compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'sunsetcharter', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION ROYALTIES / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER COMPOUNDING',
  precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents', auctionLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  auctionCounter: 'sunsetCompoundAuctionCompoundAuctionAuctions',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER', compoundCounter: 'panelCompoundAuctionCompoundAuctionCharterMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionRoyalties',
  ownerLabel: 'compound-auction-compound-auction precedent holder',
  recordLabel: 'compound-auction-compound-auction precedents',
  poolPhrase: 'compound-auction-compound-auction precedent pool',
  royaltySource: 'Compound-auction-compound-auction auctions' }),
  ['sunsetcompoundauctioncompoundauction', 'panelcompoundauctioncompoundauctionchartermark']);
}
