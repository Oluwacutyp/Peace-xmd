// Novel wave-161 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbanquette, dissentbanquette, lockbanquette, forfeitbanquette, reprievebanquette, royaltybanquette, reunionbanquette, resonancebanquette, sunsetbanquette.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave161(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 161: buyback banquettes, dissent banquettes, lock
// banquettes, forfeit banquettes, reprieve banquettes, royalty
// banquettes, reunion banquettes, resonance banquettes, sunset
// banquettes.
// Compound-auction-compound-auction banquette precedents /
// compound-auction banquette precedents + forgery compounding,
// dissent banquette precedents + claim compounding, lock banquette
// precedents + ultimate compounding, forfeit banquette precedents
// + endowment compounding, reprieve banquette precedents +
// release compounding, royalty banquette precedents + graduation
// compounding, reunion banquette precedents + dividend
// compounding, resonance banquette precedents + yield
// compounding, sunset banquette precedents + panel compounding.
// All composed into wave 1–160 state: the banquette cites the
// wave-159 counterslope skim pool by 15%), partner compounding marks
// that counterslope skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-159
// counterslope skim pools. Banquette-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette law/mark aliases already
// route to the older commands. No banquette-family name existed
// 'banquette'/'banquettes'/'sectbanquette' stay free.

cmd('buybackbanquette', 'Provenance buyback-compound-auction-compound-auction banquette precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbanquette', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbanquettelaw', 'forgerycompoundauctioncompoundauctionbanquettemark']);

cmd('dissentbanquette', 'Precedent dissent-compound-auction-compound-auction banquette precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbanquette', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'claimCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbanquettelaw', 'claimcompoundauctioncompoundauctionbanquettemark']);

cmd('lockbanquette', 'Raid lock-compound-auction-compound-auction banquette precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbanquette', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'lockCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbanquettelaw', 'ultimatecompoundauctioncompoundauctionbanquettemark']);

cmd('forfeitbanquette', 'Regent forfeit-compound-auction-compound-auction banquette precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbanquette', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbanquettelaw', 'endowmentcompoundauctioncompoundauctionbanquettemark']);

cmd('reprievebanquette', 'Stable league reprieve-compound-auction-compound-auction banquette precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebanquette', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbanquettelaw', 'releasecompoundauctioncompoundauctionbanquettemark']);

cmd('royaltybanquette', 'Patent royalty-compound-auction-compound-auction banquette precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybanquette', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbanquettelaw', 'graduationcompoundauctioncompoundauctionbanquettemark']);

cmd('reunionbanquette', 'Pet syndicate reunion-compound-auction-compound-auction banquette precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbanquette', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbanquettelaw', 'dividendcompoundauctioncompoundauctionbanquettemark']);

cmd('resonancebanquette', 'Hunter guild hall resonance-compound-auction-compound-auction banquette precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebanquette', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbanquettelaw', 'yieldcompoundauctioncompoundauctionbanquettemark']);

cmd('sunsetbanquette', 'Heir-war sunset-compound-auction-compound-auction banquette precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbanquette', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', compoundCounter: 'panelCompoundAuctionCompoundAuctionBanquetteMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBanquetteRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BANQUETTE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBanquettePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BANQUETTE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbanquettelaw', 'panelcompoundauctioncompoundauctionbanquettemark']);
}
