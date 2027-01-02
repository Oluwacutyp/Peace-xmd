// Novel wave-43 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackordinance, dissentordinance, lockordinance, forfeitordinance, reprieveordinance, royaltyordinance, reunionordinance, resonanceordinance, sunsetordinance.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave43(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 43: buyback ordinances, dissent ordinances, lock
// ordinances, forfeit ordinances, reprieve ordinances, royalty
// ordinances, reunion ordinances, resonance ordinances, sunset
// ordinances.
// Compound-auction-compound-auction ordinance precedents /
// compound-auction ordinance precedents + forgery compounding,
// dissent ordinance precedents + claim compounding, lock ordinance
// precedents + ultimate compounding, forfeit ordinance precedents
// + endowment compounding, reprieve ordinance precedents + release
// compounding, royalty ordinance precedents + graduation
// compounding, reunion ordinance precedents + dividend
// compounding, resonance ordinance precedents + yield compounding,
// sunset ordinance precedents + panel compounding. All composed
// into wave 1–42 state: the ordinance cites the
// wave-41 mandate skim pool by 15%), partner compounding marks
// that mandate skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 41
// mandate skim pools. Ordinance-suffixed mark/law aliases and
// decree-law aliases to wave-37 decrees, the edict-mark/
// edict-law aliases to wave-39/40 edicts and the mandate-mark/
// mandate-law aliases to wave-41/42 mandates. No ordinance-family
// 'ordinance'/'ordinances'/'sectordinance' stay free.

cmd('buybackordinance', 'Provenance buyback-compound-auction-compound-auction ordinance precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackordinance', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionordinancelaw', 'forgerycompoundauctioncompoundauctionordinancemark']);

cmd('dissentordinance', 'Precedent dissent-compound-auction-compound-auction ordinance precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentordinance', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'claimCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionordinancelaw', 'claimcompoundauctioncompoundauctionordinancemark']);

cmd('lockordinance', 'Raid lock-compound-auction-compound-auction ordinance precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockordinance', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'lockCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionordinancelaw', 'ultimatecompoundauctioncompoundauctionordinancemark']);

cmd('forfeitordinance', 'Regent forfeit-compound-auction-compound-auction ordinance precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitordinance', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionordinancelaw', 'endowmentcompoundauctioncompoundauctionordinancemark']);

cmd('reprieveordinance', 'Stable league reprieve-compound-auction-compound-auction ordinance precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveordinance', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionordinancelaw', 'releasecompoundauctioncompoundauctionordinancemark']);

cmd('royaltyordinance', 'Patent royalty-compound-auction-compound-auction ordinance precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyordinance', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionordinancelaw', 'graduationcompoundauctioncompoundauctionordinancemark']);

cmd('reunionordinance', 'Pet syndicate reunion-compound-auction-compound-auction ordinance precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionordinance', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionordinancelaw', 'dividendcompoundauctioncompoundauctionordinancemark']);

cmd('resonanceordinance', 'Hunter guild hall resonance-compound-auction-compound-auction ordinance precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceordinance', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionordinancelaw', 'yieldcompoundauctioncompoundauctionordinancemark']);

cmd('sunsetordinance', 'Heir-war sunset-compound-auction-compound-auction ordinance precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetordinance', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', compoundCounter: 'panelCompoundAuctionCompoundAuctionOrdinanceMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionOrdinanceRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORDINANCE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionOrdinancePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ORDINANCE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionordinancelaw', 'panelcompoundauctioncompoundauctionordinancemark']);
}
