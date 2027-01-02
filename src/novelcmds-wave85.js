// Novel wave-85 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacksarsen, dissentsarsen, locksarsen, forfeitsarsen, reprievesarsen, royaltysarsen, reunionsarsen, resonancesarsen, sunsetsarsen.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave85(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 85: buyback sarsens, dissent sarsens, lock
// sarsens, forfeit sarsens, reprieve sarsens, royalty
// sarsens, reunion sarsens, resonance sarsens, sunset
// sarsens.
// Compound-auction-compound-auction sarsen precedents /
// compound-auction sarsen precedents + forgery compounding,
// dissent sarsen precedents + claim compounding, lock sarsen
// precedents + ultimate compounding, forfeit sarsen precedents
// + endowment compounding, reprieve sarsen precedents +
// release compounding, royalty sarsen precedents + graduation
// compounding, reunion sarsen precedents + dividend
// compounding, resonance sarsen precedents + yield
// compounding, sunset sarsen precedents + panel compounding.
// All composed into wave 1–84 state: the sarsen cites the
// wave-83 capstone skim pool by 15%), partner compounding marks
// that capstone skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 83
// capstone skim pools. Sarsen-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone law/mark aliases already
// route to the older commands. No sarsen-family name existed
// 'sarsen'/'sarsens'/'sectsarsen' stay free.

cmd('buybacksarsen', 'Provenance buyback-compound-auction-compound-auction sarsen precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacksarsen', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionsarsenlaw', 'forgerycompoundauctioncompoundauctionsarsenmark']);

cmd('dissentsarsen', 'Precedent dissent-compound-auction-compound-auction sarsen precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentsarsen', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'claimCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionsarsenlaw', 'claimcompoundauctioncompoundauctionsarsenmark']);

cmd('locksarsen', 'Raid lock-compound-auction-compound-auction sarsen precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locksarsen', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'lockCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionsarsenlaw', 'ultimatecompoundauctioncompoundauctionsarsenmark']);

cmd('forfeitsarsen', 'Regent forfeit-compound-auction-compound-auction sarsen precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitsarsen', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionsarsenlaw', 'endowmentcompoundauctioncompoundauctionsarsenmark']);

cmd('reprievesarsen', 'Stable league reprieve-compound-auction-compound-auction sarsen precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievesarsen', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionsarsenlaw', 'releasecompoundauctioncompoundauctionsarsenmark']);

cmd('royaltysarsen', 'Patent royalty-compound-auction-compound-auction sarsen precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltysarsen', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionsarsenlaw', 'graduationcompoundauctioncompoundauctionsarsenmark']);

cmd('reunionsarsen', 'Pet syndicate reunion-compound-auction-compound-auction sarsen precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionsarsen', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionsarsenlaw', 'dividendcompoundauctioncompoundauctionsarsenmark']);

cmd('resonancesarsen', 'Hunter guild hall resonance-compound-auction-compound-auction sarsen precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancesarsen', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionsarsenlaw', 'yieldcompoundauctioncompoundauctionsarsenmark']);

cmd('sunsetsarsen', 'Heir-war sunset-compound-auction-compound-auction sarsen precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetsarsen', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', compoundCounter: 'panelCompoundAuctionCompoundAuctionSarsenMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionSarsenRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SARSEN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionSarsenPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SARSEN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionsarsenlaw', 'panelcompoundauctioncompoundauctionsarsenmark']);
}
