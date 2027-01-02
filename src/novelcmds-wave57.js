// Novel wave-57 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackobelisk, dissentobelisk, lockobelisk, forfeitobelisk, reprieveobelisk, royaltyobelisk, reunionobelisk, resonanceobelisk, sunsetobelisk.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave57(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 57: buyback obelisks, dissent obelisks, lock
// obelisks, forfeit obelisks, reprieve obelisks, royalty
// obelisks, reunion obelisks, resonance obelisks, sunset
// obelisks.
// Compound-auction-compound-auction obelisk precedents /
// compound-auction obelisk precedents + forgery compounding,
// dissent obelisk precedents + claim compounding, lock obelisk
// precedents + ultimate compounding, forfeit obelisk
// precedents + endowment compounding, reprieve obelisk
// precedents + release compounding, royalty obelisk precedents
// + graduation compounding, reunion obelisk precedents +
// dividend compounding, resonance obelisk precedents + yield
// compounding, sunset obelisk precedents + panel compounding.
// All composed into wave 1–56 state: the obelisk cites the
// wave-55 stele skim pool by 15%), partner compounding marks
// that stele skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 55
// stele skim pools. Obelisk-suffixed mark/law aliases and
// commands, the charter-mark aliases to wave-33 charters, the
// writ-mark/writ-law aliases to wave-35 writs, the
// decree-mark/decree-law aliases to wave-37 decrees, the
// wave-53/54 scrolls and the stele-mark/stele-law aliases to
// wave-55/56 steles. No obelisk-family name existed in the
// registry before this wave (plain 'tablet' already routes to
// .enlighten and is never a family name); plain
// 'obelisk'/'obelisks'/'sectobelisk' stay free.

cmd('buybackobelisk', 'Provenance buyback-compound-auction-compound-auction obelisk precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackobelisk', icon: '👑🏺🗿🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'buybackCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionobelisklaw', 'forgerycompoundauctioncompoundauctionobeliskmark']);

cmd('dissentobelisk', 'Precedent dissent-compound-auction-compound-auction obelisk precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentobelisk', icon: '👑⚖️🗿🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'claimCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'dissentCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionobelisklaw', 'claimcompoundauctioncompoundauctionobeliskmark']);

cmd('lockobelisk', 'Raid lock-compound-auction-compound-auction obelisk precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockobelisk', icon: '🏷️🌕🔒🗿🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'lockCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionobelisklaw', 'ultimatecompoundauctioncompoundauctionobeliskmark']);

cmd('forfeitobelisk', 'Regent forfeit-compound-auction-compound-auction obelisk precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitobelisk', icon: '🏛️👑⚖️🔨🗿💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionobelisklaw', 'endowmentcompoundauctioncompoundauctionobeliskmark']);

cmd('reprieveobelisk', 'Stable league reprieve-compound-auction-compound-auction obelisk precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveobelisk', icon: '🐎⬆️🕊️🗿🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'releaseCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionobelisklaw', 'releasecompoundauctioncompoundauctionobeliskmark']);

cmd('royaltyobelisk', 'Patent royalty-compound-auction-compound-auction obelisk precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyobelisk', icon: '☠️🗿⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'graduationCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionobelisklaw', 'graduationcompoundauctioncompoundauctionobeliskmark']);

cmd('reunionobelisk', 'Pet syndicate reunion-compound-auction-compound-auction obelisk precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionobelisk', icon: '🐾🤝↩️🗿🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'dividendCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'reunionCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionobelisklaw', 'dividendcompoundauctioncompoundauctionobeliskmark']);

cmd('resonanceobelisk', 'Hunter guild hall resonance-compound-auction-compound-auction obelisk precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceobelisk', icon: '🎯🏛️👑🎼🔔🗿', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'yieldCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionobelisklaw', 'yieldcompoundauctioncompoundauctionobeliskmark']);

cmd('sunsetobelisk', 'Heir-war sunset-compound-auction-compound-auction obelisk precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetobelisk', icon: '👑🌑🕊️🌇🗿🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'panelCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionobelisklaw', 'panelcompoundauctioncompoundauctionobeliskmark']);
}
