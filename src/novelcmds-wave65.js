// Novel wave-65 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackdolmen, dissentdolmen, lockdolmen, forfeitdolmen, reprievedolmen, royaltydolmen, reuniondolmen, resonancedolmen, sunsetdolmen.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave65(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 65: buyback dolmens, dissent dolmens, lock dolmens,
// forfeit dolmens, reprieve dolmens, royalty dolmens, reunion
// dolmens, resonance dolmens, sunset dolmens.
// Compound-auction-compound-auction dolmen precedents /
// compound-auction dolmen precedents + forgery compounding,
// dissent dolmen precedents + claim compounding, lock dolmen
// precedents + ultimate compounding, forfeit dolmen precedents +
// endowment compounding, reprieve dolmen precedents + release
// compounding, royalty dolmen precedents + graduation
// compounding, reunion dolmen precedents + dividend compounding,
// resonance dolmen precedents + yield compounding, sunset dolmen
// All composed into wave 1–64 state: the dolmen cites the
// wave-63 menhir skim pool by 15%), partner compounding marks
// that menhir skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 63
// menhir skim pools. Dolmen-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir law/mark aliases already route
// to the older commands. No dolmen-family name existed in the
// 'dolmen'/'dolmens'/'sectdolmen' stay free.

cmd('buybackdolmen', 'Provenance buyback-compound-auction-compound-auction dolmen precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackdolmen', icon: '👑🏺🗿🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiondolmenlaw', 'forgerycompoundauctioncompoundauctiondolmenmark']);

cmd('dissentdolmen', 'Precedent dissent-compound-auction-compound-auction dolmen precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentdolmen', icon: '👑⚖️🗿🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'claimCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiondolmenlaw', 'claimcompoundauctioncompoundauctiondolmenmark']);

cmd('lockdolmen', 'Raid lock-compound-auction-compound-auction dolmen precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockdolmen', icon: '🏷️🌕🔒🗿🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'lockCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiondolmenlaw', 'ultimatecompoundauctioncompoundauctiondolmenmark']);

cmd('forfeitdolmen', 'Regent forfeit-compound-auction-compound-auction dolmen precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitdolmen', icon: '🏛️👑⚖️🔨🗿💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiondolmenlaw', 'endowmentcompoundauctioncompoundauctiondolmenmark']);

cmd('reprievedolmen', 'Stable league reprieve-compound-auction-compound-auction dolmen precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievedolmen', icon: '🐎⬆️🕊️🗿🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiondolmenlaw', 'releasecompoundauctioncompoundauctiondolmenmark']);

cmd('royaltydolmen', 'Patent royalty-compound-auction-compound-auction dolmen precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltydolmen', icon: '☠️🗿⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiondolmenlaw', 'graduationcompoundauctioncompoundauctiondolmenmark']);

cmd('reuniondolmen', 'Pet syndicate reunion-compound-auction-compound-auction dolmen precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniondolmen', icon: '🐾🤝↩️🗿🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiondolmenlaw', 'dividendcompoundauctioncompoundauctiondolmenmark']);

cmd('resonancedolmen', 'Hunter guild hall resonance-compound-auction-compound-auction dolmen precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancedolmen', icon: '🎯🏛️👑🎼🔔🗿', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiondolmenlaw', 'yieldcompoundauctioncompoundauctiondolmenmark']);

cmd('sunsetdolmen', 'Heir-war sunset-compound-auction-compound-auction dolmen precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetdolmen', icon: '👑🌑🕊️🌇🗿🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'panelCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiondolmenlaw', 'panelcompoundauctioncompoundauctiondolmenmark']);
}
