// Novel wave-73 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackhenge, dissenthenge, lockhenge, forfeithenge, reprievehenge, royaltyhenge, reunionhenge, resonancehenge, sunsethenge.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave73(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 73: buyback henges, dissent henges, lock
// henges, forfeit henges, reprieve henges, royalty
// henges, reunion henges, resonance henges, sunset
// henges.
// Compound-auction-compound-auction henge precedents /
// compound-auction henge precedents + forgery compounding,
// dissent henge precedents + claim compounding, lock henge
// precedents + ultimate compounding, forfeit henge precedents
// + endowment compounding, reprieve henge precedents +
// release compounding, royalty henge precedents + graduation
// compounding, reunion henge precedents + dividend
// compounding, resonance henge precedents + yield
// compounding, sunset henge precedents + panel compounding.
// All composed into wave 1–72 state: the henge cites the
// wave-71 trilithon skim pool by 15%), partner compounding marks
// that trilithon skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 71
// trilithon skim pools. Henge-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon law/mark aliases already
// route to the older commands. No henge-family name existed
// 'henge'/'henges'/'secthenge' stay free.

cmd('buybackhenge', 'Provenance buyback-compound-auction-compound-auction henge precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackhenge', icon: '👑🏺⭕🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionhengelaw', 'forgerycompoundauctioncompoundauctionhengemark']);

cmd('dissenthenge', 'Precedent dissent-compound-auction-compound-auction henge precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenthenge', icon: '👑⚖️⭕🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'claimCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionhengelaw', 'claimcompoundauctioncompoundauctionhengemark']);

cmd('lockhenge', 'Raid lock-compound-auction-compound-auction henge precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockhenge', icon: '🏷️🌕🔒⭕🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'lockCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionhengelaw', 'ultimatecompoundauctioncompoundauctionhengemark']);

cmd('forfeithenge', 'Regent forfeit-compound-auction-compound-auction henge precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeithenge', icon: '🏛️👑⚖️🔨⭕💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionhengelaw', 'endowmentcompoundauctioncompoundauctionhengemark']);

cmd('reprievehenge', 'Stable league reprieve-compound-auction-compound-auction henge precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievehenge', icon: '🐎⬆️🕊️⭕🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionhengelaw', 'releasecompoundauctioncompoundauctionhengemark']);

cmd('royaltyhenge', 'Patent royalty-compound-auction-compound-auction henge precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyhenge', icon: '☠️⭕⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionhengelaw', 'graduationcompoundauctioncompoundauctionhengemark']);

cmd('reunionhenge', 'Pet syndicate reunion-compound-auction-compound-auction henge precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionhenge', icon: '🐾🤝↩️⭕🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionhengelaw', 'dividendcompoundauctioncompoundauctionhengemark']);

cmd('resonancehenge', 'Hunter guild hall resonance-compound-auction-compound-auction henge precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancehenge', icon: '🎯🏛️👑🎼🔔⭕', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionhengelaw', 'yieldcompoundauctioncompoundauctionhengemark']);

cmd('sunsethenge', 'Heir-war sunset-compound-auction-compound-auction henge precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsethenge', icon: '👑🌑🕊️🌇⭕🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'panelCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionhengelaw', 'panelcompoundauctioncompoundauctionhengemark']);
}
