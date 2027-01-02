// Novel wave-133 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackhornwork, dissenthornwork, lockhornwork, forfeithornwork, reprievehornwork, royaltyhornwork, reunionhornwork, resonancehornwork, sunsethornwork.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave133(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 133: buyback hornworks, dissent hornworks, lock
// hornworks, forfeit hornworks, reprieve hornworks, royalty
// hornworks, reunion hornworks, resonance hornworks, sunset
// hornworks.
// Compound-auction-compound-auction hornwork precedents /
// compound-auction hornwork precedents + forgery compounding,
// dissent hornwork precedents + claim compounding, lock hornwork
// precedents + ultimate compounding, forfeit hornwork precedents
// + endowment compounding, reprieve hornwork precedents +
// release compounding, royalty hornwork precedents + graduation
// compounding, reunion hornwork precedents + dividend
// compounding, resonance hornwork precedents + yield
// compounding, sunset hornwork precedents + panel compounding.
// All composed into wave 1–132 state: the hornwork cites the
// wave-131 barbette skim pool by 15%), partner compounding marks
// that barbette skim pool (+10% growth atop each new skim), and
// barbette skim pools. Hornwork-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork law/mark aliases already
// route to the older commands. No hornwork-family name existed
// 'hornwork'/'hornworks'/'secthornwork' stay free.

cmd('buybackhornwork', 'Provenance buyback-compound-auction-compound-auction hornwork precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackhornwork', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'buybackCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionhornworklaw', 'forgerycompoundauctioncompoundauctionhornworkmark']);

cmd('dissenthornwork', 'Precedent dissent-compound-auction-compound-auction hornwork precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenthornwork', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'claimCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'dissentCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionhornworklaw', 'claimcompoundauctioncompoundauctionhornworkmark']);

cmd('lockhornwork', 'Raid lock-compound-auction-compound-auction hornwork precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockhornwork', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'lockCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionhornworklaw', 'ultimatecompoundauctioncompoundauctionhornworkmark']);

cmd('forfeithornwork', 'Regent forfeit-compound-auction-compound-auction hornwork precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeithornwork', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionhornworklaw', 'endowmentcompoundauctioncompoundauctionhornworkmark']);

cmd('reprievehornwork', 'Stable league reprieve-compound-auction-compound-auction hornwork precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievehornwork', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'releaseCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionhornworklaw', 'releasecompoundauctioncompoundauctionhornworkmark']);

cmd('royaltyhornwork', 'Patent royalty-compound-auction-compound-auction hornwork precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyhornwork', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'graduationCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionhornworklaw', 'graduationcompoundauctioncompoundauctionhornworkmark']);

cmd('reunionhornwork', 'Pet syndicate reunion-compound-auction-compound-auction hornwork precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionhornwork', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'dividendCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'reunionCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionhornworklaw', 'dividendcompoundauctioncompoundauctionhornworkmark']);

cmd('resonancehornwork', 'Hunter guild hall resonance-compound-auction-compound-auction hornwork precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancehornwork', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'yieldCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionhornworklaw', 'yieldcompoundauctioncompoundauctionhornworkmark']);

cmd('sunsethornwork', 'Heir-war sunset-compound-auction-compound-auction hornwork precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsethornwork', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', compoundCounter: 'panelCompoundAuctionCompoundAuctionHornworkMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionHornworkRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HORNWORK', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionHornworkPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_HORNWORK_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionhornworklaw', 'panelcompoundauctioncompoundauctionhornworkmark']);
}
