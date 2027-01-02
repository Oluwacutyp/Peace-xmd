// Novel wave-107 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbarbican, dissentbarbican, lockbarbican, forfeitbarbican, reprievebarbican, royaltybarbican, reunionbarbican, resonancebarbican, sunsetbarbican.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave107(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 107: buyback barbicans, dissent barbicans, lock
// barbicans, forfeit barbicans, reprieve barbicans, royalty
// barbicans, reunion barbicans, resonance barbicans, sunset
// barbicans.
// Compound-auction-compound-auction barbican precedents /
// compound-auction barbican precedents + forgery compounding,
// dissent barbican precedents + claim compounding, lock barbican
// precedents + ultimate compounding, forfeit barbican precedents
// + endowment compounding, reprieve barbican precedents +
// release compounding, royalty barbican precedents + graduation
// compounding, reunion barbican precedents + dividend
// compounding, resonance barbican precedents + yield
// compounding, sunset barbican precedents + panel compounding.
// All composed into wave 1–106 state: the barbican cites the
// wave-105 donjon skim pool by 15%), partner compounding marks
// that donjon skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 105
// donjon skim pools. Barbican-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/barbican law/mark aliases already
// route to the older commands. No barbican-family name existed
// 'barbican'/'barbicans'/'sectbarbican' stay free.

cmd('buybackbarbican', 'Provenance buyback-compound-auction-compound-auction barbican precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbarbican', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbarbicanlaw', 'forgerycompoundauctioncompoundauctionbarbicanmark']);

cmd('dissentbarbican', 'Precedent dissent-compound-auction-compound-auction barbican precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbarbican', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'claimCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbarbicanlaw', 'claimcompoundauctioncompoundauctionbarbicanmark']);

cmd('lockbarbican', 'Raid lock-compound-auction-compound-auction barbican precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbarbican', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'lockCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbarbicanlaw', 'ultimatecompoundauctioncompoundauctionbarbicanmark']);

cmd('forfeitbarbican', 'Regent forfeit-compound-auction-compound-auction barbican precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbarbican', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbarbicanlaw', 'endowmentcompoundauctioncompoundauctionbarbicanmark']);

cmd('reprievebarbican', 'Stable league reprieve-compound-auction-compound-auction barbican precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebarbican', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbarbicanlaw', 'releasecompoundauctioncompoundauctionbarbicanmark']);

cmd('royaltybarbican', 'Patent royalty-compound-auction-compound-auction barbican precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybarbican', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbarbicanlaw', 'graduationcompoundauctioncompoundauctionbarbicanmark']);

cmd('reunionbarbican', 'Pet syndicate reunion-compound-auction-compound-auction barbican precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbarbican', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbarbicanlaw', 'dividendcompoundauctioncompoundauctionbarbicanmark']);

cmd('resonancebarbican', 'Hunter guild hall resonance-compound-auction-compound-auction barbican precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebarbican', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbarbicanlaw', 'yieldcompoundauctioncompoundauctionbarbicanmark']);

cmd('sunsetbarbican', 'Heir-war sunset-compound-auction-compound-auction barbican precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbarbican', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'panelCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbarbicanlaw', 'panelcompoundauctioncompoundauctionbarbicanmark']);
}
