// Novel wave-79 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackmegalith, dissentmegalith, lockmegalith, forfeitmegalith, reprievemegalith, royaltymegalith, reunionmegalith, resonancemegalith, sunsetmegalith.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave79(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 79: buyback megaliths, dissent megaliths, lock
// megaliths, forfeit megaliths, reprieve megaliths, royalty
// megaliths, reunion megaliths, resonance megaliths, sunset
// megaliths.
// Compound-auction-compound-auction megalith precedents /
// compound-auction megalith precedents + forgery compounding,
// dissent megalith precedents + claim compounding, lock megalith
// precedents + ultimate compounding, forfeit megalith precedents
// + endowment compounding, reprieve megalith precedents +
// release compounding, royalty megalith precedents + graduation
// compounding, reunion megalith precedents + dividend
// compounding, resonance megalith precedents + yield
// compounding, sunset megalith precedents + panel compounding.
// All composed into wave 1–78 state: the megalith cites the
// wave-77 tumulus skim pool by 15%), partner compounding marks
// that tumulus skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 77
// tumulus skim pools. Megalith-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus law/mark aliases already
// route to the older commands. No megalith-family name existed
// 'megalith'/'megaliths'/'sectmegalith' stay free.

cmd('buybackmegalith', 'Provenance buyback-compound-auction-compound-auction megalith precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackmegalith', icon: '👑🏺🗿🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'buybackCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionmegalithlaw', 'forgerycompoundauctioncompoundauctionmegalithmark']);

cmd('dissentmegalith', 'Precedent dissent-compound-auction-compound-auction megalith precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentmegalith', icon: '👑⚖️🗿🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'claimCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'dissentCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionmegalithlaw', 'claimcompoundauctioncompoundauctionmegalithmark']);

cmd('lockmegalith', 'Raid lock-compound-auction-compound-auction megalith precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockmegalith', icon: '🏷️🌕🔒🗿🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'lockCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionmegalithlaw', 'ultimatecompoundauctioncompoundauctionmegalithmark']);

cmd('forfeitmegalith', 'Regent forfeit-compound-auction-compound-auction megalith precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitmegalith', icon: '🏛️👑⚖️🔨🗿💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionmegalithlaw', 'endowmentcompoundauctioncompoundauctionmegalithmark']);

cmd('reprievemegalith', 'Stable league reprieve-compound-auction-compound-auction megalith precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievemegalith', icon: '🐎⬆️🕊️🗿🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'releaseCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionmegalithlaw', 'releasecompoundauctioncompoundauctionmegalithmark']);

cmd('royaltymegalith', 'Patent royalty-compound-auction-compound-auction megalith precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltymegalith', icon: '☠️🗿⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'graduationCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionmegalithlaw', 'graduationcompoundauctioncompoundauctionmegalithmark']);

cmd('reunionmegalith', 'Pet syndicate reunion-compound-auction-compound-auction megalith precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionmegalith', icon: '🐾🤝↩️🗿🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'dividendCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'reunionCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionmegalithlaw', 'dividendcompoundauctioncompoundauctionmegalithmark']);

cmd('resonancemegalith', 'Hunter guild hall resonance-compound-auction-compound-auction megalith precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancemegalith', icon: '🎯🏛️👑🎼🔔🗿', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'yieldCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionmegalithlaw', 'yieldcompoundauctioncompoundauctionmegalithmark']);

cmd('sunsetmegalith', 'Heir-war sunset-compound-auction-compound-auction megalith precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetmegalith', icon: '👑🌑🕊️🌇🗿🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', compoundCounter: 'panelCompoundAuctionCompoundAuctionMegalithMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionMegalithRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MEGALITH', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionMegalithPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MEGALITH_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionmegalithlaw', 'panelcompoundauctioncompoundauctionmegalithmark']);
}
