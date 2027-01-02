// Novel wave-46 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerystatute, claimstatute, ultimatestatute, endowmentstatute, releasestatute, graduationstatute, dividendstatute, yieldstatute, panelstatute.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave46(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 46: forgery statutes, claim statutes, ultimate statutes,
// endowment statutes, release statutes, graduation statutes,
// dividend statutes, yield statutes, panel statutes.
// compound-auction statute precedents + buyback compounding,
// claim statute precedents + dissent compounding, ultimate
// statute precedents + lock compounding, endowment statute
// precedents + forfeit compounding, release statute precedents
// + reprieve compounding, graduation statute precedents +
// royalty compounding, dividend statute precedents + reunion
// compounding, yield statute precedents + resonance
// compounding, panel statute precedents + sunset compounding.
// All composed into wave 1–45 state: the statute cites the
// wave-44 ordinance skim pool by 15%), first-in-pair compounding
// marks that ordinance skim pool (+10% growth atop each new
// wave 44 ordinance skim pools. Statute-suffixed mark/law aliases
// law/mark aliases already route to the wave-32 ledger commands,
// the charter-mark aliases to wave-34 charters, the writ-mark/
// writ-law aliases to wave-36 writs, the decree-mark/
// mandate-law aliases to wave-42 mandates, the ordinance-mark/
// ordinance-law aliases to wave-44 ordinances and the statute-
// mark/statute-law aliases to wave-45 statutes. Plain
// 'statute'/'statutes'/'sectstatute' stay free.

cmd('forgerystatute', 'Provenance forgery-compound-auction-compound-auction statute precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerystatute', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionstatutelaw', 'buybackcompoundauctioncompoundauctionstatutemark']);

cmd('claimstatute', 'Precedent claim-compound-auction-compound-auction statute precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimstatute', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'claimCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionstatutelaw', 'dissentcompoundauctioncompoundauctionstatutemark']);

cmd('ultimatestatute', 'Raid ultimate-compound-auction-compound-auction statute precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatestatute', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'lockCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionstatutelaw', 'lockcompoundauctioncompoundauctionstatutemark']);

cmd('endowmentstatute', 'Regent endowment-compound-auction-compound-auction statute precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentstatute', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionstatutelaw', 'forfeitcompoundauctioncompoundauctionstatutemark']);

cmd('releasestatute', 'Stable league release-compound-auction-compound-auction statute precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasestatute', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionstatutelaw', 'reprievecompoundauctioncompoundauctionstatutemark']);

cmd('graduationstatute', 'Lineage graduation-compound-auction-compound-auction statute precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationstatute', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionstatutelaw', 'royaltycompoundauctioncompoundauctionstatutemark']);

cmd('dividendstatute', 'Pet syndicate dividend-compound-auction-compound-auction statute precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendstatute', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionstatutelaw', 'reunioncompoundauctioncompoundauctionstatutemark']);

cmd('yieldstatute', 'Hunter guild hall yield-compound-auction-compound-auction statute precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldstatute', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionstatutelaw', 'resonancecompoundauctioncompoundauctionstatutemark']);

cmd('panelstatute', 'Heir-war panel-compound-auction-compound-auction statute precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelstatute', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionStatuteMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionStatuteRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STATUTE', precedentCounter: 'panelCompoundAuctionCompoundAuctionStatutePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STATUTE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionstatutelaw', 'sunsetcompoundauctioncompoundauctionstatutemark']);
}
