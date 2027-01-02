// Novel wave-207 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackrampart, dissentrampart, lockrampart, forfeitrampart, reprieverampart, royaltyrampart, reunionrampart, resonancerampart, sunsetrampart.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave207(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 207: buyback ramparts, dissent ramparts, lock
// ramparts, forfeit ramparts, reprieve ramparts, royalty
// ramparts, reunion ramparts, resonance ramparts, sunset
// ramparts.
// Compound-auction-compound-auction rampart precedents /
// compound-auction rampart precedents + forgery compounding,
// dissent rampart precedents + claim compounding, lock rampart
// precedents + ultimate compounding, forfeit rampart precedents
// + endowment compounding, reprieve rampart precedents +
// release compounding, royalty rampart precedents + graduation
// compounding, reunion rampart precedents + dividend
// compounding, resonance rampart precedents + yield
// compounding, sunset rampart precedents + panel compounding.
// All composed into wave 1–206 state: the rampart cites the
// wave-205 postern skim pool by 15%), partner compounding marks
// that postern skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-205
// postern skim pools. Rampart-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart law/mark aliases already
// route to the older commands. No rampart-family name existed
// 'rampart'/'ramparts'/'sectrampart' stay free.

cmd('buybackrampart', 'Provenance buyback-compound-auction-compound-auction rampart precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackrampart', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'buybackCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionrampartlaw', 'forgerycompoundauctioncompoundauctionrampartmark']);

cmd('dissentrampart', 'Precedent dissent-compound-auction-compound-auction rampart precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentrampart', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'claimCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'dissentCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionrampartlaw', 'claimcompoundauctioncompoundauctionrampartmark']);

cmd('lockrampart', 'Raid lock-compound-auction-compound-auction rampart precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockrampart', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'lockCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionrampartlaw', 'ultimatecompoundauctioncompoundauctionrampartmark']);

cmd('forfeitrampart', 'Regent forfeit-compound-auction-compound-auction rampart precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitrampart', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionrampartlaw', 'endowmentcompoundauctioncompoundauctionrampartmark']);

cmd('reprieverampart', 'Stable league reprieve-compound-auction-compound-auction rampart precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieverampart', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'releaseCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionrampartlaw', 'releasecompoundauctioncompoundauctionrampartmark']);

cmd('royaltyrampart', 'Patent royalty-compound-auction-compound-auction rampart precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyrampart', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'graduationCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionrampartlaw', 'graduationcompoundauctioncompoundauctionrampartmark']);

cmd('reunionrampart', 'Pet syndicate reunion-compound-auction-compound-auction rampart precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionrampart', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'dividendCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'reunionCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionrampartlaw', 'dividendcompoundauctioncompoundauctionrampartmark']);

cmd('resonancerampart', 'Hunter guild hall resonance-compound-auction-compound-auction rampart precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancerampart', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'yieldCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionrampartlaw', 'yieldcompoundauctioncompoundauctionrampartmark']);

cmd('sunsetrampart', 'Heir-war sunset-compound-auction-compound-auction rampart precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetrampart', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'panelCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionrampartlaw', 'panelcompoundauctioncompoundauctionrampartmark']);
}
