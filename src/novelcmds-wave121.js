// Novel wave-121 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackredoubt, dissentredoubt, lockredoubt, forfeitredoubt, reprieveredoubt, royaltyredoubt, reunionredoubt, resonanceredoubt, sunsetredoubt.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave121(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 121: buyback redoubts, dissent redoubts, lock
// redoubts, forfeit redoubts, reprieve redoubts, royalty
// redoubts, reunion redoubts, resonance redoubts, sunset
// redoubts.
// Compound-auction-compound-auction redoubt precedents /
// compound-auction redoubt precedents + forgery compounding,
// dissent redoubt precedents + claim compounding, lock redoubt
// precedents + ultimate compounding, forfeit redoubt precedents
// + endowment compounding, reprieve redoubt precedents +
// release compounding, royalty redoubt precedents + graduation
// compounding, reunion redoubt precedents + dividend
// compounding, resonance redoubt precedents + yield
// compounding, sunset redoubt precedents + panel compounding.
// All composed into wave 1–120 state: the redoubt cites the
// wave-119 bastion skim pool by 15%), partner compounding marks
// Reuses the wave 23 compoundPrecedentCmd body over wave-119
// bastion skim pools. Redoubt-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt law/mark aliases already
// route to the older commands. No redoubt-family name existed
// 'redoubt'/'redoubts'/'sectredoubt' stay free.

cmd('buybackredoubt', 'Provenance buyback-compound-auction-compound-auction redoubt precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackredoubt', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'buybackCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionredoubtlaw', 'forgerycompoundauctioncompoundauctionredoubtmark']);

cmd('dissentredoubt', 'Precedent dissent-compound-auction-compound-auction redoubt precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentredoubt', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'claimCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'dissentCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionredoubtlaw', 'claimcompoundauctioncompoundauctionredoubtmark']);

cmd('lockredoubt', 'Raid lock-compound-auction-compound-auction redoubt precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockredoubt', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'lockCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionredoubtlaw', 'ultimatecompoundauctioncompoundauctionredoubtmark']);

cmd('forfeitredoubt', 'Regent forfeit-compound-auction-compound-auction redoubt precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitredoubt', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionredoubtlaw', 'endowmentcompoundauctioncompoundauctionredoubtmark']);

cmd('reprieveredoubt', 'Stable league reprieve-compound-auction-compound-auction redoubt precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveredoubt', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'releaseCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionredoubtlaw', 'releasecompoundauctioncompoundauctionredoubtmark']);

cmd('royaltyredoubt', 'Patent royalty-compound-auction-compound-auction redoubt precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyredoubt', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'graduationCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionredoubtlaw', 'graduationcompoundauctioncompoundauctionredoubtmark']);

cmd('reunionredoubt', 'Pet syndicate reunion-compound-auction-compound-auction redoubt precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionredoubt', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'dividendCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'reunionCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionredoubtlaw', 'dividendcompoundauctioncompoundauctionredoubtmark']);

cmd('resonanceredoubt', 'Hunter guild hall resonance-compound-auction-compound-auction redoubt precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceredoubt', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'yieldCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionredoubtlaw', 'yieldcompoundauctioncompoundauctionredoubtmark']);

cmd('sunsetredoubt', 'Heir-war sunset-compound-auction-compound-auction redoubt precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetredoubt', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'panelCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionredoubtlaw', 'panelcompoundauctioncompoundauctionredoubtmark']);
}
