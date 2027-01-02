// Novel wave-41 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackmandate, dissentmandate, lockmandate, forfeitmandate, reprievemandate, royaltymandate, reunionmandate, resonancemandate, sunsetmandate.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave41(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 41: buyback mandates, dissent mandates, lock mandates,
// forfeit mandates, reprieve mandates, royalty mandates, reunion
// mandates, resonance mandates, sunset mandates.
// Compound-auction-compound-auction mandate precedents /
// compound-auction mandate precedents + forgery compounding,
// dissent mandate precedents + claim compounding, lock mandate
// precedents + ultimate compounding, forfeit mandate precedents
// + endowment compounding, reprieve mandate precedents + release
// compounding, royalty mandate precedents + graduation
// compounding, reunion mandate precedents + dividend
// compounding, resonance mandate precedents + yield compounding,
// sunset mandate precedents + panel compounding. All composed
// into wave 1–40 state: the mandate cites the
// wave-39 edict skim pool by 15%), partner compounding marks
// that decree skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 39
// edict skim pools. Mandate-suffixed mark/law aliases and
// writ-law aliases to wave-35 writs, the decree-mark/
// decree-law aliases to wave-37 decrees and the edict-mark/
// edict-law aliases to wave-39/40 edicts. No mandate-family
// 'mandate'/'mandates'/'sectmandate' stay free.

cmd('buybackmandate', 'Provenance buyback-compound-auction-compound-auction mandate precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackmandate', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionmandatelaw', 'forgerycompoundauctioncompoundauctionmandatemark']);

cmd('dissentmandate', 'Precedent dissent-compound-auction-compound-auction mandate precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentmandate', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'claimCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionmandatelaw', 'claimcompoundauctioncompoundauctionmandatemark']);

cmd('lockmandate', 'Raid lock-compound-auction-compound-auction mandate precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockmandate', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'lockCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionmandatelaw', 'ultimatecompoundauctioncompoundauctionmandatemark']);

cmd('forfeitmandate', 'Regent forfeit-compound-auction-compound-auction mandate precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitmandate', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionmandatelaw', 'endowmentcompoundauctioncompoundauctionmandatemark']);

cmd('reprievemandate', 'Stable league reprieve-compound-auction-compound-auction mandate precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievemandate', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionmandatelaw', 'releasecompoundauctioncompoundauctionmandatemark']);

cmd('royaltymandate', 'Patent royalty-compound-auction-compound-auction mandate precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltymandate', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionmandatelaw', 'graduationcompoundauctioncompoundauctionmandatemark']);

cmd('reunionmandate', 'Pet syndicate reunion-compound-auction-compound-auction mandate precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionmandate', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionmandatelaw', 'dividendcompoundauctioncompoundauctionmandatemark']);

cmd('resonancemandate', 'Hunter guild hall resonance-compound-auction-compound-auction mandate precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancemandate', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionmandatelaw', 'yieldcompoundauctioncompoundauctionmandatemark']);

cmd('sunsetmandate', 'Heir-war sunset-compound-auction-compound-auction mandate precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetmandate', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'panelCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionmandatelaw', 'panelcompoundauctioncompoundauctionmandatemark']);
}
