// Novel wave-227 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackgorge, dissentgorge, lockgorge, forfeitgorge, reprievegorge, royaltygorge, reuniongorge, resonancegorge, sunsetgorge.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave227(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 227: buyback gorges, dissent gorges, lock
// gorges, forfeit gorges, reprieve gorges, royalty
// gorges, reunion gorges, resonance gorges, sunset
// gorges.
// Compound-auction-compound-auction gorge precedents /
// compound-auction gorge precedents + forgery compounding,
// dissent gorge precedents + claim compounding, lock gorge
// precedents + ultimate compounding, forfeit gorge precedents
// + endowment compounding, reprieve gorge precedents +
// release compounding, royalty gorge precedents + graduation
// compounding, reunion gorge precedents + dividend
// compounding, resonance gorge precedents + yield
// compounding, sunset gorge precedents + panel compounding.
// All composed into wave 1–226 state: the gorge cites the
// wave-225 flank skim pool by 15%), partner compounding marks
// that flank skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-225
// flank skim pools. Gorge-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge law/mark aliases already
// route to the older commands. No gorge-family name existed
// before; plain 'gorge'/'gorges'/'sectgorge' stay free.

cmd('buybackgorge', 'Provenance buyback-compound-auction-compound-auction gorge precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackgorge', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiongorgelaw', 'forgerycompoundauctioncompoundauctiongorgemark']);

cmd('dissentgorge', 'Precedent dissent-compound-auction-compound-auction gorge precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentgorge', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'claimCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiongorgelaw', 'claimcompoundauctioncompoundauctiongorgemark']);

cmd('lockgorge', 'Raid lock-compound-auction-compound-auction gorge precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockgorge', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'lockCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiongorgelaw', 'ultimatecompoundauctioncompoundauctiongorgemark']);

cmd('forfeitgorge', 'Regent forfeit-compound-auction-compound-auction gorge precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitgorge', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiongorgelaw', 'endowmentcompoundauctioncompoundauctiongorgemark']);

cmd('reprievegorge', 'Stable league reprieve-compound-auction-compound-auction gorge precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievegorge', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiongorgelaw', 'releasecompoundauctioncompoundauctiongorgemark']);

cmd('royaltygorge', 'Patent royalty-compound-auction-compound-auction gorge precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltygorge', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiongorgelaw', 'graduationcompoundauctioncompoundauctiongorgemark']);

cmd('reuniongorge', 'Pet syndicate reunion-compound-auction-compound-auction gorge precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniongorge', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiongorgelaw', 'dividendcompoundauctioncompoundauctiongorgemark']);

cmd('resonancegorge', 'Hunter guild hall resonance-compound-auction-compound-auction gorge precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancegorge', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiongorgelaw', 'yieldcompoundauctioncompoundauctiongorgemark']);

cmd('sunsetgorge', 'Heir-war sunset-compound-auction-compound-auction gorge precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetgorge', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', compoundCounter: 'panelCompoundAuctionCompoundAuctionGorgeMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionGorgeRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GORGE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionGorgePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GORGE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiongorgelaw', 'panelcompoundauctioncompoundauctiongorgemark']);
}
