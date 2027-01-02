// Novel wave-141 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcounterscarp, dissentcounterscarp, lockcounterscarp, forfeitcounterscarp, reprievecounterscarp, royaltycounterscarp, reunioncounterscarp, resonancecounterscarp, sunsetcounterscarp.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave141(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 141: buyback counterscarps, dissent counterscarps, lock
// counterscarps, forfeit counterscarps, reprieve counterscarps, royalty
// counterscarps, reunion counterscarps, resonance counterscarps, sunset
// counterscarps.
// Compound-auction-compound-auction counterscarp precedents /
// compound-auction counterscarp precedents + forgery compounding,
// dissent counterscarp precedents + claim compounding, lock counterscarp
// precedents + ultimate compounding, forfeit counterscarp precedents
// + endowment compounding, reprieve counterscarp precedents +
// release compounding, royalty counterscarp precedents + graduation
// compounding, reunion counterscarp precedents + dividend
// compounding, resonance counterscarp precedents + yield
// compounding, sunset counterscarp precedents + panel compounding.
// All composed into wave 1–140 state: the counterscarp cites the
// wave-139 caponier skim pool by 15%), partner compounding marks
// that caponier skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-139
// caponier skim pools. Counterscarp-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp law/mark aliases already
// route to the older commands. No counterscarp-family name existed
// 'counterscarp'/'counterscarps'/'sectcounterscarp' stay free.

cmd('buybackcounterscarp', 'Provenance buyback-compound-auction-compound-auction counterscarp precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcounterscarp', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncounterscarplaw', 'forgerycompoundauctioncompoundauctioncounterscarpmark']);

cmd('dissentcounterscarp', 'Precedent dissent-compound-auction-compound-auction counterscarp precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcounterscarp', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'claimCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncounterscarplaw', 'claimcompoundauctioncompoundauctioncounterscarpmark']);

cmd('lockcounterscarp', 'Raid lock-compound-auction-compound-auction counterscarp precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcounterscarp', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'lockCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncounterscarplaw', 'ultimatecompoundauctioncompoundauctioncounterscarpmark']);

cmd('forfeitcounterscarp', 'Regent forfeit-compound-auction-compound-auction counterscarp precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcounterscarp', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncounterscarplaw', 'endowmentcompoundauctioncompoundauctioncounterscarpmark']);

cmd('reprievecounterscarp', 'Stable league reprieve-compound-auction-compound-auction counterscarp precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecounterscarp', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncounterscarplaw', 'releasecompoundauctioncompoundauctioncounterscarpmark']);

cmd('royaltycounterscarp', 'Patent royalty-compound-auction-compound-auction counterscarp precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycounterscarp', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncounterscarplaw', 'graduationcompoundauctioncompoundauctioncounterscarpmark']);

cmd('reunioncounterscarp', 'Pet syndicate reunion-compound-auction-compound-auction counterscarp precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncounterscarp', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncounterscarplaw', 'dividendcompoundauctioncompoundauctioncounterscarpmark']);

cmd('resonancecounterscarp', 'Hunter guild hall resonance-compound-auction-compound-auction counterscarp precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecounterscarp', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncounterscarplaw', 'yieldcompoundauctioncompoundauctioncounterscarpmark']);

cmd('sunsetcounterscarp', 'Heir-war sunset-compound-auction-compound-auction counterscarp precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcounterscarp', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', compoundCounter: 'panelCompoundAuctionCompoundAuctionCounterscarpMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCounterscarpRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSCARP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCounterscarpPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSCARP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncounterscarplaw', 'panelcompoundauctioncompoundauctioncounterscarpmark']);
}
