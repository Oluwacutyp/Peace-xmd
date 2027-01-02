// Novel wave-215 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackabatis, dissentabatis, lockabatis, forfeitabatis, reprieveabatis, royaltyabatis, reunionabatis, resonanceabatis, sunsetabatis.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave215(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 215: buyback abatises, dissent abatises, lock
// abatises, forfeit abatises, reprieve abatises, royalty
// abatises, reunion abatises, resonance abatises, sunset
// abatises.
// Compound-auction-compound-auction abatis precedents /
// compound-auction abatis precedents + forgery compounding,
// dissent abatis precedents + claim compounding, lock abatis
// precedents + ultimate compounding, forfeit abatis precedents
// + endowment compounding, reprieve abatis precedents +
// release compounding, royalty abatis precedents + graduation
// compounding, reunion abatis precedents + dividend
// compounding, resonance abatis precedents + yield
// compounding, sunset abatis precedents + panel compounding.
// All composed into wave 1–214 state: the abatis cites the
// wave-213 palisade skim pool by 15%), partner compounding marks
// that palisade skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-213
// palisade skim pools. Abatis-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis law/mark aliases already
// route to the older commands. No abatis-family name existed
// 'abatis'/'abatises'/'sectabatis' stay free.

cmd('buybackabatis', 'Provenance buyback-compound-auction-compound-auction abatis precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackabatis', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'buybackCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionabatislaw', 'forgerycompoundauctioncompoundauctionabatismark']);

cmd('dissentabatis', 'Precedent dissent-compound-auction-compound-auction abatis precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentabatis', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'claimCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'dissentCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionabatislaw', 'claimcompoundauctioncompoundauctionabatismark']);

cmd('lockabatis', 'Raid lock-compound-auction-compound-auction abatis precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockabatis', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'lockCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionabatislaw', 'ultimatecompoundauctioncompoundauctionabatismark']);

cmd('forfeitabatis', 'Regent forfeit-compound-auction-compound-auction abatis precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitabatis', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionabatislaw', 'endowmentcompoundauctioncompoundauctionabatismark']);

cmd('reprieveabatis', 'Stable league reprieve-compound-auction-compound-auction abatis precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveabatis', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'releaseCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionabatislaw', 'releasecompoundauctioncompoundauctionabatismark']);

cmd('royaltyabatis', 'Patent royalty-compound-auction-compound-auction abatis precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyabatis', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'graduationCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionabatislaw', 'graduationcompoundauctioncompoundauctionabatismark']);

cmd('reunionabatis', 'Pet syndicate reunion-compound-auction-compound-auction abatis precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionabatis', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'dividendCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'reunionCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionabatislaw', 'dividendcompoundauctioncompoundauctionabatismark']);

cmd('resonanceabatis', 'Hunter guild hall resonance-compound-auction-compound-auction abatis precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceabatis', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'yieldCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionabatislaw', 'yieldcompoundauctioncompoundauctionabatismark']);

cmd('sunsetabatis', 'Heir-war sunset-compound-auction-compound-auction abatis precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetabatis', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', compoundCounter: 'panelCompoundAuctionCompoundAuctionAbatisMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionAbatisRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ABATIS', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionAbatisPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ABATIS_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionabatislaw', 'panelcompoundauctioncompoundauctionabatismark']);
}
