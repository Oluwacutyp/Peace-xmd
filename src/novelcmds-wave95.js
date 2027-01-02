// Novel wave-95 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackrath, dissentrath, lockrath, forfeitrath, reprieverath, royaltyrath, reunionrath, resonancerath, sunsetrath.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave95(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 95: buyback raths, dissent raths, lock
// raths, forfeit raths, reprieve raths, royalty
// raths, reunion raths, resonance raths, sunset
// raths.
// Compound-auction-compound-auction rath precedents /
// compound-auction rath precedents + forgery compounding,
// dissent rath precedents + claim compounding, lock rath
// precedents + ultimate compounding, forfeit rath precedents
// + endowment compounding, reprieve rath precedents +
// release compounding, royalty rath precedents + graduation
// compounding, reunion rath precedents + dividend
// compounding, resonance rath precedents + yield
// compounding, sunset rath precedents + panel compounding.
// All composed into wave 1–94 state: the rath cites the
// wave-93 dun skim pool by 15%), partner compounding marks
// that dun skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 93
// dun skim pools. Rath-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun law/mark aliases already
// route to the older commands. No rath-family name existed
// 'rath'/'raths'/'sectrath' stay free.

cmd('buybackrath', 'Provenance buyback-compound-auction-compound-auction rath precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackrath', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'buybackCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionrathlaw', 'forgerycompoundauctioncompoundauctionrathmark']);

cmd('dissentrath', 'Precedent dissent-compound-auction-compound-auction rath precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentrath', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'claimCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'dissentCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionrathlaw', 'claimcompoundauctioncompoundauctionrathmark']);

cmd('lockrath', 'Raid lock-compound-auction-compound-auction rath precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockrath', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'lockCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionrathlaw', 'ultimatecompoundauctioncompoundauctionrathmark']);

cmd('forfeitrath', 'Regent forfeit-compound-auction-compound-auction rath precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitrath', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionrathlaw', 'endowmentcompoundauctioncompoundauctionrathmark']);

cmd('reprieverath', 'Stable league reprieve-compound-auction-compound-auction rath precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieverath', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'releaseCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionrathlaw', 'releasecompoundauctioncompoundauctionrathmark']);

cmd('royaltyrath', 'Patent royalty-compound-auction-compound-auction rath precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyrath', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'graduationCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionrathlaw', 'graduationcompoundauctioncompoundauctionrathmark']);

cmd('reunionrath', 'Pet syndicate reunion-compound-auction-compound-auction rath precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionrath', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'dividendCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'reunionCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionrathlaw', 'dividendcompoundauctioncompoundauctionrathmark']);

cmd('resonancerath', 'Hunter guild hall resonance-compound-auction-compound-auction rath precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancerath', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'yieldCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionrathlaw', 'yieldcompoundauctioncompoundauctionrathmark']);

cmd('sunsetrath', 'Heir-war sunset-compound-auction-compound-auction rath precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetrath', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'panelCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionrathlaw', 'panelcompoundauctioncompoundauctionrathmark']);
}
