// Novel wave-84 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycapstone, claimcapstone, ultimatecapstone, endowmentcapstone, releasecapstone, graduationcapstone, dividendcapstone, yieldcapstone, panelcapstone.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave84(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 84: forgery capstones, claim capstones, ultimate
// capstones, endowment capstones, release capstones,
// graduation capstones, dividend capstones, yield capstones,
// panel capstones.
// compound-auction capstone precedents + buyback compounding,
// claim capstone precedents + dissent compounding, ultimate
// capstone precedents + lock compounding, endowment capstone
// precedents + forfeit compounding, release capstone
// precedents + reprieve compounding, graduation capstone
// precedents + royalty compounding, dividend capstone
// precedents + reunion compounding, yield capstone precedents
// + resonance compounding, panel capstone precedents + sunset
// compounding.
// All composed into wave 1–83 state: the capstone cites the
// wave-82 orthostat skim pool by 15%), first-in-pair compounding
// marks that orthostat skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 82
// counters complement wave 83's: the plain compound-auction-
// cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat law/mark aliases already route
// to the older commands. No capstone-family name existed
// in the registry before wave 83 (plain 'tablet' already

cmd('forgerycapstone', 'Provenance forgery-compound-auction-compound-auction capstone precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycapstone', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncapstonelaw', 'buybackcompoundauctioncompoundauctioncapstonemark']);

cmd('claimcapstone', 'Precedent claim-compound-auction-compound-auction capstone precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcapstone', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'claimCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncapstonelaw', 'dissentcompoundauctioncompoundauctioncapstonemark']);

cmd('ultimatecapstone', 'Raid ultimate-compound-auction-compound-auction capstone precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecapstone', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'lockCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncapstonelaw', 'lockcompoundauctioncompoundauctioncapstonemark']);

cmd('endowmentcapstone', 'Regent endowment-compound-auction-compound-auction capstone precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcapstone', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncapstonelaw', 'forfeitcompoundauctioncompoundauctioncapstonemark']);

cmd('releasecapstone', 'Stable league release-compound-auction-compound-auction capstone precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecapstone', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncapstonelaw', 'reprievecompoundauctioncompoundauctioncapstonemark']);

cmd('graduationcapstone', 'Lineage graduation-compound-auction-compound-auction capstone precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcapstone', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncapstonelaw', 'royaltycompoundauctioncompoundauctioncapstonemark']);

cmd('dividendcapstone', 'Pet syndicate dividend-compound-auction-compound-auction capstone precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcapstone', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncapstonelaw', 'reunioncompoundauctioncompoundauctioncapstonemark']);

cmd('yieldcapstone', 'Hunter guild hall yield-compound-auction-compound-auction capstone precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcapstone', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncapstonelaw', 'resonancecompoundauctioncompoundauctioncapstonemark']);

cmd('panelcapstone', 'Heir-war panel-compound-auction-compound-auction capstone precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcapstone', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCapstoneMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCapstoneRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPSTONE', precedentCounter: 'panelCompoundAuctionCompoundAuctionCapstonePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPSTONE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncapstonelaw', 'sunsetcompoundauctioncompoundauctioncapstonemark']);
}
