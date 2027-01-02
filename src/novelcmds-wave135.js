// Novel wave-135 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcrownwork, dissentcrownwork, lockcrownwork, forfeitcrownwork, reprievecrownwork, royaltycrownwork, reunioncrownwork, resonancecrownwork, sunsetcrownwork.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave135(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 135: buyback crownworks, dissent crownworks, lock
// crownworks, forfeit crownworks, reprieve crownworks, royalty
// crownworks, reunion crownworks, resonance crownworks, sunset
// crownworks.
// Compound-auction-compound-auction crownwork precedents /
// compound-auction crownwork precedents + forgery compounding,
// dissent crownwork precedents + claim compounding, lock crownwork
// precedents + ultimate compounding, forfeit crownwork precedents
// + endowment compounding, reprieve crownwork precedents +
// release compounding, royalty crownwork precedents + graduation
// compounding, reunion crownwork precedents + dividend
// compounding, resonance crownwork precedents + yield
// compounding, sunset crownwork precedents + panel compounding.
// All composed into wave 1–134 state: the crownwork cites the
// wave-133 hornwork skim pool by 15%), partner compounding marks
// that hornwork skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-133
// hornwork skim pools. Crownwork-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork law/mark aliases already
// route to the older commands. No crownwork-family name existed
// 'crownwork'/'crownworks'/'sectcrownwork' stay free.

cmd('buybackcrownwork', 'Provenance buyback-compound-auction-compound-auction crownwork precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcrownwork', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncrownworklaw', 'forgerycompoundauctioncompoundauctioncrownworkmark']);

cmd('dissentcrownwork', 'Precedent dissent-compound-auction-compound-auction crownwork precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcrownwork', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'claimCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncrownworklaw', 'claimcompoundauctioncompoundauctioncrownworkmark']);

cmd('lockcrownwork', 'Raid lock-compound-auction-compound-auction crownwork precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcrownwork', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'lockCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncrownworklaw', 'ultimatecompoundauctioncompoundauctioncrownworkmark']);

cmd('forfeitcrownwork', 'Regent forfeit-compound-auction-compound-auction crownwork precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcrownwork', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncrownworklaw', 'endowmentcompoundauctioncompoundauctioncrownworkmark']);

cmd('reprievecrownwork', 'Stable league reprieve-compound-auction-compound-auction crownwork precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecrownwork', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncrownworklaw', 'releasecompoundauctioncompoundauctioncrownworkmark']);

cmd('royaltycrownwork', 'Patent royalty-compound-auction-compound-auction crownwork precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycrownwork', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncrownworklaw', 'graduationcompoundauctioncompoundauctioncrownworkmark']);

cmd('reunioncrownwork', 'Pet syndicate reunion-compound-auction-compound-auction crownwork precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncrownwork', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncrownworklaw', 'dividendcompoundauctioncompoundauctioncrownworkmark']);

cmd('resonancecrownwork', 'Hunter guild hall resonance-compound-auction-compound-auction crownwork precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecrownwork', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncrownworklaw', 'yieldcompoundauctioncompoundauctioncrownworkmark']);

cmd('sunsetcrownwork', 'Heir-war sunset-compound-auction-compound-auction crownwork precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcrownwork', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'panelCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncrownworklaw', 'panelcompoundauctioncompoundauctioncrownworkmark']);
}
