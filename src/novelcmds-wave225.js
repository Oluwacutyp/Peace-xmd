// Novel wave-225 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackflank, dissentflank, lockflank, forfeitflank, reprieveflank, royaltyflank, reunionflank, resonanceflank, sunsetflank.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave225(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 225: buyback flanks, dissent flanks, lock
// flanks, forfeit flanks, reprieve flanks, royalty
// flanks, reunion flanks, resonance flanks, sunset
// flanks.
// Compound-auction-compound-auction flank precedents /
// compound-auction flank precedents + forgery compounding,
// dissent flank precedents + claim compounding, lock flank
// precedents + ultimate compounding, forfeit flank precedents
// + endowment compounding, reprieve flank precedents +
// release compounding, royalty flank precedents + graduation
// compounding, reunion flank precedents + dividend
// compounding, resonance flank precedents + yield
// compounding, sunset flank precedents + panel compounding.
// All composed into wave 1–224 state: the flank cites the
// wave-223 citadel skim pool by 15%), partner compounding marks
// that citadel skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-223
// citadel skim pools. Flank-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank law/mark aliases already
// route to the older commands. No flank-family name existed
// 'flank'/'flanks'/'sectflank' stay free.

cmd('buybackflank', 'Provenance buyback-compound-auction-compound-auction flank precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackflank', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'buybackCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionflanklaw', 'forgerycompoundauctioncompoundauctionflankmark']);

cmd('dissentflank', 'Precedent dissent-compound-auction-compound-auction flank precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentflank', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'claimCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'dissentCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionflanklaw', 'claimcompoundauctioncompoundauctionflankmark']);

cmd('lockflank', 'Raid lock-compound-auction-compound-auction flank precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockflank', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'lockCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionflanklaw', 'ultimatecompoundauctioncompoundauctionflankmark']);

cmd('forfeitflank', 'Regent forfeit-compound-auction-compound-auction flank precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitflank', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionflanklaw', 'endowmentcompoundauctioncompoundauctionflankmark']);

cmd('reprieveflank', 'Stable league reprieve-compound-auction-compound-auction flank precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveflank', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'releaseCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionflanklaw', 'releasecompoundauctioncompoundauctionflankmark']);

cmd('royaltyflank', 'Patent royalty-compound-auction-compound-auction flank precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyflank', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'graduationCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionflanklaw', 'graduationcompoundauctioncompoundauctionflankmark']);

cmd('reunionflank', 'Pet syndicate reunion-compound-auction-compound-auction flank precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionflank', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'dividendCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'reunionCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionflanklaw', 'dividendcompoundauctioncompoundauctionflankmark']);

cmd('resonanceflank', 'Hunter guild hall resonance-compound-auction-compound-auction flank precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceflank', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'yieldCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionflanklaw', 'yieldcompoundauctioncompoundauctionflankmark']);

cmd('sunsetflank', 'Heir-war sunset-compound-auction-compound-auction flank precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetflank', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', compoundCounter: 'panelCompoundAuctionCompoundAuctionFlankMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionFlankRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FLANK', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionFlankPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FLANK_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionflanklaw', 'panelcompoundauctioncompoundauctionflankmark']);
}
