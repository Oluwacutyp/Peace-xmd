// Novel wave-179 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackplaceofarms, dissentplaceofarms, lockplaceofarms, forfeitplaceofarms, reprieveplaceofarms, royaltyplaceofarms, reunionplaceofarms, resonanceplaceofarms, sunsetplaceofarms.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave179(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 179: buyback placeofarmses, dissent placeofarmses, lock
// placeofarmses, forfeit placeofarmses, reprieve placeofarmses, royalty
// placeofarmses, reunion placeofarmses, resonance placeofarmses, sunset
// placeofarmses.
// Compound-auction-compound-auction placeofarms precedents /
// compound-auction placeofarms precedents + forgery compounding,
// dissent placeofarms precedents + claim compounding, lock placeofarms
// precedents + ultimate compounding, forfeit placeofarms precedents
// + endowment compounding, reprieve placeofarms precedents +
// release compounding, royalty placeofarms precedents + graduation
// compounding, reunion placeofarms precedents + dividend
// compounding, resonance placeofarms precedents + yield
// compounding, sunset placeofarms precedents + panel compounding.
// All composed into wave 1–178 state: the placeofarms cites the
// wave-177 orillon skim pool by 15%), partner compounding marks
// that orillon skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-177
// orillon skim pools. Placeofarms-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms law/mark aliases already
// route to the older commands. No placeofarms-family name existed
// 'placeofarms'/'placeofarmses'/'sectplaceofarms' stay free.

cmd('buybackplaceofarms', 'Provenance buyback-compound-auction-compound-auction placeofarms precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackplaceofarms', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'buybackCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionplaceofarmslaw', 'forgerycompoundauctioncompoundauctionplaceofarmsmark']);

cmd('dissentplaceofarms', 'Precedent dissent-compound-auction-compound-auction placeofarms precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentplaceofarms', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'claimCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'dissentCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionplaceofarmslaw', 'claimcompoundauctioncompoundauctionplaceofarmsmark']);

cmd('lockplaceofarms', 'Raid lock-compound-auction-compound-auction placeofarms precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockplaceofarms', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'lockCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionplaceofarmslaw', 'ultimatecompoundauctioncompoundauctionplaceofarmsmark']);

cmd('forfeitplaceofarms', 'Regent forfeit-compound-auction-compound-auction placeofarms precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitplaceofarms', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionplaceofarmslaw', 'endowmentcompoundauctioncompoundauctionplaceofarmsmark']);

cmd('reprieveplaceofarms', 'Stable league reprieve-compound-auction-compound-auction placeofarms precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveplaceofarms', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'releaseCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionplaceofarmslaw', 'releasecompoundauctioncompoundauctionplaceofarmsmark']);

cmd('royaltyplaceofarms', 'Patent royalty-compound-auction-compound-auction placeofarms precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyplaceofarms', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'graduationCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionplaceofarmslaw', 'graduationcompoundauctioncompoundauctionplaceofarmsmark']);

cmd('reunionplaceofarms', 'Pet syndicate reunion-compound-auction-compound-auction placeofarms precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionplaceofarms', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'dividendCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'reunionCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionplaceofarmslaw', 'dividendcompoundauctioncompoundauctionplaceofarmsmark']);

cmd('resonanceplaceofarms', 'Hunter guild hall resonance-compound-auction-compound-auction placeofarms precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceplaceofarms', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'yieldCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionplaceofarmslaw', 'yieldcompoundauctioncompoundauctionplaceofarmsmark']);

cmd('sunsetplaceofarms', 'Heir-war sunset-compound-auction-compound-auction placeofarms precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetplaceofarms', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', compoundCounter: 'panelCompoundAuctionCompoundAuctionPlaceofarmsMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionPlaceofarmsRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PLACEOFARMS', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionPlaceofarmsPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PLACEOFARMS_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionplaceofarmslaw', 'panelcompoundauctioncompoundauctionplaceofarmsmark']);
}
