// Novel wave-126 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryravelin, claimravelin, ultimateravelin, endowmentravelin, releaseravelin, graduationravelin, dividendravelin, yieldravelin, panelravelin.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave126(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 126: forgery ravelins, claim ravelins, ultimate
// ravelins, endowment ravelins, release ravelins, graduation
// ravelins, dividend ravelins, yield ravelins, panel ravelins.
// compound-auction ravelin precedents + buyback compounding,
// claim ravelin precedents + dissent compounding, ultimate
// ravelin precedents + lock compounding, endowment ravelin
// precedents + forfeit compounding, release ravelin precedents
// + reprieve compounding, graduation ravelin precedents +
// royalty compounding, dividend ravelin precedents + reunion
// compounding, yield ravelin precedents + resonance
// compounding, panel ravelin precedents + sunset compounding.
// All composed into wave 1–125 state: the ravelin cites the
// wave-124 glacis skim pool by 15%), first-in-pair compounding
// marks that glacis skim pool (+10% growth atop each new
// wave-124 glacis skim pools. Ravelin-suffixed law/mark aliases
// and counters complement wave 125's first-in-pair half: the
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin law/mark aliases already
// route to the older commands. Ravelin-family names complement
// wave 125's first-in-pair half (plain 'tablet' already

cmd('forgeryravelin', 'Provenance forgery-compound-auction-compound-auction ravelin precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryravelin', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionravelinlaw', 'buybackcompoundauctioncompoundauctionravelinmark']);

cmd('claimravelin', 'Precedent claim-compound-auction-compound-auction ravelin precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimravelin', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'claimCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionravelinlaw', 'dissentcompoundauctioncompoundauctionravelinmark']);

cmd('ultimateravelin', 'Raid ultimate-compound-auction-compound-auction ravelin precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateravelin', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'lockCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionravelinlaw', 'lockcompoundauctioncompoundauctionravelinmark']);

cmd('endowmentravelin', 'Regent endowment-compound-auction-compound-auction ravelin precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentravelin', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionravelinlaw', 'forfeitcompoundauctioncompoundauctionravelinmark']);

cmd('releaseravelin', 'Stable league release-compound-auction-compound-auction ravelin precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseravelin', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionravelinlaw', 'reprievecompoundauctioncompoundauctionravelinmark']);

cmd('graduationravelin', 'Lineage graduation-compound-auction-compound-auction ravelin precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationravelin', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionravelinlaw', 'royaltycompoundauctioncompoundauctionravelinmark']);

cmd('dividendravelin', 'Pet syndicate dividend-compound-auction-compound-auction ravelin precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendravelin', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionravelinlaw', 'reunioncompoundauctioncompoundauctionravelinmark']);

cmd('yieldravelin', 'Hunter guild hall yield-compound-auction-compound-auction ravelin precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldravelin', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionravelinlaw', 'resonancecompoundauctioncompoundauctionravelinmark']);

cmd('panelravelin', 'Heir-war panel-compound-auction-compound-auction ravelin precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelravelin', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionRavelinMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionRavelinRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RAVELIN', precedentCounter: 'panelCompoundAuctionCompoundAuctionRavelinPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_RAVELIN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionravelinlaw', 'sunsetcompoundauctioncompoundauctionravelinmark']);
}
