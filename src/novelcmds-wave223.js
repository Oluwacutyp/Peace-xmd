// Novel wave-223 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcitadel, dissentcitadel, lockcitadel, forfeitcitadel, reprievecitadel, royaltycitadel, reunioncitadel, resonancecitadel, sunsetcitadel.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave223(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 223: buyback citadels, dissent citadels, lock
// citadels, forfeit citadels, reprieve citadels, royalty
// citadels, reunion citadels, resonance citadels, sunset
// citadels.
// Compound-auction-compound-auction citadel precedents /
// compound-auction citadel precedents + forgery compounding,
// dissent citadel precedents + claim compounding, lock citadel
// precedents + ultimate compounding, forfeit citadel precedents
// + endowment compounding, reprieve citadel precedents +
// release compounding, royalty citadel precedents + graduation
// compounding, reunion citadel precedents + dividend
// compounding, resonance citadel precedents + yield
// compounding, sunset citadel precedents + panel compounding.
// All composed into wave 1–222 state: the citadel cites the
// wave-221 blockhouse skim pool by 15%), partner compounding marks
// that blockhouse skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-221
// blockhouse skim pools. Citadel-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel law/mark aliases already
// route to the older commands. No citadel-family name existed
// 'citadel'/'citadels'/'sectcitadel' stay free.

cmd('buybackcitadel', 'Provenance buyback-compound-auction-compound-auction citadel precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcitadel', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncitadellaw', 'forgerycompoundauctioncompoundauctioncitadelmark']);

cmd('dissentcitadel', 'Precedent dissent-compound-auction-compound-auction citadel precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcitadel', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'claimCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncitadellaw', 'claimcompoundauctioncompoundauctioncitadelmark']);

cmd('lockcitadel', 'Raid lock-compound-auction-compound-auction citadel precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcitadel', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'lockCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncitadellaw', 'ultimatecompoundauctioncompoundauctioncitadelmark']);

cmd('forfeitcitadel', 'Regent forfeit-compound-auction-compound-auction citadel precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcitadel', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncitadellaw', 'endowmentcompoundauctioncompoundauctioncitadelmark']);

cmd('reprievecitadel', 'Stable league reprieve-compound-auction-compound-auction citadel precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecitadel', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncitadellaw', 'releasecompoundauctioncompoundauctioncitadelmark']);

cmd('royaltycitadel', 'Patent royalty-compound-auction-compound-auction citadel precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycitadel', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncitadellaw', 'graduationcompoundauctioncompoundauctioncitadelmark']);

cmd('reunioncitadel', 'Pet syndicate reunion-compound-auction-compound-auction citadel precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncitadel', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncitadellaw', 'dividendcompoundauctioncompoundauctioncitadelmark']);

cmd('resonancecitadel', 'Hunter guild hall resonance-compound-auction-compound-auction citadel precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecitadel', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncitadellaw', 'yieldcompoundauctioncompoundauctioncitadelmark']);

cmd('sunsetcitadel', 'Heir-war sunset-compound-auction-compound-auction citadel precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcitadel', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', compoundCounter: 'panelCompoundAuctionCompoundAuctionCitadelMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCitadelRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CITADEL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCitadelPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CITADEL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncitadellaw', 'panelcompoundauctioncompoundauctioncitadelmark']);
}
