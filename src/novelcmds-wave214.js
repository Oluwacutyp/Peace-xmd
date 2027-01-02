// Novel wave-214 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerypalisade, claimpalisade, ultimatepalisade, endowmentpalisade, releasepalisade, graduationpalisade, dividendpalisade, yieldpalisade, panelpalisade.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave214(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 214: forgery palisades, claim palisades, ultimate
// palisades, endowment palisades, release palisades, graduation
// palisades, dividend palisades, yield palisades, panel palisades.
// compound-auction palisade precedents + buyback compounding,
// claim palisade precedents + dissent compounding, ultimate
// palisade precedents + lock compounding, endowment palisade
// precedents + forfeit compounding, release palisade precedents
// + reprieve compounding, graduation palisade precedents +
// royalty compounding, dividend palisade precedents + reunion
// compounding, yield palisade precedents + resonance
// compounding, panel palisade precedents + sunset compounding.
// All composed into wave 1–213 state: the palisade cites the
// wave-212 stockade skim pool by 15%), first-in-pair compounding
// marks that stockade skim pool (+10% growth atop each new
// wave-212 stockade skim pools. Palisade-suffixed law/mark aliases
// and counters complement wave 213's first-in-pair half: the
// route to the older commands. Palisade-family names complement
// wave 213's first-in-pair half, closing the palisade family
// (plain 'tablet' already

cmd('forgerypalisade', 'Provenance forgery-compound-auction-compound-auction palisade precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerypalisade', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionpalisadelaw', 'buybackcompoundauctioncompoundauctionpalisademark']);

cmd('claimpalisade', 'Precedent claim-compound-auction-compound-auction palisade precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimpalisade', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'claimCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionpalisadelaw', 'dissentcompoundauctioncompoundauctionpalisademark']);

cmd('ultimatepalisade', 'Raid ultimate-compound-auction-compound-auction palisade precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatepalisade', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'lockCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionpalisadelaw', 'lockcompoundauctioncompoundauctionpalisademark']);

cmd('endowmentpalisade', 'Regent endowment-compound-auction-compound-auction palisade precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentpalisade', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionpalisadelaw', 'forfeitcompoundauctioncompoundauctionpalisademark']);

cmd('releasepalisade', 'Stable league release-compound-auction-compound-auction palisade precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasepalisade', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionpalisadelaw', 'reprievecompoundauctioncompoundauctionpalisademark']);

cmd('graduationpalisade', 'Lineage graduation-compound-auction-compound-auction palisade precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationpalisade', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionpalisadelaw', 'royaltycompoundauctioncompoundauctionpalisademark']);

cmd('dividendpalisade', 'Pet syndicate dividend-compound-auction-compound-auction palisade precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendpalisade', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionpalisadelaw', 'reunioncompoundauctioncompoundauctionpalisademark']);

cmd('yieldpalisade', 'Hunter guild hall yield-compound-auction-compound-auction palisade precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldpalisade', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionpalisadelaw', 'resonancecompoundauctioncompoundauctionpalisademark']);

cmd('panelpalisade', 'Heir-war panel-compound-auction-compound-auction palisade precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelpalisade', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'panelCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionpalisadelaw', 'sunsetcompoundauctioncompoundauctionpalisademark']);
}
