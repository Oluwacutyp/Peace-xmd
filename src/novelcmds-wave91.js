// Novel wave-91 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbroch, dissentbroch, lockbroch, forfeitbroch, reprievebroch, royaltybroch, reunionbroch, resonancebroch, sunsetbroch.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave91(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 91: buyback brochs, dissent brochs, lock
// brochs, forfeit brochs, reprieve brochs, royalty
// brochs, reunion brochs, resonance brochs, sunset
// brochs.
// Compound-auction-compound-auction broch precedents /
// compound-auction broch precedents + forgery compounding,
// dissent broch precedents + claim compounding, lock broch
// precedents + ultimate compounding, forfeit broch precedents
// + endowment compounding, reprieve broch precedents +
// release compounding, royalty broch precedents + graduation
// compounding, reunion broch precedents + dividend
// compounding, resonance broch precedents + yield
// compounding, sunset broch precedents + panel compounding.
// All composed into wave 1–90 state: the broch cites the
// wave-89 quern skim pool by 15%), partner compounding marks
// that quern skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 89
// quern skim pools. Broch-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern law/mark aliases already
// route to the older commands. No broch-family name existed
// 'broch'/'brochs'/'sectbroch' stay free.

cmd('buybackbroch', 'Provenance buyback-compound-auction-compound-auction broch precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbroch', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbrochlaw', 'forgerycompoundauctioncompoundauctionbrochmark']);

cmd('dissentbroch', 'Precedent dissent-compound-auction-compound-auction broch precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbroch', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'claimCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbrochlaw', 'claimcompoundauctioncompoundauctionbrochmark']);

cmd('lockbroch', 'Raid lock-compound-auction-compound-auction broch precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbroch', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'lockCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbrochlaw', 'ultimatecompoundauctioncompoundauctionbrochmark']);

cmd('forfeitbroch', 'Regent forfeit-compound-auction-compound-auction broch precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbroch', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbrochlaw', 'endowmentcompoundauctioncompoundauctionbrochmark']);

cmd('reprievebroch', 'Stable league reprieve-compound-auction-compound-auction broch precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebroch', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbrochlaw', 'releasecompoundauctioncompoundauctionbrochmark']);

cmd('royaltybroch', 'Patent royalty-compound-auction-compound-auction broch precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybroch', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbrochlaw', 'graduationcompoundauctioncompoundauctionbrochmark']);

cmd('reunionbroch', 'Pet syndicate reunion-compound-auction-compound-auction broch precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbroch', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbrochlaw', 'dividendcompoundauctioncompoundauctionbrochmark']);

cmd('resonancebroch', 'Hunter guild hall resonance-compound-auction-compound-auction broch precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebroch', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbrochlaw', 'yieldcompoundauctioncompoundauctionbrochmark']);

cmd('sunsetbroch', 'Heir-war sunset-compound-auction-compound-auction broch precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbroch', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'panelCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbrochlaw', 'panelcompoundauctioncompoundauctionbrochmark']);
}
