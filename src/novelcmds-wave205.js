// Novel wave-205 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackpostern, dissentpostern, lockpostern, forfeitpostern, reprievepostern, royaltypostern, reunionpostern, resonancepostern, sunsetpostern.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave205(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 205: buyback posterns, dissent posterns, lock
// posterns, forfeit posterns, reprieve posterns, royalty
// posterns, reunion posterns, resonance posterns, sunset
// posterns.
// Compound-auction-compound-auction postern precedents /
// compound-auction postern precedents + forgery compounding,
// dissent postern precedents + claim compounding, lock postern
// precedents + ultimate compounding, forfeit postern precedents
// + endowment compounding, reprieve postern precedents +
// release compounding, royalty postern precedents + graduation
// compounding, reunion postern precedents + dividend
// compounding, resonance postern precedents + yield
// compounding, sunset postern precedents + panel compounding.
// All composed into wave 1–204 state: the postern cites the
// wave-203 sallyport skim pool by 15%), partner compounding marks
// that sallyport skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-203
// sallyport skim pools. Postern-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern law/mark aliases already
// route to the older commands. No postern-family name existed
// 'postern'/'posterns'/'sectpostern' stay free.

cmd('buybackpostern', 'Provenance buyback-compound-auction-compound-auction postern precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackpostern', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionposternlaw', 'forgerycompoundauctioncompoundauctionposternmark']);

cmd('dissentpostern', 'Precedent dissent-compound-auction-compound-auction postern precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentpostern', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'claimCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionposternlaw', 'claimcompoundauctioncompoundauctionposternmark']);

cmd('lockpostern', 'Raid lock-compound-auction-compound-auction postern precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockpostern', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'lockCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionposternlaw', 'ultimatecompoundauctioncompoundauctionposternmark']);

cmd('forfeitpostern', 'Regent forfeit-compound-auction-compound-auction postern precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitpostern', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionposternlaw', 'endowmentcompoundauctioncompoundauctionposternmark']);

cmd('reprievepostern', 'Stable league reprieve-compound-auction-compound-auction postern precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievepostern', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionposternlaw', 'releasecompoundauctioncompoundauctionposternmark']);

cmd('royaltypostern', 'Patent royalty-compound-auction-compound-auction postern precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltypostern', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionposternlaw', 'graduationcompoundauctioncompoundauctionposternmark']);

cmd('reunionpostern', 'Pet syndicate reunion-compound-auction-compound-auction postern precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionpostern', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionposternlaw', 'dividendcompoundauctioncompoundauctionposternmark']);

cmd('resonancepostern', 'Hunter guild hall resonance-compound-auction-compound-auction postern precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancepostern', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionposternlaw', 'yieldcompoundauctioncompoundauctionposternmark']);

cmd('sunsetpostern', 'Heir-war sunset-compound-auction-compound-auction postern precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetpostern', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', compoundCounter: 'panelCompoundAuctionCompoundAuctionPosternMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionPosternRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-POSTERN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionPosternPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_POSTERN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionposternlaw', 'panelcompoundauctioncompoundauctionposternmark']);
}
