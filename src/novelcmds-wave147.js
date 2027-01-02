// Novel wave-147 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackembrasure, dissentembrasure, lockembrasure, forfeitembrasure, reprieveembrasure, royaltyembrasure, reunionembrasure, resonanceembrasure, sunsetembrasure.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave147(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 147: buyback embrasures, dissent embrasures, lock
// embrasures, forfeit embrasures, reprieve embrasures, royalty
// embrasures, reunion embrasures, resonance embrasures, sunset
// embrasures.
// Compound-auction-compound-auction embrasure precedents /
// compound-auction embrasure precedents + forgery compounding,
// dissent embrasure precedents + claim compounding, lock embrasure
// precedents + ultimate compounding, forfeit embrasure precedents
// + endowment compounding, reprieve embrasure precedents +
// release compounding, royalty embrasure precedents + graduation
// compounding, reunion embrasure precedents + dividend
// compounding, resonance embrasure precedents + yield
// compounding, sunset embrasure precedents + panel compounding.
// All composed into wave 1–146 state: the embrasure cites the
// wave-145 parapet skim pool by 15%), partner compounding marks
// that parapet skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-145
// parapet skim pools. Embrasure-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure law/mark aliases already
// route to the older commands. No embrasure-family name existed
// 'embrasure'/'embrasures'/'sectembrasure' stay free.

cmd('buybackembrasure', 'Provenance buyback-compound-auction-compound-auction embrasure precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackembrasure', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionembrasurelaw', 'forgerycompoundauctioncompoundauctionembrasuremark']);

cmd('dissentembrasure', 'Precedent dissent-compound-auction-compound-auction embrasure precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentembrasure', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'claimCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionembrasurelaw', 'claimcompoundauctioncompoundauctionembrasuremark']);

cmd('lockembrasure', 'Raid lock-compound-auction-compound-auction embrasure precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockembrasure', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'lockCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionembrasurelaw', 'ultimatecompoundauctioncompoundauctionembrasuremark']);

cmd('forfeitembrasure', 'Regent forfeit-compound-auction-compound-auction embrasure precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitembrasure', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionembrasurelaw', 'endowmentcompoundauctioncompoundauctionembrasuremark']);

cmd('reprieveembrasure', 'Stable league reprieve-compound-auction-compound-auction embrasure precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveembrasure', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionembrasurelaw', 'releasecompoundauctioncompoundauctionembrasuremark']);

cmd('royaltyembrasure', 'Patent royalty-compound-auction-compound-auction embrasure precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyembrasure', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionembrasurelaw', 'graduationcompoundauctioncompoundauctionembrasuremark']);

cmd('reunionembrasure', 'Pet syndicate reunion-compound-auction-compound-auction embrasure precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionembrasure', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionembrasurelaw', 'dividendcompoundauctioncompoundauctionembrasuremark']);

cmd('resonanceembrasure', 'Hunter guild hall resonance-compound-auction-compound-auction embrasure precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceembrasure', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionembrasurelaw', 'yieldcompoundauctioncompoundauctionembrasuremark']);

cmd('sunsetembrasure', 'Heir-war sunset-compound-auction-compound-auction embrasure precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetembrasure', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'panelCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionembrasurelaw', 'panelcompoundauctioncompoundauctionembrasuremark']);
}
