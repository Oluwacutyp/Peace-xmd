// Novel wave-257 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackshellkeep, dissentshellkeep, lockshellkeep, forfeitshellkeep, reprieveshellkeep, royaltyshellkeep, reunionshellkeep, resonanceshellkeep, sunsetshellkeep.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave257(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 257: buyback shellkeeps, dissent shellkeeps, lock
// shellkeeps, forfeit shellkeeps, reprieve shellkeeps, royalty
// shellkeeps, reunion shellkeeps, resonance shellkeeps, sunset
// shellkeeps.
// Compound-auction-compound-auction shellkeep precedents /
// compound-auction shellkeep precedents + forgery compounding,
// dissent shellkeep precedents + claim compounding, lock shellkeep
// precedents + ultimate compounding, forfeit shellkeep precedents
// + endowment compounding, reprieve shellkeep precedents +
// release compounding, royalty shellkeep precedents + graduation
// compounding, reunion shellkeep precedents + dividend
// compounding, resonance shellkeep precedents + yield
// compounding, sunset shellkeep precedents + panel compounding.
// All composed into wave 1–256 state: the shellkeep cites the
// wave-255 ringwork skim pool by 15%), partner compounding marks
// that ringwork skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-255
// ringwork skim pools. Shellkeep-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep law/mark aliases already
// route to the older commands. No shellkeep-family name existed
// before; plain 'shellkeep'/'shellkeeps'/'sectshellkeep' stay free.

cmd('buybackshellkeep', 'Provenance buyback-compound-auction-compound-auction shellkeep precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackshellkeep', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionshellkeeplaw', 'forgerycompoundauctioncompoundauctionshellkeepmark']);

cmd('dissentshellkeep', 'Precedent dissent-compound-auction-compound-auction shellkeep precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentshellkeep', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'claimCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionshellkeeplaw', 'claimcompoundauctioncompoundauctionshellkeepmark']);

cmd('lockshellkeep', 'Raid lock-compound-auction-compound-auction shellkeep precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockshellkeep', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'lockCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionshellkeeplaw', 'ultimatecompoundauctioncompoundauctionshellkeepmark']);

cmd('forfeitshellkeep', 'Regent forfeit-compound-auction-compound-auction shellkeep precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitshellkeep', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionshellkeeplaw', 'endowmentcompoundauctioncompoundauctionshellkeepmark']);

cmd('reprieveshellkeep', 'Stable league reprieve-compound-auction-compound-auction shellkeep precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveshellkeep', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionshellkeeplaw', 'releasecompoundauctioncompoundauctionshellkeepmark']);

cmd('royaltyshellkeep', 'Patent royalty-compound-auction-compound-auction shellkeep precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyshellkeep', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionshellkeeplaw', 'graduationcompoundauctioncompoundauctionshellkeepmark']);

cmd('reunionshellkeep', 'Pet syndicate reunion-compound-auction-compound-auction shellkeep precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionshellkeep', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionshellkeeplaw', 'dividendcompoundauctioncompoundauctionshellkeepmark']);

cmd('resonanceshellkeep', 'Hunter guild hall resonance-compound-auction-compound-auction shellkeep precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceshellkeep', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionshellkeeplaw', 'yieldcompoundauctioncompoundauctionshellkeepmark']);

cmd('sunsetshellkeep', 'Heir-war sunset-compound-auction-compound-auction shellkeep precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetshellkeep', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', compoundCounter: 'panelCompoundAuctionCompoundAuctionShellkeepMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionShellkeepRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SHELLKEEP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionShellkeepPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SHELLKEEP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionshellkeeplaw', 'panelcompoundauctioncompoundauctionshellkeepmark']);
}
