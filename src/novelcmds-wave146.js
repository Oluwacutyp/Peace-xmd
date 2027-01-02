// Novel wave-146 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryparapet, claimparapet, ultimateparapet, endowmentparapet, releaseparapet, graduationparapet, dividendparapet, yieldparapet, panelparapet.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave146(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 146: forgery parapets, claim parapets, ultimate
// parapets, endowment parapets, release parapets, graduation
// parapets, dividend parapets, yield parapets, panel parapets.
// compound-auction parapet precedents + buyback compounding,
// claim parapet precedents + dissent compounding, ultimate
// parapet precedents + lock compounding, endowment parapet
// precedents + forfeit compounding, release parapet precedents
// + reprieve compounding, graduation parapet precedents +
// royalty compounding, dividend parapet precedents + reunion
// compounding, yield parapet precedents + resonance
// compounding, panel parapet precedents + sunset compounding.
// All composed into wave 1–145 state: the parapet cites the
// wave-144 coveredway skim pool by 15%), first-in-pair compounding
// marks that coveredway skim pool (+10% growth atop each new
// wave-144 coveredway skim pools. Parapet-suffixed law/mark aliases
// and counters complement wave 145's first-in-pair half: the
// route to the older commands. Parapet-family names complement
// wave 145's first-in-pair half (plain 'tablet' already

cmd('forgeryparapet', 'Provenance forgery-compound-auction-compound-auction parapet precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryparapet', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'buybackCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionparapetlaw', 'buybackcompoundauctioncompoundauctionparapetmark']);

cmd('claimparapet', 'Precedent claim-compound-auction-compound-auction parapet precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimparapet', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'dissentCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'claimCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionparapetlaw', 'dissentcompoundauctioncompoundauctionparapetmark']);

cmd('ultimateparapet', 'Raid ultimate-compound-auction-compound-auction parapet precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateparapet', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'lockCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionparapetlaw', 'lockcompoundauctioncompoundauctionparapetmark']);

cmd('endowmentparapet', 'Regent endowment-compound-auction-compound-auction parapet precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentparapet', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionparapetlaw', 'forfeitcompoundauctioncompoundauctionparapetmark']);

cmd('releaseparapet', 'Stable league release-compound-auction-compound-auction parapet precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseparapet', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'releaseCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionparapetlaw', 'reprievecompoundauctioncompoundauctionparapetmark']);

cmd('graduationparapet', 'Lineage graduation-compound-auction-compound-auction parapet precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationparapet', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'graduationCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionparapetlaw', 'royaltycompoundauctioncompoundauctionparapetmark']);

cmd('dividendparapet', 'Pet syndicate dividend-compound-auction-compound-auction parapet precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendparapet', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'reunionCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'dividendCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionparapetlaw', 'reunioncompoundauctioncompoundauctionparapetmark']);

cmd('yieldparapet', 'Hunter guild hall yield-compound-auction-compound-auction parapet precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldparapet', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'yieldCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionparapetlaw', 'resonancecompoundauctioncompoundauctionparapetmark']);

cmd('panelparapet', 'Heir-war panel-compound-auction-compound-auction parapet precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelparapet', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'panelCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionparapetlaw', 'sunsetcompoundauctioncompoundauctionparapetmark']);
}
