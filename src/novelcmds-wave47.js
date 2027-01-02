// Novel wave-47 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcanon, dissentcanon, lockcanon, forfeitcanon, reprievecanon, royaltycanon, reunioncanon, resonancecanon, sunsetcanon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave47(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 47: buyback canons, dissent canons, lock canons,
// forfeit canons, reprieve canons, royalty canons, reunion
// canons, resonance canons, sunset canons.
// Compound-auction-compound-auction canon precedents /
// compound-auction canon precedents + forgery compounding,
// dissent canon precedents + claim compounding, lock canon
// precedents + ultimate compounding, forfeit canon precedents
// + endowment compounding, reprieve canon precedents + release
// compounding, royalty canon precedents + graduation
// compounding, reunion canon precedents + dividend
// compounding, resonance canon precedents + yield compounding,
// sunset canon precedents + panel compounding. All composed
// into wave 1–46 state: the canon cites the
// wave-45 statute skim pool by 15%), partner compounding marks
// that statute skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 45
// statute skim pools. Canon-suffixed mark/law aliases and
// mandate-law aliases to wave-41/42 mandates, the ordinance-
// mark/ordinance-law aliases to wave-43/44 ordinances and the
// statute-mark/statute-law aliases to wave-45/46 statutes. No
// canon-family name existed in the registry before this wave;
// plain 'canon'/'canons'/'sectcanon' stay free.

cmd('buybackcanon', 'Provenance buyback-compound-auction-compound-auction canon precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcanon', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncanonlaw', 'forgerycompoundauctioncompoundauctioncanonmark']);

cmd('dissentcanon', 'Precedent dissent-compound-auction-compound-auction canon precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcanon', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'claimCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncanonlaw', 'claimcompoundauctioncompoundauctioncanonmark']);

cmd('lockcanon', 'Raid lock-compound-auction-compound-auction canon precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcanon', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'lockCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncanonlaw', 'ultimatecompoundauctioncompoundauctioncanonmark']);

cmd('forfeitcanon', 'Regent forfeit-compound-auction-compound-auction canon precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcanon', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncanonlaw', 'endowmentcompoundauctioncompoundauctioncanonmark']);

cmd('reprievecanon', 'Stable league reprieve-compound-auction-compound-auction canon precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecanon', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncanonlaw', 'releasecompoundauctioncompoundauctioncanonmark']);

cmd('royaltycanon', 'Patent royalty-compound-auction-compound-auction canon precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycanon', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncanonlaw', 'graduationcompoundauctioncompoundauctioncanonmark']);

cmd('reunioncanon', 'Pet syndicate reunion-compound-auction-compound-auction canon precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncanon', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncanonlaw', 'dividendcompoundauctioncompoundauctioncanonmark']);

cmd('resonancecanon', 'Hunter guild hall resonance-compound-auction-compound-auction canon precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecanon', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncanonlaw', 'yieldcompoundauctioncompoundauctioncanonmark']);

cmd('sunsetcanon', 'Heir-war sunset-compound-auction-compound-auction canon precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcanon', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', compoundCounter: 'panelCompoundAuctionCompoundAuctionCanonMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCanonRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CANON', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCanonPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CANON_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncanonlaw', 'panelcompoundauctioncompoundauctioncanonmark']);
}
