// Novel wave-199 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacktraverse, dissenttraverse, locktraverse, forfeittraverse, reprievetraverse, royaltytraverse, reuniontraverse, resonancetraverse, sunsettraverse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave199(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 199: buyback traverses, dissent traverses, lock
// traverses, forfeit traverses, reprieve traverses, royalty
// traverses, reunion traverses, resonance traverses, sunset
// traverses.
// Compound-auction-compound-auction traverse precedents /
// compound-auction traverse precedents + forgery compounding,
// dissent traverse precedents + claim compounding, lock traverse
// precedents + ultimate compounding, forfeit traverse precedents
// + endowment compounding, reprieve traverse precedents +
// release compounding, royalty traverse precedents + graduation
// compounding, reunion traverse precedents + dividend
// compounding, resonance traverse precedents + yield
// compounding, sunset traverse precedents + panel compounding.
// All composed into wave 1–198 state: the traverse cites the
// wave-197 salient skim pool by 15%), partner compounding marks
// that salient skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-197
// salient skim pools. Traverse-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse law/mark aliases already
// route to the older commands. No traverse-family name existed
// 'traverse'/'traverses'/'secttraverse' stay free.

cmd('buybacktraverse', 'Provenance buyback-compound-auction-compound-auction traverse precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacktraverse', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiontraverselaw', 'forgerycompoundauctioncompoundauctiontraversemark']);

cmd('dissenttraverse', 'Precedent dissent-compound-auction-compound-auction traverse precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenttraverse', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'claimCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiontraverselaw', 'claimcompoundauctioncompoundauctiontraversemark']);

cmd('locktraverse', 'Raid lock-compound-auction-compound-auction traverse precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locktraverse', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'lockCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiontraverselaw', 'ultimatecompoundauctioncompoundauctiontraversemark']);

cmd('forfeittraverse', 'Regent forfeit-compound-auction-compound-auction traverse precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeittraverse', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiontraverselaw', 'endowmentcompoundauctioncompoundauctiontraversemark']);

cmd('reprievetraverse', 'Stable league reprieve-compound-auction-compound-auction traverse precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievetraverse', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiontraverselaw', 'releasecompoundauctioncompoundauctiontraversemark']);

cmd('royaltytraverse', 'Patent royalty-compound-auction-compound-auction traverse precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltytraverse', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiontraverselaw', 'graduationcompoundauctioncompoundauctiontraversemark']);

cmd('reuniontraverse', 'Pet syndicate reunion-compound-auction-compound-auction traverse precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniontraverse', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiontraverselaw', 'dividendcompoundauctioncompoundauctiontraversemark']);

cmd('resonancetraverse', 'Hunter guild hall resonance-compound-auction-compound-auction traverse precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancetraverse', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiontraverselaw', 'yieldcompoundauctioncompoundauctiontraversemark']);

cmd('sunsettraverse', 'Heir-war sunset-compound-auction-compound-auction traverse precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsettraverse', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', compoundCounter: 'panelCompoundAuctionCompoundAuctionTraverseMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTraverseRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TRAVERSE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTraversePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TRAVERSE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiontraverselaw', 'panelcompoundauctioncompoundauctiontraversemark']);
}
