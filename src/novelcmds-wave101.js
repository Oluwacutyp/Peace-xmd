// Novel wave-101 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbailey, dissentbailey, lockbailey, forfeitbailey, reprievebailey, royaltybailey, reunionbailey, resonancebailey, sunsetbailey.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave101(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 101: buyback baileys, dissent baileys, lock
// baileys, forfeit baileys, reprieve baileys, royalty
// baileys, reunion baileys, resonance baileys, sunset
// baileys.
// Compound-auction-compound-auction bailey precedents /
// compound-auction bailey precedents + forgery compounding,
// dissent bailey precedents + claim compounding, lock bailey
// precedents + ultimate compounding, forfeit bailey precedents
// + endowment compounding, reprieve bailey precedents +
// release compounding, royalty bailey precedents + graduation
// compounding, reunion bailey precedents + dividend
// compounding, resonance bailey precedents + yield
// compounding, sunset bailey precedents + panel compounding.
// All composed into wave 1–100 state: the bailey cites the
// wave-99 motte skim pool by 15%), partner compounding marks
// that motte skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 99
// motte skim pools. Bailey-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte law/mark aliases already
// route to the older commands. No bailey-family name existed
// 'bailey'/'baileys'/'sectbailey' stay free.

cmd('buybackbailey', 'Provenance buyback-compound-auction-compound-auction bailey precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbailey', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbaileylaw', 'forgerycompoundauctioncompoundauctionbaileymark']);

cmd('dissentbailey', 'Precedent dissent-compound-auction-compound-auction bailey precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbailey', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'claimCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbaileylaw', 'claimcompoundauctioncompoundauctionbaileymark']);

cmd('lockbailey', 'Raid lock-compound-auction-compound-auction bailey precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbailey', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'lockCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbaileylaw', 'ultimatecompoundauctioncompoundauctionbaileymark']);

cmd('forfeitbailey', 'Regent forfeit-compound-auction-compound-auction bailey precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbailey', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbaileylaw', 'endowmentcompoundauctioncompoundauctionbaileymark']);

cmd('reprievebailey', 'Stable league reprieve-compound-auction-compound-auction bailey precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebailey', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbaileylaw', 'releasecompoundauctioncompoundauctionbaileymark']);

cmd('royaltybailey', 'Patent royalty-compound-auction-compound-auction bailey precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybailey', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbaileylaw', 'graduationcompoundauctioncompoundauctionbaileymark']);

cmd('reunionbailey', 'Pet syndicate reunion-compound-auction-compound-auction bailey precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbailey', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbaileylaw', 'dividendcompoundauctioncompoundauctionbaileymark']);

cmd('resonancebailey', 'Hunter guild hall resonance-compound-auction-compound-auction bailey precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebailey', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbaileylaw', 'yieldcompoundauctioncompoundauctionbaileymark']);

cmd('sunsetbailey', 'Heir-war sunset-compound-auction-compound-auction bailey precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbailey', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'panelCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbaileylaw', 'panelcompoundauctioncompoundauctionbaileymark']);
}
