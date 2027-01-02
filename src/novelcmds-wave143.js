// Novel wave-143 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcoveredway, dissentcoveredway, lockcoveredway, forfeitcoveredway, reprievecoveredway, royaltycoveredway, reunioncoveredway, resonancecoveredway, sunsetcoveredway.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave143(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 143: buyback coveredways, dissent coveredways, lock
// coveredways, forfeit coveredways, reprieve coveredways, royalty
// coveredways, reunion coveredways, resonance coveredways, sunset
// coveredways.
// Compound-auction-compound-auction coveredway precedents /
// compound-auction coveredway precedents + forgery compounding,
// dissent coveredway precedents + claim compounding, lock coveredway
// precedents + ultimate compounding, forfeit coveredway precedents
// + endowment compounding, reprieve coveredway precedents +
// release compounding, royalty coveredway precedents + graduation
// compounding, reunion coveredway precedents + dividend
// compounding, resonance coveredway precedents + yield
// compounding, sunset coveredway precedents + panel compounding.
// All composed into wave 1–142 state: the coveredway cites the
// wave-141 counterscarp skim pool by 15%), partner compounding marks
// that counterscarp skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-141
// counterscarp skim pools. Coveredway-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway law/mark aliases already
// route to the older commands. No coveredway-family name existed
// 'coveredway'/'coveredways'/'sectcoveredway' stay free.

cmd('buybackcoveredway', 'Provenance buyback-compound-auction-compound-auction coveredway precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcoveredway', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncoveredwaylaw', 'forgerycompoundauctioncompoundauctioncoveredwaymark']);

cmd('dissentcoveredway', 'Precedent dissent-compound-auction-compound-auction coveredway precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcoveredway', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'claimCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncoveredwaylaw', 'claimcompoundauctioncompoundauctioncoveredwaymark']);

cmd('lockcoveredway', 'Raid lock-compound-auction-compound-auction coveredway precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcoveredway', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'lockCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncoveredwaylaw', 'ultimatecompoundauctioncompoundauctioncoveredwaymark']);

cmd('forfeitcoveredway', 'Regent forfeit-compound-auction-compound-auction coveredway precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcoveredway', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncoveredwaylaw', 'endowmentcompoundauctioncompoundauctioncoveredwaymark']);

cmd('reprievecoveredway', 'Stable league reprieve-compound-auction-compound-auction coveredway precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecoveredway', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncoveredwaylaw', 'releasecompoundauctioncompoundauctioncoveredwaymark']);

cmd('royaltycoveredway', 'Patent royalty-compound-auction-compound-auction coveredway precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycoveredway', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncoveredwaylaw', 'graduationcompoundauctioncompoundauctioncoveredwaymark']);

cmd('reunioncoveredway', 'Pet syndicate reunion-compound-auction-compound-auction coveredway precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncoveredway', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncoveredwaylaw', 'dividendcompoundauctioncompoundauctioncoveredwaymark']);

cmd('resonancecoveredway', 'Hunter guild hall resonance-compound-auction-compound-auction coveredway precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecoveredway', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncoveredwaylaw', 'yieldcompoundauctioncompoundauctioncoveredwaymark']);

cmd('sunsetcoveredway', 'Heir-war sunset-compound-auction-compound-auction coveredway precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcoveredway', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', compoundCounter: 'panelCompoundAuctionCompoundAuctionCoveredwayMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCoveredwayRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COVEREDWAY', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCoveredwayPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_COVEREDWAY_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncoveredwaylaw', 'panelcompoundauctioncompoundauctioncoveredwaymark']);
}
