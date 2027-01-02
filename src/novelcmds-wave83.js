// Novel wave-83 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcapstone, dissentcapstone, lockcapstone, forfeitcapstone, reprievecapstone, royaltycapstone, reunioncapstone, resonancecapstone, sunsetcapstone.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave83(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 83: buyback capstones, dissent capstones, lock
// capstones, forfeit capstones, reprieve capstones, royalty
// capstones, reunion capstones, resonance capstones, sunset
// capstones.
// Compound-auction-compound-auction capstone precedents /
// compound-auction capstone precedents + forgery compounding,
// dissent capstone precedents + claim compounding, lock capstone
// precedents + ultimate compounding, forfeit capstone precedents
// + endowment compounding, reprieve capstone precedents +
// release compounding, royalty capstone precedents + graduation
// compounding, reunion capstone precedents + dividend
// compounding, resonance capstone precedents + yield
// compounding, sunset capstone precedents + panel compounding.
// All composed into wave 1–82 state: the capstone cites the
// wave-81 orthostat skim pool by 15%), partner compounding marks
// that orthostat skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 81
// orthostat skim pools. Capstone-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat law/mark aliases already
// route to the older commands. No capstone-family name existed
// 'capstone'/'capstones'/'sectcapstone' stay free.

cmd('buybackcapstone', 'Provenance buyback-compound-auction-compound-auction capstone precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcapstone', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncapstonelaw', 'forgerycompoundauctioncompoundauctioncapstonemark']);

cmd('dissentcapstone', 'Precedent dissent-compound-auction-compound-auction capstone precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcapstone', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'claimCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncapstonelaw', 'claimcompoundauctioncompoundauctioncapstonemark']);

cmd('lockcapstone', 'Raid lock-compound-auction-compound-auction capstone precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcapstone', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'lockCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncapstonelaw', 'ultimatecompoundauctioncompoundauctioncapstonemark']);

cmd('forfeitcapstone', 'Regent forfeit-compound-auction-compound-auction capstone precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcapstone', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncapstonelaw', 'endowmentcompoundauctioncompoundauctioncapstonemark']);

cmd('reprievecapstone', 'Stable league reprieve-compound-auction-compound-auction capstone precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecapstone', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncapstonelaw', 'releasecompoundauctioncompoundauctioncapstonemark']);

cmd('royaltycapstone', 'Patent royalty-compound-auction-compound-auction capstone precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycapstone', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncapstonelaw', 'graduationcompoundauctioncompoundauctioncapstonemark']);

cmd('reunioncapstone', 'Pet syndicate reunion-compound-auction-compound-auction capstone precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncapstone', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncapstonelaw', 'dividendcompoundauctioncompoundauctioncapstonemark']);

cmd('resonancecapstone', 'Hunter guild hall resonance-compound-auction-compound-auction capstone precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecapstone', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncapstonelaw', 'yieldcompoundauctioncompoundauctioncapstonemark']);

cmd('sunsetcapstone', 'Heir-war sunset-compound-auction-compound-auction capstone precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcapstone', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'panelCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncapstonelaw', 'panelcompoundauctioncompoundauctioncapstonemark']);
}
