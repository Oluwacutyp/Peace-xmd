// Novel wave-219 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackfascine, dissentfascine, lockfascine, forfeitfascine, reprievefascine, royaltyfascine, reunionfascine, resonancefascine, sunsetfascine.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave219(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 219: buyback fascines, dissent fascines, lock
// fascines, forfeit fascines, reprieve fascines, royalty
// fascines, reunion fascines, resonance fascines, sunset
// fascines.
// Compound-auction-compound-auction fascine precedents /
// compound-auction fascine precedents + forgery compounding,
// dissent fascine precedents + claim compounding, lock fascine
// precedents + ultimate compounding, forfeit fascine precedents
// + endowment compounding, reprieve fascine precedents +
// release compounding, royalty fascine precedents + graduation
// compounding, reunion fascine precedents + dividend
// compounding, resonance fascine precedents + yield
// compounding, sunset fascine precedents + panel compounding.
// All composed into wave 1–218 state: the fascine cites the
// wave-217 gabion skim pool by 15%), partner compounding marks
// that gabion skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-217
// gabion skim pools. Fascine-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine law/mark aliases already
// route to the older commands. No fascine-family name existed
// 'fascine'/'fascines'/'sectfascine' stay free.

cmd('buybackfascine', 'Provenance buyback-compound-auction-compound-auction fascine precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackfascine', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionfascinelaw', 'forgerycompoundauctioncompoundauctionfascinemark']);

cmd('dissentfascine', 'Precedent dissent-compound-auction-compound-auction fascine precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentfascine', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'claimCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionfascinelaw', 'claimcompoundauctioncompoundauctionfascinemark']);

cmd('lockfascine', 'Raid lock-compound-auction-compound-auction fascine precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockfascine', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'lockCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionfascinelaw', 'ultimatecompoundauctioncompoundauctionfascinemark']);

cmd('forfeitfascine', 'Regent forfeit-compound-auction-compound-auction fascine precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitfascine', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionfascinelaw', 'endowmentcompoundauctioncompoundauctionfascinemark']);

cmd('reprievefascine', 'Stable league reprieve-compound-auction-compound-auction fascine precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievefascine', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionfascinelaw', 'releasecompoundauctioncompoundauctionfascinemark']);

cmd('royaltyfascine', 'Patent royalty-compound-auction-compound-auction fascine precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyfascine', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionfascinelaw', 'graduationcompoundauctioncompoundauctionfascinemark']);

cmd('reunionfascine', 'Pet syndicate reunion-compound-auction-compound-auction fascine precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionfascine', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionfascinelaw', 'dividendcompoundauctioncompoundauctionfascinemark']);

cmd('resonancefascine', 'Hunter guild hall resonance-compound-auction-compound-auction fascine precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancefascine', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionfascinelaw', 'yieldcompoundauctioncompoundauctionfascinemark']);

cmd('sunsetfascine', 'Heir-war sunset-compound-auction-compound-auction fascine precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetfascine', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', compoundCounter: 'panelCompoundAuctionCompoundAuctionFascineMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionFascineRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FASCINE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionFascinePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FASCINE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionfascinelaw', 'panelcompoundauctioncompoundauctionfascinemark']);
}
