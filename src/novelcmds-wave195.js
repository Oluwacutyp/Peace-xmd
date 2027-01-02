// Novel wave-195 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackescarp, dissentescarp, lockescarp, forfeitescarp, reprieveescarp, royaltyescarp, reunionescarp, resonanceescarp, sunsetescarp.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave195(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 195: buyback escarps, dissent escarps, lock
// escarps, forfeit escarps, reprieve escarps, royalty
// escarps, reunion escarps, resonance escarps, sunset
// escarps.
// Compound-auction-compound-auction escarp precedents /
// compound-auction escarp precedents + forgery compounding,
// dissent escarp precedents + claim compounding, lock escarp
// precedents + ultimate compounding, forfeit escarp precedents
// + endowment compounding, reprieve escarp precedents +
// release compounding, royalty escarp precedents + graduation
// compounding, reunion escarp precedents + dividend
// compounding, resonance escarp precedents + yield
// compounding, sunset escarp precedents + panel compounding.
// All composed into wave 1–194 state: the escarp cites the
// wave-193 fosse skim pool by 15%), partner compounding marks
// that fosse skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-193
// fosse skim pools. Escarp-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp law/mark aliases already
// route to the older commands. No escarp-family name existed
// 'escarp'/'escarps'/'sectescarp' stay free.

cmd('buybackescarp', 'Provenance buyback-compound-auction-compound-auction escarp precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackescarp', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionescarplaw', 'forgerycompoundauctioncompoundauctionescarpmark']);

cmd('dissentescarp', 'Precedent dissent-compound-auction-compound-auction escarp precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentescarp', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'claimCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionescarplaw', 'claimcompoundauctioncompoundauctionescarpmark']);

cmd('lockescarp', 'Raid lock-compound-auction-compound-auction escarp precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockescarp', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'lockCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionescarplaw', 'ultimatecompoundauctioncompoundauctionescarpmark']);

cmd('forfeitescarp', 'Regent forfeit-compound-auction-compound-auction escarp precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitescarp', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionescarplaw', 'endowmentcompoundauctioncompoundauctionescarpmark']);

cmd('reprieveescarp', 'Stable league reprieve-compound-auction-compound-auction escarp precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveescarp', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionescarplaw', 'releasecompoundauctioncompoundauctionescarpmark']);

cmd('royaltyescarp', 'Patent royalty-compound-auction-compound-auction escarp precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyescarp', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionescarplaw', 'graduationcompoundauctioncompoundauctionescarpmark']);

cmd('reunionescarp', 'Pet syndicate reunion-compound-auction-compound-auction escarp precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionescarp', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionescarplaw', 'dividendcompoundauctioncompoundauctionescarpmark']);

cmd('resonanceescarp', 'Hunter guild hall resonance-compound-auction-compound-auction escarp precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceescarp', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionescarplaw', 'yieldcompoundauctioncompoundauctionescarpmark']);

cmd('sunsetescarp', 'Heir-war sunset-compound-auction-compound-auction escarp precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetescarp', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'panelCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionescarplaw', 'panelcompoundauctioncompoundauctionescarpmark']);
}
