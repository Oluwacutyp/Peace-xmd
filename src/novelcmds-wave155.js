// Novel wave-155 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacklunette, dissentlunette, locklunette, forfeitlunette, reprievelunette, royaltylunette, reunionlunette, resonancelunette, sunsetlunette.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave155(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 155: buyback lunettes, dissent lunettes, lock
// lunettes, forfeit lunettes, reprieve lunettes, royalty
// lunettes, reunion lunettes, resonance lunettes, sunset
// lunettes.
// Compound-auction-compound-auction lunette precedents /
// compound-auction lunette precedents + forgery compounding,
// dissent lunette precedents + claim compounding, lock lunette
// precedents + ultimate compounding, forfeit lunette precedents
// + endowment compounding, reprieve lunette precedents +
// release compounding, royalty lunette precedents + graduation
// compounding, reunion lunette precedents + dividend
// compounding, resonance lunette precedents + yield
// compounding, sunset lunette precedents + panel compounding.
// All composed into wave 1–154 state: the lunette cites the
// wave-153 redan skim pool by 15%), partner compounding marks
// that redan skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-153
// redan skim pools. Lunette-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette law/mark aliases already
// route to the older commands. No lunette-family name existed
// 'lunette'/'lunettes'/'sectlunette' stay free.

cmd('buybacklunette', 'Provenance buyback-compound-auction-compound-auction lunette precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacklunette', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionlunettelaw', 'forgerycompoundauctioncompoundauctionlunettemark']);

cmd('dissentlunette', 'Precedent dissent-compound-auction-compound-auction lunette precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentlunette', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'claimCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionlunettelaw', 'claimcompoundauctioncompoundauctionlunettemark']);

cmd('locklunette', 'Raid lock-compound-auction-compound-auction lunette precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locklunette', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'lockCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionlunettelaw', 'ultimatecompoundauctioncompoundauctionlunettemark']);

cmd('forfeitlunette', 'Regent forfeit-compound-auction-compound-auction lunette precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitlunette', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionlunettelaw', 'endowmentcompoundauctioncompoundauctionlunettemark']);

cmd('reprievelunette', 'Stable league reprieve-compound-auction-compound-auction lunette precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievelunette', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionlunettelaw', 'releasecompoundauctioncompoundauctionlunettemark']);

cmd('royaltylunette', 'Patent royalty-compound-auction-compound-auction lunette precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltylunette', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionlunettelaw', 'graduationcompoundauctioncompoundauctionlunettemark']);

cmd('reunionlunette', 'Pet syndicate reunion-compound-auction-compound-auction lunette precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionlunette', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionlunettelaw', 'dividendcompoundauctioncompoundauctionlunettemark']);

cmd('resonancelunette', 'Hunter guild hall resonance-compound-auction-compound-auction lunette precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancelunette', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionlunettelaw', 'yieldcompoundauctioncompoundauctionlunettemark']);

cmd('sunsetlunette', 'Heir-war sunset-compound-auction-compound-auction lunette precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetlunette', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', compoundCounter: 'panelCompoundAuctionCompoundAuctionLunetteMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionLunetteRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LUNETTE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionLunettePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_LUNETTE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionlunettelaw', 'panelcompoundauctioncompoundauctionlunettemark']);
}
