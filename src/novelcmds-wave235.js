// Novel wave-235 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacktabor, dissenttabor, locktabor, forfeittabor, reprievetabor, royaltytabor, reuniontabor, resonancetabor, sunsettabor.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave235(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 235: buyback tabors, dissent tabors, lock
// tabors, forfeit tabors, reprieve tabors, royalty
// tabors, reunion tabors, resonance tabors, sunset
// tabors.
// Compound-auction-compound-auction tabor precedents /
// compound-auction tabor precedents + forgery compounding,
// dissent tabor precedents + claim compounding, lock tabor
// precedents + ultimate compounding, forfeit tabor precedents
// + endowment compounding, reprieve tabor precedents +
// release compounding, royalty tabor precedents + graduation
// compounding, reunion tabor precedents + dividend
// compounding, resonance tabor precedents + yield
// compounding, sunset tabor precedents + panel compounding.
// All composed into wave 1–234 state: the tabor cites the
// wave-233 palanka skim pool by 15%), partner compounding marks
// that palanka skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-233
// palanka skim pools. Tabor-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor law/mark aliases already
// route to the older commands. No tabor-family name existed
// before; plain 'tabor'/'tabors'/'secttabor' stay free.

cmd('buybacktabor', 'Provenance buyback-compound-auction-compound-auction tabor precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacktabor', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiontaborlaw', 'forgerycompoundauctioncompoundauctiontabormark']);

cmd('dissenttabor', 'Precedent dissent-compound-auction-compound-auction tabor precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenttabor', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'claimCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiontaborlaw', 'claimcompoundauctioncompoundauctiontabormark']);

cmd('locktabor', 'Raid lock-compound-auction-compound-auction tabor precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locktabor', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'lockCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiontaborlaw', 'ultimatecompoundauctioncompoundauctiontabormark']);

cmd('forfeittabor', 'Regent forfeit-compound-auction-compound-auction tabor precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeittabor', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiontaborlaw', 'endowmentcompoundauctioncompoundauctiontabormark']);

cmd('reprievetabor', 'Stable league reprieve-compound-auction-compound-auction tabor precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievetabor', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiontaborlaw', 'releasecompoundauctioncompoundauctiontabormark']);

cmd('royaltytabor', 'Patent royalty-compound-auction-compound-auction tabor precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltytabor', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiontaborlaw', 'graduationcompoundauctioncompoundauctiontabormark']);

cmd('reuniontabor', 'Pet syndicate reunion-compound-auction-compound-auction tabor precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniontabor', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiontaborlaw', 'dividendcompoundauctioncompoundauctiontabormark']);

cmd('resonancetabor', 'Hunter guild hall resonance-compound-auction-compound-auction tabor precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancetabor', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiontaborlaw', 'yieldcompoundauctioncompoundauctiontabormark']);

cmd('sunsettabor', 'Heir-war sunset-compound-auction-compound-auction tabor precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsettabor', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', compoundCounter: 'panelCompoundAuctionCompoundAuctionTaborMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTaborRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TABOR', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTaborPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TABOR_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiontaborlaw', 'panelcompoundauctioncompoundauctiontabormark']);
}
