// Novel wave-51 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacktome, dissenttome, locktome, forfeittome, reprievetome, royaltytome, reuniontome, resonancetome, sunsettome.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave51(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 51: buyback tomes, dissent tomes, lock tomes,
// forfeit tomes, reprieve tomes, royalty tomes, reunion
// tomes, resonance tomes, sunset tomes.
// Compound-auction-compound-auction tome precedents /
// compound-auction tome precedents + forgery compounding,
// dissent tome precedents + claim compounding, lock tome
// precedents + ultimate compounding, forfeit tome precedents
// + endowment compounding, reprieve tome precedents + release
// compounding, royalty tome precedents + graduation
// compounding, reunion tome precedents + dividend
// compounding, resonance tome precedents + yield compounding,
// sunset tome precedents + panel compounding. All composed
// into wave 1–50 state: the tome cites the
// wave-49 codex skim pool by 15%), partner compounding marks
// that codex skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 49
// codex skim pools. Tome-suffixed mark/law aliases and
// the codex-mark/codex-law aliases to wave-49/50 codexes. No
// tome-family name existed in the registry before this wave;
// plain 'tome'/'tomes'/'secttome' stay free.

cmd('buybacktome', 'Provenance buyback-compound-auction-compound-auction tome precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacktome', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiontomelaw', 'forgerycompoundauctioncompoundauctiontomemark']);

cmd('dissenttome', 'Precedent dissent-compound-auction-compound-auction tome precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenttome', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'claimCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiontomelaw', 'claimcompoundauctioncompoundauctiontomemark']);

cmd('locktome', 'Raid lock-compound-auction-compound-auction tome precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locktome', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'lockCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiontomelaw', 'ultimatecompoundauctioncompoundauctiontomemark']);

cmd('forfeittome', 'Regent forfeit-compound-auction-compound-auction tome precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeittome', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiontomelaw', 'endowmentcompoundauctioncompoundauctiontomemark']);

cmd('reprievetome', 'Stable league reprieve-compound-auction-compound-auction tome precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievetome', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiontomelaw', 'releasecompoundauctioncompoundauctiontomemark']);

cmd('royaltytome', 'Patent royalty-compound-auction-compound-auction tome precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltytome', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiontomelaw', 'graduationcompoundauctioncompoundauctiontomemark']);

cmd('reuniontome', 'Pet syndicate reunion-compound-auction-compound-auction tome precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniontome', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiontomelaw', 'dividendcompoundauctioncompoundauctiontomemark']);

cmd('resonancetome', 'Hunter guild hall resonance-compound-auction-compound-auction tome precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancetome', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiontomelaw', 'yieldcompoundauctioncompoundauctiontomemark']);

cmd('sunsettome', 'Heir-war sunset-compound-auction-compound-auction tome precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsettome', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'panelCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiontomelaw', 'panelcompoundauctioncompoundauctiontomemark']);
}
