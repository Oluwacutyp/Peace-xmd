// Novel wave-93 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackdun, dissentdun, lockdun, forfeitdun, reprievedun, royaltydun, reuniondun, resonancedun, sunsetdun.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave93(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 93: buyback duns, dissent duns, lock
// duns, forfeit duns, reprieve duns, royalty
// duns, reunion duns, resonance duns, sunset
// duns.
// Compound-auction-compound-auction dun precedents /
// compound-auction dun precedents + forgery compounding,
// dissent dun precedents + claim compounding, lock dun
// precedents + ultimate compounding, forfeit dun precedents
// + endowment compounding, reprieve dun precedents +
// release compounding, royalty dun precedents + graduation
// compounding, reunion dun precedents + dividend
// compounding, resonance dun precedents + yield
// compounding, sunset dun precedents + panel compounding.
// All composed into wave 1–92 state: the dun cites the
// wave-91 broch skim pool by 15%), partner compounding marks
// that broch skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 91
// broch skim pools. Dun-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch law/mark aliases already
// route to the older commands. No dun-family name existed
// 'dun'/'duns'/'sectdun' stay free.

cmd('buybackdun', 'Provenance buyback-compound-auction-compound-auction dun precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackdun', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiondunlaw', 'forgerycompoundauctioncompoundauctiondunmark']);

cmd('dissentdun', 'Precedent dissent-compound-auction-compound-auction dun precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentdun', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'claimCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiondunlaw', 'claimcompoundauctioncompoundauctiondunmark']);

cmd('lockdun', 'Raid lock-compound-auction-compound-auction dun precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockdun', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'lockCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiondunlaw', 'ultimatecompoundauctioncompoundauctiondunmark']);

cmd('forfeitdun', 'Regent forfeit-compound-auction-compound-auction dun precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitdun', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiondunlaw', 'endowmentcompoundauctioncompoundauctiondunmark']);

cmd('reprievedun', 'Stable league reprieve-compound-auction-compound-auction dun precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievedun', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiondunlaw', 'releasecompoundauctioncompoundauctiondunmark']);

cmd('royaltydun', 'Patent royalty-compound-auction-compound-auction dun precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltydun', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiondunlaw', 'graduationcompoundauctioncompoundauctiondunmark']);

cmd('reuniondun', 'Pet syndicate reunion-compound-auction-compound-auction dun precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniondun', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiondunlaw', 'dividendcompoundauctioncompoundauctiondunmark']);

cmd('resonancedun', 'Hunter guild hall resonance-compound-auction-compound-auction dun precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancedun', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiondunlaw', 'yieldcompoundauctioncompoundauctiondunmark']);

cmd('sunsetdun', 'Heir-war sunset-compound-auction-compound-auction dun precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetdun', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', compoundCounter: 'panelCompoundAuctionCompoundAuctionDunMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionDunRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DUN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionDunPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DUN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiondunlaw', 'panelcompoundauctioncompoundauctiondunmark']);
}
