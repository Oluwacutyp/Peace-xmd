// Novel wave-55 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackstele, dissentstele, lockstele, forfeitstele, reprievestele, royaltystele, reunionstele, resonancestele, sunsetstele.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave55(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 55: buyback steles, dissent steles, lock steles,
// forfeit steles, reprieve steles, royalty steles, reunion
// steles, resonance steles, sunset steles.
// Compound-auction-compound-auction stele precedents /
// compound-auction stele precedents + forgery compounding,
// dissent stele precedents + claim compounding, lock stele
// precedents + ultimate compounding, forfeit stele precedents
// + endowment compounding, reprieve stele precedents +
// release compounding, royalty stele precedents + graduation
// compounding, reunion stele precedents + dividend
// compounding, resonance stele precedents + yield compounding,
// sunset stele precedents + panel compounding. All composed
// into wave 1–54 state: the stele cites the
// wave-53 scroll skim pool by 15%), partner compounding marks
// that scroll skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 53
// scroll skim pools. Stele-suffixed mark/law aliases and
// codex-mark/codex-law aliases to wave-49/50 codexes, the
// tome-mark/tome-law aliases to wave-51/52 tomes and the
// scroll-mark/scroll-law aliases to wave-53/54 scrolls. No
// stele-family name existed in the registry before this wave
// (plain 'tablet' already routes to .enlighten); plain
// 'stele'/'steles'/'sectstele' stay free.

cmd('buybackstele', 'Provenance buyback-compound-auction-compound-auction stele precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackstele', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionstelelaw', 'forgerycompoundauctioncompoundauctionstelemark']);

cmd('dissentstele', 'Precedent dissent-compound-auction-compound-auction stele precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentstele', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'claimCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionstelelaw', 'claimcompoundauctioncompoundauctionstelemark']);

cmd('lockstele', 'Raid lock-compound-auction-compound-auction stele precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockstele', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'lockCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionstelelaw', 'ultimatecompoundauctioncompoundauctionstelemark']);

cmd('forfeitstele', 'Regent forfeit-compound-auction-compound-auction stele precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitstele', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionstelelaw', 'endowmentcompoundauctioncompoundauctionstelemark']);

cmd('reprievestele', 'Stable league reprieve-compound-auction-compound-auction stele precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievestele', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionstelelaw', 'releasecompoundauctioncompoundauctionstelemark']);

cmd('royaltystele', 'Patent royalty-compound-auction-compound-auction stele precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltystele', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionstelelaw', 'graduationcompoundauctioncompoundauctionstelemark']);

cmd('reunionstele', 'Pet syndicate reunion-compound-auction-compound-auction stele precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionstele', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionstelelaw', 'dividendcompoundauctioncompoundauctionstelemark']);

cmd('resonancestele', 'Hunter guild hall resonance-compound-auction-compound-auction stele precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancestele', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionstelelaw', 'yieldcompoundauctioncompoundauctionstelemark']);

cmd('sunsetstele', 'Heir-war sunset-compound-auction-compound-auction stele precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetstele', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'panelCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionstelelaw', 'panelcompoundauctioncompoundauctionstelemark']);
}
