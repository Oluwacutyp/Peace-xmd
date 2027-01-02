// Novel wave-115 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcrenellation, dissentcrenellation, lockcrenellation, forfeitcrenellation, reprievecrenellation, royaltycrenellation, reunioncrenellation, resonancecrenellation, sunsetcrenellation.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave115(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 115: buyback crenellations, dissent crenellations, lock
// crenellations, forfeit crenellations, reprieve crenellations, royalty
// crenellations, reunion crenellations, resonance crenellations, sunset
// crenellations.
// Compound-auction-compound-auction crenellation precedents /
// compound-auction crenellation precedents + forgery compounding,
// dissent crenellation precedents + claim compounding, lock crenellation
// precedents + ultimate compounding, forfeit crenellation precedents
// + endowment compounding, reprieve crenellation precedents +
// release compounding, royalty crenellation precedents + graduation
// compounding, reunion crenellation precedents + dividend
// compounding, resonance crenellation precedents + yield
// compounding, sunset crenellation precedents + panel compounding.
// All composed into wave 1–114 state: the crenellation cites the
// wave-113 battlement skim pool by 15%), partner compounding marks
// that battlement skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 113
// battlement skim pools. Crenellation-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement law/mark aliases already
// route to the older commands. No crenellation-family name existed
// 'crenellation'/'crenellations'/'sectcrenellation' stay free.

cmd('buybackcrenellation', 'Provenance buyback-compound-auction-compound-auction crenellation precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcrenellation', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncrenellationlaw', 'forgerycompoundauctioncompoundauctioncrenellationmark']);

cmd('dissentcrenellation', 'Precedent dissent-compound-auction-compound-auction crenellation precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcrenellation', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'claimCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncrenellationlaw', 'claimcompoundauctioncompoundauctioncrenellationmark']);

cmd('lockcrenellation', 'Raid lock-compound-auction-compound-auction crenellation precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcrenellation', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'lockCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncrenellationlaw', 'ultimatecompoundauctioncompoundauctioncrenellationmark']);

cmd('forfeitcrenellation', 'Regent forfeit-compound-auction-compound-auction crenellation precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcrenellation', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncrenellationlaw', 'endowmentcompoundauctioncompoundauctioncrenellationmark']);

cmd('reprievecrenellation', 'Stable league reprieve-compound-auction-compound-auction crenellation precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecrenellation', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncrenellationlaw', 'releasecompoundauctioncompoundauctioncrenellationmark']);

cmd('royaltycrenellation', 'Patent royalty-compound-auction-compound-auction crenellation precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycrenellation', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncrenellationlaw', 'graduationcompoundauctioncompoundauctioncrenellationmark']);

cmd('reunioncrenellation', 'Pet syndicate reunion-compound-auction-compound-auction crenellation precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncrenellation', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncrenellationlaw', 'dividendcompoundauctioncompoundauctioncrenellationmark']);

cmd('resonancecrenellation', 'Hunter guild hall resonance-compound-auction-compound-auction crenellation precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecrenellation', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncrenellationlaw', 'yieldcompoundauctioncompoundauctioncrenellationmark']);

cmd('sunsetcrenellation', 'Heir-war sunset-compound-auction-compound-auction crenellation precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcrenellation', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'panelCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncrenellationlaw', 'panelcompoundauctioncompoundauctioncrenellationmark']);
}
