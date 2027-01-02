// Novel wave-231 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackfraise, dissentfraise, lockfraise, forfeitfraise, reprievefraise, royaltyfraise, reunionfraise, resonancefraise, sunsetfraise.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave231(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 231: buyback fraises, dissent fraises, lock
// fraises, forfeit fraises, reprieve fraises, royalty
// fraises, reunion fraises, resonance fraises, sunset
// fraises.
// Compound-auction-compound-auction fraise precedents /
// compound-auction fraise precedents + forgery compounding,
// dissent fraise precedents + claim compounding, lock fraise
// precedents + ultimate compounding, forfeit fraise precedents
// + endowment compounding, reprieve fraise precedents +
// release compounding, royalty fraise precedents + graduation
// compounding, reunion fraise precedents + dividend
// compounding, resonance fraise precedents + yield
// compounding, sunset fraise precedents + panel compounding.
// All composed into wave 1–230 state: the fraise cites the
// wave-229 chevauxdefrise skim pool by 15%), partner compounding marks
// that chevauxdefrise skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-229
// chevauxdefrise skim pools. Fraise-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise law/mark aliases already
// route to the older commands. No fraise-family name existed
// before; plain 'fraise'/'fraises'/'sectfraise' stay free.

cmd('buybackfraise', 'Provenance buyback-compound-auction-compound-auction fraise precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackfraise', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionfraiselaw', 'forgerycompoundauctioncompoundauctionfraisemark']);

cmd('dissentfraise', 'Precedent dissent-compound-auction-compound-auction fraise precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentfraise', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'claimCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionfraiselaw', 'claimcompoundauctioncompoundauctionfraisemark']);

cmd('lockfraise', 'Raid lock-compound-auction-compound-auction fraise precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockfraise', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'lockCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionfraiselaw', 'ultimatecompoundauctioncompoundauctionfraisemark']);

cmd('forfeitfraise', 'Regent forfeit-compound-auction-compound-auction fraise precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitfraise', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionfraiselaw', 'endowmentcompoundauctioncompoundauctionfraisemark']);

cmd('reprievefraise', 'Stable league reprieve-compound-auction-compound-auction fraise precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievefraise', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionfraiselaw', 'releasecompoundauctioncompoundauctionfraisemark']);

cmd('royaltyfraise', 'Patent royalty-compound-auction-compound-auction fraise precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyfraise', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionfraiselaw', 'graduationcompoundauctioncompoundauctionfraisemark']);

cmd('reunionfraise', 'Pet syndicate reunion-compound-auction-compound-auction fraise precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionfraise', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionfraiselaw', 'dividendcompoundauctioncompoundauctionfraisemark']);

cmd('resonancefraise', 'Hunter guild hall resonance-compound-auction-compound-auction fraise precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancefraise', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionfraiselaw', 'yieldcompoundauctioncompoundauctionfraisemark']);

cmd('sunsetfraise', 'Heir-war sunset-compound-auction-compound-auction fraise precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetfraise', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', compoundCounter: 'panelCompoundAuctionCompoundAuctionFraiseMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionFraiseRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FRAISE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionFraisePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FRAISE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionfraiselaw', 'panelcompoundauctioncompoundauctionfraisemark']);
}
