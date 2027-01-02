// Novel wave-59 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackmonolith, dissentmonolith, lockmonolith, forfeitmonolith, reprievemonolith, royaltymonolith, reunionmonolith, resonancemonolith, sunsetmonolith.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave59(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 59: buyback monoliths, dissent monoliths, lock
// monoliths, forfeit monoliths, reprieve monoliths, royalty
// monoliths, reunion monoliths, resonance monoliths, sunset
// monoliths.
// Compound-auction-compound-auction monolith precedents /
// compound-auction monolith precedents + forgery compounding,
// dissent monolith precedents + claim compounding, lock monolith
// precedents + ultimate compounding, forfeit monolith precedents
// + endowment compounding, reprieve monolith precedents +
// release compounding, royalty monolith precedents + graduation
// compounding, reunion monolith precedents + dividend
// compounding, resonance monolith precedents + yield
// compounding, sunset monolith precedents + panel compounding.
// All composed into wave 1–58 state: the monolith cites the
// wave-57 obelisk skim pool by 15%), partner compounding marks
// that obelisk skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 57
// obelisk skim pools. Monolith-suffixed mark/law aliases and
// commands, the charter-mark aliases to wave-33/34 charters, the
// writ-mark/writ-law aliases to wave-35/36 writs, the
// wave-55/56 steles and the obelisk-mark/obelisk-law aliases to
// wave-57/58 obelisks. No monolith-family name existed in the

cmd('buybackmonolith', 'Provenance buyback-compound-auction-compound-auction monolith precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackmonolith', icon: '👑🏺🗿🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'buybackCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionmonolithlaw', 'forgerycompoundauctioncompoundauctionmonolithmark']);

cmd('dissentmonolith', 'Precedent dissent-compound-auction-compound-auction monolith precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentmonolith', icon: '👑⚖️🗿🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'claimCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'dissentCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionmonolithlaw', 'claimcompoundauctioncompoundauctionmonolithmark']);

cmd('lockmonolith', 'Raid lock-compound-auction-compound-auction monolith precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockmonolith', icon: '🏷️🌕🔒🗿🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'lockCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionmonolithlaw', 'ultimatecompoundauctioncompoundauctionmonolithmark']);

cmd('forfeitmonolith', 'Regent forfeit-compound-auction-compound-auction monolith precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitmonolith', icon: '🏛️👑⚖️🔨🗿💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionmonolithlaw', 'endowmentcompoundauctioncompoundauctionmonolithmark']);

cmd('reprievemonolith', 'Stable league reprieve-compound-auction-compound-auction monolith precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievemonolith', icon: '🐎⬆️🕊️🗿🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'releaseCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionmonolithlaw', 'releasecompoundauctioncompoundauctionmonolithmark']);

cmd('royaltymonolith', 'Patent royalty-compound-auction-compound-auction monolith precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltymonolith', icon: '☠️🗿⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'graduationCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionmonolithlaw', 'graduationcompoundauctioncompoundauctionmonolithmark']);

cmd('reunionmonolith', 'Pet syndicate reunion-compound-auction-compound-auction monolith precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionmonolith', icon: '🐾🤝↩️🗿🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'dividendCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'reunionCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionmonolithlaw', 'dividendcompoundauctioncompoundauctionmonolithmark']);

cmd('resonancemonolith', 'Hunter guild hall resonance-compound-auction-compound-auction monolith precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancemonolith', icon: '🎯🏛️👑🎼🔔🗿', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'yieldCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionmonolithlaw', 'yieldcompoundauctioncompoundauctionmonolithmark']);

cmd('sunsetmonolith', 'Heir-war sunset-compound-auction-compound-auction monolith precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetmonolith', icon: '👑🌑🕊️🌇🗿🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'panelCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionmonolithlaw', 'panelcompoundauctioncompoundauctionmonolithmark']);
}
