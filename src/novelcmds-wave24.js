// Novel wave-24 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycite, claimmark, ultimatemark, endowmentmark, releasemark, graduationmark, dividendmark, yieldcite, panelmark.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave24(cmd, deps) {
  const { CLAIM_COMPOUND_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_PRECEDENT_ROYALTY, FORGERY_COMPOUND_PRECEDENT_ROYALTY, LOCK_COMPOUND_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_PRECEDENT_ROYALTY, REUNION_COMPOUND_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_PRECEDENT_ROYALTY, SUNSET_COMPOUND_PRECEDENT_ROYALTY, YIELD_COMPOUND_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 24: forgery cites, claim marks, ultimate marks,
// endowment marks, release marks, graduation marks, dividend
// marks, yield cites, panel marks.
// Forgery-compound precedents + buyback-auction compounding,
// claim-compound-auction royalties + dissent-auction compounding,
// ultimate-auction compounding + lock-compound precedents,
// endowment-auction compounding + forfeit-compound precedents,
// release-auction compounding + reprieve-compound precedents,
// graduation-auction compounding + royalty-compound precedents,
// dividend-auction compounding + reunion-compound precedents,
// yield-compound precedents + resonance-auction compounding,
// panel-auction royalties + sunset-compound precedents. All
// composed into wave 1–23 state: each compound marks the partner
// skim pool the paired auction already skims into, precedent cite
// deepens the next royalty claim (+15%, holder paid 5), and the
// royalty claim collects skim + citations and writes law. VIP
// dormant, gear combat-only (races/raids/duels grade the body),
// body levels.

cmd('forgerycite', 'Provenance forgery-compound precedents + buyback-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycite', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND PRECEDENTS / BUYBACK-AUCTION COMPOUNDING',
  skimList: 'forgeryAuctionRoyaltyPools', skimLabel: 'BUYBACK-AUCTION',
  compoundLabel: 'BUYBACK-AUCTION', compoundCounter: 'buybackAuctionCompounds',
  royaltyCounter: 'buybackAuctionRoyalties', precedentList: 'forgeryCompoundPrecedents',
  precedentLabel: 'FORGERY-COMPOUND', precedentCounter: 'forgeryCompoundPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_PRECEDENT_ROYALTY, source: '.buybackbid auction close' }),
  ['forgerycompoundlaw', 'buybackauctioncompound']);

cmd('claimmark', 'Precedent claim-compound-auction royalties + dissent-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimmark', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION ROYALTIES / DISSENT-AUCTION COMPOUNDING',
  skimList: 'dissentAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-AUCTION', compoundCounter: 'dissentAuctionCompounds',
  royaltyCounter: 'claimCompoundAuctionRoyalties', precedentList: 'claimCompoundPrecedents',
  precedentLabel: 'CLAIM-COMPOUND', precedentCounter: 'claimCompoundPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_PRECEDENT_ROYALTY, source: '.dissentauction auction close',
  citedFlag: 'claimCompoundPrecedentCited', }),
  ['claimcompoundauctionroyalty', 'dissentauctioncompound']);

cmd('ultimatemark', 'Raid ultimate-auction compounding + lock-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatemark', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-AUCTION COMPOUNDING / LOCK-COMPOUND PRECEDENTS',
  skimList: 'lockAuctionRoyaltyPools', skimLabel: 'ULTIMATE-AUCTION',
  compoundLabel: 'ULTIMATE-AUCTION', compoundCounter: 'ultimateAuctionCompounds',
  royaltyCounter: 'ultimateAuctionRoyalties', precedentList: 'lockCompoundPrecedents',
  precedentLabel: 'LOCK-COMPOUND', precedentCounter: 'lockCompoundPrecedents',
  precedentRoyalty: LOCK_COMPOUND_PRECEDENT_ROYALTY, source: '.ultimatebid auction close' }),
  ['ultimateauctioncompound', 'lockcompoundlaw']);

cmd('endowmentmark', 'Regent endowment-auction compounding + forfeit-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentmark', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-AUCTION COMPOUNDING / FORFEIT-COMPOUND PRECEDENTS',
  skimList: 'forfeitAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-AUCTION',
  compoundLabel: 'ENDOWMENT-AUCTION', compoundCounter: 'endowmentAuctionCompounds',
  royaltyCounter: 'endowmentAuctionRoyalties', precedentList: 'forfeitCompoundPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND', precedentCounter: 'forfeitCompoundPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_PRECEDENT_ROYALTY, source: '.endowmentbid auction close' }),
  ['endowmentauctioncompound', 'forfeitcompoundlaw']);

cmd('releasemark', 'Stable league release-auction compounding + reprieve-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasemark', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-AUCTION COMPOUNDING / REPRIEVE-COMPOUND PRECEDENTS',
  skimList: 'releaseAuctionRoyaltyPools', skimLabel: 'RELEASE-AUCTION',
  compoundLabel: 'RELEASE-AUCTION', compoundCounter: 'releaseAuctionCompounds',
  royaltyCounter: 'releaseAuctionRoyalties', precedentList: 'reprieveCompoundPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND', precedentCounter: 'reprieveCompoundPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_PRECEDENT_ROYALTY, source: '.reprievelaw auction close' }),
  ['releaseauctioncompound', 'reprievecompoundlaw']);

cmd('graduationmark', 'Lineage graduation-auction compounding + royalty-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationmark', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-AUCTION COMPOUNDING / ROYALTY-COMPOUND PRECEDENTS',
  skimList: 'royaltyAuctionRoyaltyPools', skimLabel: 'GRADUATION-AUCTION',
  compoundLabel: 'GRADUATION-AUCTION', compoundCounter: 'graduationAuctionCompounds',
  royaltyCounter: 'graduationAuctionRoyalties', precedentList: 'royaltyCompoundPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND', precedentCounter: 'royaltyCompoundPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_PRECEDENT_ROYALTY, source: '.graduationbid auction close' }),
  ['graduationauctioncompound', 'royaltycompoundlaw']);

cmd('dividendmark', 'Pet syndicate dividend-auction compounding + reunion-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendmark', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-AUCTION COMPOUNDING / REUNION-COMPOUND PRECEDENTS',
  skimList: 'reunionAuctionRoyaltyPools', skimLabel: 'DIVIDEND-AUCTION',
  compoundLabel: 'DIVIDEND-AUCTION', compoundCounter: 'dividendAuctionCompounds',
  royaltyCounter: 'dividendAuctionRoyalties', precedentList: 'reunionCompoundPrecedents',
  precedentLabel: 'REUNION-COMPOUND', precedentCounter: 'reunionCompoundPrecedents',
  precedentRoyalty: REUNION_COMPOUND_PRECEDENT_ROYALTY, source: '.dividendbid auction close / .reunionyield auction close' }),
  ['dividendauctioncompound', 'reunioncompoundlaw']);

cmd('yieldcite', 'Hunter guild hall yield-compound precedents + resonance-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcite', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND PRECEDENTS / RESONANCE-AUCTION COMPOUNDING',
  skimList: 'resonanceAuctionRoyaltyPools', skimLabel: 'RESONANCE-AUCTION',
  compoundLabel: 'RESONANCE-AUCTION', compoundCounter: 'resonanceAuctionCompounds',
  royaltyCounter: 'resonanceAuctionRoyalties', precedentList: 'yieldCompoundPrecedents',
  precedentLabel: 'YIELD-COMPOUND', precedentCounter: 'yieldCompoundPrecedents',
  precedentRoyalty: YIELD_COMPOUND_PRECEDENT_ROYALTY, source: '.yieldbid auction close' }),
  ['yieldcompoundlaw', 'resonanceauctioncompound']);

cmd('panelmark', 'Heir-war panel-auction royalties + sunset-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelmark', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-AUCTION ROYALTIES / SUNSET-COMPOUND PRECEDENTS',
  skimList: 'panelAuctionRoyaltyPools', skimLabel: 'PANEL-AUCTION',
  compoundLabel: 'PANEL-AUCTION', compoundCounter: 'panelAuctionRoyaltyCompounds',
  royaltyCounter: 'panelAuctionRoyalties', precedentList: 'sunsetCompoundPrecedents',
  precedentLabel: 'SUNSET-COMPOUND', precedentCounter: 'sunsetCompoundPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_PRECEDENT_ROYALTY, source: '.panelbid auction close / .sunsetclaim auction close' }),
  ['panelauctionroyaltymark', 'sunsetcompoundlaw']);
}
