// Novel wave-251 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcastellum, dissentcastellum, lockcastellum, forfeitcastellum, reprievecastellum, royaltycastellum, reunioncastellum, resonancecastellum, sunsetcastellum.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave251(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 251: buyback castellums, dissent castellums, lock
// castellums, forfeit castellums, reprieve castellums, royalty
// castellums, reunion castellums, resonance castellums, sunset
// castellums.
// Compound-auction-compound-auction castellum precedents /
// compound-auction castellum precedents + forgery compounding,
// dissent castellum precedents + claim compounding, lock castellum
// precedents + ultimate compounding, forfeit castellum precedents
// + endowment compounding, reprieve castellum precedents +
// release compounding, royalty castellum precedents + graduation
// compounding, reunion castellum precedents + dividend
// compounding, resonance castellum precedents + yield
// compounding, sunset castellum precedents + panel compounding.
// All composed into wave 1–250 state: the castellum cites the
// wave-249 oppidum skim pool by 15%), partner compounding marks
// that oppidum skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-249
// oppidum skim pools. Castellum-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum law/mark aliases already
// route to the older commands. No castellum-family name existed
// before; plain 'castellum'/'castellums'/'sectcastellum' stay free.

cmd('buybackcastellum', 'Provenance buyback-compound-auction-compound-auction castellum precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcastellum', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncastellumlaw', 'forgerycompoundauctioncompoundauctioncastellummark']);

cmd('dissentcastellum', 'Precedent dissent-compound-auction-compound-auction castellum precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcastellum', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'claimCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncastellumlaw', 'claimcompoundauctioncompoundauctioncastellummark']);

cmd('lockcastellum', 'Raid lock-compound-auction-compound-auction castellum precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcastellum', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'lockCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncastellumlaw', 'ultimatecompoundauctioncompoundauctioncastellummark']);

cmd('forfeitcastellum', 'Regent forfeit-compound-auction-compound-auction castellum precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcastellum', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncastellumlaw', 'endowmentcompoundauctioncompoundauctioncastellummark']);

cmd('reprievecastellum', 'Stable league reprieve-compound-auction-compound-auction castellum precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecastellum', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncastellumlaw', 'releasecompoundauctioncompoundauctioncastellummark']);

cmd('royaltycastellum', 'Patent royalty-compound-auction-compound-auction castellum precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycastellum', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncastellumlaw', 'graduationcompoundauctioncompoundauctioncastellummark']);

cmd('reunioncastellum', 'Pet syndicate reunion-compound-auction-compound-auction castellum precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncastellum', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncastellumlaw', 'dividendcompoundauctioncompoundauctioncastellummark']);

cmd('resonancecastellum', 'Hunter guild hall resonance-compound-auction-compound-auction castellum precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecastellum', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncastellumlaw', 'yieldcompoundauctioncompoundauctioncastellummark']);

cmd('sunsetcastellum', 'Heir-war sunset-compound-auction-compound-auction castellum precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcastellum', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', compoundCounter: 'panelCompoundAuctionCompoundAuctionCastellumMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCastellumRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTELLUM', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCastellumPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTELLUM_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncastellumlaw', 'panelcompoundauctioncompoundauctioncastellummark']);
}
