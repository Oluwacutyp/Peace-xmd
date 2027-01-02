// Novel wave-181 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcovertway, dissentcovertway, lockcovertway, forfeitcovertway, reprievecovertway, royaltycovertway, reunioncovertway, resonancecovertway, sunsetcovertway.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave181(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 181: buyback covertways, dissent covertways, lock
// covertways, forfeit covertways, reprieve covertways, royalty
// covertways, reunion covertways, resonance covertways, sunset
// covertways.
// Compound-auction-compound-auction covertway precedents /
// compound-auction covertway precedents + forgery compounding,
// dissent covertway precedents + claim compounding, lock covertway
// precedents + ultimate compounding, forfeit covertway precedents
// + endowment compounding, reprieve covertway precedents +
// release compounding, royalty covertway precedents + graduation
// compounding, reunion covertway precedents + dividend
// compounding, resonance covertway precedents + yield
// compounding, sunset covertway precedents + panel compounding.
// All composed into wave 1–180 state: the covertway cites the
// wave-179 placeofarms skim pool by 15%), partner compounding marks
// that placeofarms skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-179
// placeofarms skim pools. Covertway-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway law/mark aliases already
// route to the older commands. No covertway-family name existed
// 'covertway'/'covertways'/'sectcovertway' stay free.

cmd('buybackcovertway', 'Provenance buyback-compound-auction-compound-auction covertway precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcovertway', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncovertwaylaw', 'forgerycompoundauctioncompoundauctioncovertwaymark']);

cmd('dissentcovertway', 'Precedent dissent-compound-auction-compound-auction covertway precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcovertway', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'claimCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncovertwaylaw', 'claimcompoundauctioncompoundauctioncovertwaymark']);

cmd('lockcovertway', 'Raid lock-compound-auction-compound-auction covertway precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcovertway', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'lockCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncovertwaylaw', 'ultimatecompoundauctioncompoundauctioncovertwaymark']);

cmd('forfeitcovertway', 'Regent forfeit-compound-auction-compound-auction covertway precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcovertway', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncovertwaylaw', 'endowmentcompoundauctioncompoundauctioncovertwaymark']);

cmd('reprievecovertway', 'Stable league reprieve-compound-auction-compound-auction covertway precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecovertway', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncovertwaylaw', 'releasecompoundauctioncompoundauctioncovertwaymark']);

cmd('royaltycovertway', 'Patent royalty-compound-auction-compound-auction covertway precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycovertway', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncovertwaylaw', 'graduationcompoundauctioncompoundauctioncovertwaymark']);

cmd('reunioncovertway', 'Pet syndicate reunion-compound-auction-compound-auction covertway precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncovertway', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncovertwaylaw', 'dividendcompoundauctioncompoundauctioncovertwaymark']);

cmd('resonancecovertway', 'Hunter guild hall resonance-compound-auction-compound-auction covertway precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecovertway', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncovertwaylaw', 'yieldcompoundauctioncompoundauctioncovertwaymark']);

cmd('sunsetcovertway', 'Heir-war sunset-compound-auction-compound-auction covertway precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcovertway', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'panelCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncovertwaylaw', 'panelcompoundauctioncompoundauctioncovertwaymark']);
}
