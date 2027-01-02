// Novel wave-60 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerymonolith, claimmonolith, ultimatemonolith, endowmentmonolith, releasemonolith, graduationmonolith, dividendmonolith, yieldmonolith, panelmonolith.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave60(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 60: forgery monoliths, claim monoliths, ultimate
// monoliths, endowment monoliths, release monoliths, graduation
// monoliths, dividend monoliths, yield monoliths, panel
// monoliths.
// compound-auction monolith precedents + buyback compounding,
// claim monolith precedents + dissent compounding, ultimate
// monolith precedents + lock compounding, endowment monolith
// precedents + forfeit compounding, release monolith precedents
// + reprieve compounding, graduation monolith precedents +
// royalty compounding, dividend monolith precedents + reunion
// compounding, yield monolith precedents + resonance
// compounding, panel monolith precedents + sunset compounding.
// All composed into wave 1–59 state: the monolith cites the
// wave-58 obelisk skim pool by 15%), first-in-pair compounding
// marks that obelisk skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 58
// obelisk skim pools. Monolith-suffixed law/mark aliases and
// counters complementing wave 59's first-in-pair monolith-law /
// partner monolith-mark aliases; plain 'tablet' already routes
// to .enlighten and is never a family name, and plain

cmd('forgerymonolith', 'Provenance forgery-compound-auction-compound-auction monolith precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerymonolith', icon: '👑🏺🗿💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'buybackCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionmonolithlaw', 'buybackcompoundauctioncompoundauctionmonolithmark']);

cmd('claimmonolith', 'Precedent claim-compound-auction-compound-auction monolith precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimmonolith', icon: '👑⚖️⛓️📈💎🗿🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'dissentCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'claimCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionmonolithlaw', 'dissentcompoundauctioncompoundauctionmonolithmark']);

cmd('ultimatemonolith', 'Raid ultimate-compound-auction-compound-auction monolith precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatemonolith', icon: '🏷️🌕🔒💥🔨🗿', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'lockCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionmonolithlaw', 'lockcompoundauctioncompoundauctionmonolithmark']);

cmd('endowmentmonolith', 'Regent endowment-compound-auction-compound-auction monolith precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentmonolith', icon: '🏛️👑⚖️🔨🗿💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionmonolithlaw', 'forfeitcompoundauctioncompoundauctionmonolithmark']);

cmd('releasemonolith', 'Stable league release-compound-auction-compound-auction monolith precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasemonolith', icon: '🐎⬆️🕊️🔨💎🗿', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'releaseCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionmonolithlaw', 'reprievecompoundauctioncompoundauctionmonolithmark']);

cmd('graduationmonolith', 'Lineage graduation-compound-auction-compound-auction monolith precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationmonolith', icon: '💉🎓🗿🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'graduationCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionmonolithlaw', 'royaltycompoundauctioncompoundauctionmonolithmark']);

cmd('dividendmonolith', 'Pet syndicate dividend-compound-auction-compound-auction monolith precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendmonolith', icon: '🐾🤝🪑🔨💎🗿', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'reunionCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'dividendCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionmonolithlaw', 'reunioncompoundauctioncompoundauctionmonolithmark']);

cmd('yieldmonolith', 'Hunter guild hall yield-compound-auction-compound-auction monolith precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldmonolith', icon: '🎯🏛️👑🎼🔔🗿🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'yieldCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionmonolithlaw', 'resonancecompoundauctioncompoundauctionmonolithmark']);

cmd('panelmonolith', 'Heir-war panel-compound-auction-compound-auction monolith precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelmonolith', icon: '🕊️🔏🗿💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionMonolithMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionMonolithRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MONOLITH', precedentCounter: 'panelCompoundAuctionCompoundAuctionMonolithPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MONOLITH_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionmonolithlaw', 'sunsetcompoundauctioncompoundauctionmonolithmark']);
}
