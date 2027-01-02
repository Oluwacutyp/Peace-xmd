// Novel wave-249 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackoppidum, dissentoppidum, lockoppidum, forfeitoppidum, reprieveoppidum, royaltyoppidum, reunionoppidum, resonanceoppidum, sunsetoppidum.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave249(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 249: buyback oppidums, dissent oppidums, lock
// oppidums, forfeit oppidums, reprieve oppidums, royalty
// oppidums, reunion oppidums, resonance oppidums, sunset
// oppidums.
// Compound-auction-compound-auction oppidum precedents /
// compound-auction oppidum precedents + forgery compounding,
// dissent oppidum precedents + claim compounding, lock oppidum
// precedents + ultimate compounding, forfeit oppidum precedents
// + endowment compounding, reprieve oppidum precedents +
// release compounding, royalty oppidum precedents + graduation
// compounding, reunion oppidum precedents + dividend
// compounding, resonance oppidum precedents + yield
// compounding, sunset oppidum precedents + panel compounding.
// All composed into wave 1–248 state: the oppidum cites the
// wave-247 hillfort skim pool by 15%), partner compounding marks
// that hillfort skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-247
// hillfort skim pools. Oppidum-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum law/mark aliases already
// route to the older commands. No oppidum-family name existed
// before; plain 'oppidum'/'oppidums'/'sectoppidum' stay free.

cmd('buybackoppidum', 'Provenance buyback-compound-auction-compound-auction oppidum precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackoppidum', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'buybackCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionoppidumlaw', 'forgerycompoundauctioncompoundauctionoppidummark']);

cmd('dissentoppidum', 'Precedent dissent-compound-auction-compound-auction oppidum precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentoppidum', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'claimCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'dissentCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionoppidumlaw', 'claimcompoundauctioncompoundauctionoppidummark']);

cmd('lockoppidum', 'Raid lock-compound-auction-compound-auction oppidum precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockoppidum', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'lockCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionoppidumlaw', 'ultimatecompoundauctioncompoundauctionoppidummark']);

cmd('forfeitoppidum', 'Regent forfeit-compound-auction-compound-auction oppidum precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitoppidum', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionoppidumlaw', 'endowmentcompoundauctioncompoundauctionoppidummark']);

cmd('reprieveoppidum', 'Stable league reprieve-compound-auction-compound-auction oppidum precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveoppidum', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'releaseCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionoppidumlaw', 'releasecompoundauctioncompoundauctionoppidummark']);

cmd('royaltyoppidum', 'Patent royalty-compound-auction-compound-auction oppidum precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyoppidum', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'graduationCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionoppidumlaw', 'graduationcompoundauctioncompoundauctionoppidummark']);

cmd('reunionoppidum', 'Pet syndicate reunion-compound-auction-compound-auction oppidum precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionoppidum', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'dividendCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'reunionCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionoppidumlaw', 'dividendcompoundauctioncompoundauctionoppidummark']);

cmd('resonanceoppidum', 'Hunter guild hall resonance-compound-auction-compound-auction oppidum precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceoppidum', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'yieldCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionoppidumlaw', 'yieldcompoundauctioncompoundauctionoppidummark']);

cmd('sunsetoppidum', 'Heir-war sunset-compound-auction-compound-auction oppidum precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetoppidum', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', compoundCounter: 'panelCompoundAuctionCompoundAuctionOppidumMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionOppidumRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OPPIDUM', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionOppidumPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_OPPIDUM_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionoppidumlaw', 'panelcompoundauctioncompoundauctionoppidummark']);
}
