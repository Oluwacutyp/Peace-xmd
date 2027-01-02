// Novel wave-136 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycrownwork, claimcrownwork, ultimatecrownwork, endowmentcrownwork, releasecrownwork, graduationcrownwork, dividendcrownwork, yieldcrownwork, panelcrownwork.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave136(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 136: forgery crownworks, claim crownworks, ultimate
// crownworks, endowment crownworks, release crownworks, graduation
// crownworks, dividend crownworks, yield crownworks, panel crownworks.
// compound-auction crownwork precedents + buyback compounding,
// claim crownwork precedents + dissent compounding, ultimate
// crownwork precedents + lock compounding, endowment crownwork
// precedents + forfeit compounding, release crownwork precedents
// + reprieve compounding, graduation crownwork precedents +
// royalty compounding, dividend crownwork precedents + reunion
// compounding, yield crownwork precedents + resonance
// compounding, panel crownwork precedents + sunset compounding.
// All composed into wave 1–135 state: the crownwork cites the
// wave-134 hornwork skim pool by 15%), first-in-pair compounding
// wave-134 hornwork skim pools. Crownwork-suffixed law/mark aliases
// and counters complement wave 135's first-in-pair half: the
// route to the older commands. Crownwork-family names complement
// wave 135's first-in-pair half (plain 'tablet' already

cmd('forgerycrownwork', 'Provenance forgery-compound-auction-compound-auction crownwork precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycrownwork', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncrownworklaw', 'buybackcompoundauctioncompoundauctioncrownworkmark']);

cmd('claimcrownwork', 'Precedent claim-compound-auction-compound-auction crownwork precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcrownwork', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'claimCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncrownworklaw', 'dissentcompoundauctioncompoundauctioncrownworkmark']);

cmd('ultimatecrownwork', 'Raid ultimate-compound-auction-compound-auction crownwork precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecrownwork', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'lockCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncrownworklaw', 'lockcompoundauctioncompoundauctioncrownworkmark']);

cmd('endowmentcrownwork', 'Regent endowment-compound-auction-compound-auction crownwork precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcrownwork', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncrownworklaw', 'forfeitcompoundauctioncompoundauctioncrownworkmark']);

cmd('releasecrownwork', 'Stable league release-compound-auction-compound-auction crownwork precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecrownwork', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncrownworklaw', 'reprievecompoundauctioncompoundauctioncrownworkmark']);

cmd('graduationcrownwork', 'Lineage graduation-compound-auction-compound-auction crownwork precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcrownwork', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncrownworklaw', 'royaltycompoundauctioncompoundauctioncrownworkmark']);

cmd('dividendcrownwork', 'Pet syndicate dividend-compound-auction-compound-auction crownwork precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcrownwork', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncrownworklaw', 'reunioncompoundauctioncompoundauctioncrownworkmark']);

cmd('yieldcrownwork', 'Hunter guild hall yield-compound-auction-compound-auction crownwork precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcrownwork', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncrownworklaw', 'resonancecompoundauctioncompoundauctioncrownworkmark']);

cmd('panelcrownwork', 'Heir-war panel-compound-auction-compound-auction crownwork precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcrownwork', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCrownworkMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCrownworkRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CROWNWORK', precedentCounter: 'panelCompoundAuctionCompoundAuctionCrownworkPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CROWNWORK_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncrownworklaw', 'sunsetcompoundauctioncompoundauctioncrownworkmark']);
}
