// Novel wave-81 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackorthostat, dissentorthostat, lockorthostat, forfeitorthostat, reprieveorthostat, royaltyorthostat, reunionorthostat, resonanceorthostat, sunsetorthostat.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave81(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 81: buyback orthostats, dissent orthostats, lock
// orthostats, forfeit orthostats, reprieve orthostats, royalty
// orthostats, reunion orthostats, resonance orthostats, sunset
// orthostats.
// Compound-auction-compound-auction orthostat precedents /
// compound-auction orthostat precedents + forgery compounding,
// dissent orthostat precedents + claim compounding, lock orthostat
// precedents + ultimate compounding, forfeit orthostat precedents
// + endowment compounding, reprieve orthostat precedents +
// release compounding, royalty orthostat precedents + graduation
// compounding, reunion orthostat precedents + dividend
// compounding, resonance orthostat precedents + yield
// compounding, sunset orthostat precedents + panel compounding.
// All composed into wave 1–80 state: the orthostat cites the
// wave-79 megalith skim pool by 15%), partner compounding marks
// that megalith skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 79
// megalith skim pools. Orthostat-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith law/mark aliases already
// route to the older commands. No orthostat-family name existed
// 'orthostat'/'orthostats'/'sectorthostat' stay free.

cmd('buybackorthostat', 'Provenance buyback-compound-auction-compound-auction orthostat precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackorthostat', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'buybackCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionorthostatlaw', 'forgerycompoundauctioncompoundauctionorthostatmark']);

cmd('dissentorthostat', 'Precedent dissent-compound-auction-compound-auction orthostat precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentorthostat', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'claimCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'dissentCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionorthostatlaw', 'claimcompoundauctioncompoundauctionorthostatmark']);

cmd('lockorthostat', 'Raid lock-compound-auction-compound-auction orthostat precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockorthostat', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'lockCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionorthostatlaw', 'ultimatecompoundauctioncompoundauctionorthostatmark']);

cmd('forfeitorthostat', 'Regent forfeit-compound-auction-compound-auction orthostat precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitorthostat', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionorthostatlaw', 'endowmentcompoundauctioncompoundauctionorthostatmark']);

cmd('reprieveorthostat', 'Stable league reprieve-compound-auction-compound-auction orthostat precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveorthostat', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'releaseCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionorthostatlaw', 'releasecompoundauctioncompoundauctionorthostatmark']);

cmd('royaltyorthostat', 'Patent royalty-compound-auction-compound-auction orthostat precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyorthostat', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'graduationCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionorthostatlaw', 'graduationcompoundauctioncompoundauctionorthostatmark']);

cmd('reunionorthostat', 'Pet syndicate reunion-compound-auction-compound-auction orthostat precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionorthostat', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'dividendCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'reunionCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionorthostatlaw', 'dividendcompoundauctioncompoundauctionorthostatmark']);

cmd('resonanceorthostat', 'Hunter guild hall resonance-compound-auction-compound-auction orthostat precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceorthostat', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'yieldCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionorthostatlaw', 'yieldcompoundauctioncompoundauctionorthostatmark']);

cmd('sunsetorthostat', 'Heir-war sunset-compound-auction-compound-auction orthostat precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetorthostat', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'panelCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionorthostatlaw', 'panelcompoundauctioncompoundauctionorthostatmark']);
}
