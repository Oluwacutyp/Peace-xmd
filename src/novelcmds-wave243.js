// Novel wave-243 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackboma, dissentboma, lockboma, forfeitboma, reprieveboma, royaltyboma, reunionboma, resonanceboma, sunsetboma.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave243(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 243: buyback bomas, dissent bomas, lock
// bomas, forfeit bomas, reprieve bomas, royalty
// bomas, reunion bomas, resonance bomas, sunset
// bomas.
// Compound-auction-compound-auction boma precedents /
// compound-auction boma precedents + forgery compounding,
// dissent boma precedents + claim compounding, lock boma
// precedents + ultimate compounding, forfeit boma precedents
// + endowment compounding, reprieve boma precedents +
// release compounding, royalty boma precedents + graduation
// compounding, reunion boma precedents + dividend
// compounding, resonance boma precedents + yield
// compounding, sunset boma precedents + panel compounding.
// All composed into wave 1–242 state: the boma cites the
// wave-241 zareba skim pool by 15%), partner compounding marks
// that zareba skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-241
// zareba skim pools. Boma-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma law/mark aliases already
// route to the older commands. No boma-family name existed
// before; plain 'boma'/'bomas'/'sectboma' stay free.

cmd('buybackboma', 'Provenance buyback-compound-auction-compound-auction boma precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackboma', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbomalaw', 'forgerycompoundauctioncompoundauctionbomamark']);

cmd('dissentboma', 'Precedent dissent-compound-auction-compound-auction boma precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentboma', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'claimCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbomalaw', 'claimcompoundauctioncompoundauctionbomamark']);

cmd('lockboma', 'Raid lock-compound-auction-compound-auction boma precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockboma', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'lockCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbomalaw', 'ultimatecompoundauctioncompoundauctionbomamark']);

cmd('forfeitboma', 'Regent forfeit-compound-auction-compound-auction boma precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitboma', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbomalaw', 'endowmentcompoundauctioncompoundauctionbomamark']);

cmd('reprieveboma', 'Stable league reprieve-compound-auction-compound-auction boma precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveboma', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbomalaw', 'releasecompoundauctioncompoundauctionbomamark']);

cmd('royaltyboma', 'Patent royalty-compound-auction-compound-auction boma precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyboma', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbomalaw', 'graduationcompoundauctioncompoundauctionbomamark']);

cmd('reunionboma', 'Pet syndicate reunion-compound-auction-compound-auction boma precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionboma', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbomalaw', 'dividendcompoundauctioncompoundauctionbomamark']);

cmd('resonanceboma', 'Hunter guild hall resonance-compound-auction-compound-auction boma precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceboma', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbomalaw', 'yieldcompoundauctioncompoundauctionbomamark']);

cmd('sunsetboma', 'Heir-war sunset-compound-auction-compound-auction boma precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetboma', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', compoundCounter: 'panelCompoundAuctionCompoundAuctionBomaMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBomaRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BOMA', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBomaPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BOMA_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbomalaw', 'panelcompoundauctioncompoundauctionbomamark']);
}
