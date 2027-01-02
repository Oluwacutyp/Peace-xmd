// Novel wave-125 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackravelin, dissentravelin, lockravelin, forfeitravelin, reprieveravelin, royaltyravelin, reunionravelin, resonanceravelin, sunsetravelin.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave125(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 125: buyback ravelins, dissent ravelins, lock
// ravelins, forfeit ravelins, reprieve ravelins, royalty
// ravelins, reunion ravelins, resonance ravelins, sunset
// ravelins.
// Compound-auction-compound-auction ravelin precedents /
// compound-auction ravelin precedents + forgery compounding,
// dissent ravelin precedents + claim compounding, lock ravelin
// precedents + ultimate compounding, forfeit ravelin precedents
// + endowment compounding, reprieve ravelin precedents +
// release compounding, royalty ravelin precedents + graduation
// compounding, reunion ravelin precedents + dividend
// compounding, resonance ravelin precedents + yield
// compounding, sunset ravelin precedents + panel compounding.
// All composed into wave 1–124 state: the ravelin cites the
// wave-123 glacis skim pool by 15%), partner compounding marks
// that glacis skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-123
// glacis skim pools. Ravelin-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin law/mark aliases already
// route to the older commands. No ravelin-family name existed
// 'ravelin'/'ravelins'/'sectravelin' stay free.

cmd('buybackravelin', 'Provenance buyback-compound-auction-compound-auction ravelin precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackravelin', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionravelinlaw', 'forgerycompoundauctioncompoundauctionravelinmark']);

cmd('dissentravelin', 'Precedent dissent-compound-auction-compound-auction ravelin precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentravelin', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'claimCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionravelinlaw', 'claimcompoundauctioncompoundauctionravelinmark']);

cmd('lockravelin', 'Raid lock-compound-auction-compound-auction ravelin precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockravelin', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'lockCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionravelinlaw', 'ultimatecompoundauctioncompoundauctionravelinmark']);

cmd('forfeitravelin', 'Regent forfeit-compound-auction-compound-auction ravelin precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitravelin', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionravelinlaw', 'endowmentcompoundauctioncompoundauctionravelinmark']);

cmd('reprieveravelin', 'Stable league reprieve-compound-auction-compound-auction ravelin precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveravelin', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionravelinlaw', 'releasecompoundauctioncompoundauctionravelinmark']);

cmd('royaltyravelin', 'Patent royalty-compound-auction-compound-auction ravelin precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyravelin', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionravelinlaw', 'graduationcompoundauctioncompoundauctionravelinmark']);

cmd('reunionravelin', 'Pet syndicate reunion-compound-auction-compound-auction ravelin precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionravelin', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionravelinlaw', 'dividendcompoundauctioncompoundauctionravelinmark']);

cmd('resonanceravelin', 'Hunter guild hall resonance-compound-auction-compound-auction ravelin precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceravelin', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionravelinlaw', 'yieldcompoundauctioncompoundauctionravelinmark']);

cmd('sunsetravelin', 'Heir-war sunset-compound-auction-compound-auction ravelin precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetravelin', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'panelCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionravelinlaw', 'panelcompoundauctioncompoundauctionravelinmark']);
}
