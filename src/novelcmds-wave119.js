// Novel wave-119 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbastion, dissentbastion, lockbastion, forfeitbastion, reprievebastion, royaltybastion, reunionbastion, resonancebastion, sunsetbastion.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave119(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 119: buyback bastions, dissent bastions, lock
// bastions, forfeit bastions, reprieve bastions, royalty
// bastions, reunion bastions, resonance bastions, sunset
// bastions.
// Compound-auction-compound-auction bastion precedents /
// compound-auction bastion precedents + forgery compounding,
// dissent bastion precedents + claim compounding, lock bastion
// precedents + ultimate compounding, forfeit bastion precedents
// + endowment compounding, reprieve bastion precedents +
// release compounding, royalty bastion precedents + graduation
// compounding, reunion bastion precedents + dividend
// compounding, resonance bastion precedents + yield
// compounding, sunset bastion precedents + panel compounding.
// All composed into wave 1–118 state: the bastion cites the
// wave-117 bastion skim pool by 15%), partner compounding marks
// that bastion skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-117
// bastion skim pools. Bastion-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion law/mark aliases already
// route to the older commands. No bastion-family name existed
// 'bastion'/'bastions'/'sectbastion' stay free.

cmd('buybackbastion', 'Provenance buyback-compound-auction-compound-auction bastion precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbastion', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbastionlaw', 'forgerycompoundauctioncompoundauctionbastionmark']);

cmd('dissentbastion', 'Precedent dissent-compound-auction-compound-auction bastion precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbastion', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'claimCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbastionlaw', 'claimcompoundauctioncompoundauctionbastionmark']);

cmd('lockbastion', 'Raid lock-compound-auction-compound-auction bastion precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbastion', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'lockCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbastionlaw', 'ultimatecompoundauctioncompoundauctionbastionmark']);

cmd('forfeitbastion', 'Regent forfeit-compound-auction-compound-auction bastion precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbastion', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbastionlaw', 'endowmentcompoundauctioncompoundauctionbastionmark']);

cmd('reprievebastion', 'Stable league reprieve-compound-auction-compound-auction bastion precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebastion', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbastionlaw', 'releasecompoundauctioncompoundauctionbastionmark']);

cmd('royaltybastion', 'Patent royalty-compound-auction-compound-auction bastion precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybastion', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbastionlaw', 'graduationcompoundauctioncompoundauctionbastionmark']);

cmd('reunionbastion', 'Pet syndicate reunion-compound-auction-compound-auction bastion precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbastion', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbastionlaw', 'dividendcompoundauctioncompoundauctionbastionmark']);

cmd('resonancebastion', 'Hunter guild hall resonance-compound-auction-compound-auction bastion precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebastion', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbastionlaw', 'yieldcompoundauctioncompoundauctionbastionmark']);

cmd('sunsetbastion', 'Heir-war sunset-compound-auction-compound-auction bastion precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbastion', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'panelCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbastionlaw', 'panelcompoundauctioncompoundauctionbastionmark']);
}
