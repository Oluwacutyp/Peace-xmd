// Novel wave-201 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackparados, dissentparados, lockparados, forfeitparados, reprieveparados, royaltyparados, reunionparados, resonanceparados, sunsetparados.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave201(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 201: buyback paradoses, dissent paradoses, lock
// paradoses, forfeit paradoses, reprieve paradoses, royalty
// paradoses, reunion paradoses, resonance paradoses, sunset
// paradoses.
// Compound-auction-compound-auction parados precedents /
// compound-auction parados precedents + forgery compounding,
// dissent parados precedents + claim compounding, lock parados
// precedents + ultimate compounding, forfeit parados precedents
// + endowment compounding, reprieve parados precedents +
// release compounding, royalty parados precedents + graduation
// compounding, reunion parados precedents + dividend
// compounding, resonance parados precedents + yield
// compounding, sunset parados precedents + panel compounding.
// All composed into wave 1–200 state: the parados cites the
// wave-199 traverse skim pool by 15%), partner compounding marks
// that traverse skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-199
// traverse skim pools. Parados-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados law/mark aliases already
// route to the older commands. No parados-family name existed
// 'parados'/'paradoses'/'sectparados' stay free.

cmd('buybackparados', 'Provenance buyback-compound-auction-compound-auction parados precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackparados', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'buybackCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionparadoslaw', 'forgerycompoundauctioncompoundauctionparadosmark']);

cmd('dissentparados', 'Precedent dissent-compound-auction-compound-auction parados precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentparados', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'claimCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'dissentCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionparadoslaw', 'claimcompoundauctioncompoundauctionparadosmark']);

cmd('lockparados', 'Raid lock-compound-auction-compound-auction parados precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockparados', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'lockCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionparadoslaw', 'ultimatecompoundauctioncompoundauctionparadosmark']);

cmd('forfeitparados', 'Regent forfeit-compound-auction-compound-auction parados precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitparados', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionparadoslaw', 'endowmentcompoundauctioncompoundauctionparadosmark']);

cmd('reprieveparados', 'Stable league reprieve-compound-auction-compound-auction parados precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveparados', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'releaseCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionparadoslaw', 'releasecompoundauctioncompoundauctionparadosmark']);

cmd('royaltyparados', 'Patent royalty-compound-auction-compound-auction parados precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyparados', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'graduationCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionparadoslaw', 'graduationcompoundauctioncompoundauctionparadosmark']);

cmd('reunionparados', 'Pet syndicate reunion-compound-auction-compound-auction parados precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionparados', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'dividendCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'reunionCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionparadoslaw', 'dividendcompoundauctioncompoundauctionparadosmark']);

cmd('resonanceparados', 'Hunter guild hall resonance-compound-auction-compound-auction parados precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceparados', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'yieldCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionparadoslaw', 'yieldcompoundauctioncompoundauctionparadosmark']);

cmd('sunsetparados', 'Heir-war sunset-compound-auction-compound-auction parados precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetparados', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', compoundCounter: 'panelCompoundAuctionCompoundAuctionParadosMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionParadosRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PARADOS', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionParadosPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PARADOS_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionparadoslaw', 'panelcompoundauctioncompoundauctionparadosmark']);
}
