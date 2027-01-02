// Novel wave-229 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackchevauxdefrise, dissentchevauxdefrise, lockchevauxdefrise, forfeitchevauxdefrise, reprievechevauxdefrise, royaltychevauxdefrise, reunionchevauxdefrise, resonancechevauxdefrise, sunsetchevauxdefrise.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave229(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 229: buyback chevauxdefrises, dissent chevauxdefrises, lock
// chevauxdefrises, forfeit chevauxdefrises, reprieve chevauxdefrises, royalty
// chevauxdefrises, reunion chevauxdefrises, resonance chevauxdefrises, sunset
// chevauxdefrises.
// Compound-auction-compound-auction chevauxdefrise precedents /
// compound-auction chevauxdefrise precedents + forgery compounding,
// dissent chevauxdefrise precedents + claim compounding, lock chevauxdefrise
// precedents + ultimate compounding, forfeit chevauxdefrise precedents
// + endowment compounding, reprieve chevauxdefrise precedents +
// release compounding, royalty chevauxdefrise precedents + graduation
// compounding, reunion chevauxdefrise precedents + dividend
// compounding, resonance chevauxdefrise precedents + yield
// compounding, sunset chevauxdefrise precedents + panel compounding.
// All composed into wave 1–228 state: the chevauxdefrise cites the
// wave-227 gorge skim pool by 15%), partner compounding marks
// that gorge skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-227
// gorge skim pools. Chevauxdefrise-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise law/mark aliases already
// route to the older commands. No chevauxdefrise-family name existed
// before; plain 'chevauxdefrise'/'chevauxdefrises'/'sectchevauxdefrise' stay free.

cmd('buybackchevauxdefrise', 'Provenance buyback-compound-auction-compound-auction chevauxdefrise precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackchevauxdefrise', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionchevauxdefriselaw', 'forgerycompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('dissentchevauxdefrise', 'Precedent dissent-compound-auction-compound-auction chevauxdefrise precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentchevauxdefrise', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'claimCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionchevauxdefriselaw', 'claimcompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('lockchevauxdefrise', 'Raid lock-compound-auction-compound-auction chevauxdefrise precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockchevauxdefrise', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'lockCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionchevauxdefriselaw', 'ultimatecompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('forfeitchevauxdefrise', 'Regent forfeit-compound-auction-compound-auction chevauxdefrise precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitchevauxdefrise', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionchevauxdefriselaw', 'endowmentcompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('reprievechevauxdefrise', 'Stable league reprieve-compound-auction-compound-auction chevauxdefrise precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievechevauxdefrise', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionchevauxdefriselaw', 'releasecompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('royaltychevauxdefrise', 'Patent royalty-compound-auction-compound-auction chevauxdefrise precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltychevauxdefrise', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionchevauxdefriselaw', 'graduationcompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('reunionchevauxdefrise', 'Pet syndicate reunion-compound-auction-compound-auction chevauxdefrise precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionchevauxdefrise', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionchevauxdefriselaw', 'dividendcompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('resonancechevauxdefrise', 'Hunter guild hall resonance-compound-auction-compound-auction chevauxdefrise precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancechevauxdefrise', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionchevauxdefriselaw', 'yieldcompoundauctioncompoundauctionchevauxdefrisemark']);

cmd('sunsetchevauxdefrise', 'Heir-war sunset-compound-auction-compound-auction chevauxdefrise precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetchevauxdefrise', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', compoundCounter: 'panelCompoundAuctionCompoundAuctionChevauxdefriseMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionChevauxdefriseRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CHEVAUXDEFRISE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionChevauxdefrisePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CHEVAUXDEFRISE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionchevauxdefriselaw', 'panelcompoundauctioncompoundauctionchevauxdefrisemark']);
}
