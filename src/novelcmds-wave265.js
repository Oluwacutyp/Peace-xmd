// Novel wave-265 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbastionkeep, dissentbastionkeep, lockbastionkeep, forfeitbastionkeep, reprievebastionkeep, royaltybastionkeep, reunionbastionkeep, resonancebastionkeep, sunsetbastionkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave265(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 265: buyback bastionkeeps, dissent bastionkeeps, lock
// bastionkeeps, forfeit bastionkeeps, reprieve bastionkeeps, royalty
// bastionkeeps, reunion bastionkeeps, resonance bastionkeeps, sunset
// bastionkeeps.
// Compound-auction-compound-auction bastionkeep precedents /
// compound-auction bastionkeep precedents + forgery compounding,
// dissent bastionkeep precedents + claim compounding, lock bastionkeep
// precedents + ultimate compounding, forfeit bastionkeep precedents
// + endowment compounding, reprieve bastionkeep precedents +
// release compounding, royalty bastionkeep precedents + graduation
// compounding, reunion bastionkeep precedents + dividend
// compounding, resonance bastionkeep precedents + yield
// compounding, sunset bastionkeep precedents + panel compounding.
// All composed into wave 1–264 state: the bastionkeep cites the
// wave-263 fortalice skim pool by 15%), partner compounding marks
// that fortalice skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-263
// fortalice skim pools. Bastionkeep-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep law/mark aliases already
// route to the older commands. No bastionkeep-family name existed
// before; plain 'bastionkeep'/'bastionkeeps'/'sectbastionkeep' stay free.

cmd('buybackbastionkeep', 'Provenance buyback-compound-auction-compound-auction bastionkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbastionkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbastionkeeplaw', 'forgerycompoundauctioncompoundauctionbastionkeepmark']);

cmd('dissentbastionkeep', 'Precedent dissent-compound-auction-compound-auction bastionkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbastionkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbastionkeeplaw', 'claimcompoundauctioncompoundauctionbastionkeepmark']);

cmd('lockbastionkeep', 'Raid lock-compound-auction-compound-auction bastionkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbastionkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbastionkeeplaw', 'ultimatecompoundauctioncompoundauctionbastionkeepmark']);

cmd('forfeitbastionkeep', 'Regent forfeit-compound-auction-compound-auction bastionkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbastionkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbastionkeeplaw', 'endowmentcompoundauctioncompoundauctionbastionkeepmark']);

cmd('reprievebastionkeep', 'Stable league reprieve-compound-auction-compound-auction bastionkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebastionkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbastionkeeplaw', 'releasecompoundauctioncompoundauctionbastionkeepmark']);

cmd('royaltybastionkeep', 'Patent royalty-compound-auction-compound-auction bastionkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybastionkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbastionkeeplaw', 'graduationcompoundauctioncompoundauctionbastionkeepmark']);

cmd('reunionbastionkeep', 'Pet syndicate reunion-compound-auction-compound-auction bastionkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbastionkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbastionkeeplaw', 'dividendcompoundauctioncompoundauctionbastionkeepmark']);

cmd('resonancebastionkeep', 'Hunter guild hall resonance-compound-auction-compound-auction bastionkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebastionkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbastionkeeplaw', 'yieldcompoundauctioncompoundauctionbastionkeepmark']);

cmd('sunsetbastionkeep', 'Heir-war sunset-compound-auction-compound-auction bastionkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbastionkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionBastionkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBastionkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBastionkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbastionkeeplaw', 'panelcompoundauctioncompoundauctionbastionkeepmark']);
}
