// Novel wave-69 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcairn, dissentcairn, lockcairn, forfeitcairn, reprievecairn, royaltycairn, reunioncairn, resonancecairn, sunsetcairn.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave69(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 69: buyback cairns, dissent cairns, lock
// cairns, forfeit cairns, reprieve cairns, royalty
// cairns, reunion cairns, resonance cairns, sunset
// cairns.
// Compound-auction-compound-auction cairn precedents /
// compound-auction cairn precedents + forgery compounding,
// dissent cairn precedents + claim compounding, lock cairn
// precedents + ultimate compounding, forfeit cairn precedents
// + endowment compounding, reprieve cairn precedents +
// release compounding, royalty cairn precedents + graduation
// compounding, reunion cairn precedents + dividend
// compounding, resonance cairn precedents + yield
// compounding, sunset cairn precedents + panel compounding.
// All composed into wave 1–68 state: the cairn cites the
// wave-67 cromlech skim pool by 15%), partner compounding marks
// that cromlech skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 67
// cromlech skim pools. Cairn-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech law/mark aliases already
// route to the older commands. No cairn-family name existed
// 'cairn'/'cairns'/'sectcairn' stay free.

cmd('buybackcairn', 'Provenance buyback-compound-auction-compound-auction cairn precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcairn', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncairnlaw', 'forgerycompoundauctioncompoundauctioncairnmark']);

cmd('dissentcairn', 'Precedent dissent-compound-auction-compound-auction cairn precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcairn', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'claimCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncairnlaw', 'claimcompoundauctioncompoundauctioncairnmark']);

cmd('lockcairn', 'Raid lock-compound-auction-compound-auction cairn precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcairn', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'lockCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncairnlaw', 'ultimatecompoundauctioncompoundauctioncairnmark']);

cmd('forfeitcairn', 'Regent forfeit-compound-auction-compound-auction cairn precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcairn', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncairnlaw', 'endowmentcompoundauctioncompoundauctioncairnmark']);

cmd('reprievecairn', 'Stable league reprieve-compound-auction-compound-auction cairn precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecairn', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncairnlaw', 'releasecompoundauctioncompoundauctioncairnmark']);

cmd('royaltycairn', 'Patent royalty-compound-auction-compound-auction cairn precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycairn', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncairnlaw', 'graduationcompoundauctioncompoundauctioncairnmark']);

cmd('reunioncairn', 'Pet syndicate reunion-compound-auction-compound-auction cairn precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncairn', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncairnlaw', 'dividendcompoundauctioncompoundauctioncairnmark']);

cmd('resonancecairn', 'Hunter guild hall resonance-compound-auction-compound-auction cairn precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecairn', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncairnlaw', 'yieldcompoundauctioncompoundauctioncairnmark']);

cmd('sunsetcairn', 'Heir-war sunset-compound-auction-compound-auction cairn precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcairn', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'panelCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncairnlaw', 'panelcompoundauctioncompoundauctioncairnmark']);
}
