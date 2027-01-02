// Novel wave-27 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackseal, dissentseal, lockseal, forfeitseal, reprieveseal, royaltyseal, reunionseal, resonanceseal, sunsetseal.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave27(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 27: buyback seals, dissent seals, lock seals, forfeit
// seals, reprieve seals, royalty seals, reunion seals, resonance
// seals, sunset seals.
// Compound-auction-compound precedents / auction compounding
// swapped per pair: buyback-compound-auction-compound precedents
// + forgery-auction compounding, dissent-compound-auction-
// compound precedents + claim-auction compounding, lock-
// compound-auction-compound precedents + ultimate-auction
// compounding, forfeit-compound-auction-compound precedents +
// endowment-auction compounding, reprieve-compound-auction-
// compound precedents + release-auction compounding, royalty-
// compound-auction-compound precedents + graduation-auction
// compounding, reunion-compound-auction-compound precedents +
// dividend-auction compounding, resonance-compound-auction-
// compound precedents + yield-auction compounding, sunset-
// compound-auction-compound precedents + panel-auction
// compounding. All composed into wave 1–26 state: partner
// auction compounding marks the first-in-pair compound-auction
// skim pool (+10% growth atop each new skim), precedent cite
// royalty claim collects skim + citations and writes fresh
// compound-auction-compound law. VIP dormant, gear combat-only
// (races/raids/duels grade the body), body levels. Reuses the
// wave 23 compoundPrecedentCmd body over wave 25 skim pools.

cmd('buybackseal', 'Provenance buyback-compound-auction-compound precedents + forgery-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackseal', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND PRECEDENTS / FORGERY-AUCTION COMPOUNDING',
  skimList: 'buybackCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-AUCTION', compoundCounter: 'forgeryAuctionCompoundMarks',
  royaltyCounter: 'buybackCompoundAuctionRoyalties', precedentList: 'buybackCompoundAuctionCompoundPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'buybackCompoundAuctionCompoundPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.buybackmark auction close' }),
  ['buybackcompoundauctioncompoundlaw', 'forgeryauctioncompoundmark']);

cmd('dissentseal', 'Precedent dissent-compound-auction-compound precedents + claim-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentseal', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND PRECEDENTS / CLAIM-AUCTION COMPOUNDING',
  skimList: 'dissentCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-AUCTION', compoundCounter: 'claimAuctionCompoundMarks',
  royaltyCounter: 'dissentCompoundAuctionRoyalties', precedentList: 'dissentCompoundAuctionCompoundPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'dissentCompoundAuctionCompoundPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.dissentmark auction close' }),
  ['dissentcompoundauctioncompoundlaw', 'claimauctioncompoundmark']);

cmd('lockseal', 'Raid lock-compound-auction-compound precedents + ultimate-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockseal', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND PRECEDENTS / ULTIMATE-AUCTION COMPOUNDING',
  skimList: 'lockCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-AUCTION', compoundCounter: 'ultimateAuctionCompoundMarks',
  royaltyCounter: 'lockCompoundAuctionRoyalties', precedentList: 'lockCompoundAuctionCompoundPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'lockCompoundAuctionCompoundPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.lockcite auction close' }),
  ['lockcompoundauctioncompoundlaw', 'ultimateauctioncompoundmark']);

cmd('forfeitseal', 'Regent forfeit-compound-auction-compound precedents + endowment-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitseal', icon: '🏛️👑⚖️📜🔨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND PRECEDENTS / ENDOWMENT-AUCTION COMPOUNDING',
  skimList: 'forfeitCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-AUCTION', compoundCounter: 'endowmentAuctionCompoundMarks',
  royaltyCounter: 'forfeitCompoundAuctionRoyalties', precedentList: 'forfeitCompoundAuctionCompoundPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'forfeitCompoundAuctionCompoundPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.forfeitcite auction close' }),
  ['forfeitcompoundauctioncompoundlaw', 'endowmentauctioncompoundmark']);

cmd('reprieveseal', 'Stable league reprieve-compound-auction-compound precedents + release-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveseal', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND PRECEDENTS / RELEASE-AUCTION COMPOUNDING',
  skimList: 'reprieveCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-AUCTION', compoundCounter: 'releaseAuctionCompoundMarks',
  royaltyCounter: 'reprieveCompoundAuctionRoyalties', precedentList: 'reprieveCompoundAuctionCompoundPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'reprieveCompoundAuctionCompoundPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.reprievecite auction close' }),
  ['reprievecompoundauctioncompoundlaw', 'releaseauctioncompoundmark']);

cmd('royaltyseal', 'Patent royalty-compound-auction-compound precedents + graduation-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyseal', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND PRECEDENTS / GRADUATION-AUCTION COMPOUNDING',
  skimList: 'royaltyCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-AUCTION', compoundCounter: 'graduationAuctionCompoundMarks',
  royaltyCounter: 'royaltyCompoundAuctionRoyalties', precedentList: 'royaltyCompoundAuctionCompoundPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'royaltyCompoundAuctionCompoundPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.royaltycite auction close' }),
  ['royaltycompoundauctioncompoundlaw', 'graduationauctioncompoundmark']);

cmd('reunionseal', 'Pet syndicate reunion-compound-auction-compound precedents + dividend-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionseal', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND PRECEDENTS / DIVIDEND-AUCTION COMPOUNDING',
  skimList: 'reunionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-AUCTION', compoundCounter: 'dividendAuctionCompoundMarks',
  royaltyCounter: 'reunionCompoundAuctionRoyalties', precedentList: 'reunionCompoundAuctionCompoundPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'reunionCompoundAuctionCompoundPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.reunioncite auction close' }),
  ['reunioncompoundauctioncompoundlaw', 'dividendauctioncompoundmark']);

cmd('resonanceseal', 'Hunter guild hall resonance-compound-auction-compound precedents + yield-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceseal', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND PRECEDENTS / YIELD-AUCTION COMPOUNDING',
  skimList: 'resonanceCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-AUCTION', compoundCounter: 'yieldAuctionCompoundMarks',
  royaltyCounter: 'resonanceCompoundAuctionRoyalties', precedentList: 'resonanceCompoundAuctionCompoundPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'resonanceCompoundAuctionCompoundPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.resonancemark auction close' }),
  ['resonancecompoundauctioncompoundlaw', 'yieldauctioncompoundmark']);

cmd('sunsetseal', 'Heir-war sunset-compound-auction-compound precedents + panel-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetseal', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND PRECEDENTS / PANEL-AUCTION COMPOUNDING',
  skimList: 'sunsetCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-AUCTION', compoundCounter: 'panelAuctionCompoundMarks',
  royaltyCounter: 'sunsetCompoundAuctionRoyalties', precedentList: 'sunsetCompoundAuctionCompoundPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND', precedentCounter: 'sunsetCompoundAuctionCompoundPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, source: '.sunsetcite auction close' }),
  ['sunsetcompoundauctioncompoundlaw', 'panelauctioncompoundmark']);
}
