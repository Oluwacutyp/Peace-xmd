// Novel wave-61 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackpylon, dissentpylon, lockpylon, forfeitpylon, reprievepylon, royaltypylon, reunionpylon, resonancepylon, sunsetpylon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave61(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 61: buyback pylons, dissent pylons, lock pylons,
// forfeit pylons, reprieve pylons, royalty pylons, reunion
// pylons, resonance pylons, sunset pylons.
// Compound-auction-compound-auction pylon precedents /
// compound-auction pylon precedents + forgery compounding,
// dissent pylon precedents + claim compounding, lock pylon
// precedents + ultimate compounding, forfeit pylon precedents +
// endowment compounding, reprieve pylon precedents + release
// compounding, royalty pylon precedents + graduation
// compounding, reunion pylon precedents + dividend compounding,
// resonance pylon precedents + yield compounding, sunset pylon
// precedents + panel compounding.
// All composed into wave 1–60 state: the pylon cites the
// wave-59 monolith skim pool by 15%), partner compounding marks
// that monolith skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 59
// monolith skim pools. Pylon-suffixed law/mark aliases and
// law/mark aliases and the ledger/charter/writ/decree/edict/
// obelisk/monolith law/mark aliases already route to the older
// commands. No pylon-family name existed in the registry before
// this wave (plain 'tablet' already routes to .enlighten and is
// never a family name); plain 'pylon'/'pylons'/'sectpylon' stay
// free.

cmd('buybackpylon', 'Provenance buyback-compound-auction-compound-auction pylon precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackpylon', icon: '👑🏺🗿🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'buybackCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionpylonlaw', 'forgerycompoundauctioncompoundauctionpylonmark']);

cmd('dissentpylon', 'Precedent dissent-compound-auction-compound-auction pylon precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentpylon', icon: '👑⚖️🗿🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'claimCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'dissentCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionpylonlaw', 'claimcompoundauctioncompoundauctionpylonmark']);

cmd('lockpylon', 'Raid lock-compound-auction-compound-auction pylon precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockpylon', icon: '🏷️🌕🔒🗿🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'lockCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionpylonlaw', 'ultimatecompoundauctioncompoundauctionpylonmark']);

cmd('forfeitpylon', 'Regent forfeit-compound-auction-compound-auction pylon precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitpylon', icon: '🏛️👑⚖️🔨🗿💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionpylonlaw', 'endowmentcompoundauctioncompoundauctionpylonmark']);

cmd('reprievepylon', 'Stable league reprieve-compound-auction-compound-auction pylon precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievepylon', icon: '🐎⬆️🕊️🗿🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'releaseCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionpylonlaw', 'releasecompoundauctioncompoundauctionpylonmark']);

cmd('royaltypylon', 'Patent royalty-compound-auction-compound-auction pylon precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltypylon', icon: '☠️🗿⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'graduationCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionpylonlaw', 'graduationcompoundauctioncompoundauctionpylonmark']);

cmd('reunionpylon', 'Pet syndicate reunion-compound-auction-compound-auction pylon precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionpylon', icon: '🐾🤝↩️🗿🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'dividendCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'reunionCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionpylonlaw', 'dividendcompoundauctioncompoundauctionpylonmark']);

cmd('resonancepylon', 'Hunter guild hall resonance-compound-auction-compound-auction pylon precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancepylon', icon: '🎯🏛️👑🎼🔔🗿', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'yieldCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionpylonlaw', 'yieldcompoundauctioncompoundauctionpylonmark']);

cmd('sunsetpylon', 'Heir-war sunset-compound-auction-compound-auction pylon precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetpylon', icon: '👑🌑🕊️🌇🗿🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'panelCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionpylonlaw', 'panelcompoundauctioncompoundauctionpylonmark']);
}
