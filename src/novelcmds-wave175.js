// Novel wave-175 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcavalier, dissentcavalier, lockcavalier, forfeitcavalier, reprievecavalier, royaltycavalier, reunioncavalier, resonancecavalier, sunsetcavalier.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave175(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 175: buyback cavaliers, dissent cavaliers, lock
// cavaliers, forfeit cavaliers, reprieve cavaliers, royalty
// cavaliers, reunion cavaliers, resonance cavaliers, sunset
// cavaliers.
// Compound-auction-compound-auction cavalier precedents /
// compound-auction cavalier precedents + forgery compounding,
// dissent cavalier precedents + claim compounding, lock cavalier
// precedents + ultimate compounding, forfeit cavalier precedents
// + endowment compounding, reprieve cavalier precedents +
// release compounding, royalty cavalier precedents + graduation
// compounding, reunion cavalier precedents + dividend
// compounding, resonance cavalier precedents + yield
// compounding, sunset cavalier precedents + panel compounding.
// All composed into wave 1–174 state: the cavalier cites the
// wave-173 demilune skim pool by 15%), partner compounding marks
// that demilune skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-173
// demilune skim pools. Cavalier-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier law/mark aliases already
// route to the older commands. No cavalier-family name existed
// 'cavalier'/'cavaliers'/'sectcavalier' stay free.

cmd('buybackcavalier', 'Provenance buyback-compound-auction-compound-auction cavalier precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcavalier', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncavalierlaw', 'forgerycompoundauctioncompoundauctioncavaliermark']);

cmd('dissentcavalier', 'Precedent dissent-compound-auction-compound-auction cavalier precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcavalier', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'claimCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncavalierlaw', 'claimcompoundauctioncompoundauctioncavaliermark']);

cmd('lockcavalier', 'Raid lock-compound-auction-compound-auction cavalier precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcavalier', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'lockCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncavalierlaw', 'ultimatecompoundauctioncompoundauctioncavaliermark']);

cmd('forfeitcavalier', 'Regent forfeit-compound-auction-compound-auction cavalier precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcavalier', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncavalierlaw', 'endowmentcompoundauctioncompoundauctioncavaliermark']);

cmd('reprievecavalier', 'Stable league reprieve-compound-auction-compound-auction cavalier precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecavalier', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncavalierlaw', 'releasecompoundauctioncompoundauctioncavaliermark']);

cmd('royaltycavalier', 'Patent royalty-compound-auction-compound-auction cavalier precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycavalier', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncavalierlaw', 'graduationcompoundauctioncompoundauctioncavaliermark']);

cmd('reunioncavalier', 'Pet syndicate reunion-compound-auction-compound-auction cavalier precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncavalier', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncavalierlaw', 'dividendcompoundauctioncompoundauctioncavaliermark']);

cmd('resonancecavalier', 'Hunter guild hall resonance-compound-auction-compound-auction cavalier precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecavalier', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncavalierlaw', 'yieldcompoundauctioncompoundauctioncavaliermark']);

cmd('sunsetcavalier', 'Heir-war sunset-compound-auction-compound-auction cavalier precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcavalier', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', compoundCounter: 'panelCompoundAuctionCompoundAuctionCavalierMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCavalierRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAVALIER', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCavalierPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CAVALIER_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncavalierlaw', 'panelcompoundauctioncompoundauctioncavaliermark']);
}
