// Novel wave-187 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackrevetment, dissentrevetment, lockrevetment, forfeitrevetment, reprieverevetment, royaltyrevetment, reunionrevetment, resonancerevetment, sunsetrevetment.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave187(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 187: buyback revetments, dissent revetments, lock
// revetments, forfeit revetments, reprieve revetments, royalty
// revetments, reunion revetments, resonance revetments, sunset
// revetments.
// Compound-auction-compound-auction revetment precedents /
// compound-auction revetment precedents + forgery compounding,
// dissent revetment precedents + claim compounding, lock revetment
// precedents + ultimate compounding, forfeit revetment precedents
// + endowment compounding, reprieve revetment precedents +
// release compounding, royalty revetment precedents + graduation
// compounding, reunion revetment precedents + dividend
// compounding, resonance revetment precedents + yield
// compounding, sunset revetment precedents + panel compounding.
// All composed into wave 1–186 state: the revetment cites the
// wave-185 batter skim pool by 15%), partner compounding marks
// that batter skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-185
// batter skim pools. Revetment-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment law/mark aliases already
// route to the older commands. No revetment-family name existed
// 'revetment'/'revetments'/'sectrevetment' stay free.

cmd('buybackrevetment', 'Provenance buyback-compound-auction-compound-auction revetment precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackrevetment', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'buybackCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionrevetmentlaw', 'forgerycompoundauctioncompoundauctionrevetmentmark']);

cmd('dissentrevetment', 'Precedent dissent-compound-auction-compound-auction revetment precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentrevetment', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'claimCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'dissentCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionrevetmentlaw', 'claimcompoundauctioncompoundauctionrevetmentmark']);

cmd('lockrevetment', 'Raid lock-compound-auction-compound-auction revetment precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockrevetment', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'lockCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionrevetmentlaw', 'ultimatecompoundauctioncompoundauctionrevetmentmark']);

cmd('forfeitrevetment', 'Regent forfeit-compound-auction-compound-auction revetment precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitrevetment', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionrevetmentlaw', 'endowmentcompoundauctioncompoundauctionrevetmentmark']);

cmd('reprieverevetment', 'Stable league reprieve-compound-auction-compound-auction revetment precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieverevetment', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'releaseCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionrevetmentlaw', 'releasecompoundauctioncompoundauctionrevetmentmark']);

cmd('royaltyrevetment', 'Patent royalty-compound-auction-compound-auction revetment precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyrevetment', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'graduationCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionrevetmentlaw', 'graduationcompoundauctioncompoundauctionrevetmentmark']);

cmd('reunionrevetment', 'Pet syndicate reunion-compound-auction-compound-auction revetment precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionrevetment', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'dividendCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'reunionCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionrevetmentlaw', 'dividendcompoundauctioncompoundauctionrevetmentmark']);

cmd('resonancerevetment', 'Hunter guild hall resonance-compound-auction-compound-auction revetment precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancerevetment', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'yieldCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionrevetmentlaw', 'yieldcompoundauctioncompoundauctionrevetmentmark']);

cmd('sunsetrevetment', 'Heir-war sunset-compound-auction-compound-auction revetment precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetrevetment', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', compoundCounter: 'panelCompoundAuctionCompoundAuctionRevetmentMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionRevetmentRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REVETMENT', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionRevetmentPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_REVETMENT_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionrevetmentlaw', 'panelcompoundauctioncompoundauctionrevetmentmark']);
}
