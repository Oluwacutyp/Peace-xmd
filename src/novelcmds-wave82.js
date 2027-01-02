// Novel wave-82 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryorthostat, claimorthostat, ultimateorthostat, endowmentorthostat, releaseorthostat, graduationorthostat, dividendorthostat, yieldorthostat, panelorthostat.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave82(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 82: forgery orthostats, claim orthostats, ultimate
// orthostats, endowment orthostats, release orthostats,
// graduation orthostats, dividend orthostats, yield orthostats,
// panel orthostats.
// compound-auction orthostat precedents + buyback compounding,
// claim orthostat precedents + dissent compounding, ultimate
// orthostat precedents + lock compounding, endowment orthostat
// precedents + forfeit compounding, release orthostat
// precedents + reprieve compounding, graduation orthostat
// precedents + royalty compounding, dividend orthostat
// precedents + reunion compounding, yield orthostat precedents
// + resonance compounding, panel orthostat precedents + sunset
// compounding.
// All composed into wave 1–81 state: the orthostat cites the
// wave-80 megalith skim pool by 15%), first-in-pair compounding
// marks that megalith skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 80
// counters complement wave 81's: the plain compound-auction-
// cromlech/cairn/trilithon/henge/barrow/tumulus/megalith law/mark aliases already route
// to the older commands. No orthostat-family name existed
// in the registry before wave 81 (plain 'tablet' already

cmd('forgeryorthostat', 'Provenance forgery-compound-auction-compound-auction orthostat precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryorthostat', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'buybackCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionorthostatlaw', 'buybackcompoundauctioncompoundauctionorthostatmark']);

cmd('claimorthostat', 'Precedent claim-compound-auction-compound-auction orthostat precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimorthostat', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'dissentCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'claimCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionorthostatlaw', 'dissentcompoundauctioncompoundauctionorthostatmark']);

cmd('ultimateorthostat', 'Raid ultimate-compound-auction-compound-auction orthostat precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateorthostat', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'lockCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionorthostatlaw', 'lockcompoundauctioncompoundauctionorthostatmark']);

cmd('endowmentorthostat', 'Regent endowment-compound-auction-compound-auction orthostat precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentorthostat', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionorthostatlaw', 'forfeitcompoundauctioncompoundauctionorthostatmark']);

cmd('releaseorthostat', 'Stable league release-compound-auction-compound-auction orthostat precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseorthostat', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'releaseCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionorthostatlaw', 'reprievecompoundauctioncompoundauctionorthostatmark']);

cmd('graduationorthostat', 'Lineage graduation-compound-auction-compound-auction orthostat precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationorthostat', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'graduationCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionorthostatlaw', 'royaltycompoundauctioncompoundauctionorthostatmark']);

cmd('dividendorthostat', 'Pet syndicate dividend-compound-auction-compound-auction orthostat precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendorthostat', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'reunionCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'dividendCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionorthostatlaw', 'reunioncompoundauctioncompoundauctionorthostatmark']);

cmd('yieldorthostat', 'Hunter guild hall yield-compound-auction-compound-auction orthostat precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldorthostat', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'yieldCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionorthostatlaw', 'resonancecompoundauctioncompoundauctionorthostatmark']);

cmd('panelorthostat', 'Heir-war panel-compound-auction-compound-auction orthostat precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelorthostat', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionOrthostatMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionOrthostatRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORTHOSTAT', precedentCounter: 'panelCompoundAuctionCompoundAuctionOrthostatPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ORTHOSTAT_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionorthostatlaw', 'sunsetcompoundauctioncompoundauctionorthostatmark']);
}
