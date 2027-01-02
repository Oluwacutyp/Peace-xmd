// Novel wave-105 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackdonjon, dissentdonjon, lockdonjon, forfeitdonjon, reprievedonjon, royaltydonjon, reuniondonjon, resonancedonjon, sunsetdonjon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave105(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 105: buyback donjons, dissent donjons, lock
// donjons, forfeit donjons, reprieve donjons, royalty
// donjons, reunion donjons, resonance donjons, sunset
// donjons.
// Compound-auction-compound-auction donjon precedents /
// compound-auction donjon precedents + forgery compounding,
// dissent donjon precedents + claim compounding, lock donjon
// precedents + ultimate compounding, forfeit donjon precedents
// + endowment compounding, reprieve donjon precedents +
// release compounding, royalty donjon precedents + graduation
// compounding, reunion donjon precedents + dividend
// compounding, resonance donjon precedents + yield
// compounding, sunset donjon precedents + panel compounding.
// All composed into wave 1–104 state: the donjon cites the
// wave-103 keep skim pool by 15%), partner compounding marks
// that keep skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 103
// keep skim pools. Donjon-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep law/mark aliases already
// route to the older commands. No donjon-family name existed
// 'donjon'/'donjons'/'sectdonjon' stay free.

cmd('buybackdonjon', 'Provenance buyback-compound-auction-compound-auction donjon precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackdonjon', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'buybackCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiondonjonlaw', 'forgerycompoundauctioncompoundauctiondonjonmark']);

cmd('dissentdonjon', 'Precedent dissent-compound-auction-compound-auction donjon precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentdonjon', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'claimCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'dissentCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiondonjonlaw', 'claimcompoundauctioncompoundauctiondonjonmark']);

cmd('lockdonjon', 'Raid lock-compound-auction-compound-auction donjon precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockdonjon', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'lockCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiondonjonlaw', 'ultimatecompoundauctioncompoundauctiondonjonmark']);

cmd('forfeitdonjon', 'Regent forfeit-compound-auction-compound-auction donjon precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitdonjon', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiondonjonlaw', 'endowmentcompoundauctioncompoundauctiondonjonmark']);

cmd('reprievedonjon', 'Stable league reprieve-compound-auction-compound-auction donjon precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievedonjon', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'releaseCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiondonjonlaw', 'releasecompoundauctioncompoundauctiondonjonmark']);

cmd('royaltydonjon', 'Patent royalty-compound-auction-compound-auction donjon precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltydonjon', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'graduationCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiondonjonlaw', 'graduationcompoundauctioncompoundauctiondonjonmark']);

cmd('reuniondonjon', 'Pet syndicate reunion-compound-auction-compound-auction donjon precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniondonjon', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'dividendCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'reunionCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiondonjonlaw', 'dividendcompoundauctioncompoundauctiondonjonmark']);

cmd('resonancedonjon', 'Hunter guild hall resonance-compound-auction-compound-auction donjon precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancedonjon', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'yieldCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiondonjonlaw', 'yieldcompoundauctioncompoundauctiondonjonmark']);

cmd('sunsetdonjon', 'Heir-war sunset-compound-auction-compound-auction donjon precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetdonjon', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'panelCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiondonjonlaw', 'panelcompoundauctioncompoundauctiondonjonmark']);
}
