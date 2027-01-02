// Novel wave-137 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacktenaille, dissenttenaille, locktenaille, forfeittenaille, reprievetenaille, royaltytenaille, reuniontenaille, resonancetenaille, sunsettenaille.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave137(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 137: buyback tenailles, dissent tenailles, lock
// tenailles, forfeit tenailles, reprieve tenailles, royalty
// tenailles, reunion tenailles, resonance tenailles, sunset
// tenailles.
// Compound-auction-compound-auction tenaille precedents /
// compound-auction tenaille precedents + forgery compounding,
// dissent tenaille precedents + claim compounding, lock tenaille
// precedents + ultimate compounding, forfeit tenaille precedents
// + endowment compounding, reprieve tenaille precedents +
// release compounding, royalty tenaille precedents + graduation
// compounding, reunion tenaille precedents + dividend
// compounding, resonance tenaille precedents + yield
// compounding, sunset tenaille precedents + panel compounding.
// All composed into wave 1–136 state: the tenaille cites the
// wave-135 crownwork skim pool by 15%), partner compounding marks
// that crownwork skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-135
// crownwork skim pools. Tenaille-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille law/mark aliases already
// route to the older commands. No tenaille-family name existed
// 'tenaille'/'tenailles'/'secttenaille' stay free.

cmd('buybacktenaille', 'Provenance buyback-compound-auction-compound-auction tenaille precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacktenaille', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiontenaillelaw', 'forgerycompoundauctioncompoundauctiontenaillemark']);

cmd('dissenttenaille', 'Precedent dissent-compound-auction-compound-auction tenaille precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenttenaille', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'claimCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiontenaillelaw', 'claimcompoundauctioncompoundauctiontenaillemark']);

cmd('locktenaille', 'Raid lock-compound-auction-compound-auction tenaille precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locktenaille', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'lockCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiontenaillelaw', 'ultimatecompoundauctioncompoundauctiontenaillemark']);

cmd('forfeittenaille', 'Regent forfeit-compound-auction-compound-auction tenaille precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeittenaille', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiontenaillelaw', 'endowmentcompoundauctioncompoundauctiontenaillemark']);

cmd('reprievetenaille', 'Stable league reprieve-compound-auction-compound-auction tenaille precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievetenaille', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiontenaillelaw', 'releasecompoundauctioncompoundauctiontenaillemark']);

cmd('royaltytenaille', 'Patent royalty-compound-auction-compound-auction tenaille precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltytenaille', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiontenaillelaw', 'graduationcompoundauctioncompoundauctiontenaillemark']);

cmd('reuniontenaille', 'Pet syndicate reunion-compound-auction-compound-auction tenaille precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniontenaille', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiontenaillelaw', 'dividendcompoundauctioncompoundauctiontenaillemark']);

cmd('resonancetenaille', 'Hunter guild hall resonance-compound-auction-compound-auction tenaille precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancetenaille', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiontenaillelaw', 'yieldcompoundauctioncompoundauctiontenaillemark']);

cmd('sunsettenaille', 'Heir-war sunset-compound-auction-compound-auction tenaille precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsettenaille', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'panelCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiontenaillelaw', 'panelcompoundauctioncompoundauctiontenaillemark']);
}
