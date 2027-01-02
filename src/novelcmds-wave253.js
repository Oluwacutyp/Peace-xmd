// Novel wave-253 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcastrum, dissentcastrum, lockcastrum, forfeitcastrum, reprievecastrum, royaltycastrum, reunioncastrum, resonancecastrum, sunsetcastrum.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave253(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 253: buyback castrums, dissent castrums, lock
// castrums, forfeit castrums, reprieve castrums, royalty
// castrums, reunion castrums, resonance castrums, sunset
// castrums.
// Compound-auction-compound-auction castrum precedents /
// compound-auction castrum precedents + forgery compounding,
// dissent castrum precedents + claim compounding, lock castrum
// precedents + ultimate compounding, forfeit castrum precedents
// + endowment compounding, reprieve castrum precedents +
// release compounding, royalty castrum precedents + graduation
// compounding, reunion castrum precedents + dividend
// compounding, resonance castrum precedents + yield
// compounding, sunset castrum precedents + panel compounding.
// All composed into wave 1–252 state: the castrum cites the
// wave-251 castellum skim pool by 15%), partner compounding marks
// that castellum skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-251
// castellum skim pools. Castrum-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum law/mark aliases already
// route to the older commands. No castrum-family name existed
// before; plain 'castrum'/'castrums'/'sectcastrum' stay free.

cmd('buybackcastrum', 'Provenance buyback-compound-auction-compound-auction castrum precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcastrum', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncastrumlaw', 'forgerycompoundauctioncompoundauctioncastrummark']);

cmd('dissentcastrum', 'Precedent dissent-compound-auction-compound-auction castrum precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcastrum', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'claimCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncastrumlaw', 'claimcompoundauctioncompoundauctioncastrummark']);

cmd('lockcastrum', 'Raid lock-compound-auction-compound-auction castrum precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcastrum', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'lockCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncastrumlaw', 'ultimatecompoundauctioncompoundauctioncastrummark']);

cmd('forfeitcastrum', 'Regent forfeit-compound-auction-compound-auction castrum precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcastrum', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncastrumlaw', 'endowmentcompoundauctioncompoundauctioncastrummark']);

cmd('reprievecastrum', 'Stable league reprieve-compound-auction-compound-auction castrum precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecastrum', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncastrumlaw', 'releasecompoundauctioncompoundauctioncastrummark']);

cmd('royaltycastrum', 'Patent royalty-compound-auction-compound-auction castrum precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycastrum', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncastrumlaw', 'graduationcompoundauctioncompoundauctioncastrummark']);

cmd('reunioncastrum', 'Pet syndicate reunion-compound-auction-compound-auction castrum precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncastrum', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncastrumlaw', 'dividendcompoundauctioncompoundauctioncastrummark']);

cmd('resonancecastrum', 'Hunter guild hall resonance-compound-auction-compound-auction castrum precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecastrum', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncastrumlaw', 'yieldcompoundauctioncompoundauctioncastrummark']);

cmd('sunsetcastrum', 'Heir-war sunset-compound-auction-compound-auction castrum precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcastrum', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', compoundCounter: 'panelCompoundAuctionCompoundAuctionCastrumMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCastrumRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTRUM', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCastrumPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTRUM_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncastrumlaw', 'panelcompoundauctioncompoundauctioncastrummark']);
}
