// Novel wave-49 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcodex, dissentcodex, lockcodex, forfeitcodex, reprievecodex, royaltycodex, reunioncodex, resonancecodex, sunsetcodex.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave49(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 49: buyback codexes, dissent codexes, lock codexes,
// forfeit codexes, reprieve codexes, royalty codexes, reunion
// codexes, resonance codexes, sunset codexes.
// Compound-auction-compound-auction codex precedents /
// compound-auction codex precedents + forgery compounding,
// dissent codex precedents + claim compounding, lock codex
// precedents + ultimate compounding, forfeit codex precedents
// + endowment compounding, reprieve codex precedents + release
// compounding, royalty codex precedents + graduation
// compounding, reunion codex precedents + dividend
// compounding, resonance codex precedents + yield compounding,
// sunset codex precedents + panel compounding. All composed
// into wave 1–48 state: the codex cites the
// wave-47 canon skim pool by 15%), partner compounding marks
// that canon skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 47
// canon skim pools. Codex-suffixed mark/law aliases and
// the canon-mark/canon-law aliases to wave-47/48 canons. No
// plain 'codex'/'codexes'/'sectcodex' stay free.

cmd('buybackcodex', 'Provenance buyback-compound-auction-compound-auction codex precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcodex', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncodexlaw', 'forgerycompoundauctioncompoundauctioncodexmark']);

cmd('dissentcodex', 'Precedent dissent-compound-auction-compound-auction codex precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcodex', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'claimCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncodexlaw', 'claimcompoundauctioncompoundauctioncodexmark']);

cmd('lockcodex', 'Raid lock-compound-auction-compound-auction codex precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcodex', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'lockCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncodexlaw', 'ultimatecompoundauctioncompoundauctioncodexmark']);

cmd('forfeitcodex', 'Regent forfeit-compound-auction-compound-auction codex precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcodex', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncodexlaw', 'endowmentcompoundauctioncompoundauctioncodexmark']);

cmd('reprievecodex', 'Stable league reprieve-compound-auction-compound-auction codex precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecodex', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncodexlaw', 'releasecompoundauctioncompoundauctioncodexmark']);

cmd('royaltycodex', 'Patent royalty-compound-auction-compound-auction codex precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycodex', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncodexlaw', 'graduationcompoundauctioncompoundauctioncodexmark']);

cmd('reunioncodex', 'Pet syndicate reunion-compound-auction-compound-auction codex precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncodex', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncodexlaw', 'dividendcompoundauctioncompoundauctioncodexmark']);

cmd('resonancecodex', 'Hunter guild hall resonance-compound-auction-compound-auction codex precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecodex', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncodexlaw', 'yieldcompoundauctioncompoundauctioncodexmark']);

cmd('sunsetcodex', 'Heir-war sunset-compound-auction-compound-auction codex precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcodex', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'panelCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncodexlaw', 'panelcompoundauctioncompoundauctioncodexmark']);
}
