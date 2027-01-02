// Novel wave-31 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackledger, dissentledger, lockledger, forfeitledger, reprieveledger, royaltyledger, reunionledger, resonanceledger, sunsetledger.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave31(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 31: buyback ledgers, dissent ledgers, lock ledgers,
// forfeit ledgers, reprieve ledgers, royalty ledgers, reunion
// ledgers, resonance ledgers, sunset ledgers.
// Compound-auction-compound-auction precedents / auction
// compounding swapped per pair: buyback-compound-auction-
// compound-auction precedents + forgery-compound-auction-
// compound-auction compounding, dissent-compound-auction-
// compound-auction precedents + claim-compound-auction-compound-
// auction compounding, lock-compound-auction-compound-auction
// precedents + ultimate-compound-auction-compound-auction
// compounding, forfeit-compound-auction-compound-auction
// precedents + endowment-compound-auction-compound-auction
// compounding, reprieve-compound-auction-compound-auction
// precedents + release-compound-auction-compound-auction
// compounding, royalty-compound-auction-compound-auction
// precedents + graduation-compound-auction-compound-auction
// compounding, reunion-compound-auction-compound-auction
// precedents + dividend-compound-auction-compound-auction
// compounding, resonance-compound-auction-compound-auction
// precedents + yield-compound-auction-compound-auction
// compounding, sunset-compound-auction-compound-auction
// precedents + panel-compound-auction-compound-auction
// compounding. All composed into wave 1–30 state: partner
// auction compounding marks the first-in-pair compound-auction-
// compound skim pool (+10% growth atop each new skim),
// precedent cite deepens the next royalty claim (+15%, holder
// paid 5), and the royalty claim collects skim + citations and
// writes fresh compound-auction-compound-auction law. VIP
// body levels. Reuses the wave 23 compoundPrecedentCmd body
// over wave 29 skim pools.

cmd('buybackledger', 'Provenance buyback-compound-auction-compound-auction precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackledger', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.buybackvault auction close' }),
  ['buybackcompoundauctioncompoundauctionlaw', 'forgerycompoundauctioncompoundauctionmark']);

cmd('dissentledger', 'Precedent dissent-compound-auction-compound-auction precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentledger', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'claimCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.dissentvault auction close' }),
  ['dissentcompoundauctioncompoundauctionlaw', 'claimcompoundauctioncompoundauctionmark']);

cmd('lockledger', 'Raid lock-compound-auction-compound-auction precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockledger', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.lockvault auction close' }),
  ['lockcompoundauctioncompoundauctionlaw', 'ultimatecompoundauctioncompoundauctionmark']);

cmd('forfeitledger', 'Regent forfeit-compound-auction-compound-auction precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitledger', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.forfeitvault auction close' }),
  ['forfeitcompoundauctioncompoundauctionlaw', 'endowmentcompoundauctioncompoundauctionmark']);

cmd('reprieveledger', 'Stable league reprieve-compound-auction-compound-auction precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveledger', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'releaseCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.reprievevault auction close' }),
  ['reprievecompoundauctioncompoundauctionlaw', 'releasecompoundauctioncompoundauctionmark']);

cmd('royaltyledger', 'Patent royalty-compound-auction-compound-auction precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyledger', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'graduationCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.royaltyvault auction close' }),
  ['royaltycompoundauctioncompoundauctionlaw', 'graduationcompoundauctioncompoundauctionmark']);

cmd('reunionledger', 'Pet syndicate reunion-compound-auction-compound-auction precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionledger', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'dividendCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.reunionvault auction close' }),
  ['reunioncompoundauctioncompoundauctionlaw', 'dividendcompoundauctioncompoundauctionmark']);

cmd('resonanceledger', 'Hunter guild hall resonance-compound-auction-compound-auction precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceledger', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'yieldCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.resonancevault auction close' }),
  ['resonancecompoundauctioncompoundauctionlaw', 'yieldcompoundauctioncompoundauctionmark']);

cmd('sunsetledger', 'Heir-war sunset-compound-auction-compound-auction precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetledger', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'panelCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.sunsetvault auction close' }),
  ['sunsetcompoundauctioncompoundauctionlaw', 'panelcompoundauctioncompoundauctionmark']);
}
