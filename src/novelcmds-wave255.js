// Novel wave-255 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackringwork, dissentringwork, lockringwork, forfeitringwork, reprieveringwork, royaltyringwork, reunionringwork, resonanceringwork, sunsetringwork.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave255(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 255: buyback ringworks, dissent ringworks, lock
// ringworks, forfeit ringworks, reprieve ringworks, royalty
// ringworks, reunion ringworks, resonance ringworks, sunset
// ringworks.
// Compound-auction-compound-auction ringwork precedents /
// compound-auction ringwork precedents + forgery compounding,
// dissent ringwork precedents + claim compounding, lock ringwork
// precedents + ultimate compounding, forfeit ringwork precedents
// + endowment compounding, reprieve ringwork precedents +
// release compounding, royalty ringwork precedents + graduation
// compounding, reunion ringwork precedents + dividend
// compounding, resonance ringwork precedents + yield
// compounding, sunset ringwork precedents + panel compounding.
// All composed into wave 1–254 state: the ringwork cites the
// wave-253 castrum skim pool by 15%), partner compounding marks
// that castrum skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-253
// castrum skim pools. Ringwork-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork law/mark aliases already
// route to the older commands. No ringwork-family name existed
// before; plain 'ringwork'/'ringworks'/'sectringwork' stay free.

cmd('buybackringwork', 'Provenance buyback-compound-auction-compound-auction ringwork precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackringwork', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'buybackCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionringworklaw', 'forgerycompoundauctioncompoundauctionringworkmark']);

cmd('dissentringwork', 'Precedent dissent-compound-auction-compound-auction ringwork precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentringwork', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'claimCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'dissentCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionringworklaw', 'claimcompoundauctioncompoundauctionringworkmark']);

cmd('lockringwork', 'Raid lock-compound-auction-compound-auction ringwork precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockringwork', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'lockCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionringworklaw', 'ultimatecompoundauctioncompoundauctionringworkmark']);

cmd('forfeitringwork', 'Regent forfeit-compound-auction-compound-auction ringwork precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitringwork', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionringworklaw', 'endowmentcompoundauctioncompoundauctionringworkmark']);

cmd('reprieveringwork', 'Stable league reprieve-compound-auction-compound-auction ringwork precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveringwork', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'releaseCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionringworklaw', 'releasecompoundauctioncompoundauctionringworkmark']);

cmd('royaltyringwork', 'Patent royalty-compound-auction-compound-auction ringwork precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyringwork', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'graduationCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionringworklaw', 'graduationcompoundauctioncompoundauctionringworkmark']);

cmd('reunionringwork', 'Pet syndicate reunion-compound-auction-compound-auction ringwork precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionringwork', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'dividendCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'reunionCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionringworklaw', 'dividendcompoundauctioncompoundauctionringworkmark']);

cmd('resonanceringwork', 'Hunter guild hall resonance-compound-auction-compound-auction ringwork precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceringwork', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'yieldCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionringworklaw', 'yieldcompoundauctioncompoundauctionringworkmark']);

cmd('sunsetringwork', 'Heir-war sunset-compound-auction-compound-auction ringwork precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetringwork', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', compoundCounter: 'panelCompoundAuctionCompoundAuctionRingworkMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionRingworkRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWORK', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionRingworkPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWORK_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionringworklaw', 'panelcompoundauctioncompoundauctionringworkmark']);
}
