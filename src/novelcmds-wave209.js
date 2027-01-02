// Novel wave-209 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbulwark, dissentbulwark, lockbulwark, forfeitbulwark, reprievebulwark, royaltybulwark, reunionbulwark, resonancebulwark, sunsetbulwark.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave209(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 209: buyback bulwarks, dissent bulwarks, lock
// bulwarks, forfeit bulwarks, reprieve bulwarks, royalty
// bulwarks, reunion bulwarks, resonance bulwarks, sunset
// bulwarks.
// Compound-auction-compound-auction bulwark precedents /
// compound-auction bulwark precedents + forgery compounding,
// dissent bulwark precedents + claim compounding, lock bulwark
// precedents + ultimate compounding, forfeit bulwark precedents
// + endowment compounding, reprieve bulwark precedents +
// release compounding, royalty bulwark precedents + graduation
// compounding, reunion bulwark precedents + dividend
// compounding, resonance bulwark precedents + yield
// compounding, sunset bulwark precedents + panel compounding.
// All composed into wave 1–208 state: the bulwark cites the
// wave-207 rampart skim pool by 15%), partner compounding marks
// that rampart skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-207
// rampart skim pools. Bulwark-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark law/mark aliases already
// route to the older commands. No bulwark-family name existed
// 'bulwark'/'bulwarks'/'sectbulwark' stay free.

cmd('buybackbulwark', 'Provenance buyback-compound-auction-compound-auction bulwark precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbulwark', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbulwarklaw', 'forgerycompoundauctioncompoundauctionbulwarkmark']);

cmd('dissentbulwark', 'Precedent dissent-compound-auction-compound-auction bulwark precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbulwark', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'claimCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbulwarklaw', 'claimcompoundauctioncompoundauctionbulwarkmark']);

cmd('lockbulwark', 'Raid lock-compound-auction-compound-auction bulwark precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbulwark', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'lockCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbulwarklaw', 'ultimatecompoundauctioncompoundauctionbulwarkmark']);

cmd('forfeitbulwark', 'Regent forfeit-compound-auction-compound-auction bulwark precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbulwark', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbulwarklaw', 'endowmentcompoundauctioncompoundauctionbulwarkmark']);

cmd('reprievebulwark', 'Stable league reprieve-compound-auction-compound-auction bulwark precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebulwark', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbulwarklaw', 'releasecompoundauctioncompoundauctionbulwarkmark']);

cmd('royaltybulwark', 'Patent royalty-compound-auction-compound-auction bulwark precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybulwark', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbulwarklaw', 'graduationcompoundauctioncompoundauctionbulwarkmark']);

cmd('reunionbulwark', 'Pet syndicate reunion-compound-auction-compound-auction bulwark precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbulwark', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbulwarklaw', 'dividendcompoundauctioncompoundauctionbulwarkmark']);

cmd('resonancebulwark', 'Hunter guild hall resonance-compound-auction-compound-auction bulwark precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebulwark', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbulwarklaw', 'yieldcompoundauctioncompoundauctionbulwarkmark']);

cmd('sunsetbulwark', 'Heir-war sunset-compound-auction-compound-auction bulwark precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbulwark', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'panelCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbulwarklaw', 'panelcompoundauctioncompoundauctionbulwarkmark']);
}
