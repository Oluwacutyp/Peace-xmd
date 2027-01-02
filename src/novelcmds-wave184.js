// Novel wave-184 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerytalus, claimtalus, ultimatetalus, endowmenttalus, releasetalus, graduationtalus, dividendtalus, yieldtalus, paneltalus.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave184(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 184: forgery taluses, claim taluses, ultimate
// taluses, endowment taluses, release taluses, graduation
// taluses, dividend taluses, yield taluses, panel taluses.
// compound-auction talus precedents + buyback compounding,
// claim talus precedents + dissent compounding, ultimate
// talus precedents + lock compounding, endowment talus
// precedents + forfeit compounding, release talus precedents
// + reprieve compounding, graduation talus precedents +
// royalty compounding, dividend talus precedents + reunion
// compounding, yield talus precedents + resonance
// compounding, panel talus precedents + sunset compounding.
// All composed into wave 1–183 state: the talus cites the
// wave-182 covertway skim pool by 15%), first-in-pair compounding
// marks that covertway skim pool (+10% growth atop each new
// wave-182 covertway skim pools. Talus-suffixed law/mark aliases
// and counters complement wave 183's first-in-pair half: the
// route to the older commands. Talus-family names complement
// wave 183's first-in-pair half (plain 'tablet' already

cmd('forgerytalus', 'Provenance forgery-compound-auction-compound-auction talus precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerytalus', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiontaluslaw', 'buybackcompoundauctioncompoundauctiontalusmark']);

cmd('claimtalus', 'Precedent claim-compound-auction-compound-auction talus precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimtalus', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'claimCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiontaluslaw', 'dissentcompoundauctioncompoundauctiontalusmark']);

cmd('ultimatetalus', 'Raid ultimate-compound-auction-compound-auction talus precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatetalus', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'lockCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiontaluslaw', 'lockcompoundauctioncompoundauctiontalusmark']);

cmd('endowmenttalus', 'Regent endowment-compound-auction-compound-auction talus precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenttalus', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiontaluslaw', 'forfeitcompoundauctioncompoundauctiontalusmark']);

cmd('releasetalus', 'Stable league release-compound-auction-compound-auction talus precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasetalus', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiontaluslaw', 'reprievecompoundauctioncompoundauctiontalusmark']);

cmd('graduationtalus', 'Lineage graduation-compound-auction-compound-auction talus precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationtalus', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiontaluslaw', 'royaltycompoundauctioncompoundauctiontalusmark']);

cmd('dividendtalus', 'Pet syndicate dividend-compound-auction-compound-auction talus precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendtalus', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiontaluslaw', 'reunioncompoundauctioncompoundauctiontalusmark']);

cmd('yieldtalus', 'Hunter guild hall yield-compound-auction-compound-auction talus precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldtalus', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiontaluslaw', 'resonancecompoundauctioncompoundauctiontalusmark']);

cmd('paneltalus', 'Heir-war panel-compound-auction-compound-auction talus precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneltalus', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'panelCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiontaluslaw', 'sunsetcompoundauctioncompoundauctiontalusmark']);
}
