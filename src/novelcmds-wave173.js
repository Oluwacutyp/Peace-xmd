// Novel wave-173 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackdemilune, dissentdemilune, lockdemilune, forfeitdemilune, reprievedemilune, royaltydemilune, reuniondemilune, resonancedemilune, sunsetdemilune.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave173(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 173: buyback demilunes, dissent demilunes, lock
// demilunes, forfeit demilunes, reprieve demilunes, royalty
// demilunes, reunion demilunes, resonance demilunes, sunset
// demilunes.
// Compound-auction-compound-auction demilune precedents /
// compound-auction demilune precedents + forgery compounding,
// dissent demilune precedents + claim compounding, lock demilune
// precedents + ultimate compounding, forfeit demilune precedents
// + endowment compounding, reprieve demilune precedents +
// release compounding, royalty demilune precedents + graduation
// compounding, reunion demilune precedents + dividend
// compounding, resonance demilune precedents + yield
// compounding, sunset demilune precedents + panel compounding.
// All composed into wave 1–172 state: the demilune cites the
// wave-171 bastionette skim pool by 15%), partner compounding marks
// that bastionette skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-171
// bastionette skim pools. Demilune-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune law/mark aliases already
// route to the older commands. No demilune-family name existed
// 'demilune'/'demilunes'/'sectdemilune' stay free.

cmd('buybackdemilune', 'Provenance buyback-compound-auction-compound-auction demilune precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackdemilune', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiondemilunelaw', 'forgerycompoundauctioncompoundauctiondemilunemark']);

cmd('dissentdemilune', 'Precedent dissent-compound-auction-compound-auction demilune precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentdemilune', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'claimCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiondemilunelaw', 'claimcompoundauctioncompoundauctiondemilunemark']);

cmd('lockdemilune', 'Raid lock-compound-auction-compound-auction demilune precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockdemilune', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'lockCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiondemilunelaw', 'ultimatecompoundauctioncompoundauctiondemilunemark']);

cmd('forfeitdemilune', 'Regent forfeit-compound-auction-compound-auction demilune precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitdemilune', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiondemilunelaw', 'endowmentcompoundauctioncompoundauctiondemilunemark']);

cmd('reprievedemilune', 'Stable league reprieve-compound-auction-compound-auction demilune precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievedemilune', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiondemilunelaw', 'releasecompoundauctioncompoundauctiondemilunemark']);

cmd('royaltydemilune', 'Patent royalty-compound-auction-compound-auction demilune precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltydemilune', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiondemilunelaw', 'graduationcompoundauctioncompoundauctiondemilunemark']);

cmd('reuniondemilune', 'Pet syndicate reunion-compound-auction-compound-auction demilune precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniondemilune', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiondemilunelaw', 'dividendcompoundauctioncompoundauctiondemilunemark']);

cmd('resonancedemilune', 'Hunter guild hall resonance-compound-auction-compound-auction demilune precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancedemilune', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiondemilunelaw', 'yieldcompoundauctioncompoundauctiondemilunemark']);

cmd('sunsetdemilune', 'Heir-war sunset-compound-auction-compound-auction demilune precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetdemilune', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'panelCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiondemilunelaw', 'panelcompoundauctioncompoundauctiondemilunemark']);
}
