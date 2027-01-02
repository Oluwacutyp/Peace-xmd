// Novel wave-185 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbatter, dissentbatter, lockbatter, forfeitbatter, reprievebatter, royaltybatter, reunionbatter, resonancebatter, sunsetbatter.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave185(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 185: buyback batters, dissent batters, lock
// batters, forfeit batters, reprieve batters, royalty
// batters, reunion batters, resonance batters, sunset
// batters.
// Compound-auction-compound-auction batter precedents /
// compound-auction batter precedents + forgery compounding,
// dissent batter precedents + claim compounding, lock batter
// precedents + ultimate compounding, forfeit batter precedents
// + endowment compounding, reprieve batter precedents +
// release compounding, royalty batter precedents + graduation
// compounding, reunion batter precedents + dividend
// compounding, resonance batter precedents + yield
// compounding, sunset batter precedents + panel compounding.
// All composed into wave 1–184 state: the batter cites the
// wave-183 talus skim pool by 15%), partner compounding marks
// that talus skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-183
// talus skim pools. Batter-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter law/mark aliases already
// route to the older commands. No batter-family name existed
// 'batter'/'batters'/'sectbatter' stay free.

cmd('buybackbatter', 'Provenance buyback-compound-auction-compound-auction batter precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbatter', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbatterlaw', 'forgerycompoundauctioncompoundauctionbattermark']);

cmd('dissentbatter', 'Precedent dissent-compound-auction-compound-auction batter precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbatter', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'claimCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbatterlaw', 'claimcompoundauctioncompoundauctionbattermark']);

cmd('lockbatter', 'Raid lock-compound-auction-compound-auction batter precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbatter', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'lockCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbatterlaw', 'ultimatecompoundauctioncompoundauctionbattermark']);

cmd('forfeitbatter', 'Regent forfeit-compound-auction-compound-auction batter precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbatter', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbatterlaw', 'endowmentcompoundauctioncompoundauctionbattermark']);

cmd('reprievebatter', 'Stable league reprieve-compound-auction-compound-auction batter precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebatter', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbatterlaw', 'releasecompoundauctioncompoundauctionbattermark']);

cmd('royaltybatter', 'Patent royalty-compound-auction-compound-auction batter precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybatter', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbatterlaw', 'graduationcompoundauctioncompoundauctionbattermark']);

cmd('reunionbatter', 'Pet syndicate reunion-compound-auction-compound-auction batter precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbatter', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbatterlaw', 'dividendcompoundauctioncompoundauctionbattermark']);

cmd('resonancebatter', 'Hunter guild hall resonance-compound-auction-compound-auction batter precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebatter', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbatterlaw', 'yieldcompoundauctioncompoundauctionbattermark']);

cmd('sunsetbatter', 'Heir-war sunset-compound-auction-compound-auction batter precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbatter', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', compoundCounter: 'panelCompoundAuctionCompoundAuctionBatterMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBatterRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTER', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBatterPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTER_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbatterlaw', 'panelcompoundauctioncompoundauctionbattermark']);
}
