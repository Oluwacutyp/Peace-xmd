// Novel wave-203 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacksallyport, dissentsallyport, locksallyport, forfeitsallyport, reprievesallyport, royaltysallyport, reunionsallyport, resonancesallyport, sunsetsallyport.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave203(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 203: buyback sallyportes, dissent sallyportes, lock
// sallyportes, forfeit sallyportes, reprieve sallyportes, royalty
// sallyportes, reunion sallyportes, resonance sallyportes, sunset
// sallyportes.
// Compound-auction-compound-auction sallyport precedents /
// compound-auction sallyport precedents + forgery compounding,
// dissent sallyport precedents + claim compounding, lock sallyport
// precedents + ultimate compounding, forfeit sallyport precedents
// + endowment compounding, reprieve sallyport precedents +
// release compounding, royalty sallyport precedents + graduation
// compounding, reunion sallyport precedents + dividend
// compounding, resonance sallyport precedents + yield
// compounding, sunset sallyport precedents + panel compounding.
// All composed into wave 1–202 state: the sallyport cites the
// wave-201 parados skim pool by 15%), partner compounding marks
// that parados skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-201
// parados skim pools. Sallyport-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport law/mark aliases already
// route to the older commands. No sallyport-family name existed
// 'sallyport'/'sallyportes'/'sectsallyport' stay free.

cmd('buybacksallyport', 'Provenance buyback-compound-auction-compound-auction sallyport precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacksallyport', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'buybackCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionsallyportlaw', 'forgerycompoundauctioncompoundauctionsallyportmark']);

cmd('dissentsallyport', 'Precedent dissent-compound-auction-compound-auction sallyport precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentsallyport', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'claimCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'dissentCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionsallyportlaw', 'claimcompoundauctioncompoundauctionsallyportmark']);

cmd('locksallyport', 'Raid lock-compound-auction-compound-auction sallyport precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locksallyport', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'lockCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionsallyportlaw', 'ultimatecompoundauctioncompoundauctionsallyportmark']);

cmd('forfeitsallyport', 'Regent forfeit-compound-auction-compound-auction sallyport precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitsallyport', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionsallyportlaw', 'endowmentcompoundauctioncompoundauctionsallyportmark']);

cmd('reprievesallyport', 'Stable league reprieve-compound-auction-compound-auction sallyport precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievesallyport', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'releaseCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionsallyportlaw', 'releasecompoundauctioncompoundauctionsallyportmark']);

cmd('royaltysallyport', 'Patent royalty-compound-auction-compound-auction sallyport precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltysallyport', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'graduationCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionsallyportlaw', 'graduationcompoundauctioncompoundauctionsallyportmark']);

cmd('reunionsallyport', 'Pet syndicate reunion-compound-auction-compound-auction sallyport precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionsallyport', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'dividendCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'reunionCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionsallyportlaw', 'dividendcompoundauctioncompoundauctionsallyportmark']);

cmd('resonancesallyport', 'Hunter guild hall resonance-compound-auction-compound-auction sallyport precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancesallyport', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'yieldCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionsallyportlaw', 'yieldcompoundauctioncompoundauctionsallyportmark']);

cmd('sunsetsallyport', 'Heir-war sunset-compound-auction-compound-auction sallyport precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetsallyport', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', compoundCounter: 'panelCompoundAuctionCompoundAuctionSallyportMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionSallyportRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SALLYPORT', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionSallyportPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SALLYPORT_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionsallyportlaw', 'panelcompoundauctioncompoundauctionsallyportmark']);
}
