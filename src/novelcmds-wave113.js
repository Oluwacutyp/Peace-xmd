// Novel wave-113 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbattlement, dissentbattlement, lockbattlement, forfeitbattlement, reprievebattlement, royaltybattlement, reunionbattlement, resonancebattlement, sunsetbattlement.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave113(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 113: buyback battlements, dissent battlements, lock
// battlements, forfeit battlements, reprieve battlements, royalty
// battlements, reunion battlements, resonance battlements, sunset
// battlements.
// Compound-auction-compound-auction battlement precedents /
// compound-auction battlement precedents + forgery compounding,
// dissent battlement precedents + claim compounding, lock battlement
// precedents + ultimate compounding, forfeit battlement precedents
// + endowment compounding, reprieve battlement precedents +
// release compounding, royalty battlement precedents + graduation
// compounding, reunion battlement precedents + dividend
// compounding, resonance battlement precedents + yield
// compounding, sunset battlement precedents + panel compounding.
// All composed into wave 1–112 state: the battlement cites the
// wave-111 portcullis skim pool by 15%), partner compounding marks
// that portcullis skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 111
// portcullis skim pools. Battlement-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis law/mark aliases already
// route to the older commands. No battlement-family name existed
// 'battlement'/'battlements'/'sectbattlement' stay free.

cmd('buybackbattlement', 'Provenance buyback-compound-auction-compound-auction battlement precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbattlement', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbattlementlaw', 'forgerycompoundauctioncompoundauctionbattlementmark']);

cmd('dissentbattlement', 'Precedent dissent-compound-auction-compound-auction battlement precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbattlement', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'claimCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbattlementlaw', 'claimcompoundauctioncompoundauctionbattlementmark']);

cmd('lockbattlement', 'Raid lock-compound-auction-compound-auction battlement precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbattlement', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'lockCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbattlementlaw', 'ultimatecompoundauctioncompoundauctionbattlementmark']);

cmd('forfeitbattlement', 'Regent forfeit-compound-auction-compound-auction battlement precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbattlement', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbattlementlaw', 'endowmentcompoundauctioncompoundauctionbattlementmark']);

cmd('reprievebattlement', 'Stable league reprieve-compound-auction-compound-auction battlement precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebattlement', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbattlementlaw', 'releasecompoundauctioncompoundauctionbattlementmark']);

cmd('royaltybattlement', 'Patent royalty-compound-auction-compound-auction battlement precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybattlement', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbattlementlaw', 'graduationcompoundauctioncompoundauctionbattlementmark']);

cmd('reunionbattlement', 'Pet syndicate reunion-compound-auction-compound-auction battlement precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbattlement', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbattlementlaw', 'dividendcompoundauctioncompoundauctionbattlementmark']);

cmd('resonancebattlement', 'Hunter guild hall resonance-compound-auction-compound-auction battlement precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebattlement', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbattlementlaw', 'yieldcompoundauctioncompoundauctionbattlementmark']);

cmd('sunsetbattlement', 'Heir-war sunset-compound-auction-compound-auction battlement precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbattlement', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', compoundCounter: 'panelCompoundAuctionCompoundAuctionBattlementMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBattlementRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BATTLEMENT', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBattlementPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BATTLEMENT_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbattlementlaw', 'panelcompoundauctioncompoundauctionbattlementmark']);
}
