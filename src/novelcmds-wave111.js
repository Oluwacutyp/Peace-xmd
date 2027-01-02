// Novel wave-111 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackportcullis, dissentportcullis, lockportcullis, forfeitportcullis, reprieveportcullis, royaltyportcullis, reunionportcullis, resonanceportcullis, sunsetportcullis.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave111(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 111: buyback portcullises, dissent portcullises, lock
// portcullises, forfeit portcullises, reprieve portcullises, royalty
// portcullises, reunion portcullises, resonance portcullises, sunset
// portcullises.
// Compound-auction-compound-auction portcullis precedents /
// compound-auction portcullis precedents + forgery compounding,
// dissent portcullis precedents + claim compounding, lock portcullis
// precedents + ultimate compounding, forfeit portcullis precedents
// + endowment compounding, reprieve portcullis precedents +
// release compounding, royalty portcullis precedents + graduation
// compounding, reunion portcullis precedents + dividend
// compounding, resonance portcullis precedents + yield
// compounding, sunset portcullis precedents + panel compounding.
// All composed into wave 1–110 state: the portcullis cites the
// wave-109 machicolation skim pool by 15%), partner compounding marks
// that machicolation skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 109
// machicolation skim pools. Portcullis-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation law/mark aliases already
// route to the older commands. No portcullis-family name existed
// 'portcullis'/'portcullises'/'sectportcullis' stay free.

cmd('buybackportcullis', 'Provenance buyback-compound-auction-compound-auction portcullis precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackportcullis', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'buybackCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionportcullislaw', 'forgerycompoundauctioncompoundauctionportcullismark']);

cmd('dissentportcullis', 'Precedent dissent-compound-auction-compound-auction portcullis precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentportcullis', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'claimCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'dissentCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionportcullislaw', 'claimcompoundauctioncompoundauctionportcullismark']);

cmd('lockportcullis', 'Raid lock-compound-auction-compound-auction portcullis precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockportcullis', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'lockCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionportcullislaw', 'ultimatecompoundauctioncompoundauctionportcullismark']);

cmd('forfeitportcullis', 'Regent forfeit-compound-auction-compound-auction portcullis precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitportcullis', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionportcullislaw', 'endowmentcompoundauctioncompoundauctionportcullismark']);

cmd('reprieveportcullis', 'Stable league reprieve-compound-auction-compound-auction portcullis precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveportcullis', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'releaseCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionportcullislaw', 'releasecompoundauctioncompoundauctionportcullismark']);

cmd('royaltyportcullis', 'Patent royalty-compound-auction-compound-auction portcullis precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyportcullis', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'graduationCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionportcullislaw', 'graduationcompoundauctioncompoundauctionportcullismark']);

cmd('reunionportcullis', 'Pet syndicate reunion-compound-auction-compound-auction portcullis precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionportcullis', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'dividendCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'reunionCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionportcullislaw', 'dividendcompoundauctioncompoundauctionportcullismark']);

cmd('resonanceportcullis', 'Hunter guild hall resonance-compound-auction-compound-auction portcullis precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceportcullis', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'yieldCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionportcullislaw', 'yieldcompoundauctioncompoundauctionportcullismark']);

cmd('sunsetportcullis', 'Heir-war sunset-compound-auction-compound-auction portcullis precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetportcullis', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'panelCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionportcullislaw', 'panelcompoundauctioncompoundauctionportcullismark']);
}
