// Novel wave-138 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerytenaille, claimtenaille, ultimatetenaille, endowmenttenaille, releasetenaille, graduationtenaille, dividendtenaille, yieldtenaille, paneltenaille.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave138(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 138: forgery tenailles, claim tenailles, ultimate
// tenailles, endowment tenailles, release tenailles, graduation
// tenailles, dividend tenailles, yield tenailles, panel tenailles.
// compound-auction tenaille precedents + buyback compounding,
// claim tenaille precedents + dissent compounding, ultimate
// tenaille precedents + lock compounding, endowment tenaille
// precedents + forfeit compounding, release tenaille precedents
// + reprieve compounding, graduation tenaille precedents +
// royalty compounding, dividend tenaille precedents + reunion
// compounding, yield tenaille precedents + resonance
// compounding, panel tenaille precedents + sunset compounding.
// All composed into wave 1–137 state: the tenaille cites the
// wave-136 crownwork skim pool by 15%), first-in-pair compounding
// marks that crownwork skim pool (+10% growth atop each new
// wave-136 crownwork skim pools. Tenaille-suffixed law/mark aliases
// and counters complement wave 137's first-in-pair half: the
// route to the older commands. Tenaille-family names complement
// wave 137's first-in-pair half (plain 'tablet' already

cmd('forgerytenaille', 'Provenance forgery-compound-auction-compound-auction tenaille precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerytenaille', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiontenaillelaw', 'buybackcompoundauctioncompoundauctiontenaillemark']);

cmd('claimtenaille', 'Precedent claim-compound-auction-compound-auction tenaille precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimtenaille', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'claimCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiontenaillelaw', 'dissentcompoundauctioncompoundauctiontenaillemark']);

cmd('ultimatetenaille', 'Raid ultimate-compound-auction-compound-auction tenaille precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatetenaille', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'lockCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiontenaillelaw', 'lockcompoundauctioncompoundauctiontenaillemark']);

cmd('endowmenttenaille', 'Regent endowment-compound-auction-compound-auction tenaille precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenttenaille', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiontenaillelaw', 'forfeitcompoundauctioncompoundauctiontenaillemark']);

cmd('releasetenaille', 'Stable league release-compound-auction-compound-auction tenaille precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasetenaille', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiontenaillelaw', 'reprievecompoundauctioncompoundauctiontenaillemark']);

cmd('graduationtenaille', 'Lineage graduation-compound-auction-compound-auction tenaille precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationtenaille', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiontenaillelaw', 'royaltycompoundauctioncompoundauctiontenaillemark']);

cmd('dividendtenaille', 'Pet syndicate dividend-compound-auction-compound-auction tenaille precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendtenaille', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiontenaillelaw', 'reunioncompoundauctioncompoundauctiontenaillemark']);

cmd('yieldtenaille', 'Hunter guild hall yield-compound-auction-compound-auction tenaille precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldtenaille', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiontenaillelaw', 'resonancecompoundauctioncompoundauctiontenaillemark']);

cmd('paneltenaille', 'Heir-war panel-compound-auction-compound-auction tenaille precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneltenaille', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTenailleMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTenailleRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TENAILLE', precedentCounter: 'panelCompoundAuctionCompoundAuctionTenaillePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TENAILLE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiontenaillelaw', 'sunsetcompoundauctioncompoundauctiontenaillemark']);
}
