// Novel wave-67 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcromlech, dissentcromlech, lockcromlech, forfeitcromlech, reprievecromlech, royaltycromlech, reunioncromlech, resonancecromlech, sunsetcromlech.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave67(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 67: buyback cromlechs, dissent cromlechs, lock
// cromlechs, forfeit cromlechs, reprieve cromlechs, royalty
// cromlechs, reunion cromlechs, resonance cromlechs, sunset
// cromlechs.
// Compound-auction-compound-auction cromlech precedents /
// compound-auction cromlech precedents + forgery compounding,
// dissent cromlech precedents + claim compounding, lock cromlech
// precedents + ultimate compounding, forfeit cromlech precedents
// + endowment compounding, reprieve cromlech precedents +
// release compounding, royalty cromlech precedents + graduation
// compounding, reunion cromlech precedents + dividend
// compounding, resonance cromlech precedents + yield
// compounding, sunset cromlech precedents + panel compounding.
// All composed into wave 1–66 state: the cromlech cites the
// wave-65 dolmen skim pool by 15%), partner compounding marks
// that dolmen skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 65
// dolmen skim pools. Cromlech-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen law/mark aliases already
// route to the older commands. No cromlech-family name existed
// in the registry before this wave (plain 'tablet' already
// routes to .enlighten and is never a family name); plain
// 'cromlech'/'cromlechs'/'sectcromlech' stay free.

cmd('buybackcromlech', 'Provenance buyback-compound-auction-compound-auction cromlech precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcromlech', icon: '👑🏺⭕🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncromlechlaw', 'forgerycompoundauctioncompoundauctioncromlechmark']);

cmd('dissentcromlech', 'Precedent dissent-compound-auction-compound-auction cromlech precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcromlech', icon: '👑⚖️⭕🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'claimCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncromlechlaw', 'claimcompoundauctioncompoundauctioncromlechmark']);

cmd('lockcromlech', 'Raid lock-compound-auction-compound-auction cromlech precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcromlech', icon: '🏷️🌕🔒⭕🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'lockCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncromlechlaw', 'ultimatecompoundauctioncompoundauctioncromlechmark']);

cmd('forfeitcromlech', 'Regent forfeit-compound-auction-compound-auction cromlech precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcromlech', icon: '🏛️👑⚖️🔨⭕💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncromlechlaw', 'endowmentcompoundauctioncompoundauctioncromlechmark']);

cmd('reprievecromlech', 'Stable league reprieve-compound-auction-compound-auction cromlech precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecromlech', icon: '🐎⬆️🕊️⭕🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncromlechlaw', 'releasecompoundauctioncompoundauctioncromlechmark']);

cmd('royaltycromlech', 'Patent royalty-compound-auction-compound-auction cromlech precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycromlech', icon: '☠️⭕⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncromlechlaw', 'graduationcompoundauctioncompoundauctioncromlechmark']);

cmd('reunioncromlech', 'Pet syndicate reunion-compound-auction-compound-auction cromlech precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncromlech', icon: '🐾🤝↩️⭕🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncromlechlaw', 'dividendcompoundauctioncompoundauctioncromlechmark']);

cmd('resonancecromlech', 'Hunter guild hall resonance-compound-auction-compound-auction cromlech precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecromlech', icon: '🎯🏛️👑🎼🔔⭕', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncromlechlaw', 'yieldcompoundauctioncompoundauctioncromlechmark']);

cmd('sunsetcromlech', 'Heir-war sunset-compound-auction-compound-auction cromlech precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcromlech', icon: '👑🌑🕊️🌇⭕🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'panelCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncromlechlaw', 'panelcompoundauctioncompoundauctioncromlechmark']);
}
