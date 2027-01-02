// Novel wave-159 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcounterslope, dissentcounterslope, lockcounterslope, forfeitcounterslope, reprievecounterslope, royaltycounterslope, reunioncounterslope, resonancecounterslope, sunsetcounterslope.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave159(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 159: buyback counterslopes, dissent counterslopes, lock
// counterslopes, forfeit counterslopes, reprieve counterslopes, royalty
// counterslopes, reunion counterslopes, resonance counterslopes, sunset
// counterslopes.
// Compound-auction-compound-auction counterslope precedents /
// compound-auction counterslope precedents + forgery compounding,
// dissent counterslope precedents + claim compounding, lock counterslope
// precedents + ultimate compounding, forfeit counterslope precedents
// + endowment compounding, reprieve counterslope precedents +
// release compounding, royalty counterslope precedents + graduation
// compounding, reunion counterslope precedents + dividend
// compounding, resonance counterslope precedents + yield
// compounding, sunset counterslope precedents + panel compounding.
// All composed into wave 1–158 state: the counterslope cites the
// wave-157 bonnet skim pool by 15%), partner compounding marks
// that bonnet skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-157
// bonnet skim pools. Counterslope-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope law/mark aliases already
// route to the older commands. No counterslope-family name existed
// 'counterslope'/'counterslopes'/'sectcounterslope' stay free.

cmd('buybackcounterslope', 'Provenance buyback-compound-auction-compound-auction counterslope precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcounterslope', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncounterslopelaw', 'forgerycompoundauctioncompoundauctioncounterslopemark']);

cmd('dissentcounterslope', 'Precedent dissent-compound-auction-compound-auction counterslope precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcounterslope', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'claimCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncounterslopelaw', 'claimcompoundauctioncompoundauctioncounterslopemark']);

cmd('lockcounterslope', 'Raid lock-compound-auction-compound-auction counterslope precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcounterslope', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'lockCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncounterslopelaw', 'ultimatecompoundauctioncompoundauctioncounterslopemark']);

cmd('forfeitcounterslope', 'Regent forfeit-compound-auction-compound-auction counterslope precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcounterslope', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncounterslopelaw', 'endowmentcompoundauctioncompoundauctioncounterslopemark']);

cmd('reprievecounterslope', 'Stable league reprieve-compound-auction-compound-auction counterslope precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecounterslope', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncounterslopelaw', 'releasecompoundauctioncompoundauctioncounterslopemark']);

cmd('royaltycounterslope', 'Patent royalty-compound-auction-compound-auction counterslope precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycounterslope', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncounterslopelaw', 'graduationcompoundauctioncompoundauctioncounterslopemark']);

cmd('reunioncounterslope', 'Pet syndicate reunion-compound-auction-compound-auction counterslope precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncounterslope', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncounterslopelaw', 'dividendcompoundauctioncompoundauctioncounterslopemark']);

cmd('resonancecounterslope', 'Hunter guild hall resonance-compound-auction-compound-auction counterslope precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecounterslope', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncounterslopelaw', 'yieldcompoundauctioncompoundauctioncounterslopemark']);

cmd('sunsetcounterslope', 'Heir-war sunset-compound-auction-compound-auction counterslope precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcounterslope', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', compoundCounter: 'panelCompoundAuctionCompoundAuctionCounterslopeMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCounterslopeRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COUNTERSLOPE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCounterslopePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_COUNTERSLOPE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncounterslopelaw', 'panelcompoundauctioncompoundauctioncounterslopemark']);
}
