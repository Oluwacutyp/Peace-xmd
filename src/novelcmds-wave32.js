// Novel wave-32 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryledger, claimledger, ultimateledger, endowmentledger, releaseledger, graduationledger, dividendledger, yieldledger, panelledger.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave32(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 32: forgery ledgers, claim ledgers, ultimate ledgers,
// endowment ledgers, release ledgers, graduation ledgers,
// dividend ledgers, yield ledgers, panel ledgers.
// compounding swapped back per pair: forgery-compound-auction-
// compound-auction precedents + buyback-compound-auction-
// compound-auction compounding, claim-compound-auction-compound-
// auction precedents + dissent-compound-auction-compound-
// auction compounding, ultimate-compound-auction-compound-
// auction precedents + lock-compound-auction-compound-auction
// compounding, endowment-compound-auction-compound-auction
// precedents + forfeit-compound-auction-compound-auction
// compounding, release-compound-auction-compound-auction
// precedents + reprieve-compound-auction-compound-auction
// compounding, graduation-compound-auction-compound-auction
// precedents + royalty-compound-auction-compound-auction
// compounding, dividend-compound-auction-compound-auction
// precedents + reunion-compound-auction-compound-auction
// compounding, yield-compound-auction-compound-auction
// precedents + resonance-compound-auction-compound-auction
// compounding, panel-compound-auction-compound-auction
// precedents + sunset-compound-auction-compound-auction
// compounding. All composed into wave 1–31 state: first-in-pair
// auction compounding marks the partner compound-auction-
// over wave 30 skim pools.

cmd('forgeryledger', 'Provenance forgery-compound-auction-compound-auction precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryledger', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'buybackCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.forgeryvault auction close' }),
  ['forgerycompoundauctioncompoundauctionlaw', 'buybackcompoundauctioncompoundauctionmark']);

cmd('claimledger', 'Precedent claim-compound-auction-compound-auction precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimledger', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'dissentCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.claimvault auction close' }),
  ['claimcompoundauctioncompoundauctionlaw', 'dissentcompoundauctioncompoundauctionmark']);

cmd('ultimateledger', 'Raid ultimate-compound-auction-compound-auction precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateledger', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'lockCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.ultimatevault auction close' }),
  ['ultimatecompoundauctioncompoundauctionlaw', 'lockcompoundauctioncompoundauctionmark']);

cmd('endowmentledger', 'Regent endowment-compound-auction-compound-auction precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentledger', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.endowmentvault auction close' }),
  ['endowmentcompoundauctioncompoundauctionlaw', 'forfeitcompoundauctioncompoundauctionmark']);

cmd('releaseledger', 'Stable league release-compound-auction-compound-auction precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseledger', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.releasevault auction close' }),
  ['releasecompoundauctioncompoundauctionlaw', 'reprievecompoundauctioncompoundauctionmark']);

cmd('graduationledger', 'Lineage graduation-compound-auction-compound-auction precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationledger', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.graduationvault auction close' }),
  ['graduationcompoundauctioncompoundauctionlaw', 'royaltycompoundauctioncompoundauctionmark']);

cmd('dividendledger', 'Pet syndicate dividend-compound-auction-compound-auction precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendledger', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'reunionCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.dividendvault auction close' }),
  ['dividendcompoundauctioncompoundauctionlaw', 'reunioncompoundauctioncompoundauctionmark']);

cmd('yieldledger', 'Hunter guild hall yield-compound-auction-compound-auction precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldledger', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.yieldvault auction close' }),
  ['yieldcompoundauctioncompoundauctionlaw', 'resonancecompoundauctioncompoundauctionmark']);

cmd('panelledger', 'Heir-war panel-compound-auction-compound-auction precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelledger', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION', precedentCounter: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, source: '.panelvault auction close' }),
  ['panelcompoundauctioncompoundauctionlaw', 'sunsetcompoundauctioncompoundauctionmark']);
}
