// Novel wave-45 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackstatute, dissentstatute, lockstatute, forfeitstatute, reprievestatute, royaltystatute, reunionstatute, resonancestatute, sunsetstatute.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave45(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 45: buyback statutes, dissent statutes, lock statutes,
// forfeit statutes, reprieve statutes, royalty statutes, reunion
// statutes, resonance statutes, sunset statutes.
// Compound-auction-compound-auction statute precedents /
// compound-auction statute precedents + forgery compounding,
// dissent statute precedents + claim compounding, lock statute
// precedents + ultimate compounding, forfeit statute precedents
// + endowment compounding, reprieve statute precedents + release
// compounding, royalty statute precedents + graduation
// compounding, reunion statute precedents + dividend
// compounding, resonance statute precedents + yield compounding,
// sunset statute precedents + panel compounding. All composed
// into wave 1–44 state: the statute cites the
// wave-43 ordinance skim pool by 15%), partner compounding marks
// that ordinance skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 43
// ordinance skim pools. Statute-suffixed mark/law aliases and
// edict-law aliases to wave-39/40 edicts, the mandate-mark/
// mandate-law aliases to wave-41/42 mandates and the ordinance-
// mark/ordinance-law aliases to wave-43/44 ordinances. No
// statute-family name existed in the registry before this wave;
// plain 'statute'/'statutes'/'sectstatute' stay free.

cmd('buybackstatute', 'Provenance buyback-compound-auction-compound-auction statute precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackstatute', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionstatutelaw', 'forgerycompoundauctioncompoundauctionstatutemark']);

cmd('dissentstatute', 'Precedent dissent-compound-auction-compound-auction statute precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentstatute', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'claimCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionstatutelaw', 'claimcompoundauctioncompoundauctionstatutemark']);

cmd('lockstatute', 'Raid lock-compound-auction-compound-auction statute precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockstatute', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'lockCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionstatutelaw', 'ultimatecompoundauctioncompoundauctionstatutemark']);

cmd('forfeitstatute', 'Regent forfeit-compound-auction-compound-auction statute precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitstatute', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionstatutelaw', 'endowmentcompoundauctioncompoundauctionstatutemark']);

cmd('reprievestatute', 'Stable league reprieve-compound-auction-compound-auction statute precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievestatute', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionstatutelaw', 'releasecompoundauctioncompoundauctionstatutemark']);

cmd('royaltystatute', 'Patent royalty-compound-auction-compound-auction statute precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltystatute', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionstatutelaw', 'graduationcompoundauctioncompoundauctionstatutemark']);

cmd('reunionstatute', 'Pet syndicate reunion-compound-auction-compound-auction statute precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionstatute', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionstatutelaw', 'dividendcompoundauctioncompoundauctionstatutemark']);

cmd('resonancestatute', 'Hunter guild hall resonance-compound-auction-compound-auction statute precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancestatute', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionstatutelaw', 'yieldcompoundauctioncompoundauctionstatutemark']);

cmd('sunsetstatute', 'Heir-war sunset-compound-auction-compound-auction statute precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetstatute', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'panelCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionstatutelaw', 'panelcompoundauctioncompoundauctionstatutemark']);
}
