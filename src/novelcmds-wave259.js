// Novel wave-259 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacktowerhouse, dissenttowerhouse, locktowerhouse, forfeittowerhouse, reprievetowerhouse, royaltytowerhouse, reuniontowerhouse, resonancetowerhouse, sunsettowerhouse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave259(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 259: buyback towerhouses, dissent towerhouses, lock
// towerhouses, forfeit towerhouses, reprieve towerhouses, royalty
// towerhouses, reunion towerhouses, resonance towerhouses, sunset
// towerhouses.
// Compound-auction-compound-auction towerhouse precedents /
// compound-auction towerhouse precedents + forgery compounding,
// dissent towerhouse precedents + claim compounding, lock towerhouse
// precedents + ultimate compounding, forfeit towerhouse precedents
// + endowment compounding, reprieve towerhouse precedents +
// release compounding, royalty towerhouse precedents + graduation
// compounding, reunion towerhouse precedents + dividend
// compounding, resonance towerhouse precedents + yield
// compounding, sunset towerhouse precedents + panel compounding.
// All composed into wave 1–258 state: the towerhouse cites the
// wave-257 shellkeep skim pool by 15%), partner compounding marks
// that shellkeep skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-257
// shellkeep skim pools. Towerhouse-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse law/mark aliases already
// route to the older commands. No towerhouse-family name existed
// before; plain 'towerhouse'/'towerhouses'/'secttowerhouse' stay free.

cmd('buybacktowerhouse', 'Provenance buyback-compound-auction-compound-auction towerhouse precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacktowerhouse', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiontowerhouselaw', 'forgerycompoundauctioncompoundauctiontowerhousemark']);

cmd('dissenttowerhouse', 'Precedent dissent-compound-auction-compound-auction towerhouse precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenttowerhouse', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'claimCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiontowerhouselaw', 'claimcompoundauctioncompoundauctiontowerhousemark']);

cmd('locktowerhouse', 'Raid lock-compound-auction-compound-auction towerhouse precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locktowerhouse', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'lockCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiontowerhouselaw', 'ultimatecompoundauctioncompoundauctiontowerhousemark']);

cmd('forfeittowerhouse', 'Regent forfeit-compound-auction-compound-auction towerhouse precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeittowerhouse', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiontowerhouselaw', 'endowmentcompoundauctioncompoundauctiontowerhousemark']);

cmd('reprievetowerhouse', 'Stable league reprieve-compound-auction-compound-auction towerhouse precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievetowerhouse', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiontowerhouselaw', 'releasecompoundauctioncompoundauctiontowerhousemark']);

cmd('royaltytowerhouse', 'Patent royalty-compound-auction-compound-auction towerhouse precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltytowerhouse', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiontowerhouselaw', 'graduationcompoundauctioncompoundauctiontowerhousemark']);

cmd('reuniontowerhouse', 'Pet syndicate reunion-compound-auction-compound-auction towerhouse precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniontowerhouse', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiontowerhouselaw', 'dividendcompoundauctioncompoundauctiontowerhousemark']);

cmd('resonancetowerhouse', 'Hunter guild hall resonance-compound-auction-compound-auction towerhouse precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancetowerhouse', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiontowerhouselaw', 'yieldcompoundauctioncompoundauctiontowerhousemark']);

cmd('sunsettowerhouse', 'Heir-war sunset-compound-auction-compound-auction towerhouse precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsettowerhouse', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', compoundCounter: 'panelCompoundAuctionCompoundAuctionTowerhouseMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTowerhouseRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERHOUSE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTowerhousePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERHOUSE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiontowerhouselaw', 'panelcompoundauctioncompoundauctiontowerhousemark']);
}
