// Novel wave-58 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryobelisk, claimobelisk, ultimateobelisk, endowmentobelisk, releaseobelisk, graduationobelisk, dividendobelisk, yieldobelisk, panelobelisk.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave58(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 58: forgery obelisks, claim obelisks, ultimate
// obelisks, endowment obelisks, release obelisks, graduation
// obelisks, dividend obelisks, yield obelisks, panel
// obelisks.
// compound-auction obelisk precedents + buyback compounding,
// claim obelisk precedents + dissent compounding, ultimate
// obelisk precedents + lock compounding, endowment obelisk
// precedents + forfeit compounding, release obelisk precedents
// + reprieve compounding, graduation obelisk precedents +
// royalty compounding, dividend obelisk precedents + reunion
// compounding, yield obelisk precedents + resonance
// compounding, panel obelisk precedents + sunset compounding.
// All composed into wave 1–57 state: the obelisk cites the
// wave-56 stele skim pool by 15%), first-in-pair compounding
// marks that stele skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 56
// wave-53/54 scrolls, the stele-mark/stele-law aliases to
// wave-55/56 steles and the first-in-pair obelisk-law /
// partner obelisk-mark aliases to wave-57 obelisks. Plain
// 'obelisk'/'obelisks'/'sectobelisk' stay free; plain 'tablet'

cmd('forgeryobelisk', 'Provenance forgery-compound-auction-compound-auction obelisk precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryobelisk', icon: '👑🏺🗿💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'buybackCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionobelisklaw', 'buybackcompoundauctioncompoundauctionobeliskmark']);

cmd('claimobelisk', 'Precedent claim-compound-auction-compound-auction obelisk precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimobelisk', icon: '👑⚖️⛓️📈💎🗿🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'dissentCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'claimCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionobelisklaw', 'dissentcompoundauctioncompoundauctionobeliskmark']);

cmd('ultimateobelisk', 'Raid ultimate-compound-auction-compound-auction obelisk precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateobelisk', icon: '🏷️🌕🔒💥🔨🗿', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'lockCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionobelisklaw', 'lockcompoundauctioncompoundauctionobeliskmark']);

cmd('endowmentobelisk', 'Regent endowment-compound-auction-compound-auction obelisk precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentobelisk', icon: '🏛️👑⚖️🔨🗿💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionobelisklaw', 'forfeitcompoundauctioncompoundauctionobeliskmark']);

cmd('releaseobelisk', 'Stable league release-compound-auction-compound-auction obelisk precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseobelisk', icon: '🐎⬆️🕊️🔨💎🗿', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'releaseCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionobelisklaw', 'reprievecompoundauctioncompoundauctionobeliskmark']);

cmd('graduationobelisk', 'Lineage graduation-compound-auction-compound-auction obelisk precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationobelisk', icon: '💉🎓🗿🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'graduationCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionobelisklaw', 'royaltycompoundauctioncompoundauctionobeliskmark']);

cmd('dividendobelisk', 'Pet syndicate dividend-compound-auction-compound-auction obelisk precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendobelisk', icon: '🐾🤝🪑🔨💎🗿', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'reunionCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'dividendCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionobelisklaw', 'reunioncompoundauctioncompoundauctionobeliskmark']);

cmd('yieldobelisk', 'Hunter guild hall yield-compound-auction-compound-auction obelisk precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldobelisk', icon: '🎯🏛️👑🎼🔔🗿🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'yieldCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionobelisklaw', 'resonancecompoundauctioncompoundauctionobeliskmark']);

cmd('panelobelisk', 'Heir-war panel-compound-auction-compound-auction obelisk precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelobelisk', icon: '🕊️🔏🗿💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionObeliskMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionObeliskRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OBELISK', precedentCounter: 'panelCompoundAuctionCompoundAuctionObeliskPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_OBELISK_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionobelisklaw', 'sunsetcompoundauctioncompoundauctionobeliskmark']);
}
