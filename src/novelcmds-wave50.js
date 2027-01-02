// Novel wave-50 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycodex, claimcodex, ultimatecodex, endowmentcodex, releasecodex, graduationcodex, dividendcodex, yieldcodex, panelcodex.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave50(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 50: forgery codexes, claim codexes, ultimate codexes,
// endowment codexes, release codexes, graduation codexes, dividend
// codexes, yield codexes, panel codexes.
// compound-auction codex precedents + buyback compounding,
// claim codex precedents + dissent compounding, ultimate codex
// precedents + lock compounding, endowment codex precedents
// + forfeit compounding, release codex precedents + reprieve
// compounding, graduation codex precedents + royalty
// compounding, dividend codex precedents + reunion
// compounding, yield codex precedents + resonance compounding,
// panel codex precedents + sunset compounding. All composed
// into wave 1–49 state: the codex cites the
// wave-48 canon skim pool by 15%), first-in-pair compounding
// marks that canon skim pool (+10% growth atop each new
// wave 48 canon skim pools. Codex-suffixed mark/law aliases
// statute-mark/statute-law aliases to wave-45/46 statutes,
// the canon-mark/canon-law aliases to wave-47/48 canons and
// the codex-mark/codex-law aliases to wave-49 codexes. Plain
// 'codex'/'codexes'/'sectcodex' stay free.

cmd('forgerycodex', 'Provenance forgery-compound-auction-compound-auction codex precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycodex', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncodexlaw', 'buybackcompoundauctioncompoundauctioncodexmark']);

cmd('claimcodex', 'Precedent claim-compound-auction-compound-auction codex precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcodex', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'claimCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncodexlaw', 'dissentcompoundauctioncompoundauctioncodexmark']);

cmd('ultimatecodex', 'Raid ultimate-compound-auction-compound-auction codex precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecodex', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'lockCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncodexlaw', 'lockcompoundauctioncompoundauctioncodexmark']);

cmd('endowmentcodex', 'Regent endowment-compound-auction-compound-auction codex precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcodex', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncodexlaw', 'forfeitcompoundauctioncompoundauctioncodexmark']);

cmd('releasecodex', 'Stable league release-compound-auction-compound-auction codex precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecodex', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncodexlaw', 'reprievecompoundauctioncompoundauctioncodexmark']);

cmd('graduationcodex', 'Lineage graduation-compound-auction-compound-auction codex precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcodex', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncodexlaw', 'royaltycompoundauctioncompoundauctioncodexmark']);

cmd('dividendcodex', 'Pet syndicate dividend-compound-auction-compound-auction codex precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcodex', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncodexlaw', 'reunioncompoundauctioncompoundauctioncodexmark']);

cmd('yieldcodex', 'Hunter guild hall yield-compound-auction-compound-auction codex precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcodex', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncodexlaw', 'resonancecompoundauctioncompoundauctioncodexmark']);

cmd('panelcodex', 'Heir-war panel-compound-auction-compound-auction codex precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcodex', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCodexMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCodexRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CODEX', precedentCounter: 'panelCompoundAuctionCompoundAuctionCodexPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CODEX_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncodexlaw', 'sunsetcompoundauctioncompoundauctioncodexmark']);
}
