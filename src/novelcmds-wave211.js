// Novel wave-211 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackstockade, dissentstockade, lockstockade, forfeitstockade, reprievestockade, royaltystockade, reunionstockade, resonancestockade, sunsetstockade.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave211(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 211: buyback stockades, dissent stockades, lock
// stockades, forfeit stockades, reprieve stockades, royalty
// stockades, reunion stockades, resonance stockades, sunset
// stockades.
// Compound-auction-compound-auction stockade precedents /
// compound-auction stockade precedents + forgery compounding,
// dissent stockade precedents + claim compounding, lock stockade
// precedents + ultimate compounding, forfeit stockade precedents
// + endowment compounding, reprieve stockade precedents +
// release compounding, royalty stockade precedents + graduation
// compounding, reunion stockade precedents + dividend
// compounding, resonance stockade precedents + yield
// compounding, sunset stockade precedents + panel compounding.
// All composed into wave 1–210 state: the stockade cites the
// wave-209 bulwark skim pool by 15%), partner compounding marks
// that bulwark skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-209
// bulwark skim pools. Stockade-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade law/mark aliases already
// route to the older commands. No stockade-family name existed
// 'stockade'/'stockades'/'sectstockade' stay free.

cmd('buybackstockade', 'Provenance buyback-compound-auction-compound-auction stockade precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackstockade', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionstockadelaw', 'forgerycompoundauctioncompoundauctionstockademark']);

cmd('dissentstockade', 'Precedent dissent-compound-auction-compound-auction stockade precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentstockade', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'claimCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionstockadelaw', 'claimcompoundauctioncompoundauctionstockademark']);

cmd('lockstockade', 'Raid lock-compound-auction-compound-auction stockade precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockstockade', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'lockCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionstockadelaw', 'ultimatecompoundauctioncompoundauctionstockademark']);

cmd('forfeitstockade', 'Regent forfeit-compound-auction-compound-auction stockade precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitstockade', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionstockadelaw', 'endowmentcompoundauctioncompoundauctionstockademark']);

cmd('reprievestockade', 'Stable league reprieve-compound-auction-compound-auction stockade precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievestockade', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionstockadelaw', 'releasecompoundauctioncompoundauctionstockademark']);

cmd('royaltystockade', 'Patent royalty-compound-auction-compound-auction stockade precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltystockade', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionstockadelaw', 'graduationcompoundauctioncompoundauctionstockademark']);

cmd('reunionstockade', 'Pet syndicate reunion-compound-auction-compound-auction stockade precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionstockade', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionstockadelaw', 'dividendcompoundauctioncompoundauctionstockademark']);

cmd('resonancestockade', 'Hunter guild hall resonance-compound-auction-compound-auction stockade precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancestockade', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionstockadelaw', 'yieldcompoundauctioncompoundauctionstockademark']);

cmd('sunsetstockade', 'Heir-war sunset-compound-auction-compound-auction stockade precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetstockade', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', compoundCounter: 'panelCompoundAuctionCompoundAuctionStockadeMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionStockadeRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STOCKADE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionStockadePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STOCKADE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionstockadelaw', 'panelcompoundauctioncompoundauctionstockademark']);
}
