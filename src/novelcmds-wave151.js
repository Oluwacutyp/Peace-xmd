// Novel wave-151 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackfleche, dissentfleche, lockfleche, forfeitfleche, reprievefleche, royaltyfleche, reunionfleche, resonancefleche, sunsetfleche.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave151(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 151: buyback fleches, dissent fleches, lock
// fleches, forfeit fleches, reprieve fleches, royalty
// fleches, reunion fleches, resonance fleches, sunset
// fleches.
// Compound-auction-compound-auction fleche precedents /
// compound-auction fleche precedents + forgery compounding,
// dissent fleche precedents + claim compounding, lock fleche
// precedents + ultimate compounding, forfeit fleche precedents
// + endowment compounding, reprieve fleche precedents +
// release compounding, royalty fleche precedents + graduation
// compounding, reunion fleche precedents + dividend
// compounding, resonance fleche precedents + yield
// compounding, sunset fleche precedents + panel compounding.
// All composed into wave 1–150 state: the fleche cites the
// wave-149 merlon skim pool by 15%), partner compounding marks
// that merlon skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-149
// merlon skim pools. Fleche-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche law/mark aliases already
// route to the older commands. No fleche-family name existed
// 'fleche'/'fleches'/'sectfleche' stay free.

cmd('buybackfleche', 'Provenance buyback-compound-auction-compound-auction fleche precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackfleche', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionflechelaw', 'forgerycompoundauctioncompoundauctionflechemark']);

cmd('dissentfleche', 'Precedent dissent-compound-auction-compound-auction fleche precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentfleche', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'claimCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionflechelaw', 'claimcompoundauctioncompoundauctionflechemark']);

cmd('lockfleche', 'Raid lock-compound-auction-compound-auction fleche precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockfleche', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'lockCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionflechelaw', 'ultimatecompoundauctioncompoundauctionflechemark']);

cmd('forfeitfleche', 'Regent forfeit-compound-auction-compound-auction fleche precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitfleche', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionflechelaw', 'endowmentcompoundauctioncompoundauctionflechemark']);

cmd('reprievefleche', 'Stable league reprieve-compound-auction-compound-auction fleche precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievefleche', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionflechelaw', 'releasecompoundauctioncompoundauctionflechemark']);

cmd('royaltyfleche', 'Patent royalty-compound-auction-compound-auction fleche precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyfleche', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionflechelaw', 'graduationcompoundauctioncompoundauctionflechemark']);

cmd('reunionfleche', 'Pet syndicate reunion-compound-auction-compound-auction fleche precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionfleche', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionflechelaw', 'dividendcompoundauctioncompoundauctionflechemark']);

cmd('resonancefleche', 'Hunter guild hall resonance-compound-auction-compound-auction fleche precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancefleche', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionflechelaw', 'yieldcompoundauctioncompoundauctionflechemark']);

cmd('sunsetfleche', 'Heir-war sunset-compound-auction-compound-auction fleche precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetfleche', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', compoundCounter: 'panelCompoundAuctionCompoundAuctionFlecheMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionFlecheRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FLECHE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionFlechePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FLECHE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionflechelaw', 'panelcompoundauctioncompoundauctionflechemark']);
}
