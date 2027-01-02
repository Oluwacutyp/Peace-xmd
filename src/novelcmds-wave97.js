// Novel wave-97 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcrannog, dissentcrannog, lockcrannog, forfeitcrannog, reprievecrannog, royaltycrannog, reunioncrannog, resonancecrannog, sunsetcrannog.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave97(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 97: buyback crannogs, dissent crannogs, lock
// crannogs, forfeit crannogs, reprieve crannogs, royalty
// crannogs, reunion crannogs, resonance crannogs, sunset
// crannogs.
// Compound-auction-compound-auction crannog precedents /
// compound-auction crannog precedents + forgery compounding,
// dissent crannog precedents + claim compounding, lock crannog
// precedents + ultimate compounding, forfeit crannog precedents
// + endowment compounding, reprieve crannog precedents +
// release compounding, royalty crannog precedents + graduation
// compounding, reunion crannog precedents + dividend
// compounding, resonance crannog precedents + yield
// compounding, sunset crannog precedents + panel compounding.
// All composed into wave 1–96 state: the crannog cites the
// wave-95 rath skim pool by 15%), partner compounding marks
// that rath skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 95
// rath skim pools. Crannog-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath law/mark aliases already
// route to the older commands. No crannog-family name existed
// 'crannog'/'crannogs'/'sectcrannog' stay free.

cmd('buybackcrannog', 'Provenance buyback-compound-auction-compound-auction crannog precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcrannog', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncrannoglaw', 'forgerycompoundauctioncompoundauctioncrannogmark']);

cmd('dissentcrannog', 'Precedent dissent-compound-auction-compound-auction crannog precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcrannog', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'claimCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncrannoglaw', 'claimcompoundauctioncompoundauctioncrannogmark']);

cmd('lockcrannog', 'Raid lock-compound-auction-compound-auction crannog precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcrannog', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'lockCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncrannoglaw', 'ultimatecompoundauctioncompoundauctioncrannogmark']);

cmd('forfeitcrannog', 'Regent forfeit-compound-auction-compound-auction crannog precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcrannog', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncrannoglaw', 'endowmentcompoundauctioncompoundauctioncrannogmark']);

cmd('reprievecrannog', 'Stable league reprieve-compound-auction-compound-auction crannog precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecrannog', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncrannoglaw', 'releasecompoundauctioncompoundauctioncrannogmark']);

cmd('royaltycrannog', 'Patent royalty-compound-auction-compound-auction crannog precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycrannog', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncrannoglaw', 'graduationcompoundauctioncompoundauctioncrannogmark']);

cmd('reunioncrannog', 'Pet syndicate reunion-compound-auction-compound-auction crannog precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncrannog', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncrannoglaw', 'dividendcompoundauctioncompoundauctioncrannogmark']);

cmd('resonancecrannog', 'Hunter guild hall resonance-compound-auction-compound-auction crannog precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecrannog', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncrannoglaw', 'yieldcompoundauctioncompoundauctioncrannogmark']);

cmd('sunsetcrannog', 'Heir-war sunset-compound-auction-compound-auction crannog precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcrannog', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', compoundCounter: 'panelCompoundAuctionCompoundAuctionCrannogMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCrannogRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CRANNOG', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCrannogPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CRANNOG_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncrannoglaw', 'panelcompoundauctioncompoundauctioncrannogmark']);
}
